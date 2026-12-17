import { useState } from "react";
import AddProductForm from "./AddProductForm";
import EditDeleteProduct from "./EditDeleteProduct";

const AddProductBtn = () => {
  const [activeTab, setActiveTab] = useState<string>("Add");
  const [trigger, setTrigger] = useState(false);

  const tabs = (activeTab: string) => {
    switch (activeTab) {
      case "Add":
        return <AddProductForm trigger={trigger} setTrigger={setTrigger} />;
      case "Edit":
        return <EditDeleteProduct trigger={trigger} setTrigger={setTrigger} />;
      default:
        return "";
    }
  };

  return (
    <div className="flex flex-col">
      <div className="flex h-12 w-full max-w-md overflow-hidden rounded-xl border border-white/20 text-sm font-bold sm:text-base">
        <button
          onClick={() => setActiveTab("Add")}
          className={`${activeTab === "Add" && "bg-darkGray text-white"
            } border-r  w-1/2 duration-200`}
        >
          Add Product
        </button>
        <button
          onClick={() => setActiveTab("Edit")}
          className={`${activeTab === "Edit" && "bg-darkGray text-white"
            } border-l  w-1/2 duration-200`}
        >
          Edit/Delete
        </button>
      </div>
      <div className="overflow-hidden">{tabs(activeTab)}</div>
    </div>
  );
};

export default AddProductBtn;
