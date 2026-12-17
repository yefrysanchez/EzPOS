import { ChangeEvent, FormEvent, useState } from "react";
import { localFetch as fetch } from "../../db/localApi";
import Loading from "../Loading/Loading";
import AlertError from "../Alerts/AlertError";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import AlertSuccess from "../Alerts/AlertSuccess";

type TriggerType = {
  trigger: boolean;
  setTrigger: (bool: boolean) => void;
};

const AddEmployee: React.FC<TriggerType> = ({ trigger, setTrigger }) => {
  const { account } = useSelector((state: RootState) => state.auth);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [PIN, setPIN] = useState<string>("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const url = "";

  const handlePin = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const pinVal = e.target.value;
    if (/^\d{0,4}$/.test(pinVal)) setPIN(pinVal);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    if (PIN.length !== 4) {
      setError("PIN must contain 4 digits.");
      setIsLoading(false);
      return;
    }
    try {
      const res = await fetch(`${url}employees`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName,
          pin: PIN,
          isAdmin,
          accountId: account?.id,
        }),
      });
      if (!res.ok) {
        const details = await res.json();
        throw new Error(details.message || "Unable to add employee.");
      }
      setFirstName("");
      setLastName("");
      setPIN("");
      setIsAdmin(false);
      setTrigger(!trigger);
      setIsAdded(true);
    } catch (error) {
      console.error(error);
      setError(error instanceof Error ? error.message : "Unable to add employee.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      {isAdded ? (
        <div className="mt-4 max-w-md text-center">
          <AlertSuccess alert="Employee added successful." />
          <button
            onClick={() => setIsAdded(false)}
            className="w-full p-4 text-center bg-darkGray active:bg-gray rounded-xl text-white"
          >
            Add Another Employee
          </button> </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-5 flex w-full max-w-md flex-col gap-3 text-white"
        >
          {error && <AlertError error={error} />}
          <div className="mb-1"><h3 className="text-xl font-bold">Add employee</h3><p className="mt-1 text-sm text-lightGray">Create a profile and a four-digit PIN.</p></div>
          <input
            onChange={(e) => setFirstName(e.target.value)}
            value={firstName}
            name="First name"
            placeholder="First Name"
            className="settings-input"
            aria-label="First name"
            required
            type="text"
          />
          <input
            onChange={(e) => setLastName(e.target.value)}
            value={lastName}
            name="Last name"
            placeholder="Last Name"
            className="settings-input"
            aria-label="Last name"
            required
            type="text"
          />
          <input
            name="PIN"
            onChange={handlePin}
            value={PIN}
            placeholder="PIN"
            className="settings-input"
            aria-label="Employee PIN"
            required
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
          />
          <label className="flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 px-4 py-3 text-sm">
            <span>Administrator access</span>
            <input
              onChange={(e) => setIsAdmin(e.target.checked)}
              type="checkbox"
              checked={isAdmin}
              className="h-5 w-5 accent-purple"
            />
          </label>
          <div className="flex gap-2">
            <button
              disabled={isLoading}
              name="submit"
              type="submit"
              className="settings-action w-full"
            >
              {isLoading ? <Loading /> : "Add Employee"}
            </button>
          </div>
        </form>
      )}
    </>
  );
};

export default AddEmployee;
