import { useEffect, useState } from "react";
import { localFetch as fetch } from "../../db/localApi";
import { IoClose } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { setCategories } from "../../store/authSlice";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import Loading from "../Loading/Loading";
import AlertError from "../Alerts/AlertError";

const AddCategoryForm = () => {
  const [input, setInput] = useState("");

  const [trigger, setTrigger] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const url = "";

  // Redux /////////////////
  const dispatch = useDispatch();
  const { account, category } = useSelector((state: RootState) => state.auth);
  /////////////////////////

  const handleCategory = async () => {
    const trimmedInput = input.trim();
    setError(null);
    if (!trimmedInput) {
      setError("Enter a category name.");
      return;
    }
    setIsLoading(true);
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

  const removeCategory = async (id: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`${url}productcategory/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) {
        const details = await res.json();
        throw new Error(details.message || "Unable to remove category.");
      }
    } catch (error) {
      console.error(error);
      setError(error instanceof Error ? error.message : "Unable to remove category.");
    } finally {
      setIsLoading(false);
      setTrigger(!trigger);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault(); // Prevent the default form submission
      handleCategory();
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
    <div className="mb-4 relative">
      {error && <AlertError error={error} />}
      <input
        onKeyDown={handleKeyDown}
        onChange={(e) => setInput(e.target.value)}
        className="form-input mb-2"
        placeholder="Product Category"
        aria-label="Category name"
        required
        type="text"
        value={input}
      />
      <div className="flex justify-end">
        <button
          disabled={isLoading}
          onClick={handleCategory}
          className="min-h-11 rounded-xl bg-black px-5 py-2 font-bold text-white transition hover:bg-darkGray disabled:opacity-50"
          type="button"
        >
          Add
        </button>
      </div>
      <div className="relative mt-4 flex max-h-40 min-h-16 flex-wrap items-start gap-2 overflow-y-auto rounded-xl bg-lightGray/10 p-3">
        {isLoading && (
          <div className="bg-lightGray/40 absolute inset-0 rounded-lg flex justify-center">
            <Loading />
          </div>
        )}
        {category.length < 1 ? (
          <span className="my-auto text-darkGray">No categories</span>
        ) : (
          category.map((category) => (
            <div
              key={category.id}
              className="flex max-w-full items-center gap-2 rounded-lg bg-darkGray pl-3 text-white"
            >
              <span className="min-w-0 break-all text-sm font-semibold capitalize">{category.name}</span>
              <button
                disabled={isLoading}
                onClick={() => removeCategory(category.id)}
                type="button"
                aria-label={`Remove ${category.name}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xl text-red-300 transition hover:bg-white/10"
              >
                <IoClose />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AddCategoryForm;
