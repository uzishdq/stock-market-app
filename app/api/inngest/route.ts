import { inngest } from "@/lib/inngest/client";
import { sendRegisterEmail, testGeminiStepAI } from "@/lib/inngest/functions";
import { serve } from "inngest/next";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [sendRegisterEmail, testGeminiStepAI],
});
