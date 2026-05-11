import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router";
import {getSingleGoal, updateGoal} from "../services/api";
import {toast} from "react-toastify";

const EditGoal = () => {
  const [title, setTitle] = useState();
  const [deadline, setDeadline] = useState();
  const [estimatedTime, setEstimatedTime] = useState();
  const [priority, setPriority] = useState();
  const [energyRequired, setEnergyRequired] = useState();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {id} = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = {title, deadline, priority, energyRequired, estimatedTime};
      await updateGoal(id, data);
      navigate("/dashboard");
      toast.success("Goal updated!");
    } catch (error) {
      console.log(error.message);
      toast.error("Failed to Update");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchGoal = async () => {
      const res = await getSingleGoal(id);
      const goal = res.data;
      setTitle(goal.title);
      setDeadline(goal.deadline.split("T")[0]);
      setEstimatedTime(goal.estimatedTime);
      setPriority(goal.priority);
      setEnergyRequired(goal.energyRequired);
    };
    fetchGoal();
  }, [id]);
  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      {/* header */}
      <div className="flex items-center justify-between my-2">
        <h2 className="">Edit Goal</h2>
        <button
          type="button"
          onClick={() => {
            navigate(-1);
          }}
          className="text-gray-400 text-sm"
        >
          Cancel
        </button>
      </div>

      {/* Form  */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* title */}
        <div>
          <label htmlFor="title" className=" text-gray-300">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title || ""}
            placeholder="eg.Practice DSA"
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            required
            className="w-full my-2 px-2 py-2.5 bg-gray-600 border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
          />
        </div>

        {/* deadline */}
        <div>
          <label htmlFor="deadline" className=" text-gray-300">
            Deadline
          </label>
          <input
            type="date"
            id="deadline"
            placeholder="Pick a Date"
            value={deadline || ""}
            onChange={(e) => {
              setDeadline(e.target.value);
            }}
            required
            className="w-full my-2 px-2 py-2.5 bg-gray-600 border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-evenly gap-3">
          {/* Estimated time */}
          <div>
            <label htmlFor="estimatedTime" className=" text-gray-300">
              Est. time (min)
            </label>
            <input
              id="estimatedTime"
              type="number"
              min={1}
              max={1440}
              value={estimatedTime}
              onChange={(e) => {
                setEstimatedTime(Number(e.target.value));
              }}
              required
              className="w-full my-2 px-2 py-2.5 bg-gray-600 border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
            />
          </div>
          {/* Priority */}
          <div>
            <label htmlFor="priority" className=" text-gray-300">
              Priority (1-5)
            </label>
            <input
              type="number"
              id="priority"
              min={1}
              max={5}
              value={priority}
              onChange={(e) => {
                setPriority(Number(e.target.value));
              }}
              required
              className="w-full my-2 px-2 py-2.5 bg-gray-600 border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Energy Required */}
        <div>
          <label htmlFor="energyRequired" className=" text-gray-300">
            Energy needed
          </label>
          <div className="grid grid-cols-3 gap-3 my-2">
            <button
              type="button"
              onClick={() => setEnergyRequired("high")}
              className={`border-2 py-2 rounded-lg transition-all ${
                energyRequired === "high"
                  ? "border-purple-700 text-purple-700"
                  : "border-gray-700"
              }`}
            >
              High
            </button>
            <button
              type="button"
              onClick={() => setEnergyRequired("medium")}
              className={`border-2 py-2 rounded-lg transition-all ${
                energyRequired === "medium"
                  ? "border-purple-700 text-purple-700"
                  : "border-gray-700"
              }`}
            >
              Medium
            </button>
            <button
              type="button"
              onClick={() => setEnergyRequired("low")}
              className={`border-2 py-2 rounded-lg transition-all ${
                energyRequired === "low"
                  ? "border-purple-700 text-purple-700"
                  : "border-gray-700"
              }`}
            >
              Low
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center my-4">
          <button
            type="submit"
            className="w-full border-2 border-gray-700 py-2 px-4 rounded-lg hover:bg-purple-700 cursor-pointer active:scale-95 transition-all"
            disabled={loading}
          >
            {loading ? "Updating Goal.." : "Update Goal"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditGoal;
