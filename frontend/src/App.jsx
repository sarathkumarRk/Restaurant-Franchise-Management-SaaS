import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";

import OwnerDashboard from "./pages/OwnerDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";

import Franchises from "./pages/Franchises";
import Branches from "./pages/Branches";
import Employees from "./pages/Employees";

import MenuCategories from "./pages/MenuCategories";
import MenuItems from "./pages/MenuItems";
import Inventory from "./pages/Inventory";

import Orders from "./pages/Orders";
import ManagerOrders from "./pages/ManagerOrders";

import Subscription from "./pages/Subscription";

import BranchRevenue from "./pages/BranchRevenue";
import MonthlySales from "./pages/MonthlySales";

import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payments from "./pages/Payments";
import OrderHistory from "./pages/OrderHistory";

import PaymentSuccess from "./pages/PaymentSuccess";

function App() {

    return (

        <>

            <Navbar />

            <Routes>

                {/* Authentication */}

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Owner */}

                <Route
                    path="/owner/dashboard"
                    element={
                        <ProtectedRoute role="owner">
                            <OwnerDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/franchises"
                    element={
                        <ProtectedRoute role="owner">
                            <Franchises />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/branches"
                    element={
                        <ProtectedRoute role="owner">
                            <Branches />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employees"
                    element={
                        <ProtectedRoute role={["owner", "manager"]}>
                            <Employees />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/subscription"
                    element={
                        <ProtectedRoute role="owner">
                            <Subscription />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/branch-revenue"
                    element={
                        <ProtectedRoute role="owner">
                            <BranchRevenue />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/monthly-sales"
                    element={
                        <ProtectedRoute role="owner">
                            <MonthlySales />
                        </ProtectedRoute>
                    }
                />

                {/* Manager */}

                <Route
                    path="/manager/dashboard"
                    element={
                        <ProtectedRoute role="manager">
                            <ManagerDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/menu-categories"
                    element={
                        <ProtectedRoute role="manager">
                            <MenuCategories />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/menu-items"
                    element={
                        <ProtectedRoute role="manager">
                            <MenuItems />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/inventory"
                    element={
                        <ProtectedRoute role={["manager", "employee"]}>
                            <Inventory />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/manager/orders"
                    element={
                        <ProtectedRoute role="manager">
                            <ManagerOrders />
                        </ProtectedRoute>
                    }
                />

                {/* Employee */}

                <Route
                    path="/employee/dashboard"
                    element={
                        <ProtectedRoute role="employee">
                            <EmployeeDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Customer */}

                <Route
                    path="/menu"
                    element={
                        <ProtectedRoute role="customer">
                            <Menu />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute role="customer">
                            <Cart />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/orders"
                    element={
                        <ProtectedRoute role="customer">
                            <Orders />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/checkout"
                    element={
                        <ProtectedRoute role="customer">
                            <Checkout />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payments"
                    element={
                        <ProtectedRoute role="customer">
                            <Payments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/orders/history"
                    element={
                        <ProtectedRoute role="customer">
                            <OrderHistory />
                        </ProtectedRoute>
                    }
                />

                {/* Payment */}

                <Route
                    path="/payment-success"
                    element={
                        <ProtectedRoute role="customer">
                            <PaymentSuccess />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </>

    );

}

export default App;
