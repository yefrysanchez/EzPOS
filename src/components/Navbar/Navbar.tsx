import { useEffect, useState } from "react";
import { HiMenuAlt2 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { clockin, clockout } from "../../store/authSlice";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";

const Navbar = () => {
  const links = ["menu", "dashboard", "settings"];

  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { clockedEmployee } = useSelector((state: RootState) => state.auth);
  // Check local storage for account data on component mount
  useEffect(() => {
    const storedClockedEmployee = localStorage.getItem("clocked");
    if (storedClockedEmployee) {
      const clockedEmployeeData = JSON.parse(storedClockedEmployee);
      dispatch(clockin(clockedEmployeeData));
    }
  }, [dispatch]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <nav className="relative z-30 flex h-16 w-full shrink-0 items-center border-b border-white/5 px-4 lg:h-full lg:w-56 lg:border-b-0 lg:border-r lg:px-0">
      <button type="button" onClick={() => setIsOpen(true)} aria-label="Open navigation" aria-expanded={isOpen} className="flex h-11 w-11 items-center justify-center rounded-xl text-3xl text-white transition hover:bg-darkGray lg:hidden">
        <HiMenuAlt2 />
      </button>
      <span className="ml-2 text-xl font-bold tracking-tight text-white lg:hidden">Ez<span className="text-purple">POS</span></span>
      <div
        className={`${isOpen ? "fixed" : "hidden"
          } left-0 top-0 z-50 h-dvh w-[min(85vw,300px)] overflow-y-auto border-r border-white/10 bg-black shadow-2xl lg:static lg:block lg:h-full lg:w-full lg:border-0 lg:shadow-none`}
      >
        <div className="mb-6 flex items-center justify-between p-5 text-white lg:px-5 lg:py-7">
          <div className="text-3xl font-bold tracking-tighter">
            <h1>Ez<span className="text-purple">POS</span></h1>
          </div>
          <button type="button" onClick={() => setIsOpen(false)} aria-label="Close navigation" className="rounded-lg p-1 text-4xl lg:hidden">
            <IoClose />
          </button>
        </div>
        <ul className="grid gap-2 px-4 text-base font-semibold">
          {links.map((link) => (
            <NavLink
              to={`/${link}`}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `${isActive ? "bg-darkGray text-white" : ""
                } hover:bg-darkGray hover:text-white capitalize duration-200 px-4 py-3 rounded-xl w-full ${!clockedEmployee?.isAdmin &&
                (link === "dashboard" || link === "settings") &&
                "hidden"
                }`
              }
              key={link}
            >
              <li>{link}</li>
            </NavLink>
          ))}

          <li>
            <button type="button" onClick={() => {
              dispatch(clockout());
              navigate("/clockin");
            }}
              className="mt-4 w-full rounded-xl border border-red-400/40 px-4 py-3 text-left text-red-400 transition hover:bg-red-500/10">
              Clock Out
            </button>
          </li>
        </ul>
      </div>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        ></div>
      )}
    </nav>
  );
};

export default Navbar;
