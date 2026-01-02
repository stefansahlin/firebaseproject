"use server";

import { z } from "zod";
import {
  generateModuleFromPrompt,
  type GenerateModuleFromPromptInput,
  type GenerateModuleFromPromptOutput,
} from "@/ai/flows/generate-module-from-prompt";

const formSchema = z.object({
  prompt: z.string().min(10, {
    message: "Prompt must be at least 10 characters.",
  }),
  userRole: z.string(),
  abTestCohort: z.string(),
});

type FormState = {
  message: string;
  data: GenerateModuleFromPromptOutput | null;
  issues?: string[];
};

export async function generateModuleAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    prompt: formData.get("prompt"),
    userRole: formData.get("userRole"),
    abTestCohort: formData.get("abTestCohort"),
  });

  if (!validatedFields.success) {
    return {
      message: "Please check your input.",
      issues: validatedFields.error.flatten().fieldErrors.prompt,
      data: null,
    };
  }

  try {
    const input: GenerateModuleFromPromptInput = validatedFields.data;
    const result = await generateModuleFromPrompt(input);
    return {
      message: "Module generated successfully.",
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "An unexpected error occurred. Please try again.",
      data: null,
    };
  }
}
