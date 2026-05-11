import {useEffect, useState} from "react";
import {getGoals, updateGoalStatus, deleteGoal} from "../services/api.js";
import {toast} from "react-toastify";
import {useNavigate} from "react-router";
import {Trash2} from "lucide-react";

const Dashboard = () => {
  const [goals, setGoals] = useState([]); //goal
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleStatus = async (goalId, newStatus) => {
    //takes goal id and status as arguments
    try {
      const res = await updateGoalStatus(goalId, newStatus); // axios handles status update, calls updateGoalStatus which sends patch req to the server
      setGoals((prev) => prev.map((g) => (g._id === goalId ? res.data : g))); //then update goals with updated status
    } catch (err) {
      console.error("Failed to update status", err);
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this goal?")) return;
    try {
      await deleteGoal(id);
      toast.success("Goal deleted");
      fetchGoals(); // refresh list
    } catch {
      toast.error("Failed to delete");
    }
  };

  const fetchGoals = async () => {
    setIsLoading(true);
    try {
      const res = await getGoals();
      setGoals(res.data);
    } catch (error) {
      console.log(error);
      toast.error("failed to fetch Goals");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const activeCount = goals.filter((g) => g.status === "active").length;

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 gap-5 mb-6">
        <div className="bg-gray-800 rounded-xl p-4">
          <p className="text-3xl font-bold">{goals.length}</p>
          <p className="text-gray-400 text-sm">Total Goals</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-4">
          <p className="text-3xl font-bold">{activeCount}</p>
          <p className="text-gray-400 text-sm">In Progress</p>
        </div>
      </div>

      {/* Next Goal */}
      <div
        onClick={() => navigate("/next")}
        className="bg-purple-900 border border-purple-600 rounded-xl p-4 mb-6 cursor-pointer hover:bg-purple-800"
      >
        <p className="text-lg font-semibold text-center">
          ⚡ What should I work on next?
        </p>
        <p className="text-gray-400 text-sm text-center">
          Get your highest priority goal right now
        </p>
      </div>

      {/* Goals */}
      <p className="text-gray-400 text-lg uppercase tracking-wider mb-3">
        Your Goals
      </p>

      {isLoading ? (
        <p className="text-gray-400 text-center mt-10">Loading goals...</p>
      ) : goals.length === 0 ? (
        <p className="text-gray-400 text-center mt-10">
          No goals yet. Create one!
        </p>
      ) : (
        goals.map((goal) => (
          <div
            className="group bg-gray-800 rounded-xl p-4 flex items-center gap-3 mb-6 hover:bg-gray-600 cursor-pointer"
            onClick={() => navigate(`/goal/${goal._id}/edit`)}
            key={goal._id}
          >
            <div className="bg-purple-500 rounded-full h-2 w-2 shrink-0"></div>
            <div className="flex-1">
              <p className="font-medium">{goal.title}</p>
              <p className="text-gray-400 text-sm">{goal.estimatedTime} min</p>
            </div>
            <div
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="mt-2"
            >
              <select
                value={goal.status}
                onChange={(e) => {
                  handleStatus(goal._id, e.target.value);
                }}
                className={`text-xs px-4 py-1 rounded-full ${goal.status == "active" ? "bg-purple-800" : goal.status == "done" ? "bg-green-600" : "bg-red-500"}  text-purple-200
             focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer`}
              >
                <option className="bg-purple-800" value="active">
                  Active
                </option>
                <option className="bg-green-600" value="done">
                  Done
                </option>
                <option className="bg-red-500" value="skipped">
                  Skipped
                </option>
              </select>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(goal._id);
              }}
              className="opacity-0 group-hover:opacity-100 transition-all duration-200 p-1.5 rounded-md text-zinc-500 hover:text-red-400 hover:bg-red-500/10 hover:scale-110 active:scale-95"
              title="Delete goal"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Dashboard;
