import { skills } from "@/data/skills";
import React from "react";
import Skill from "./Skill";

export default function Skills() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {skills.map((skill) => (
        <Skill key={skill.id} skill={skill} />
      ))}
    </div>
  );
}
