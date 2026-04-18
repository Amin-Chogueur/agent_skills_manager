"use client";

import { createSkill } from "@/actions/skills";
import { useActionState } from "react";

type State = {
  message: string;
};

const initialState: State = {
  message: "",
};

export default function NewSkills() {
  const [state, formAction, pending] = useActionState(
    createSkill,
    initialState,
  );

  return (
    <div className="min-h-screen px-4 sm:px-6 text-gray-100">
      <div className="max-w-2xl mx-auto">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-8 text-white">
          Create New Skill
        </h1>

        {/* Card */}
        <div className="bg-black border border-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8">
          <form action={formAction} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm mb-2 text-gray-400">
                Skill Name
              </label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm mb-2 text-gray-400">
                Description
              </label>
              <textarea
                name="description"
                required
                rows={4}
                className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm mb-2 text-gray-400">
                Category
              </label>
              <input
                type="text"
                name="category"
                required
                className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              />
            </div>

            {/* Message */}
            {state?.message && (
              <p className="text-sm text-green-400">{state.message}</p>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={pending}
              className="w-full bg-white text-black py-2.5 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              {pending ? "Creating..." : "Create Skill"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
