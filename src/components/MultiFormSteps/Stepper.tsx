import { useSelector } from "react-redux";
import { RootState } from "../../store/store";

const Stepper = () => {
  const { step } = useSelector((state: RootState) => state.auth);
  const localStep: number = Number(localStorage.getItem("step")) || step


  return (
    <ol className="flex w-full items-center justify-between gap-1 border-b border-black/5 bg-white px-3 py-5 text-xs font-medium text-gray-500 sm:gap-2 sm:px-6 sm:text-sm">
      <li
        className={`${localStep >= 1 && "text-black"
          } flex min-w-0 flex-1 items-center transition duration-500 after:mx-2 after:hidden after:h-px after:flex-1 after:bg-gray-200 after:content-[''] sm:after:block`}
      >
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <span
            className={`${localStep >= 1 && "bg-black"
              } flex h-7 w-7 shrink-0 select-none items-center justify-center rounded-full border border-indigo-200 text-xs text-gray-500 transition duration-500 sm:h-9 sm:w-9 ${localStep >= 1 ? "text-white" : ""}`}
          >
            1
          </span>{" "}
          Employee
        </div>
      </li>
      <li
        className={`${localStep >= 2 && "text-black"
          } flex min-w-0 flex-1 items-center transition duration-500 after:mx-2 after:hidden after:h-px after:flex-1 after:bg-gray-200 after:content-[''] sm:after:block`}
      >
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <span
            className={`${localStep >= 2 && "bg-black"
              } flex h-7 w-7 shrink-0 select-none items-center justify-center rounded-full border border-indigo-200 text-xs text-gray-500 transition duration-500 sm:h-9 sm:w-9 ${localStep >= 2 ? "text-white" : ""}`}
          >
            2
          </span>{" "}
          Products
        </div>
      </li>
      <li
        className={`${localStep >= 3 && "text-black"
          } transition duration-500 flex md:w-fit flex-shrink-0 items-center text-gray-600 `}
      >
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span
            className={`${localStep >= 3 && "bg-black"
              } flex h-7 w-7 shrink-0 select-none items-center justify-center rounded-full border border-indigo-200 text-xs text-gray-500 transition duration-500 sm:h-9 sm:w-9 ${localStep >= 3 ? "text-white" : ""}`}
          >
            3
          </span>{" "}
          Review
        </div>
      </li>
    </ol>
  );
};

export default Stepper;
