import { motion } from "framer-motion";
import { localFetch as fetch } from "../../db/localApi";
import { fadeUp } from "../../animations/animations";
import { FormEvent, useState } from "react";
import AlertError from "../Alerts/AlertError";
import Loading from "../Loading/Loading";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../store/authSlice";

type FuncProp = {
  setIsRegistered: (isRegistered: boolean) => void;
};

const Register: React.FC<FuncProp> = ({ setIsRegistered }) => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const url = "auth/register";
  const navigate = useNavigate();
  // Redux /////////
  const dispatch = useDispatch();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: `${first} ${second}`,
          email,
          password,
        }),
      });

      if (!res.ok) {
        setIsLoading(false);
        const errorData = await res.json()
        setError(errorData.msg)
        return
      }
      const data = await res.json();
      dispatch(login(data));
      setError(null);
      setIsLoading(false);

      navigate("/newUser");
    } catch (error) {
      setIsLoading(false);
      console.error(error);
    }
  };
  return (
    <motion.section
      variants={fadeUp}
      animate="enter"
      initial="initial"
      className="my-auto w-full max-w-lg shrink-0 rounded-3xl bg-white p-6 text-black shadow-2xl shadow-black/10 sm:p-10"
    >
      <form onSubmit={handleSubmit} className="text-center mb-4">
        <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-gray">EzPOS</p>
        <h1 className="mb-3 text-center text-3xl font-bold tracking-tight sm:text-4xl">Create your account</h1>
        <h2 className="mb-8 text-gray-700">Please complete all fields</h2>
        {error && <AlertError error={error} />}

        <div className="mb-4 grid gap-4 sm:grid-cols-2 sm:gap-2">
          <input
            onChange={(e) => setFirst(e.target.value)}
            value={first}
            className="form-input"
            placeholder="First Name"
            required
            type="text"
          />
          <input
            onChange={(e) => setSecond(e.target.value)}
            value={second}
            className="form-input"
            placeholder="Last Name"
            required
            type="text"
          />
        </div>

        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          className="form-input mb-4"
          placeholder="Email"
          required
          type="email"
        />

        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          className="form-input mb-5"
          placeholder="Password"
          required
          type="password"
        />

        <button
          className="h-14 w-full rounded-xl bg-black p-4 text-base font-bold text-white transition hover:bg-darkGray active:scale-[0.98] disabled:opacity-60"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? <Loading /> : "Register"}
        </button>
      </form>
      <div>
        <h2 className="text-center font-bold">
          Already a member?{" "}
          <button type="button"
            onClick={() => setIsRegistered(true)}
            className="text-violet-700 hover:underline"
          >
            Login!
          </button>
        </h2>
      </div>
    </motion.section>
  );
};

export default Register;
