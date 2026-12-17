import AddProduct from "./AddProduct";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";


type ProductSectionType = {
  activeTab: number
}

const ProductSection: React.FC<ProductSectionType> = ({ activeTab }) => {

  const { products, category } = useSelector((state: RootState) => state.auth);
  const findCategory = category.find(c => c.id === activeTab);


  const categories = products.filter(product => product.categoryId === activeTab)

  return (
    <section className="mt-5 min-w-0 pb-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold capitalize text-white">{findCategory?.name ?? "Products"}</h3>
        <span className="text-xs text-lightGray">{categories.length} {categories.length === 1 ? "item" : "items"}</span>
      </div>
      {categories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 px-5 py-10 text-center text-sm text-lightGray">
          {activeTab ? "No products in this category yet." : "Select a category to see its products."}
        </div>
      ) : <div className="grid grid-cols-1 gap-3 min-[320px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {categories.map((p) => (
          <AddProduct
            key={p.id}
            price={Number(p.price)}
            id={p.id}
            name={p.name}
            category={findCategory ? findCategory.name : "Unavailable"}
          />
        ))}
      </div>}
    </section>
  );
};

export default ProductSection;
