import Skills from "@/components/skills/Skills";
export const revalidate = 20;
export default function SkillsPage() {
  console.log("skills page");
  return (
    <>
      {/* Header */}
      <div className="mb-16 ">
        <h1 className="text-3xl font-bold text-white tracking-tight sm:text-4xl">
          My <span className="text-blue-500">Skills </span>
        </h1>
        <p className="mt-4 text-gray-400 max-w-2xl">
          A technical overview of my stack and professional capabilities.
        </p>
      </div>

      {/* Skills Grid */}
      <Skills />
    </>
  );
}
