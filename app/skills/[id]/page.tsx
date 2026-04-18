import React from "react";
import { SkillType } from "@/types/skill";
import { ArrowLeft, Calendar, Tag, Info } from "lucide-react";
import Link from "next/link";
import { getSkill } from "@/lib/api/skills";

// export async function generateStaticParams() {
//   return skills.map((skill) => ({
//     id: skill.id,
//   }));
// }

export default async function SkillDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const skill: SkillType | undefined = await getSkill(id);
  // Find the skill based on ID

  // Handle Skill Not Found
  if (!skill) {
    return (
      <div className="min-h-screen  flex flex-col items-center justify-center text-white p-4">
        <h2 className="text-2xl font-bold mb-4">Skill not found</h2>
        <Link
          href="/skills"
          className="text-blue-500 hover:underline flex items-center gap-2"
        >
          <ArrowLeft size={18} /> Back to all skills
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen  text-gray-100  px-4 sm:px-6">
      <div className="max-w-4xl  mx-auto">
        {/* Back Navigation */}
        <Link
          href="/skills"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to list
        </Link>

        {/* Skill Card */}
        <div className="bg-black border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-8 sm:p-12">
            {/* Header with Category */}
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-600/20 text-blue-400 p-2 rounded-lg">
                <Tag size={20} />
              </div>
              <span className="text-sm font-semibold uppercase tracking-widest text-blue-500">
                {skill.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">
              {skill.name}
            </h1>

            {/* Description Section */}
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-2 text-gray-300 font-medium">
                <Info size={18} className="text-blue-500" />
                <span>Description</span>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed">
                {skill.description}
              </p>
            </div>

            {/* Meta Data Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-gray-900">
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-gray-500" />
                <div>
                  <p className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">
                    Created At
                  </p>
                  <p className="text-sm text-gray-300">{skill.createdAt}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-gray-500" />
                <div>
                  <p className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">
                    Last Updated
                  </p>
                  <p className="text-sm text-gray-300">{skill.updatedAt}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Bottom Bar */}
          <div className="h-2 bg-linear-to-r from-blue-600 via-blue-400 to-transparent"></div>
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-end">
          <button className="bg-white text-black px-6 py-2.5 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors">
            Edit Skill
          </button>
        </div>
      </div>
    </div>
  );
}
