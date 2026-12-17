import { useState } from "react";
import { FaArrowRight, FaCartShopping } from "react-icons/fa6";
import CartProduct from "./CartProduct";
import PaymentSect from "./PaymentSect";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { BsCartX } from "react-icons/bs";
import { AnimatePresence, motion } from "framer-motion";
import { fade } from "../../animations/animations";

const OrderSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useSelector((state: RootState) => state.cart);

  return (
    <section className="shrink-0 text-white lg:h-full lg:w-[320px] xl:w-[360px]">
      <button
        onClick={() => setIsOpen(true)}
        aria-label={`Open order, ${cart.reduce((total, item) => total + item.qty, 0)} items`}
        aria-expanded={isOpen}
        className="absolute right-4 top-2.5 z-30 flex h-11 min-w-11 items-center justify-center gap-2 rounded-xl bg-darkGray px-3 text-lg transition hover:bg-white/20 lg:hidden"
      >
        <FaCartShopping />
        {cart.length > 0 && <span className="text-xs font-bold text-purple">{cart.reduce((total, item) => total + item.qty, 0)}</span>}
      </button>
      {isOpen && <button aria-label="Close order" onClick={() => setIsOpen(false)} className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden" />}
      <AnimatePresence>
        <motion.div
          variants={fade}
          initial="initial"
          animate="enter"
          exit="exit"
          className={`${isOpen ? "fixed" : "hidden lg:flex"
            } inset-y-0 right-0 z-50 flex w-full max-w-md flex-col overflow-y-auto border-l border-white/10 bg-black p-4 shadow-2xl sm:p-6 lg:static lg:h-full lg:w-full lg:max-w-none lg:shadow-none`}
        >
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple">Your cart</p>
              <h2 className="mt-1 text-xl font-bold text-white">Order details</h2>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close order"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-darkGray text-xl lg:hidden"
            >
              <FaArrowRight />
            </button>
          </div>
          {cart.length > 0 ? <>
            <div className="min-h-20 flex-1 space-y-2 overflow-y-auto pb-4 hide-scrollbar-webkit hide-scrollbar-firefox">
              <AnimatePresence>
                {cart.map((p, i: number) => (
                  <CartProduct
                    key={p.id}
                    id={p.id}
                    indexList={i + 1}
                    product={p.name}
                    price={p.price}
                    quantity={p.qty}
                  />
                ))}
              </AnimatePresence>
            </div>
            <PaymentSect />
          </> : <div className="flex min-h-0 flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-darkGray/40 p-6 text-center">
            <BsCartX className="mb-4 text-5xl text-purple" />
            <span className="font-semibold text-white">Your cart is empty</span>
            <span className="mt-2 max-w-48 text-sm text-lightGray">Add a few items from the menu to get started.</span>
          </div>}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default OrderSection;
