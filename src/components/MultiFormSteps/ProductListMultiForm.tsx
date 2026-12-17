import { IoClose } from "react-icons/io5";
import { localFetch as fetch } from "../../db/localApi";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { setProducts } from "../../store/authSlice";
import { RootState } from "../../store/store";
import { motion } from "framer-motion";
import { fadeUp } from "../../animations/animations";
import Loading from "../Loading/Loading";

type PropsType = {
  trigger: boolean,
  setTrigger: (bool: boolean) => void
}

const ProductListMultiForm: React.FC<PropsType> = ({ trigger, setTrigger }) => {
  const { products, category } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const url = "";

  const handleRemoveProduct = async (productId: number) => {
    setError(null);
    try {
      const res = await fetch(`${url}products/${productId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error(`Error: ${res.status}`);
      }
      setTrigger(!trigger);

    } catch (error) {
      console.error(`Error: ${error}`);
      setError("Failed to remove product.");
    }
  };

  const getProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${url}products`);
      if (!res.ok) {
        throw new Error(`Error Status: ${res.status}`);
      }
      const data = await res.json();
      dispatch(setProducts(data));
    } catch (error) {
      console.error(error);
      setError("Failed to fetch products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, [trigger]);

  return (
    <div className="relative mb-4 flex max-h-52 min-h-20 flex-col gap-2 overflow-y-auto rounded-xl bg-lightGray/10 p-2 text-start text-white">
      {loading && <div className="text-black absolute inset-0"><Loading /></div>}
      {error && <span className="text-red-500">{error}</span>}
      {products.length < 1 && !loading && !error && <span className="text-black select-none">No Products</span>}
      {products.map((p) => {
        const productCategory = category.find((c) => c.id === p.categoryId);
        return (
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="enter"
            exit="exit"
            key={p.id}
            className="flex min-h-16 w-full min-w-0 items-center justify-between overflow-hidden rounded-xl bg-darkGray pl-3"
          >
            <div className="flex min-w-0 flex-1 flex-col justify-center py-2">
              <span className="truncate text-base font-bold capitalize" title={p.name}>
                {p.name}
              </span>
              <span className="truncate text-xs text-lightGray" title={productCategory?.name}>
                {productCategory ? productCategory.name : "Unknown Category"}
              </span>
              <span className="text-sm">${p.price.toFixed(2)}</span>
            </div>
            <button
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-3xl text-red-300 transition hover:bg-red-600 hover:text-white"
              type="button"
              onClick={() => handleRemoveProduct(p.id)}
              aria-label={`Remove ${p.name}`}
            >
              <IoClose />
            </button>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ProductListMultiForm;
