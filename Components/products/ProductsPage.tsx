
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// PRODUCT TYPE
type Product = {
  id: number;
  productName: string;
  category: string;
  brand: string;
  image: string | null;
  price: number;
};

export default function DashboardPage() {
  // CATEGORY STATES
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [categoryName, setCategoryName] = useState("");

  // ONLY THESE TWO DEFAULT CATEGORIES
  const [categories, setCategories] = useState<string[]>([
    "Shoes",
    "T-shirt",
  ]);

  // PRODUCT STATE
  const [products, setProducts] = useState<Product[]>([]);

  // GET SAVED PRODUCTS
  useEffect(() => {
    const savedProducts = JSON.parse(
      localStorage.getItem("savedProducts") || "[]"
    );

    setProducts(savedProducts);
  }, []);

  // ADD CATEGORY
  const handleAddCategory = () => {
    const newCategory = categoryName.trim();

    if (!newCategory) return;

    if (
      categories.some(
        (category) =>
          category.toLowerCase() === newCategory.toLowerCase()
      )
    ) {
      alert("Category already exists!");
      return;
    }

    setCategories((prev) => [...prev, newCategory]);
    setCategoryName("");
    setShowCategoryForm(false);
  };

  // DELETE CATEGORY
  const handleDeleteCategory = (categoryToDelete: string) => {
    setCategories((prev) =>
      prev.filter((category) => category !== categoryToDelete)
    );
  };

  // DELETE PRODUCT
  const handleDeleteProduct = (productId: number) => {
    const updatedProducts = products.filter(
      (product) => product.id !== productId
    );

    setProducts(updatedProducts);

    localStorage.setItem(
      "savedProducts",
      JSON.stringify(updatedProducts)
    );
  };

  // DISPLAY PRODUCT CARD
  const renderProduct = (product: Product) => (
    <div
      key={product.id}
      className="flex min-h-[60px] items-center gap-2 rounded-[8px] bg-white p-2"
    >
      {product.image && (
        <div className="h-[44px] w-[48px] shrink-0 overflow-hidden rounded-[5px] bg-[#F5F5F5]">
          <img
            src={product.image}
            alt={product.productName}
            className="h-full w-full object-contain"
          />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="truncate text-[10px] font-medium text-black">
          {product.productName}
        </p>

        <p className="text-[9px] text-black">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        <span className="mt-1 inline-block rounded-[3px] bg-[#E9F6FF] px-2 py-[2px] text-[8px] text-[#168FD5]">
          {product.brand}
        </span>
      </div>

      {/* DELETE PRODUCT BUTTON */}
      <button
        type="button"
        onClick={() => handleDeleteProduct(product.id)}
        className="shrink-0 text-[10px] font-medium text-red-500 hover:text-red-700"
      >
        Delete
      </button>
    </div>
  );

  return (
    <div className="h-full min-h-0 w-full overflow-auto bg-white p-6">

      {/* PRODUCTS NAVBAR */}
      <div className="mb-4 flex w-full items-center justify-between">
        <h1 className="h-[28px] w-[156px] font-['Work_Sans'] text-[24px] leading-[100%] font-semibold text-black">
          Products
        </h1>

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

      {/* ADD CATEGORY MODAL */}
      {showCategoryForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-[548px] max-w-[calc(100%-32px)] rounded-[10px] bg-white p-[18px] shadow-lg">

            <h2 className="mb-5 font-['Work_Sans'] text-[18px] font-semibold text-black">
              Add category
            </h2>

            <div className="mb-5 font-['Work_Sans']">
              <label className="mb-2 block text-[14px] text-black">
                Category name *
              </label>

              <input
                type="text"
                placeholder="T-shirt"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddCategory();
                }}
                className="h-[40px] w-full rounded-[8px] border border-[#0000002E] px-3 text-[14px] text-black outline-none focus:border-[#2196D2]"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowCategoryForm(false);
                  setCategoryName("");
                }}
                className="h-[36px] w-[87px] rounded-[6px] bg-[#E5EAEE] text-[12px] font-semibold text-[#168FD5]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleAddCategory}
                className="h-[36px] w-[87px] rounded-[6px] bg-[#2196D2] text-[12px] font-semibold text-white"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY CONTAINERS */}
      <div className="flex items-start gap-4 overflow-x-auto">

        {categories.map((category) => {

          // GET PRODUCTS OF CURRENT CATEGORY
          const categoryProducts = products.filter(
            (product) =>
              product.category.toLowerCase() === category.toLowerCase()
          );

          return (
            <div
              key={category}
              className="box-border h-[803px] w-[320px] shrink-0 overflow-y-auto rounded-[10px] bg-[#F8F8F8] p-4"
            >
              {/* CATEGORY HEADING */}
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-[12px] font-medium text-black">
                  {category}
                </h2>

                {category !== "Shoes" &&
                  category !== "T-shirt" && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(category)}
                      className="text-[12px] font-medium text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  )}
              </div>

              <div className="flex flex-col gap-2">

                {/* EXISTING NIKE PRODUCTS */}
                {category === "Shoes" && (
                  <>
                    <div className="flex h-[60px] items-center gap-2 rounded-[8px] bg-white p-2">
                      <div className="relative h-[44px] w-[48px] shrink-0 overflow-hidden rounded-[5px] bg-[#F5F5F5]">
                        <img
                          src="/dunk-low.png"
                          alt="Nike Air Jordan"
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[10px] font-medium text-black">
                          Nike Air Jordan
                        </p>
                        <p className="text-[9px] text-black">
                          ₹12,000
                        </p>
                        <span className="mt-1 inline-block rounded-[3px] bg-[#E9F6FF] px-2 py-[2px] text-[8px] text-[#168FD5]">
                          Nike
                        </span>
                      </div>
                    </div>

                    <div className="flex h-[60px] items-center gap-2 rounded-[8px] bg-white p-2">
                      <div className="relative h-[44px] w-[48px] shrink-0 overflow-hidden rounded-[5px] bg-[#F5F5F5]">
                        <img
                          src="/dunk-low.png"
                          alt="Nike Dunk Low"
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[10px] font-medium text-black">
                          Nike Dunk Low
                        </p>
                        <p className="text-[9px] text-black">
                          ₹8,000
                        </p>
                        <span className="mt-1 inline-block rounded-[3px] bg-[#E9F6FF] px-2 py-[2px] text-[8px] text-[#168FD5]">
                          Nike
                        </span>
                      </div>
                    </div>
                  </>
                )}

                {/* NEWLY SAVED PRODUCTS */}
                {categoryProducts.map((product) =>
                  renderProduct(product)
                )}

                {/* EMPTY CATEGORY MESSAGE */}
                {categoryProducts.length === 0 &&
                  category !== "Shoes" && (
                    <p className="py-3 text-center text-[10px] text-gray-400">
                      No products added yet
                    </p>
                  )}
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}
