import axios from "axios";

export async function getAllSkills() {
  try {
    const res = await axios("http://localhost:3001/skills");
    const data = res.data;
    return data;
  } catch (error) {
    console.log(error);
  }
}

export async function getSkill(id: string) {
  try {
    const res = await axios(`http://localhost:3001/skills/${id}`);
    const data = res.data;
    return data;
  } catch (error) {
    console.log(error);
  }
}
