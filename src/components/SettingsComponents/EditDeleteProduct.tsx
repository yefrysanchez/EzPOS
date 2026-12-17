import { FaRegEdit } from "react-icons/fa";
import { useEffect, useState } from "react";
import DeleteProductModal from "./DeleteProductModal";
import { AnimatePresence } from "framer-motion";
import EditProductModal from "./EditProductModal";
import { FaTrashCan } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { getProducts } from "../../utils/apiFunctions";
import { useDispatch } from "react-redux";

type EditDeleteType = {
  trigger: boolean;
  setTrigger: (bool: boolean) => void;
};

const EditDeleteProduct: React.FC<EditDeleteType> = ({
  trigger,
  setTrigger,
}) => {
  const [modal, setModal] = useState({ edit: false, delete: false });
  const [prodId, setProdId] = useState<number>();

  const dispatch = useDispatch<AppDispatch>();
  const { products, category } = useSelector((state: RootState) => state.auth);
  const [allProds, setAllProds] = useState(products);

  function findCategory(id: number) {
    const findCategory = category.find((c) => c.id === id);
    if (findCategory) {
      return findCategory.name;
    } else {
      return "No Category";
    }
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const filteredProducts = products.filter((p) =>
      p.name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setAllProds(filteredProducts);
  };

  const handleDelete = (id: number) => {
    setModal({ edit: false, delete: true });
    setProdId(id);
  };

  const handleEdit = (id: number) => {
    setModal({ edit: true, delete: false });
    setProdId(id);
  };

  useEffect(() => {
    getProducts(dispatch);

    setAllProds(products);
  }, [dispatch, trigger]);

  useEffect(() => {
    setAllProds(products);
  }, [products]);

  return (
    <div className="max-w-md">
      <div className="mb-4 flex-shrink-0">
        <input
          onChange={handleSearch}
          placeholder="Search Product"
          className="settings-input mt-4"
          aria-label="Search products"
          type="search"
          name="search"
        />
      </div>
      <div className="flex flex-col gap-2">
        {allProds.map((p) => (
          <div key={p.id} className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-darkGray/40 p-3 pl-4">
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="break-words font-semibold capitalize text-white">
                {p.name}
              </span>
              <span className="text-sm">${p.price.toFixed(2)}</span>
              <span className="capitalize">{findCategory(p.categoryId)}</span>
            </div>
            <div className="ml-auto flex shrink-0 gap-1 text-lg">
              <button
                onClick={() => handleEdit(p.id)}
                aria-label={`Edit ${p.name}`}
                className="flex h-11 w-11 items-center justify-center rounded-xl transition hover:bg-white/10 hover:text-white"
              >
                <FaRegEdit />
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                aria-label={`Delete ${p.name}`}
                className="flex h-11 w-11 items-center justify-center rounded-xl transition hover:bg-red-400/10 hover:text-red-400"
              >
                <FaTrashCan />
              </button>
            </div>
          </div>
        ))}
        {allProds.length === 0 && <p className="rounded-xl border border-dashed border-white/15 p-5 text-sm text-lightGray">No products found.</p>}
        <AnimatePresence>
          {modal.delete && (
            <DeleteProductModal
              setTrigger={setTrigger}
              trigger={trigger}
              setModal={setModal}
              id={prodId}
            />
          )}
          {modal.edit && (
            <EditProductModal
              setTrigger={setTrigger}
              trigger={trigger}
              setModal={setModal}
              id={prodId}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default EditDeleteProduct;
