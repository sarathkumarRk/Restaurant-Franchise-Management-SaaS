import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

function Register() {
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();

    async function onSubmit(data) {
        try {
            await api.post("/auth/register", data);

            alert("Registration Successful");
            navigate("/");
        } catch {
            alert("Registration Failed");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-blue-100">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-8 rounded-xl shadow-xl w-96"
            >
                <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
                    Register
                </h2>

                <input
                    {...register("name")}
                    placeholder="Name"
                    className="border border-blue-300 p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="email"
                    {...register("email")}
                    placeholder="Email"
                    className="border border-blue-300 p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="password"
                    {...register("password")}
                    placeholder="Password"
                    className="border border-blue-300 p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select
                    {...register("role")}
                    className="border border-blue-300 p-3 w-full mb-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="owner">Owner</option>
                    <option value="manager">Manager</option>
                    <option value="employee">Employee</option>
                    <option value="customer">Customer</option>
                </select>

                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white w-full p-3 rounded-lg font-semibold transition duration-300"
                >
                    Register
                </button>

                <p className="text-center mt-5 text-gray-600">
                    Already have an account?{" "}
                    <Link
                        to="/"
                        className="text-blue-600 hover:text-blue-800 font-semibold"
                    >
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default Register;