import { useEffect, useState } from "react";
import { localFetch as fetch } from "../../db/localApi";
import ClockInComponent from "../../components/ClockInComponent/ClockInComponent";
import KeyPad from "../../components/KeyPad/KeyPad";
import { EmployeeType } from "../../types/types";
import { motion } from "framer-motion";
import { fadeUp } from "../../animations/animations";
import { RiLogoutBoxLine } from "react-icons/ri";
import Loading from "../../components/Loading/Loading";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { useDispatch } from "react-redux";
import { logout, setEmployees } from "../../store/authSlice";
import { useNavigate } from "react-router-dom";

const ClockIn = () => {
  const [isSelected, setIsSelected] = useState(false);
  const [user, setUser] = useState<EmployeeType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  // Redux ///////////////
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { employees } = useSelector((state: RootState) => state.auth);

  const url = "";

  const handleUser = (eUser: EmployeeType) => {
    setIsSelected(true);
    setUser(eUser);
  };

  const handleLogout = () => {
    setIsLoading(true);
    dispatch(logout());
    setIsLoading(false);
    navigate("/");
  };

  const getEmployees = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${url}employees`);
      if (!res.ok) {
        throw new Error(`Error ${res.status}: Unable to fetch employees.`);
      }
      const data = await res.json();
      dispatch(setEmployees(data));
    } catch (error) {
      console.error("Failed to fetch employees:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    localStorage.removeItem("clocked"); // for protected route purpose
    getEmployees();
  }, []);

  return (
    <div className="relative flex min-h-0 w-full flex-1 overflow-hidden">
      <div className="flex min-w-0 flex-1 flex-col items-center overflow-y-auto px-4 py-8 sm:px-8">
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="enter"
          className="my-auto w-full max-w-lg py-6"
        >
          <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-purple">EzPOS · Team access</p>
          <h1 className="mb-2 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Welcome Back!
          </h1>
          <p className="mb-8 text-center text-sm text-lightGray">Select your name to clock in.</p>
          <div className="flex max-h-[50dvh] flex-col gap-2 overflow-y-auto hide-scrollbar-webkit hide-scrollbar-firefox">
            <>
              {isLoading ? (
                <>
                  <Loading />
                </>
              ) : (
                employees.map((e: EmployeeType) => (
                  <button key={e.id} onClick={() => handleUser(e)} className="rounded-xl transition hover:brightness-125">
                    <ClockInComponent user={e} />
                  </button>
                ))
              )}
            </>
          </div>
        </motion.div>
        <button
          disabled={isLoading}
          onClick={handleLogout}
          className="flex h-12 w-full max-w-[300px] shrink-0 items-center justify-center gap-2 rounded-xl border border-red-400/40 text-red-400 transition hover:bg-red-500/10 active:bg-red-700 active:text-white"
          type="button"
        >
          <span>Logout</span>
          <span className="text-2xl">
            <RiLogoutBoxLine />
          </span>
        </button>
      </div>
      {isSelected && (
        <div className="absolute inset-0 z-40 lg:static lg:w-1/2 lg:shrink-0">
          <KeyPad user={user} setIsSelected={setIsSelected} />
        </div>
      )}
    </div>
  );
};

export default ClockIn;
