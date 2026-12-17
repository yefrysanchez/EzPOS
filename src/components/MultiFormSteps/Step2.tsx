import { useState } from "react";
import AlertError from "../Alerts/AlertError";
import { motion } from "framer-motion";
import { fadeUp } from "../../animations/animations";
import CategoryProductTabs from "./CategoryProductTabs";
import AddCategoryForm from "./AddCategoryForm";
import AddProductMultiForm from "./AddProductMultiForm";
import { useDispatch } from "react-redux";
import { backStep, nextStep } from "../../store/authSlice";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { TiInfoOutline } from "react-icons/ti";



const Step2 = () => {

  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState("category");



  const dispatch = useDispatch()
  const { category, products } = useSelector((state: RootState) => state.auth)

  const goBack = () => {
    dispatch(backStep())
  };

  const handleNext = () => {
    setError(null);
    dispatch(nextStep())
  };

  const tabs = (tab: string) => {
    switch (tab) {
      case "category":
        return <AddCategoryForm />;
      case "products":
        return <AddProductMultiForm />;

      default:
        return null;
    }
  };
  return (
    <motion.div
      variants={fadeUp}
      initial="initial"
      animate="enter"
      exit="exit"
      className="flex flex-col text-center text-black mb-4 rounded-lg max-w-md w-full h-full px-4"
    >
      <CategoryProductTabs tab={tab} setTab={setTab} />
      {error && <AlertError error={error} />}
      <div className="my-4 flex items-start gap-2 rounded-xl bg-blue/30 p-3 text-left text-sm text-darkGray"><TiInfoOutline className="mt-0.5 shrink-0 text-xl" aria-hidden="true" /><span>Add at least one category and one product to continue.</span></div>
      {tabs(tab)}
      <div className=" flex justify-between mt-auto">
        <button
          onClick={goBack}
          type="button"
          className="min-h-12 rounded-xl bg-lightGray/20 px-5 py-3 font-bold text-black transition hover:bg-lightGray/30"
        >
          Go back
        </button>
        <button
          onClick={handleNext}
          disabled={category.length < 1 || products.length < 1}
          className="min-h-12 rounded-xl bg-black px-6 py-3 font-bold text-white transition hover:bg-darkGray disabled:opacity-50"
          type="button"
        >
          Next
        </button>
      </div>
    </motion.div>
  );
};

export default Step2;
