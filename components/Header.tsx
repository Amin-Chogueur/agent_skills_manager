"use client";
import React, { useState } from "react";
import {
  Briefcase,
  Menu,
  X,
  LogIn,
  UserPlus,
  PlusCircle,
  LayoutGrid,
} from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Briefcase size={20} className="text-white" />
            </div>
            <span className="text-white font-bold tracking-tight text-lg hidden sm:block">
              Skills Agent Manager
            </span>
          </div>

          {/* Desktop Navigation (Middle) */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/skills"
              className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors text-sm font-medium"
            >
              <LayoutGrid size={16} />
              Skills
            </Link>
            <Link
              href="/newSkills"
              className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors text-sm font-medium"
            >
              <PlusCircle size={16} />
              New Skills
            </Link>
          </div>

          {/* Auth Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-gray-300 hover:text-white px-4 py-2 text-sm font-medium transition-colors">
              Login
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-blue-900/20">
              Register
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-b border-gray-800 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <a
              href="#"
              className="block py-2 text-gray-300 hover:text-blue-400 font-medium"
            >
              Skills
            </a>
            <a
              href="#"
              className="block py-2 text-gray-300 hover:text-blue-400 font-medium"
            >
              New Skills
            </a>
            <hr className="border-gray-800" />
            <div className="grid grid-cols-2 gap-4 pt-2">
              <button className="flex items-center justify-center gap-2 text-gray-300 border border-gray-800 py-2 rounded-lg">
                <LogIn size={16} /> Login
              </button>
              <button className="flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg">
                <UserPlus size={16} /> Register
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
