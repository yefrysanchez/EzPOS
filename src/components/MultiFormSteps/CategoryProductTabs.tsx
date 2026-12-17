import { useSelector } from "react-redux"
import { RootState } from "../../store/store"

type tabType = {
  tab: string,
  setTab: (tab: string) => void

}

const CategoryProductTabs: React.FC<tabType> = ({ tab, setTab }) => {

  const handleTab = () => {
    setTab("products")
  }

  const { category } = useSelector((state: RootState) => state.auth)

  return (
    <div className="flex mb-2 gap-1">
      <button onClick={() => setTab("category")} aria-pressed={tab === "category"} className={`flex min-h-12 flex-1 items-center justify-center rounded-xl px-3 py-2 font-semibold transition ${tab === "category" ? "bg-darkGray text-white" : "bg-lightGray/10 text-black hover:bg-lightGray/20"}`} type="button">Category</button>
      <button disabled={category.length < 1} onClick={handleTab} aria-pressed={tab === "products"} className={`flex min-h-12 flex-1 items-center justify-center rounded-xl px-3 py-2 font-semibold transition disabled:opacity-50 ${tab === "products" ? "bg-darkGray text-white" : "bg-lightGray/10 text-black hover:bg-lightGray/20"}`} type="button">Products</button>
    </div>
  )
}

export default CategoryProductTabs