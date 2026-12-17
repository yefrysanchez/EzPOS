import { CiSquareMinus, CiSquarePlus } from "react-icons/ci";
import { useDispatch } from "react-redux";
import { addQty, addToCart, subQty } from "../../store/cartSlice";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";

type AddProductType = {
  id: number;
  name: string;
  price: number;
  category: string;
};

const AddProduct: React.FC<AddProductType> = ({
  id,
  name,
  price,
  category,
}) => {



  /// Redux State//////
  const dispatch = useDispatch();
  const { cart } = useSelector((state: RootState) => state.cart);
  /////////////

  const itemIsinCart = cart.find(item => item.id === id)
  const itemQty = itemIsinCart?.qty || 0 // if qty is undefined will return 0

  const handleAddBtn = (id: number, name: string, price: number) => {
    const item = {
      id,
      name,
      price,
      qty: 1,
      category
    };
    dispatch(addToCart(item));

  };

  const handleAddQty = (id: number) => {
    dispatch(addQty(id));
  };

  const handleSubQty = (id: number) => {
    dispatch(subQty(id));
  };

  return (
    <div
      className={`${itemQty === 0 && !itemIsinCart ? "bg-darkGray" : "bg-purple"} ${itemQty === 0 && !itemIsinCart ? "text-white" : "text-black"
        } flex min-h-40 min-w-0 select-none flex-col rounded-2xl p-4 transition duration-200`}
    >
      <div className={`truncate text-xs capitalize ${itemQty === 0 ? "text-lightGray" : "text-gray"}`}>
        <span>{category}</span>
      </div>
      <div className="flex flex-col text-start ">
        <span className="truncate text-base font-bold capitalize">
          {name}
        </span>
        <span
          className={`${itemQty === 0 ? "text-lightGray" : "text-gray"} text-xs `}
        >
          ${price.toFixed(2)}
        </span>
      </div>
      {itemQty > 0 ? (
        <div className="flex justify-between items-center mt-auto gap-1 w-full">
          <button aria-label={`Remove one ${name}`} className="rounded-lg text-4xl" onClick={() => handleSubQty(id)}>
            <CiSquareMinus />
          </button>
          <span>{itemQty}</span>
          <button aria-label={`Add one ${name}`} className="rounded-lg text-4xl" onClick={() => handleAddQty(id)}>
            <CiSquarePlus className="" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => handleAddBtn(id, name, price)}
          className="mt-auto min-h-10 rounded-xl bg-white py-2 text-sm font-semibold text-black transition hover:bg-purple active:scale-95"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default AddProduct;
