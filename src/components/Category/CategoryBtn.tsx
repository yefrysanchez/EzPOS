import { useSelector } from "react-redux";
import { CategoryType } from "../../types/types";
import { RootState } from "../../store/store";

type CategoryBtnType = {

  category: CategoryType;
  activeTab: number | null;
  onSelect: () => void;
};

const CategoryBtn: React.FC<CategoryBtnType> = ({

  category,
  activeTab,
  onSelect,
}) => {

  const { products } = useSelector((state: RootState) => state.auth)

  const items = products.filter((item) => item.categoryId === category.id);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`${activeTab === category.id
        ? "bg-purple text-black shadow-lg shadow-purple/10"
        : "bg-darkGray text-white hover:bg-white/20"
        } flex h-24 w-32 flex-shrink-0 flex-col justify-end rounded-2xl p-4 transition duration-200 active:scale-95 sm:h-28 sm:w-36`}
      aria-pressed={activeTab === category.id}
    >

      <div className="flex flex-col text-start">
        <span className="line-clamp-2 break-words text-base font-bold capitalize leading-tight">{category.name}</span>
        <span
          className={`text-xs ${activeTab === category.id ? "text-gray" : "text-lightGray"
            } `}
        >
          {items.length} Items
        </span>
      </div>
    </button>
  );
};

export default CategoryBtn;
