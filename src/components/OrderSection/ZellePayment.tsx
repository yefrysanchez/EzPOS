import { useDispatch } from "react-redux";
import { resetCart } from "../../store/cartSlice";
import { CiBarcode } from "react-icons/ci";
import PaymentDialog from "./PaymentDialog";

type ZellePaymentType = {
  setShowPaymentMethod: (bool: boolean) => void;
};

const ZellePayment: React.FC<ZellePaymentType> = ({ setShowPaymentMethod }) => {
  const dispatch = useDispatch();

  return (
    <PaymentDialog title="Zelle payment" onClose={() => setShowPaymentMethod(false)}>
      <CiBarcode aria-hidden="true" className="mx-auto my-6 text-7xl text-violet-700" />
      <p className="mb-5 text-sm text-gray">This is a simulation. No payment is processed or saved; completing it only clears the cart.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setShowPaymentMethod(false)}
          className="min-h-12 flex-1 rounded-xl bg-lightGray/20 px-5 py-3 font-semibold text-black transition hover:bg-lightGray/30"
        >
          Cancel{" "}
        </button>
        <button
          onClick={() => { setShowPaymentMethod(false); dispatch(resetCart()); }}
          className="min-h-12 flex-1 rounded-xl bg-black px-5 py-3 font-semibold text-white transition hover:bg-darkGray"
        >
          Complete simulation
        </button>
      </div>
    </PaymentDialog>
  );
};

export default ZellePayment;
