"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
export default function DashboardPage() {
  // Category States
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [categories, setCategories] = useState<string[]>([]);

  // Add Category Function
  const handleAddCategory = () => {
    const newCategory = categoryName.trim();

    if (!newCategory) return;

    if (
      categories.some(
        (category) => category.toLowerCase() === newCategory.toLowerCase(),
      )
    ) {
      alert("Category already exists!");
      return;
    }

    setCategories((prev) => [...prev, newCategory]);
    setCategoryName("");
    setShowCategoryForm(false);
  };

  // Delete Category Function
  const handleDeleteCategory = (categoryToDelete: string) => {
    setCategories((prevCategories) =>
      prevCategories.filter((category) => category !== categoryToDelete),
    );
  };
  return (
    <div className="h-full min-h-0 w-full overflow-auto bg-white p-6">
      {/* Products Navbar */}
      <div className="mb-4 flex w-full items-center justify-between">
        <h1 className="h-[28px] w-[156px] font-['Work_Sans'] text-[24px] leading-[100%] font-semibold tracking-[0] text-black">
          Products
        </h1>

        {/* Navbar Buttons */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setShowCategoryForm(true)}
            className="flex h-[42px] w-[160px] shrink-0 items-center justify-center rounded-[8px] bg-[#E1E7EB] text-[14px] font-medium text-[#1F8CD0] hover:bg-[#d4dde3]"
          >
          Add Category
          </button>

          <Link
            href="/dashboard/products/new"
            className="flex h-[42px] w-[160px] shrink-0 items-center justify-center rounded-[8px] bg-[#1F8CD0] text-[14px] font-medium text-white hover:bg-[#187bb9]"
          >
          Add Product
          </Link>
        </div>
      </div>

      {/* Add Category Modal */}
      {showCategoryForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-[548px] max-w-[calc(100%-32px)] rounded-[10px] bg-white p-[18px] shadow-lg">
            {/* Modal Heading */}
            <h2 className="mb-5 font-['Work_Sans'] text-[18px] font-semibold text-black">
              Add category
            </h2>
            {/* Category Input */}
            <div className="mb-5 font-['Work_Sans']">
              <label className="mb-2 block h-[16px] w-[116px] font-['Work_Sans'] text-[14px] leading-[100%] font-normal tracking-[0] text-black">
              Category name{" "}
                <span className="font-['Work_Sans'] text-black">*</span>
              </label>

              <input
                type="text"
                placeholder="T-shirt"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddCategory();
                }}
                className="h-[40px] w-full rounded-[8px] border border-[#0000002E] px-3 font-['Work_Sans'] text-[14px] font-normal text-black placeholder:font-['Work_Sans'] outline-none focus:border-[#2196D2]"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowCategoryForm(false);
                  setCategoryName("");
                }}
                className="h-[36px] w-[87px] rounded-[6px] bg-[#E5EAEE] text-[12px] font-semibold text-[#168FD5] hover:bg-[#D9E1E7]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleAddCategory}
                className="h-[36px] w-[87px] rounded-[6px] bg-[#2196D2] text-[12px] font-semibold text-white hover:bg-[#1685C0]"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Containers */}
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
            className="box-border h-[803px] w-[320px] shrink-0 overflow-hidden rounded-[10px] border border-[#E5E5E5] bg-[#F8F8F8] p-4 font-['Work_Sans']"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[12px] font-medium text-black">{category}</h2>

              <button
                type="button"
                onClick={() => handleDeleteCategory(category)}
                className="text-[12px] font-medium text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
