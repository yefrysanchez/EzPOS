import { useEffect, useState } from "react";
import SettingsBtn from "../../components/SettingsComponents/SettingsBtn";
import { FaUserGroup } from "react-icons/fa6";
import { PiSealPercentFill } from "react-icons/pi";
import AddProductBtn from "../../components/SettingsComponents/AddProductBtn";
import ChangeTaxForm from "../../components/SettingsComponents/ChangeTaxBtn";
import EmployeeSection from "../../components/SettingsComponents/EmployeeSection";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { EmployeeType } from "../../types/types";
import { clockin } from "../../store/authSlice";
import { TbCategoryPlus } from "react-icons/tb";
import { AiOutlineProduct } from "react-icons/ai";
import AddCategoriesBtn from "../../components/SettingsComponents/AddCategoriesBtn";
import { getCategory, getProducts } from "../../utils/apiFunctions";

const SettingPage = () => {
  const [activeTab, setActiveTab] = useState<string>("Categories");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const tabs = () => {
    switch (activeTab) {
      case "Categories":
        return <AddCategoriesBtn />;
      case "Products":
        return <AddProductBtn />;
      case "Employee":
        return <EmployeeSection />;
      case "Tax":
        return <ChangeTaxForm />;
      default:
        return "";
    }
  };

  useEffect(() => {
    // for protected route purpose
    const storedClockedEmployee = localStorage.getItem("clocked");
    if (storedClockedEmployee) {
      const clockedEmployeeData: EmployeeType = JSON.parse(
        storedClockedEmployee
      );
      dispatch(clockin(clockedEmployeeData));
    } else {
      navigate("/clockin");
    }
  }, [dispatch, navigate]);

  useEffect(() => {
    getCategory(dispatch);
    getProducts(dispatch);
  }, [dispatch]);

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-black px-4 pb-8 pt-2 sm:px-6 lg:py-7">
      <div className="mb-6">
        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple">Manage your business</p>
        <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">
          Settings
        </h2>
        <p className="mt-2 text-sm text-lightGray">Make your point of sale your own.</p>
      </div>
      <div className="mb-6 flex shrink-0 gap-2 overflow-x-auto pb-2 hide-scrollbar-webkit hide-scrollbar-firefox sm:gap-3">
        <SettingsBtn
          setActiveTab={setActiveTab}
          activeTab={activeTab}
          settingTab="Categories"
          icon={TbCategoryPlus}
        />
        <SettingsBtn
          setActiveTab={setActiveTab}
          activeTab={activeTab}
          settingTab="Products"
          icon={AiOutlineProduct}
        />
        <SettingsBtn
          setActiveTab={setActiveTab}
          activeTab={activeTab}
          settingTab="Employee"
          icon={FaUserGroup}
        />
        <SettingsBtn
          setActiveTab={setActiveTab}
          activeTab={activeTab}
          settingTab="Tax"
          icon={PiSealPercentFill}
        />
      </div>
      <div className="min-w-0">{tabs()}</div>
    </section>
  );
};

export default SettingPage;