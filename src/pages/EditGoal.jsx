import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router";
import {getSingleGoal, updateGoal} from "../services/api";
import {toast} from "react-toastify";

const EditGoal = () => {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [estimatedTime, setEstimatedTime] = useState("");
  const [priority, setPriority] = useState("");
  const [energyRequired, setEnergyRequired] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const {id} = useParams();

  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (!deadline) {
      newErrors.deadline = "Deadline is required";
    }

    if (!estimatedTime || estimatedTime < 1) {
      newErrors.estimatedTime = "Enter a valid time";
    }

    if (!priority || priority < 1 || priority > 5) {
      newErrors.priority = "Priority must be between 1 and 5";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      const data = {
        title: title.trim(),
        deadline,
        priority,
        energyRequired,
        estimatedTime,
      };
      await updateGoal(id, data);
      toast.success("Goal updated!");
      navigate("/dashboard");
    } catch (error) {
      console.log(error.message);
      toast.error("Failed to update goal");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchGoal = async () => {
      try {
        const res = await getSingleGoal(id);
        const goal = res.data;
        setTitle(goal.title);
        setDeadline(goal.deadline.split("T")[0]);
        setEstimatedTime(goal.estimatedTime);
        setPriority(goal.priority);
        setEnergyRequired(goal.energyRequired);
      } catch (error) {
        console.log(error);
        toast.error("Failed to load goal");
      }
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
          onClick={() => navigate(-1)}
          className="text-gray-400 text-sm"
        >
          Cancel
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* title */}
        <div>
          <label htmlFor="title" className="text-gray-300">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            placeholder="eg. Practice DSA"
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors({...errors, title: ""});
            }}
            className={`w-full my-2 px-2 py-2.5 bg-gray-600 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none border-2 ${
              errors.title ? "border-red-500" : "border-transparent"
            }`}
          />
          {errors.title && (
            <p className="text-red-400 text-xs -mt-1">{errors.title}</p>
          )}
        </div>

        {/* deadline */}
        <div>
          <label htmlFor="deadline" className="text-gray-300">
            Deadline
          </label>
          <input
            type="date"
            id="deadline"
            value={deadline}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => {
              setDeadline(e.target.value);
              if (errors.deadline) setErrors({...errors, deadline: ""});
            }}
            className={`w-full my-2 px-2 py-2.5 bg-gray-600 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none border-2 ${
              errors.deadline ? "border-red-500" : "border-transparent"
            }`}
          />
          {errors.deadline && (
            <p className="text-red-400 text-xs -mt-1">{errors.deadline}</p>
          )}
        </div>

        <div className="flex items-center justify-evenly gap-3">
          {/* Estimated time */}
          <div className="flex-1">
            <label htmlFor="estimatedTime" className="text-gray-300">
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
                if (errors.estimatedTime)
                  setErrors({...errors, estimatedTime: ""});
              }}
              className={`w-full my-2 px-2 py-2.5 bg-gray-600 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none border-2 ${
                errors.estimatedTime ? "border-red-500" : "border-transparent"
              }`}
            />
            {errors.estimatedTime && (
              <p className="text-red-400 text-xs -mt-1">
                {errors.estimatedTime}
              </p>
            )}
          </div>

          {/* Priority */}
          <div className="flex-1">
            <label htmlFor="priority" className="text-gray-300">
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
                if (errors.priority) setErrors({...errors, priority: ""});
              }}
              className={`w-full my-2 px-2 py-2.5 bg-gray-600 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none border-2 ${
                errors.priority ? "border-red-500" : "border-transparent"
              }`}
            />
            {errors.priority && (
              <p className="text-red-400 text-xs -mt-1">{errors.priority}</p>
            )}
          </div>
        </div>

        {/* Energy Required */}
        <div>
          <label className="text-gray-300">Energy needed</label>
          <div className="grid grid-cols-3 gap-3 my-2">
            {["high", "medium", "low"].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setEnergyRequired(level)}
                className={`border-2 py-2 rounded-lg capitalize transition-all ${
                  energyRequired === level
                    ? "border-purple-700 text-purple-700"
                    : "border-gray-700"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center my-4">
          <button
            type="submit"
            className="w-full border-2 border-gray-700 py-2 px-4 rounded-lg hover:bg-purple-700 cursor-pointer active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? "Updating Goal..." : "Update Goal"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditGoal;
