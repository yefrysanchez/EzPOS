import CategoryBtn from "./CategoryBtn";

import { RootState } from "../../store/store";

import { useSelector } from "react-redux";

type CategoryType = {
  setActiveTab: (tab: number) => void;
  activeTab: number;
};

const Category: React.FC<CategoryType> = ({ setActiveTab, activeTab }) => {
  const { category } = useSelector((state: RootState) => state.auth);

  return (
    <section>
      <div className="mb-5 tracking-tighter sm:mb-7">
        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple">Your point of sale</p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Menu</h2>
        <p className="mt-2 text-sm tracking-normal text-lightGray">Choose a category to start an order.</p>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar-webkit hide-scrollbar-firefox sm:gap-3">
        {category.map((c) => (
          <CategoryBtn key={c.id} activeTab={activeTab} category={c} onSelect={() => setActiveTab(c.id)} />
        ))}
      </div>
      {category.length === 0 && <p className="rounded-2xl border border-white/10 p-5 text-sm">No categories yet. Add one in settings.</p>}
    </section>
  );
};

export default Category;
