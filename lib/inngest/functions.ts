import { sendWelcomeEmail } from "../nodemailer";
import { inngest } from "./client";
import { PERSONALIZED_WELCOME_EMAIL_PROMPT } from "./prompts";

export const sendRegisterEmail = inngest.createFunction(
  { id: "register-email" },
  { event: "app/user.created" },
  async ({ event, step }) => {
    const userProfile = `
        - Country: ${event.data.country}
        - Investment goals: ${event.data.investmentGoals}
        - Risk tolerance: ${event.data.riskTolerance}
        - Preferred industry: ${event.data.preferredIndustry}
        `;

    const prompt = PERSONALIZED_WELCOME_EMAIL_PROMPT.replace(
      "{{userProfile}}",
      userProfile
    );

    const response = await step.ai.infer("generate-welcome-intro", {
      model: step.ai.models.gemini({ model: "gemini-1.5-flash" }),
      body: {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
      },
    });

    await step.run("send-welcome-email", async () => {
      const part = response.candidates?.[0]?.content?.parts?.[0];
      const introText =
        (part && "text" in part ? part.text : null) ||
        "Thanks for joining Stock Market. You now have the tools to track markets and make smarter moves.";

      const {
        data: { email, name },
      } = event;

      return await sendWelcomeEmail({ email, name, intro: introText });
    });

    return {
      success: true,
      message: "Welcome email sent successfully",
    };
  }
);

export const testGeminiStepAI = inngest.createFunction(
  { id: "test-gemini-step-ai", name: "Test Gemini via step.ai" },
  { event: "app/test.gemini" },
  async ({ event, step }) => {
    const { prompt } = event.data;

    console.log("🧠 Testing Gemini via step.ai with prompt:", prompt);

    try {
      // Jalankan AI inference via Inngest built-in AI gateway
      const response = await step.ai.infer("test-gemini-inference", {
        model: step.ai.models.gemini({ model: "gemini-1.5-flash" }),
        body: {
          contents: [
            {
              role: "user",
              parts: [{ text: prompt }],
            },
          ],
        },
      });

      // Ambil hasil teks dari response
      const part = response.candidates?.[0]?.content?.parts?.[0];
      const text =
        (part && "text" in part ? part.text : null) ||
        "No response from Gemini";

      console.log("✅ Gemini Response:", text);

      return {
        success: true,
        prompt,
        result: text,
      };
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error("❌ Gemini step.ai error:", error);
      throw new Error(error.message || "Gemini step.ai request failed");
    }
  }
);
