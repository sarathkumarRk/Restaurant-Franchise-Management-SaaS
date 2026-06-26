import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const role = localStorage.getItem("role");

    function logout() {

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("cart");
        localStorage.removeItem("order_id");

        navigate("/login");

    }

    return (

        <nav className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center">

            <h1 className="text-2xl font-bold">
                Restaurant SaaS
            </h1>

            <div className="flex gap-5 items-center">

                {/* Guest */}

                {

                    !token &&

                    <>

                        <Link to="/login">
                            Login
                        </Link>

                        <Link to="/register">
                            Register
                        </Link>

                    </>

                }

                {/* Owner */}

                {

                    token && role === "owner" &&

                    <>

                        <Link to="/owner/dashboard">
                            Dashboard
                        </Link>

                        <Link to="/franchises">
                            Franchises
                        </Link>

                        <Link to="/branches">
                            Branches
                        </Link>

                        <Link to="/employees">
                            Employees
                        </Link>

                        <Link to="/subscription">
                            Subscription
                        </Link>

                        <Link to="/branch-revenue">
                            Revenue
                        </Link>

                        <Link to="/monthly-sales">
                            Sales
                        </Link>

                    </>

                }

                {/* Manager */}

                {

                    token && role === "manager" &&

                    <>

                        <Link to="/manager/dashboard">
                            Dashboard
                        </Link>

                        <Link to="/menu-categories">
                            Categories
                        </Link>

                        <Link to="/menu-items">
                            Menu Items
                        </Link>

                        <Link to="/inventory">
                            Inventory
                        </Link>

                        <Link to="/employees">
                            Employees
                        </Link>

                        <Link to="/manager/orders">
                            Orders
                        </Link>

                    </>

                }

                {/* Employee */}

                {

                    token && role === "employee" &&

                    <>

                        <Link to="/employee/dashboard">
                            Dashboard
                        </Link>

                        <Link to="/inventory">
                            Inventory
                        </Link>

                    </>

                }

                {/* Customer */}

                {

                    token && role === "customer" &&

                    <>

                        <Link to="/menu">
                            Menu
                        </Link>

                        <Link to="/cart">
                            Cart
                        </Link>

                        <Link to="/orders">
                            Orders
                        </Link>

                        <Link to="/checkout">
                            Checkout
                        </Link>

                        <Link to="/orders/history">
                            Order History
                        </Link>

                        <Link to="/payments">
                            Payments
                        </Link>

                    </>

                }

                {/* Logout */}

                {

                    token &&

                    <button
                        onClick={logout}
                        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
                    >
                        Logout
                    </button>

                }

            </div>

        </nav>

    );

}

export default Navbar;