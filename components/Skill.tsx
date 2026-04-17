import { SkillType } from "@/types/skill";
import Link from "next/link";
import React from "react";

export default function Skill({ skill }: { skill: SkillType }) {
  return (
    <Link
      href={`/skils/${skill.id}`}
      className="flex flex-col bg-black border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors"
    >
      {/* Category Badge */}
      <div className="mb-3">
        <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 px-2 py-1 bg-blue-900/20 rounded">
          {skill.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-100 mb-2">{skill.name}</h3>

      {/* Description */}
      <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-grow">
        {skill.description}
      </p>

      {/* Footer / Date */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-900">
        <span className="text-[10px] text-gray-600 font-mono">
          ID: {skill.id}
        </span>
        <span className="text-[10px] text-gray-600 font-mono italic">
          Updated: {skill.updatedAt}
        </span>
      </div>
    </Link>
  );
}
