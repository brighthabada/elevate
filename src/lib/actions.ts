// @ts-nocheck
"use server";

import { getPersonalizedRecommendations } from "@/ai/flows/personalized-investment-recommendations";
import { z } from "zod";

const recommendationSchema = z.object({
  userPortfolio: z.string(),
  marketTrends: z.string(),
});

export async function generateRecommendations(prevState: any, formData: FormData) {
  const validatedFields = recommendationSchema.safeParse({
    userPortfolio: formData.get("userPortfolio"),
    marketTrends: formData.get("marketTrends"),
  });

  if (!validatedFields.success) {
    return {
      recommendations: null,
      error: "Invalid input provided.",
    };
  }
  
  try {
    const result = await getPersonalizedRecommendations(validatedFields.data);
    return {
      recommendations: result.recommendations,
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      recommendations: null,
      error: "Failed to get recommendations from AI. Please try again later.",
    };
  }
}
