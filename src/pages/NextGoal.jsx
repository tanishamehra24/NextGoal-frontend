import {useState, useEffect} from "react";
import {getGoals, getNextGoal, updateGoalStatus} from "../services/api";
import {toast} from "react-toastify";
import {useNavigate} from "react-router";

const NextGoal = () => {
  const [nextGoal, setNextGoal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [upNext, setUpNext] = useState([]);
  const navigate = useNavigate();

  const fetchGoals = async () => {
    try {
      setLoading(true);
      const nextRes = await getNextGoal();
      const allRes = await getGoals();

      const activeGoals = allRes.data.filter((g) => g.status === "active");
      const remaining = activeGoals
        .filter((g) => g._id !== nextRes.data._id)
        .slice(0, 2);

      setNextGoal(nextRes.data);
      setUpNext(remaining);
    } catch (error) {
      console.log("fetchGoals error:", error);
      setNextGoal(null);
      setUpNext([]);
      toast.error("Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleSkip = async () => {
    try {
      await updateGoalStatus(nextGoal._id, "skipped");
      toast.success("Goal skipped!");
      await fetchGoals();
    } catch (error) {
      console.log(error.message);
      toast.error("Failed to update");
    }
  };

  const handleDone = async () => {
    try {
      await updateGoalStatus(nextGoal._id, "done");
      await fetchGoals();
      toast.success("Goal done!");
    } catch (error) {
      console.log("handleDone error:", error.response);
      toast.error("Failed to update");
    }
  };

  const daysLeft = (deadline) => {
    const diff = new Date(deadline) - new Date();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days < 0) return "Overdue";
    if (days === 0) return "Due today";
    return `${days} days left`;
  };

  if (loading)
    return <p className="text-gray-400 text-center mt-10">Loading...</p>;

  if (!nextGoal)
    return (
      <div className="text-center mt-20">
        <p className="text-2xl">🎉 All done!</p>
        <p className="text-gray-400 mt-2">No active goals remaining</p>
      </div>
    );

  const deadlineWidth = Math.min((nextGoal.score / 50) * 100, 100);
  const priorityWidth = Math.min((nextGoal.priority / 5) * 100, 100);
  const energyWidth =
    nextGoal.energyRequired === "high"
      ? 100
      : nextGoal.energyRequired === "medium"
        ? 50
        : 25;

  return (
    <div>
      <div>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
        >
          ← Back to Dashboard
        </button>
      </div>

      <div className="max-w-6xl bg-purple-600 rounded-lg p-4 mx-auto my-2">
        <h3 className="text-sm uppercase tracking-wide text-gray-300">
          Your Next Focus
        </h3>
        <h3 className="text-xl text-white font-semibold">{nextGoal.title}</h3>
        <div className="grid grid-cols-3 gap-5 my-4 text-sm">
          <div className="bg-purple-400 rounded-full text-center py-1">
            {daysLeft(nextGoal.deadline)}
          </div>
          <div className="bg-purple-400 rounded-full text-center py-1">
            {nextGoal.estimatedTime} min
          </div>
          <div className="bg-purple-200 text-purple-950 rounded-full text-center py-1">
            {nextGoal.energyRequired} Energy
          </div>
        </div>
        <hr className="bg-purple-400" />
        <h3 className="text-sm uppercase font-semibold tracking-wide text-gray-300 my-4">
          Why This Goal?
        </h3>
        <div className="flex items-center gap-3 my-2">
          <p className="w-20 text-sm text-purple-300">Deadline</p>
          <div className="flex-1 bg-purple-700 rounded-full h-2">
            <div
              className="bg-purple-300 rounded-full h-2 transition-all duration-500"
              style={{width: `${deadlineWidth}%`}}
            />
          </div>
          <p className="w-8 text-sm text-right">
            +{Math.min(nextGoal.score, 50)}
          </p>
        </div>
        <div className="flex items-center gap-3 my-2">
          <p className="w-20 text-sm text-purple-300">Priority</p>
          <div className="flex-1 bg-purple-700 rounded-full h-2">
            <div
              className="bg-purple-300 rounded-full h-2 transition-all duration-500"
              style={{width: `${priorityWidth}%`}}
            />
          </div>
          <p className="w-8 text-sm text-right">+{nextGoal.priority * 5}</p>
        </div>
        <div className="flex items-center gap-3 my-2">
          <p className="w-20 text-sm text-purple-300">Energy</p>
          <div className="flex-1 bg-purple-700 rounded-full h-2">
            <div
              className="bg-purple-300 rounded-full h-2 transition-all duration-500"
              style={{width: `${energyWidth}%`}}
            />
          </div>
          <p className="w-8 text-sm text-right">+10</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <button
          className="px-4 py-2 my-4 border-2 border-gray-300 rounded-lg active:scale-95 transition-transform"
          disabled={loading}
          onClick={handleSkip}
        >
          Skip for Now
        </button>
        <button
          className="px-4 py-2 my-4 border-2 border-gray-300 rounded-lg active:scale-95 transition-transform"
          onClick={handleDone}
          disabled={loading}
        >
          Mark Done
        </button>
      </div>

      <hr className="bg-transparent my-2" />
      <h3 className="text-lg font-semibold tracking-wide text-gray-300 my-2">
        UP NEXT
      </h3>
      {upNext.length === 0 ? (
        <p className="text-gray-400 text-sm">No other active goals</p>
      ) : (
        upNext.map((goal) => (
          <div
            key={goal._id}
            className="bg-gray-800 rounded-xl p-4 flex items-center gap-3 mb-3"
          >
            <div className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
            <div className="flex-1">
              <p className="font-medium">{goal.title}</p>
              <p className="text-gray-400 text-sm">{daysLeft(goal.deadline)}</p>
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-purple-900 text-purple-300">
              {goal.status}
            </span>
          </div>
        ))
      )}
    </div>
  );
};

export default NextGoal;
