import { useNavigate } from "react-router-dom";
import MostSold from "../../components/Dashboards/MostSold";
import OrdersChart from "../../components/Dashboards/OrdersChart";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { EmployeeType } from "../../types/types";
import { clockin } from "../../store/authSlice";

const DashboardPage = () => {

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


  return (
    <section className="min-h-0 min-w-0 flex-1 overflow-y-auto bg-black px-4 pb-8 pt-2 text-white sm:px-6 lg:py-7">
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple">Overview</p>
        <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">Dashboard</h2>
        <p className="mt-2 text-sm text-lightGray">A snapshot of your business. Sample data shown.</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {orders.map((order) => (
          <div
            key={order.title}
            className="flex min-h-28 items-end rounded-2xl bg-darkGray p-4 sm:min-h-36 sm:p-5"
          >
            <div className="flex min-w-0 flex-col gap-2">
              <span className="text-xs font-medium text-lightGray sm:text-sm">{order.title}</span>
              <span className="break-words text-xl font-bold tracking-tight sm:text-2xl">
                {order.title === "Revenue" || order.title === "Tip amount"
                  ? `$${order.value} `
                  : order.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <div className="min-w-0">
          <MostSold />
        </div>
        <div className="min-w-0 rounded-2xl border border-white/10 bg-darkGray/30 p-4 sm:p-5 xl:col-span-2">
          <OrdersChart />
        </div>
      </div>
    </section>
  );
};

export default DashboardPage

const orders = [
  { title: "Revenue", value: 1200.56 },
  { title: "Orders", value: 198 },
  { title: "Tip amount", value: 186.72 },
  { title: "Products Sold", value: 227 },
];
