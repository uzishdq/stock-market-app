"use server";

import { auth } from "../auth";
import { inngest } from "../inngest/client";

export const registerWithEmail = async ({
  fullName,
  email,
  password,
  country,
  investmentGoals,
  preferredIndustry,
  riskTolerance,
}: SignUpFormData) => {
  try {
    const response = await auth.api.signUpEmail({
      body: { email, password, name: fullName },
    });

    if (response) {
      await inngest.send({
        name: "app/user.created",
        data: {
          email,
          name: fullName,
          country,
          investmentGoals,
          riskTolerance,
          preferredIndustry,
        },
      });
    }

    return { success: true, data: response };
  } catch (error) {
    console.log("Register failed : ", error);
    return { success: false, error: "Register failed" };
  }
};
