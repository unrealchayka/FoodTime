"use client";

import { Category, useProducts } from "@/app/state/Products";
import { useState } from "react";

const options: (Category | "All")[] = [];

export default function DropSelect() {
  const [isOpen, setIsOpen] = useState(false);

  const selectedCategory = useProducts((state) => state.selectedCategory);
  const setCategory = useProducts((state) => state.setCategory);

  return (
    <div className="relative w-37.5">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-3 bg-[#1F1D2B] border border-gray-700/50 rounded-xl text-white hover:bg-[#252836] transition-colors"
      >
        <div className="flex items-center gap-3">
          <svg
            className={`w-5 h-5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
          <span className="text-[15px] font-medium">{selectedCategory}</span>
        </div>
      </button>

      {isOpen && (
        <ul className="absolute z-10 w-full mt-2 bg-[#1F1D2B] border border-gray-700/50 rounded-xl shadow-lg overflow-hidden py-1">
          {options.map((option) => (
            <li key={option}>
              <button
                onClick={() => {
                  setCategory(option);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-10 py-2.5 text-sm transition-colors hover:bg-[#252836] hover:text-white ${
                  selectedCategory === option
                    ? "text-white font-medium"
                    : "text-gray-400"
                }`}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
