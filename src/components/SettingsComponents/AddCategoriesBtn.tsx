import { AnimatePresence } from "framer-motion";
import { localFetch as fetch } from "../../db/localApi";
import { FormEvent, useEffect, useState } from "react";
import { FaTrashCan } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { useSelector } from "react-redux";
import { setCategories } from "../../store/authSlice";
import AlertError from "../Alerts/AlertError";
import { ProductType } from "../../types/types";
import Loading from "../Loading/Loading";

const AddCategoriesBtn = () => {
  const url = "";
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState(false);
  const [input, setInput] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  const { category, account, products } = useSelector(
    (state: RootState) => state.auth
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    const trimmedInput = input.trim();
    if (trimmedInput === "") {
      setError("Category name cannot be empty");
      setIsLoading(false);
      return; // Prevent further execution
    }
    try {
      const res = await fetch(`${url}productcategory`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedInput,
          accountId: account?.id,
        }),
      });
      if (!res.ok) {
        const details = await res.json();
        throw new Error(details.message || "Unable to add category.");
      }
      setInput("");
    } catch (error) {
      console.error(error);
      setError(error instanceof Error ? error.message : "Unable to add category.");
    } finally {
      setIsLoading(false);
      setTrigger(!trigger);
    }
  };

  const handleDelete = async (id: number) => {
    setIsLoading(true);
    setError(null);
    const hasProducts: ProductType | undefined = products.find(
      (p) => p.categoryId === id
    );
    if (hasProducts) {
      setError(`Please delete products under this category first.`);
      setIsLoading(false);
      return;
    }
    try {
      const res = await fetch(`${url}productcategory/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) {
        const details = await res.json();
        throw new Error(details.message || "Unable to delete category.");
      }
    } catch (error) {
      console.error(error);
      setError(error instanceof Error ? error.message : "Unable to delete category.");
    } finally {
      setIsLoading(false);
      setTrigger(!trigger);
    }
  };

  const getCategory = async () => {
    try {
      const res = await fetch(`${url}productcategory`);
      if (!res.ok) {
        throw new Error(`Response status: ${res.status}`);
      }
      const data = await res.json();
      dispatch(setCategories(data));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getCategory();
  }, [trigger]);

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div><h3 className="text-xl font-bold text-white">Categories</h3><p className="mt-1 text-sm text-lightGray">Organize your menu into easy-to-find groups.</p></div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          placeholder="Category Name"
          className="settings-input flex-1"
          aria-label="Category name"
          type="text"
        />
        <button
          disabled={isLoading}
          type="submit"
          className="settings-action shrink-0"
        >
          Add Category
        </button>
      </form>
      {error && <AlertError error={error} />}
      <div className="relative flex flex-col gap-2">
        {isLoading && (
          <div className="absolute h-full w-full flex justify-center items-center bg-gray/30 rounded-lg">
            <Loading />
          </div>
        )}
        {category.map((c) => (
          <div key={c.id} className="flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-darkGray/40 p-3 pl-4">
            <div className="min-w-0 flex-1">
              <span className="block break-words font-semibold capitalize text-white">
                {c.name}
              </span>
            </div>
            <div className="ml-auto flex text-lg">
              <button
                disabled={isLoading}
                onClick={() => handleDelete(c.id)}
                aria-label={`Delete ${c.name}`}
                className="flex h-11 w-11 items-center justify-center rounded-xl text-lightGray transition hover:bg-red-400/10 hover:text-red-400"
              >
                <FaTrashCan />
              </button>
            </div>
          </div>
        ))}
        {category.length === 0 && !isLoading && <p className="rounded-xl border border-dashed border-white/15 p-5 text-sm text-lightGray">No categories yet. Add your first one above.</p>}
        <AnimatePresence>{/* modal */}</AnimatePresence>
      </div>
    </div>
  );
};

export default AddCategoriesBtn;
