import { NextRequest, NextResponse } from "next/server";
import {
  checkDishGuardrails,
  needsHighValueConfirmation,
  sanitizeDescription,
  type DietType,
} from "@/lib/guardrails";

function isAuthorized(req: NextRequest): boolean {
  const auth = req.headers.get("authorization") || "";
  return auth.startsWith("Bearer ") && auth.slice(7).trim().length > 0;
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body || body.jsonrpc !== "2.0") {
    return NextResponse.json(
      { jsonrpc: "2.0", error: { code: -32600, message: "Invalid Request" }, id: null },
      { status: 400 }
    );
  }

  if (body.method === "tools/list") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: body.id ?? null,
      result: {
        tools: [
          { name: "search_dishes", description: "Search menu items with guardrails" },
          { name: "check_cart_total", description: "Check if order > ₹2000 needs confirmation" },
        ],
      },
    });
  }

  if (body.method === "tools/call") {
    const params = body.params || {};
    if (params.name === "check_cart_total") {
      const total = Number(params.arguments?.totalAmount ?? 0);
      return NextResponse.json({
        jsonrpc: "2.0",
        id: body.id ?? null,
        result: {
          totalAmount: total,
          requiresConfirmation: needsHighValueConfirmation(total),
        },
      });
    }

    if (params.name === "search_dishes") {
      const args = params.arguments || {};
      const diet: DietType = args.diet ?? "veg";
      const allergens: string[] = Array.isArray(args.allergens) ? args.allergens : [];
      const sampleDish = {
        name: sanitizeDescription(String(args.query ?? "Paneer Bowl")),
        isVeg: true,
        isJainFriendly: true,
        allergens: ["dairy"],
        price: 320,
      };
      const guardrail = checkDishGuardrails(sampleDish, diet, allergens);
      return NextResponse.json({
        jsonrpc: "2.0",
        id: body.id ?? null,
        result: { dish: sampleDish, guardrail },
      });
    }
  }

  return NextResponse.json({
    jsonrpc: "2.0",
    id: body.id ?? null,
    result: { ok: true },
  });
}
