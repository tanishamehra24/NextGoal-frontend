import {useState} from "react";
import {Link, useNavigate} from "react-router";
import {register} from "../services/api";
import {toast} from "react-toastify";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await register({name, email, password});
      toast.success("Account Created Successfully!");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className=" min-h-screen max-w-full px-6 py-12 bg-gray-700 flex items-center justify-center">
      <div className="max-w-7xl text-white bg-gray-600 rounded-lg p-4">
        <h2 className="text-2xl  font-semibold text-center">NextGoal</h2>
        <p className="text-lg text-gray-200 text-center mb-4">
          Create Account to start your next goal
        </p>
        <form onSubmit={handleRegister} className="space-y-5">
          <input
            type="name"
            placeholder="Name"
            required
            onChange={(e) => setName(e.target.value)}
            className="w-full px-2 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
          />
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
            {isLoading ? "Creating Account" : "Create Account"}
          </button>
        </form>
        <Link className=" block w-full text-center bg-white text-gray-900 py-2.5 rounded-lg font-medium hover:bg-gray-700 active:scale-95 transition my-4"
        to={'/login'}>
          Sign In
        </Link>
      </div>
    </section>
  );
};

export default Register;
