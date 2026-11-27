"use client";

import Image from "next/image";

interface CategorySectionProps {
  categories: string[];
  handleDeleteCategory: (category: string) => void;
}

export default function CategorySection({
  categories,
  handleDeleteCategory,
}: CategorySectionProps) {
  return (
    <div className="flex items-start gap-4 overflow-x-auto">
      {/* Shoes Category */}
      <div className="box-border h-[803px] w-[320px] shrink-0 overflow-hidden rounded-[10px] bg-[#F8F8F8] p-4">
        <h2 className="mb-3 text-[12px] font-medium text-black">Shoes</h2>

        <div className="flex flex-col gap-2">
          {/* Nike Air Jordan */}
          <div className="flex h-[60px] items-center gap-2 rounded-[8px] bg-white p-2">
            <div className="relative h-[44px] w-[48px] shrink-0 overflow-hidden rounded-[5px] bg-[#F5F5F5]">
              <Image
                src="/dunk-low.png"
                alt="Nike Air Jordan"
                fill
                className="object-contain"
                sizes="48px"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-[10px] font-medium text-black">
                Nike Air Jordan
              </p>
              <p className="text-[9px] text-black">₹12,000</p>
              <span className="mt-1 inline-block rounded-[3px] bg-[#E9F6FF] px-2 py-[2px] text-[8px] text-[#168FD5]">
                Nike
              </span>
            </div>
          </div>

          {/* Nike Dunk Low */}
          <div className="flex h-[60px] items-center gap-2 rounded-[8px] bg-white p-2">
            <div className="relative h-[44px] w-[48px] shrink-0 overflow-hidden rounded-[5px] bg-[#F5F5F5]">
              <Image
                src="/dunk-low.png"
                alt="Nike Dunk Low"
                fill
                className="object-contain"
                sizes="48px"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-[10px] font-medium text-black">
                Nike Dunk Low
              </p>
              <p className="text-[9px] text-black">₹8,000</p>
              <span className="mt-1 inline-block rounded-[3px] bg-[#E9F6FF] px-2 py-[2px] text-[8px] text-[#168FD5]">
                Nike
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* T-shirt Category */}
      <div className="box-border h-[803px] w-[320px] shrink-0 overflow-hidden rounded-[10px] bg-[#F8F8F8] p-4">
        <h2 className="mb-3 text-[12px] font-medium text-black">T-shirt</h2>
      </div>

      {/* Dynamically Added Categories */}
      {categories.map((category) => (
        <div
          key={category}
          className="box-border h-[803px] w-[320px] shrink-0 overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-[#F8F8F8] p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-['Work_Sans'] text-[12px] font-medium text-black">
              {category}
            </h2>

            <button
              type="button"
              onClick={() => handleDeleteCategory(category)}
              className="font-['Work_Sans'] text-[12px] font-medium text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
