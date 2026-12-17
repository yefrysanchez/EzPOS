import { useDispatch, useSelector } from "react-redux";
import { localFetch as fetch } from "../../db/localApi";
import { RootState } from "../../store/store";
import { login } from "../../store/authSlice";

import { FormEvent, useState } from "react";
import AlertError from "../Alerts/AlertError";
import { AnimatePresence } from "framer-motion";
import Loading from "../Loading/Loading";

const ChangeTaxForm = () => {
  const { account } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const [tax, setTax] = useState(account?.taxPercentage);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setisLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const url = "";

  const handleTax = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSaved(false);
    if (tax !== undefined) {
      if (tax < 0) {
        return setError("Tax can NOT be less than 0");
      }
    }
    setisLoading(true);
    try {
      const res = await fetch(`${url}auth/updateacc/${account?.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          taxPercentage: tax,
          firstLogin: false,
        }),
      });
      if (!res.ok) {
        setisLoading(false);
        throw new Error("An error occured. Please try later.");
      }
      dispatch(login(await res.json()));
      setSaved(true);
    } catch (error) {
      console.error(error);
      setError(`${error}`);
    } finally {
      setisLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-4"><h3 className="text-xl font-bold text-white">Sales tax</h3><p className="mt-1 text-sm text-lightGray">Set the percentage applied to each order.</p></div>
      <AnimatePresence>{error && <AlertError error={error} />}</AnimatePresence>
      <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
        <div className="flex min-h-32 select-none flex-col justify-center rounded-2xl bg-darkGray p-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-lightGray">Current rate</span>
          <span className="mt-2 break-all text-4xl font-bold tracking-tight text-purple">{account?.taxPercentage ?? 0}%</span>
        </div>
        <form
          onSubmit={handleTax}
          className="flex w-full flex-col gap-2"
        >
          <input
            onChange={(e) => { setTax(e.target.value === "" ? undefined : Number(e.target.value)); setSaved(false); }}
            value={tax}
            step="0.01"
            min="0"
            required
            placeholder="Tax %"
            aria-label="Tax percentage"
            className="settings-input"
            type="number"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="settings-action w-full"
          >
            {isLoading ? <Loading /> : "Change"}
          </button>
        </form>
      </div>
      {saved && <p role="status" className="mt-3 text-sm text-green">Tax rate updated.</p>}
    </div>
  );
};

export default ChangeTaxForm;
