"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, ChevronDown, ImagePlus, X, Trash2 } from "lucide-react";

// STEP NAMES
const steps = ["Description", "Variants", "Combinations", "Price Info"];

// CATEGORY OPTIONS
const categories = ["Shoes", "T-shirt"];

// PRODUCT OPTION TYPE
type ProductOption = {
  id: number;
  name: string;
  values: string[];
};

// COMBINATION DATA TYPE
type CombinationData = {
  sku: string;
  inStock: boolean;
  quantity: string;
};

export default function AddProductPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // GENERAL STATES
  const [activeStep, setActiveStep] = useState(0);
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState("");

  // VARIANTS STATE
  const [options, setOptions] = useState<ProductOption[]>([
    { id: 1, name: "Size", values: ["M", "L"] },
    { id: 2, name: "Color", values: ["Black", "Red"] },
  ]);

  // COMBINATIONS STATE
  const [combinationData, setCombinationData] = useState<
    Record<string, CombinationData>
  >({
    "M/Black": {
      sku: "ABC12",
      inStock: false,
      quantity: "",
    },
    "M/Red": {
      sku: "SDF3",
      inStock: true,
      quantity: "5",
    },
    "L/Black": {
      sku: "HWE2",
      inStock: false,
      quantity: "",
    },
    "L/Red": {
      sku: "EUT34",
      inStock: true,
      quantity: "9",
    },
  });

  // PRICE INFO STATES
  const [price, setPrice] = useState(" ");
  const [discount, setDiscount] = useState("");
  const [discountType, setDiscountType] = useState<"percentage" | "amount">(
    "percentage",
  );

  // GENERATE COMBINATIONS DYNAMICALLY
  const combinationRows = options.reduce<string[][]>(
    (combinations, option) =>
      combinations.flatMap((combination) =>
        option.values.map((value) => [...combination, value]),
      ),
    [[]],
  );

  // UPDATE COMBINATION DATA
  const updateCombination = (
    key: string,
    field: keyof CombinationData,
    value: string | boolean,
  ) => {
    setCombinationData((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] || {
          sku: "",
          inStock: false,
          quantity: "",
        }),
        [field]: value,
      } as CombinationData,
    }));
  };

  // CHECK DUPLICATE SKU
  const isDuplicateSKU = (sku: string, currentKey: string) => {
    if (!sku.trim()) return false;

    return combinationRows.some((combination) => {
      const key = combination.join("/");

      return (
        key !== currentKey &&
        combinationData[key]?.sku.trim().toLowerCase() ===
          sku.trim().toLowerCase()
      );
    });
  };

  // IMAGE UPLOAD
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
        setError("");
      }
    };

    reader.onerror = () => {
      setError("Unable to upload image.");
    };

    reader.readAsDataURL(file);
  };

  // GENERATE PRODUCT DESCRIPTION USING AI
  const handleGenerateDescription = async () => {
    if (!productName.trim() || !category || !brand.trim()) {
      setAiError("Please enter product name, category and brand first.");
      return;
    }

    try {
      setIsGenerating(true);
      setAiError("");

      const response = await fetch("/api/generate-description", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productName,
          category,
          brand,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate description");
      }

      setDescription(data.description);
    } catch (error) {
      console.error("Description generation error:", error);
      setAiError("Unable to generate description. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  // REMOVE IMAGE
  const handleRemoveImage = () => {
    setImage(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ADD NEW OPTION
  const handleAddOption = () => {
    setOptions((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: "",
        values: [],
      },
    ]);
  };

  // UPDATE OPTION NAME
  const handleOptionNameChange = (id: number, name: string) => {
    setOptions((prev) =>
      prev.map((option) => (option.id === id ? { ...option, name } : option)),
    );
  };

  // ADD OPTION VALUE
  const handleAddValue = (id: number, value: string) => {
    const trimmedValue = value.trim();

    if (!trimmedValue) return;

    setOptions((prev) =>
      prev.map((option) =>
        option.id === id
          ? {
              ...option,
              values: [...option.values, trimmedValue],
            }
          : option,
      ),
    );
  };

  // REMOVE OPTION VALUE
  const handleRemoveValue = (id: number, index: number) => {
    setOptions((prev) =>
      prev.map((option) =>
        option.id === id
          ? {
              ...option,
              values: option.values.filter((_, i) => i !== index),
            }
          : option,
      ),
    );
  };

  // DELETE OPTION
  const handleRemoveOption = (id: number) => {
    setOptions((prev) => prev.filter((option) => option.id !== id));
  };

  // NEXT STEP
  const handleNext = () => {
    // DESCRIPTION VALIDATION
    if (activeStep === 0) {
      if (!productName.trim() || !category || !brand.trim()) {
        setError("Please fill in all required fields.");
        return;
      }
    }

    // VARIANTS VALIDATION
    if (activeStep === 1) {
      const invalidOption = options.some(
        (option) => !option.name.trim() || option.values.length === 0,
      );

      if (invalidOption) {
        setError("Please provide an option name and at least one value.");
        return;
      }
    }

    // COMBINATIONS VALIDATION
    if (activeStep === 2) {
      const hasDuplicate = combinationRows.some((combination) => {
        const key = combination.join("/");
        const data = combinationData[key];

        return data?.sku.trim() && isDuplicateSKU(data.sku, key);
      });

      if (hasDuplicate) {
        setError("Please fix duplicate SKU values.");
        return;
      }
    }

    setError("");
    setActiveStep((current) => Math.min(current + 1, 3));
  };
  // BACK / CANCEL
  const handleCancel = () => {
    setError("");

    if (activeStep > 0) {
      setActiveStep((current) => current - 1);
    } else {
      router.push("/dashboard");
    }
  };

  // CONFIRM AND SAVE PRODUCT
  const handleConfirm = () => {
    // VALIDATE PRODUCT DETAILS
    if (!productName.trim() || !category || !brand.trim()) {
      setError("Please complete all product details.");
      setActiveStep(0);
      return;
    }

    // VALIDATE VARIANTS
    const invalidOption = options.some(
      (option) => !option.name.trim() || option.values.length === 0,
    );

    if (invalidOption) {
      setError("Please complete all variant details.");
      setActiveStep(1);
      return;
    }

    // VALIDATE PRICE
    if (!price || !Number.isFinite(Number(price)) || Number(price) <= 0) {
      setError("Please enter a valid product price.");
      return;
    }

    // VALIDATE DISCOUNT
    if (
      discount !== "" &&
      (!Number.isFinite(Number(discount)) ||
        Number(discount) < 0 ||
        (discountType === "percentage" && Number(discount) > 100) ||
        (discountType === "amount" && Number(discount) > Number(price)))
    ) {
      setError("Please enter a valid discount.");
      return;
    }

    // CHECK DUPLICATE SKU
    const hasDuplicate = combinationRows.some((combination) => {
      const key = combination.join("/");
      const data = combinationData[key];

      return data?.sku.trim() && isDuplicateSKU(data.sku, key);
    });

    if (hasDuplicate) {
      setError("Please fix duplicate SKU values.");
      setActiveStep(2);
      return;
    }

    // CREATE COMPLETE PRODUCT OBJECT
    const newProduct = {
      id: Date.now(),

      // DESCRIPTION
      productName: productName.trim(),
      category,
      brand: brand.trim(),
      image,
      description: description.trim(),

      // VARIANTS
      options: options.map((option) => ({
        ...option,
        values: [...option.values],
      })),

      // COMBINATIONS
      combinations: combinationRows.map((combination) => {
        const key = combination.join("/");

        const data = combinationData[key] || {
          sku: "",
          inStock: false,
          quantity: "",
        };

        return {
          variant: key,
          sku: data.sku,
          inStock: data.inStock,
          quantity: data.inStock ? data.quantity : "",
        };
      }),

      // PRICE INFO
      price: Number(price),
      discount: discount === "" ? 0 : Number(discount),
      discountType,

      createdAt: new Date().toISOString(),
    };

    try {
      // GET EXISTING PRODUCTS
      const existingProducts = JSON.parse(
        localStorage.getItem("savedProducts") || "[]",
      );

      if (!Array.isArray(existingProducts)) {
        throw new Error("Invalid saved products data.");
      }

      // SAVE PRODUCT
      const updatedProducts = [...existingProducts, newProduct];

      localStorage.setItem("savedProducts", JSON.stringify(updatedProducts));

      // RETURN TO PRODUCTS DASHBOARD
      router.push("/dashboard");
    } catch (saveError) {
      console.error("Product saving error:", saveError);

      setError("Unable to save product. Try uploading a smaller image.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-white p-6">
      {/* PAGE HEADER */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-['Work_Sans'] text-[24px] font-semibold text-black">
          Add Product
        </h1>

        <div className="flex items-center gap-3">
          {/* BACK / CANCEL BUTTON */}
          <button
            onClick={handleCancel}
            className="h-[38px] w-[122px] rounded-[6px] bg-[#E5EBEF] text-[14px] font-medium text-[#1F8CD0]"
          >
            {activeStep === 0 ? "Cancel" : "Back"}
          </button>

          {/* NEXT / CONFIRM BUTTON */}
          <button
            onClick={activeStep === 3 ? handleConfirm : handleNext}
            className="h-[38px] w-[122px] rounded-[6px] bg-[#1F8CD0] text-[14px] font-medium text-white"
          >
            {activeStep === 3 ? "Confirm" : "Next"}
          </button>
        </div>
      </div>

      {/* STEP INDICATOR */}
      <div className="mb-7 flex flex-wrap items-center gap-2">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (index <= activeStep) {
                  setActiveStep(index);
                  setError("");
                }
              }}
              className={`flex items-center rounded-[5px] px-3 py-2 text-[12px] ${
                activeStep === index
                  ? "bg-[#DFF1FC] font-medium text-[#1F8CD0]"
                  : "bg-white font-normal text-[#667085]"
              }`}
            >
              {step}
            </button>

            {index !== 3 && (
              <ChevronRight size={16} className="text-gray-400" />
            )}
          </div>
        ))}
      </div>
      {/* DESCRIPTION */}
      {activeStep === 0 && (
        <div
          className="box-border min-h-[385px] w-[500px] max-w-full rounded-[12px] bg-white px-6 pt-6"
          style={{
            boxShadow: "0px 0px 20px -2px #0000001A",
          }}
        >
          <h2 className="mb-[30px] font-['Work_Sans'] text-[16px] font-medium text-black">
            Description
          </h2>

          {/* PRODUCT NAME */}
          <div className="mb-[24px]">
            <label className="mb-[8px] block font-['Work_Sans'] text-[14px] leading-[16px] text-black">
              Product name *
            </label>

            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="h-[40px] w-full rounded-[8px] border border-[#0000002E] bg-white px-[15px] text-[14px] text-black placeholder:text-gray-400 outline-none focus:border-[#1F8CD0]"
            />
          </div>

          {/* CATEGORY */}
          <div className="mb-[24px]">
            <label className="mb-[8px] block font-['Work_Sans'] text-[14px] leading-[16px] text-black">
              Category *
            </label>

            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-[40px] w-full appearance-none rounded-[8px] border border-[#0000002E] bg-white px-[15px] text-[14px] text-black outline-none focus:border-[#1F8CD0]"
              >
                <option value="">Select Category</option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-[15px] top-[12px]"
              />
            </div>
          </div>

          {/* BRAND */}
          <div className="mb-[14px]">
            <label className="mb-[8px] block font-['Work_Sans'] text-[14px] leading-[16px] text-black">
              Brand *
            </label>

            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="h-[40px] w-full rounded-[8px] border border-[#0000002E] bg-white px-[15px] text-[14px] text-black outline-none focus:border-[#1F8CD0]"
            />
          </div>

          {/* PRODUCT DESCRIPTION */}
          <div className="mb-[14px]">
            <div className="mb-[8px] flex items-center justify-between">
              <label className="font-['Work_Sans'] text-[14px] leading-[16px] text-black">
                Product Description
              </label>

              <button
                type="button"
                onClick={handleGenerateDescription}
                disabled={isGenerating}
                className="rounded-[6px] bg-[#1F8CD0] px-3 py-2 text-[12px] text-white disabled:opacity-50"
              >
                {isGenerating ? "Generating..." : "✨ Generate with AI"}
              </button>
            </div>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter product description or generate it using AI"
              rows={3}
              className="w-full resize-none rounded-[8px] border border-[#0000002E] bg-white px-[15px] py-3 text-[14px] text-black placeholder:text-gray-400 outline-none focus:border-[#1F8CD0]"
            />

            {aiError && (
              <p className="mt-2 text-[12px] text-red-500">{aiError}</p>
            )}
          </div>

          {/* IMAGE UPLOAD */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex h-[42px] w-[171px] items-center justify-center gap-2 rounded-[6px] border border-[#1F8CD0] text-[14px] text-[#1F8CD0] hover:bg-[#F0F8FF]"
          >
            <ImagePlus size={17} />
            Upload Image
          </button>

          {/* IMAGE PREVIEW */}
          {image && (
            <div className="relative mt-2 w-fit">
              <img
                src={image}
                alt="Product preview"
                className="h-[60px] w-[60px] rounded-md border object-cover"
              />

              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white"
              >
                <X size={12} />
              </button>
            </div>
          )}

          {/* ERROR */}
          {error && <p className="mt-2 text-[12px] text-red-500">{error}</p>}
        </div>
      )}

      {/* VARIANTS */}
      {activeStep === 1 && (
        <div
          className="box-border min-h-[196px] w-[500px] max-w-full rounded-[12px] bg-white px-4 py-5"
          style={{
            boxShadow: "0px 0px 20px -2px #0000001A",
          }}
        >
          <h2 className="mb-5 font-['Work_Sans'] text-[16px] font-medium text-black">
            Variants
          </h2>

          {/* COLUMN HEADINGS */}
          <div className="mb-2 grid grid-cols-[88px_1fr_18px] items-center gap-2">
            <span className="text-[12px] text-black">Options *</span>
            <span className="text-[12px] text-black">Values *</span>
            <span />
          </div>

          {/* OPTION ROWS */}
          <div className="space-y-2">
            {options.map((option) => (
              <div
                key={option.id}
                className="grid grid-cols-[88px_1fr_18px] items-start gap-2"
              >
                {/* OPTION NAME */}
                <input
                  type="text"
                  value={option.name}
                  onChange={(e) =>
                    handleOptionNameChange(option.id, e.target.value)
                  }
                  placeholder="Size"
                  className="h-[26px] min-w-0 rounded-[6px] border border-[#0000002E] bg-white px-2 text-[12px] text-black outline-none focus:border-[#1F8CD0]"
                />

                {/* OPTION VALUES */}
                <div className="flex min-h-[26px] min-w-0 flex-wrap items-center gap-1 rounded-[6px] border border-[#0000002E] bg-white px-1.5 py-1 focus-within:border-[#1F8CD0]">
                  {option.values.map((value, index) => (
                    <span
                      key={`${option.id}-${index}`}
                      className="flex items-center gap-1 rounded-[4px] bg-[#F0F0F0] px-1.5 py-0.5 text-[11px] text-black"
                    >
                      {value}

                      <button
                        type="button"
                        onClick={() => handleRemoveValue(option.id, index)}
                        className="text-gray-500 hover:text-black"
                      >
                        <X size={11} />
                      </button>
                    </span>
                  ))}

                  {/* ADD VALUE */}
                  <input
                    type="text"
                    className="h-[18px] min-w-[20px] flex-1 border-0 bg-transparent text-[12px] text-black outline-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();

                        handleAddValue(option.id, e.currentTarget.value);

                        e.currentTarget.value = "";
                      }
                    }}
                  />
                </div>

                {/* DELETE OPTION */}
                <button
                  type="button"
                  onClick={() => handleRemoveOption(option.id)}
                  className="flex h-[26px] items-center justify-center text-red-500 hover:text-red-700"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          {/* ERROR */}
          {error && <p className="mt-2 text-[12px] text-red-500">{error}</p>}

          {/* ADD OPTION */}
          <button
            type="button"
            onClick={handleAddOption}
            className="mt-3 flex items-center gap-1 text-[12px] text-[#1F8CD0] hover:underline"
          >
            <span className="text-[16px]">+</span>
            Add Option
          </button>
        </div>
      )}

      {/* COMBINATIONS */}
      {activeStep === 2 && (
        <div
          className="box-border min-h-[256px] w-[500px] max-w-full rounded-[12px] bg-white p-[18px]"
          style={{
            boxShadow: "0px 0px 20px -2px #0000001A",
          }}
        >
          {/* HEADING */}
          <h2 className="mb-[22px] font-['Work_Sans'] text-[16px] font-semibold leading-[100%] text-black">
            Combinations
          </h2>

          {/* COLUMN HEADINGS */}
          <div className="mb-[10px] grid grid-cols-[52px_140px_44px_130px] items-center gap-[10px]">
            <span />

            <span className="font-['Work_Sans'] text-[12px] font-normal leading-[100%] text-black">
              SKU *
            </span>

            <span className="whitespace-nowrap font-['Work_Sans'] text-[12px] font-normal leading-[100%] text-black">
              In stock
            </span>

            <span className="font-['Work_Sans'] text-[12px] font-normal leading-[100%] text-black">
              Quantity
            </span>
          </div>

          {/* COMBINATION ROWS */}
          <div className="space-y-[10px]">
            {combinationRows.map((combination) => {
              const key = combination.join("/");

              const data = combinationData[key] || {
                sku: "",
                inStock: false,
                quantity: "",
              };

              const duplicate = isDuplicateSKU(data.sku, key);

              return (
                <div
                  key={key}
                  className="grid grid-cols-[52px_140px_44px_130px] items-start gap-[10px]"
                >
                  {/* VARIANT NAME */}
                  <span className="flex h-[40px] items-center whitespace-nowrap font-['Work_Sans'] text-[14px] font-normal leading-[100%] text-black">
                    {key}
                  </span>

                  {/* SKU INPUT */}
                  <div className="min-w-0">
                    <input
                      type="text"
                      value={data.sku}
                      onChange={(e) =>
                        updateCombination(key, "sku", e.target.value)
                      }
                      className={`h-[40px] w-full rounded-[8px] border bg-white px-[10px] font-['Work_Sans'] text-[12px] text-black outline-none ${
                        duplicate
                          ? "border-red-500"
                          : "border-[#0000002E] focus:border-[#1F8CD0]"
                      }`}
                    />

                    {duplicate && (
                      <p className="mt-[6px] whitespace-nowrap font-['Work_Sans'] text-[10px] text-red-500">
                        Duplicate SKU
                      </p>
                    )}
                  </div>

                  {/* IN STOCK TOGGLE */}
                  <div className="flex h-[40px] items-center justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        updateCombination(key, "inStock", !data.inStock)
                      }
                      aria-label={`Toggle stock for ${key}`}
                      aria-pressed={data.inStock}
                      className={`relative h-[18px] w-[34px] rounded-full transition-colors ${
                        data.inStock ? "bg-[#101828]" : "bg-[#E5EBF2]"
                      }`}
                    >
                      <span
                        className={`absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white shadow-sm transition-all ${
                          data.inStock ? "left-[18px]" : "left-[2px]"
                        }`}
                      />
                    </button>
                  </div>

                  {/* QUANTITY INPUT */}
                  <input
                    type="number"
                    min="0"
                    value={data.quantity}
                    disabled={!data.inStock}
                    onChange={(e) =>
                      updateCombination(key, "quantity", e.target.value)
                    }
                    className={`h-[40px] w-full rounded-[8px] border px-[10px] font-['Work_Sans'] text-[14px] text-black outline-none ${
                      !data.inStock
                        ? "cursor-not-allowed border-[#D8DEE8] bg-[#E5EBF2]"
                        : "border-[#0000002E] bg-white focus:border-[#1F8CD0]"
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* ERROR */}
          {error && (
            <p className="mt-3 font-['Work_Sans'] text-[12px] text-red-500">
              {error}
            </p>
          )}
        </div>
      )}

      {/* PRICE INFO */}
      {activeStep === 3 && (
        <div
          className="box-border min-h-[218px] w-[500px] max-w-full rounded-[12px] bg-white p-[18px]"
          style={{
            boxShadow: "0px 0px 20px -2px #0000001A",
          }}
        >
          {/* HEADING */}
          <h2 className="mb-[20px] font-['Work_Sans'] text-[16px] font-semibold leading-[100%] text-black">
            Price Info
          </h2>

          {/* PRICE LABEL */}
          <label className="mb-[8px] block font-['Work_Sans'] text-[14px] font-normal leading-[100%] text-black">
            Price *
          </label>

          {/* PRICE INPUT */}
          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price"
            className="mb-[18px] h-[40px] w-full rounded-[8px] border border-[#0000002E] bg-white px-[10px] font-['Work_Sans'] text-[14px] font-normal text-black outline-none focus:border-[#1F8CD0]"
          />

          {/* DISCOUNT LABEL */}
          <label className="mb-[8px] block font-['Work_Sans'] text-[14px] font-normal leading-[100%] text-black">
            Discount
          </label>

          {/* DISCOUNT INPUT AND TYPE */}
          <div className="flex w-full items-center gap-[20px]">
            <input
              type="number"
              min="0"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              placeholder="Enter discount"
              className="h-[40px] w-[352px] min-w-0 rounded-[8px] border border-[#0000002E] bg-white px-[10px] font-['Work_Sans'] text-[14px] font-normal text-black outline-none focus:border-[#1F8CD0]"
            />

            {/* DISCOUNT TYPE BUTTONS */}
            <div className="flex h-[40px] shrink-0 overflow-hidden rounded-[8px]">
              <button
                type="button"
                onClick={() => setDiscountType("percentage")}
                className={`h-[40px] w-[40px] font-['Work_Sans'] text-[16px] font-medium ${
                  discountType === "percentage"
                    ? "bg-[#E5EBEF] text-black"
                    : "bg-white text-black"
                }`}
              >
                %
              </button>

              <button
                type="button"
                onClick={() => setDiscountType("amount")}
                className={`h-[40px] w-[40px] font-['Work_Sans'] text-[16px] font-medium ${
                  discountType === "amount"
                    ? "bg-[#E5EBEF] text-black"
                    : "bg-white text-black"
                }`}
              >
                $
              </button>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <p className="mt-2 font-['Work_Sans'] text-[12px] text-red-500">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
