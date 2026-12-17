import { useEffect, useState } from "react";
import { IoIosClose } from "react-icons/io";
import { EmployeeType } from "../../types/types";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clockin } from "../../store/authSlice";

type KeyPadType = {
  setIsSelected: (s: boolean) => void;
  user: EmployeeType | null;
};

const KeyPad: React.FC<KeyPadType> = ({ setIsSelected, user }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch()

  const keys: (string | null)[] = [
    "1", "2", "3",
    "4", "5", "6",
    "7", "8", "9",
    null, "0", "DEL",
  ];
  const [PIN, setPIN] = useState<string[]>([]);
  const invalidPIN = PIN.length === 4 && PIN.join("") !== user?.pin;

  const handlePIN = (value: string | null) => {
    if (value === "DEL") {
      setPIN((prev) => prev.slice(0, -1));
      return;
    }
    if (PIN.length >= 4) return; // Prevent adding more than 4 digits
    if (value) {
      setPIN((prev) => [...prev, value]);
    }
  };

  useEffect(() => {
    const strPIN = PIN.join("");
    if (strPIN === user?.pin) {
      dispatch(clockin(user))
      navigate("/menu");
    }
  }, [PIN, user, navigate, dispatch]); // Added user and navigate to dependency array

  return (
    <div className="relative flex h-full flex-col items-center overflow-y-auto bg-darkGray px-4 py-16">
      <button type="button" aria-label="Close keypad"
        onClick={() => setIsSelected(false)}
        className="absolute right-4 top-4 rounded-lg text-5xl text-white"
      >
        <IoIosClose />
      </button>

      <div className="my-auto flex shrink-0 flex-col items-center gap-4">
        <div className="text-center">
          <p>Enter your PIN for:</p>
          <p className="text-white font-bold uppercase">{user?.name}</p>
        </div>
        <div className="flex gap-2">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className={`h-4 w-4 rounded-full ${PIN[index] ? "bg-white" : "bg-gray"} duration-300`}
            ></div>
          ))}
        </div>
        <p role="status" className={`min-h-5 text-center text-sm ${invalidPIN ? "text-red-300" : "text-lightGray"}`}>
          {invalidPIN ? "Incorrect PIN. Use DEL to try again." : "Enter your four-digit PIN."}
        </p>

        <div className="grid select-none grid-cols-3 gap-3 sm:gap-4">
          {keys.map((k, i) => (
            <button
              onClick={() => handlePIN(k)}
              value={k || ""}
              key={i}
              className={`${k === null ? "invisible" : "flex h-16 w-16 items-center justify-center rounded-xl bg-gray text-2xl text-white transition hover:bg-white/20 active:bg-purple active:text-black sm:h-20 sm:w-20"}`}
              disabled={k === null || (PIN.length >= 4 && k !== "DEL")}
              aria-label={k === "DEL" ? "Delete last digit" : k ? `Input ${k}` : undefined}
              aria-hidden={k === null}
            >
              {k}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeyPad;
