import { useEffect, useState } from "react";
import api from "../api/axios";

function OwnerDashboard() {

    const [data, setData] = useState({
        total_branches: 0,
        active_employees: 0,
        total_revenue: 0,
        monthly_sales: 0
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {

        try {

            const res = await api.get(
                "/dashboard/owner"
            );

            setData(res.data);

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to load dashboard"
            );

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <div className="p-10 text-xl">
                Loading Dashboard...
            </div>

        );

    }

    return (

        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-8">

                Owner Dashboard

            </h1>

            <div className="grid md:grid-cols-2 gap-6">

                <div className="bg-white shadow rounded p-6">

                    <h2 className="text-lg font-semibold">

                        Total Branches

                    </h2>

                    <p className="text-4xl font-bold text-blue-600 mt-3">

                        {data.total_branches}

                    </p>

                </div>

                <div className="bg-white shadow rounded p-6">

                    <h2 className="text-lg font-semibold">

                        Active Employees

                    </h2>

                    <p className="text-4xl font-bold text-green-600 mt-3">

                        {data.active_employees}

                    </p>

                </div>

                <div className="bg-white shadow rounded p-6">

                    <h2 className="text-lg font-semibold">

                        Total Revenue

                    </h2>

                    <p className="text-4xl font-bold text-purple-600 mt-3">

                        ₹ {data.total_revenue}

                    </p>

                </div>

                <div className="bg-white shadow rounded p-6">

                    <h2 className="text-lg font-semibold">

                        Monthly Sales

                    </h2>

                    <p className="text-4xl font-bold text-orange-600 mt-3">

                        ₹ {data.monthly_sales}

                    </p>

                </div>

            </div>

        </div>

    );

}

export default OwnerDashboard;