import {useNavigate} from "react-router";
import {LogOut} from "lucide-react";
import {useEffect, useState, useRef} from "react";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center justify-between mb-6">
      <p className="text-2xl font-semibold">What's Next?</p>

      <div className="relative" ref={menuRef}>
        {/* User Avatar */}
        <button
          onClick={() => setShowMenu((prev) => !prev)}
          className="bg-blue-300 text-blue-900 text-sm font-medium px-3 py-2 rounded-full hover:bg-blue-400 transition-colors cursor-pointer"
        >
          AK
        </button>

        {/* Dropdown */}
        {showMenu && (
          <div className="absolute right-0 mt-2 w-40 bg-zinc-900 border border-zinc-800 rounded-lg shadow-lg p-1">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
            >
              <LogOut size={14} />
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
