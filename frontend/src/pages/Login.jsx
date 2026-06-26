import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

function Login() {

    const {
        register,
        handleSubmit
    } = useForm();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    async function onSubmit(data) {

        try {

            setLoading(true);

            const res = await api.post(
                "/auth/login",
                data
            );

            localStorage.setItem(
                "token",
                res.data.access_token
            );

            const payload = JSON.parse(
                atob(
                    res.data.access_token.split(".")[1]
                )
            );

            localStorage.setItem(
                "role",
                payload.role
            );

            localStorage.setItem(
                "user_id",
                payload.user_id
            );

            alert("Login Successful");

            switch (payload.role) {

                case "owner":
                    navigate("/owner/dashboard");
                    break;

                case "manager":
                    navigate("/manager/dashboard");
                    break;

                case "employee":
                    navigate("/employee/dashboard");
                    break;

                case "customer":
                    navigate("/menu");
                    break;

                default:
                    alert("Invalid Role");
                    localStorage.clear();
                    navigate("/");
            }

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Login Failed"
            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-blue-100">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-8 rounded-xl shadow-xl w-96"
            >

                <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
                    Restaurant Login
                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    {...register("email")}
                    className="border border-blue-300 p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    {...register("password")}
                    className="border border-blue-300 p-3 w-full mb-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 text-white w-full p-3 rounded-lg font-semibold transition duration-300"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p className="text-center mt-5 text-gray-600">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-blue-600 hover:text-blue-800 font-semibold"
                    >
                        Register
                    </Link>
                </p>

            </form>

        </div>

    );

}

export default Login;