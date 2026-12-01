import { useSearchParams } from "react-router";
import { useState } from "react";

import Button from "./Button";
import { categories } from "../features/products/constants/categories";

export default function CategoryFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [value, setValue] = useState(searchParams.get("category") ?? "");

  const category = searchParams.get("category") ?? "";

  function apply(value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("category", value);
    } else {
      params.delete("category");
    }

    params.delete("page");

    setSearchParams(params);
    setValue(value);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedValue = value.trim().split(/\s+/).join("-").toLowerCase();

    apply(normalizedValue);
  }

  return (
    <form className="flex flex-wrap items-end gap-2" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="category-filter" className="text-sm">
          Category
        </label>

        <input
          className="input md:min-w-65"
          id="category-filter"
          name="category"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          list="category-presets"
          placeholder="All categories"
          maxLength={100}
        />

        <datalist id="category-presets">
          {categories.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </datalist>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button variation="primary" type="submit">
          Apply
        </Button>

        {category && (
          <Button variation="secondary" type="button" onClick={() => apply("")}>
            Clear
          </Button>
        )}
      </div>
    </form>
  );
}
