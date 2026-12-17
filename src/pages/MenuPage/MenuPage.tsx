import { useEffect, useState } from "react";
import Category from "../../components/Category/Category";
import ProductSection from "../../components/ProductSection/ProductSection";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clockin } from "../../store/authSlice";
import { EmployeeType } from "../../types/types";
import { getCategory, getProducts } from "../../utils/apiFunctions";

const MenuPage = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const navigate = useNavigate();
  const dispatch = useDispatch();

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
    getProducts(dispatch)
  }, [dispatch]);

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-black px-4 pb-6 pt-2 sm:px-6 lg:py-7">
      <Category activeTab={activeTab} setActiveTab={setActiveTab} />
      <ProductSection activeTab={activeTab} />
    </div>
  );
};

export default MenuPage;
