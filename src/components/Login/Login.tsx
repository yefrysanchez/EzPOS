import { motion } from "framer-motion";
import { localFetch as fetch } from "../../db/localApi";
import { CiUser, CiLock } from "react-icons/ci";
import { fadeUp } from "../../animations/animations";
import { FormEvent, useState } from "react";
import AlertError from "../Alerts/AlertError";
import Loading from "../Loading/Loading";
import { useDispatch } from "react-redux";
import { login } from "../../store/authSlice";
import { useNavigate } from "react-router-dom";

type FuncProp = {
  setIsRegistered: (isRegistered: boolean) => void;
};

const Login: React.FC<FuncProp> = ({ setIsRegistered }) => {
  const backend = "";
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      // Basic validation
      if (!email || !password) {
        throw new Error("Please fill in all fields.");
      }

      const res = await fetch(`${backend}auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        setError(errorData.msg)
        return
      }

      const data = await res.json();
      dispatch(login(data));

      navigate("/clockin"); // Ensure navigation is after a successful login
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
      setError(errorMessage);
    } finally {
      setIsLoading(false); // Ensure loading state is reset
    }
  };

  return (
    <motion.section
      variants={fadeUp}
      animate="enter"
      initial="initial"
      className="my-auto w-full max-w-md shrink-0 rounded-3xl bg-white p-6 text-black shadow-2xl shadow-black/10 sm:p-10"
    >
      <form onSubmit={handleSubmit} className="text-center mb-4">
        <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-gray">EzPOS</p>
        <h1 className="mb-3 text-center text-3xl font-bold tracking-tight sm:text-4xl">Welcome back</h1>
        <h2 className="mb-8 text-gray-700">
          Please enter your Email and Password
        </h2>
        {error && <AlertError error={error} />}

        <div className="mb-4 relative">
          <input
            onChange={(e) => setEmail(e.target.value)}
            className="form-input pr-14"
            placeholder="Email"
            aria-label="Email"
            autoComplete="email"
            required
            type="email"
            value={email}
          />
          <div aria-hidden="true" className="pointer-events-none absolute top-3 right-2 text-3xl text-gray-400">
            <CiUser />
          </div>
        </div>
        <div className="mb-5 relative">
          <input
            onChange={(e) => setPassword(e.target.value)}
            className="form-input pr-14"
            placeholder="Password"
            aria-label="Password"
            autoComplete="current-password"
            required
            type="password"
            value={password}
          />
          <div aria-hidden="true" className="pointer-events-none absolute top-3 right-2 text-3xl text-gray-400">
            <CiLock />
          </div>
        </div>

        <button
          disabled={isLoading}
          className="h-14 w-full rounded-xl bg-black p-4 text-base font-bold text-white transition hover:bg-darkGray active:scale-[0.98] disabled:opacity-60"
          type="submit"
        >
          {isLoading ? <Loading /> : "Login"}
        </button>
      </form>
      <div>
        <h2 className="text-center font-bold">
          Not a member yet?{" "}
          <button type="button"
            onClick={() => setIsRegistered(false)}
            className="text-violet-700 hover:underline"
          >
            Register!
          </button>
        </h2>
      </div>
    </motion.section>
  );
};

export default Login;
