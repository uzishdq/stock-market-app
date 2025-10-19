import { inngest } from "@/lib/inngest/client";

export async function GET() {
  await inngest.send({
    name: "app/test.gemini",
    data: {
      prompt: "Tuliskan ringkasan tentang strategi investasi jangka panjang.",
    },
  });

  return Response.json({
    status: "ok",
    message: "Event 'app/test.gemini' dikirim ke Inngest (step.ai)",
  });
}
