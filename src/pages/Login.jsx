import { useForm } from "react-hook-form";
import { useLoginMutation } from "../services/authApi";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const [login] = useLoginMutation();

  const onSubmit = async (formData) => {
    try {
      const result = await login(formData).unwrap();
      alert(`Welcome back, ${result.firstName}!`);
    } catch (err) {
      alert("Login failed.");
      console.log(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6 space-y-4">
        <h1 className="text-xl font-bold text-gray-900">Sign In</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Username
            </label>
            <input
              {...register("username")}
              type="text"
              id="username"
              required
              className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
              placeholder="Enter username"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              {...register("password")}
              type="password"
              id="password"
              required
              className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white rounded-lg px-5 py-2.5 text-sm font-medium hover:bg-blue-700"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
