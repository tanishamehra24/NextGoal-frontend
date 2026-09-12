import {useState} from "react";
import {Link, useNavigate} from "react-router";
import {toast} from "react-toastify";
import {login} from "../services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await login({email, password});
      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");
      toast.success("Signed In");
    } catch (error) {
      console.log(error);
      toast.error("Invalid Credentials");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className=" min-h-screen max-w-full px-6 py-12 bg-gray-700 flex items-center justify-center">
      <div className="max-w-7xl text-white bg-gray-600 rounded-lg p-4">
        <h2 className="text-2xl  font-semibold text-center">NextGoal</h2>
        <p className="text-lg text-gray-200 text-center mb-4">
          your next stop, always clear
        </p>
        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-2 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-2 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full bg-white text-gray-900 py-2.5 rounded-lg font-medium hover:bg-gray-700 active:scale-95 transition"
          >
            {isLoading ? "Signing In" : "Sign In"}
          </button> 
            <Link
              to={"/register"}
              className=" block w-full text-center bg-white text-gray-900 px-4 py-2.5 rounded-lg font-medium hover:bg-gray-700 active:scale-95 transition"
            >
              Create Account
            </Link>
        </form>
        <div className="my-2 px-2 text-center text-sm">
          <p>Demo Account</p>
          <p>Email: demo@nextgoal.com</p>
          <p>Password: d1234</p>
        </div>
      </div>
    </section>
  );
};

export default Login;
