import {Outlet, useNavigate} from "react-router";
import {PlusIcon} from "lucide-react";
import Navbar from "./Navbar";

const Layout = () => {
  const navigate = useNavigate();
 
  return (
    <section className="min-h-screen text-white bg-gray-950">
      <div className="max-w-md mx-auto bg-gray-900 px-4 py-6 shadow-xl min-h-screen">
       {/* Navbar */}
       <Navbar/>
        {/* Pages*/}
        <main>
          <Outlet />
        </main>

        {/* Add Goal */}
        <button
          onClick={() => navigate("/create")}
          className="fixed bottom-6 right-6 w-12 h-12 bg-gray-600 hover:bg-gray-700 text-white text-2xl rounded-full flex items-center justify-center shadow-lg active:scale-95 transition"
        >
          <PlusIcon />
        </button>
      </div>
    </section>
  );
};

export default Layout;
