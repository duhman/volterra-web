import { NextResponse } from "next/server";

interface GenerateRequest {
  prompt: string;
  template: string;
  theme: string;
  sources: string[];
  slideCount: { min: number; max: number };
}

/**
 * POST /api/presentations/generate
 *
 * Generates a presentation using the AI presentation generator skill.
 * Currently returns a placeholder response - full integration with the
 * skill CLI will be added in a future update.
 */
export async function POST(request: Request) {
  try {
    const body: GenerateRequest = await request.json();

    // Validate required fields
    if (!body.prompt || body.prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 },
      );
    }

    // Log the request for debugging
    console.log("[Presentation Generator] Request:", {
      prompt: body.prompt.slice(0, 100),
      template: body.template,
      theme: body.theme,
      sources: body.sources,
      slideCount: body.slideCount,
    });

    // TODO: Integrate with generate-presentation skill
    // Options for full integration:
    // 1. Call skill via HTTP endpoint (if exposed)
    // 2. Execute skill CLI via child_process
    // 3. Import skill logic directly

    // For now, simulate generation delay and return mock response
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock response - would be replaced with actual generation
    const mockSlideCount =
      Math.floor(
        Math.random() * (body.slideCount.max - body.slideCount.min + 1),
      ) + body.slideCount.min;

    return NextResponse.json({
      success: true,
      title: `Presentasjon: ${body.prompt.slice(0, 50)}...`,
      slideCount: mockSlideCount,
      template: body.template,
      theme: body.theme,
      // In production, these would be actual URLs
      slidevUrl: null, // Would be: http://localhost:3030
      pdfUrl: null, // Would be: /api/presentations/download/xxx.pdf
      message:
        "Presentasjonsgenerering er under utvikling. Bruk CLI for nå: npx tsx scripts/generate.ts",
    });
  } catch (error) {
    console.error("[Presentation Generator] Error:", error);
    return NextResponse.json(
      { error: "Generering feilet. Prøv igjen." },
      { status: 500 },
    );
  }
}
