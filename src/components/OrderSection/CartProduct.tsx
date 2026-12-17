import { MdDeleteForever } from "react-icons/md";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store/store";
import { deleteItem } from "../../store/cartSlice";
import { motion } from "framer-motion";
import { OrderSlice } from "../../animations/animations";

type CardProductType = {
  product: string;
  price: number;
  quantity: number;
  indexList: number;
  id: number
};

const CartProduct: React.FC<CardProductType> = ({
  product,
  price,
  quantity,
  indexList,
  id
}) => {

  const dispatch: AppDispatch = useDispatch()

  const handleDelete = (id: number) => {
    dispatch(deleteItem(id))
  }

  return (
    <motion.div variants={OrderSlice} initial="initial" animate="enter" exit="exit" className="flex w-full items-center gap-3 rounded-xl bg-darkGray p-3">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full bg-white text-sm font-bold text-black">
          {indexList}
        </span>
        <span className="min-w-0 truncate text-sm font-semibold capitalize">
          {product}
        </span>
        <span className="shrink-0 text-sm text-lightGray">x{quantity}</span>
      </div>
      <div className="shrink-0">
        <span className="text-sm font-bold">
          ${(price * quantity).toFixed(2)}
        </span>
      </div>
      <button onClick={() => handleDelete(id)} type="button" aria-label={`Remove ${product} from cart`} className="rounded-lg p-2 text-xl text-red-400 transition hover:bg-red-400/10">
        <MdDeleteForever />
      </button>
    </motion.div>
  );
};

export default CartProduct;
