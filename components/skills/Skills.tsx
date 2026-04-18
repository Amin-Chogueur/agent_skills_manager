import React from "react";
import Skill from "./Skill";
import { getAllSkills } from "@/lib/api/skills";
import { SkillType } from "@/types/skill";

export default async function Skills() {
  const skills: SkillType[] = await getAllSkills();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {skills.map((skill) => (
        <Skill key={skill.id} skill={skill} />
      ))}
    </div>
  );
}
