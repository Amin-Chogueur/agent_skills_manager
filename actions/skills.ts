"use server";
import axios from "axios";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type State = {
  message: string;
};

export async function createSkill(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const category = formData.get("category") as string;

  if (!name || !description || !category) {
    return { message: "Please fill in all fields" };
  }

  const newSkill = {
    name,
    description,
    category,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await axios.post("http://localhost:3001/skills", newSkill);

  revalidatePath("/skills");

  // ⛔ IMPORTANT:
  // redirect() ENDS the function → no return needed after
  redirect("/skills");
}
