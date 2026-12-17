import React from "react";
import { CiCreditCard1 } from "react-icons/ci";
import { LuSmartphoneNfc } from "react-icons/lu";
import PaymentDialog from "./PaymentDialog";

type CardPaymentType = {
  setShowPaymentMethod: (bool: boolean) => void;
  total: number;
};

const CardPayment: React.FC<CardPaymentType> = ({
  setShowPaymentMethod,
  total,
}) => {
  return (
    <PaymentDialog title="Card payment" onClose={() => setShowPaymentMethod(false)}>
      <p className="mt-4 text-sm text-gray">Total due</p>
      <p className="mt-1 break-all text-3xl font-bold tracking-tight">${total.toFixed(2)}</p>
      <div aria-hidden="true" className="flex items-center justify-center gap-3 py-6 text-6xl text-black sm:gap-4 sm:text-7xl">
        <div>
          <CiCreditCard1 />
        </div>
        <span className="text-lg">or</span>
        <div className="animate-pulse">
          <LuSmartphoneNfc />
        </div>
      </div>

      <p className="mb-5 text-sm text-gray">Card and NFC payments are not connected. No payment will be processed.</p>
      <div className="flex justify-center">
        <button
          onClick={() => setShowPaymentMethod(false)}
          className="min-h-12 w-full rounded-xl bg-black px-5 py-3 font-semibold text-white transition hover:bg-darkGray"
        >
          Cancel{" "}
        </button>
      </div>
    </PaymentDialog>
  );
};

export default CardPayment;
