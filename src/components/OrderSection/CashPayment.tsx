import { SiCashapp } from "react-icons/si";
import { resetCart } from "../../store/cartSlice";
import { useDispatch } from "react-redux";
import PaymentDialog from "./PaymentDialog";

type CashPaymentType = {
  setShowPaymentMethod: (bool: boolean) => void;
  total: number;
};

const CashPayment: React.FC<CashPaymentType> = ({
  setShowPaymentMethod,
  total,
}) => {
  const dispatch = useDispatch();

  return (
    <PaymentDialog title="Cash payment" onClose={() => setShowPaymentMethod(false)}>
      <div className="my-5 flex flex-col items-center gap-3">
        <SiCashapp aria-hidden="true" className="text-6xl text-darkGray" />
        <p className="text-sm text-gray">Total due</p>
        <p className="break-all text-3xl font-bold tracking-tight sm:text-4xl">${total.toFixed(2)}</p>
        <p className="text-sm text-gray">This is a simulation. Confirming clears the cart; no payment is processed or saved.</p>
      </div>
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

export default CashPayment;
