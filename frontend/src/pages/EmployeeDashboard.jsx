import { useEffect, useState } from "react";
import api from "../api/axios";

function EmployeeDashboard() {

    const [data, setData] = useState({
        assigned_tasks: 0,
        inventory_updates: 0,
        orders_processed: 0
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {

        try {

            const res = await api.get(
                "/dashboard/employee"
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
                Employee Dashboard
            </h1>

            <div className="grid md:grid-cols-3 gap-6">

                <div className="bg-white shadow rounded p-6">

                    <h2 className="text-lg font-semibold">
                        Assigned Tasks
                    </h2>

                    <p className="text-4xl font-bold text-blue-600 mt-3">
                        {data.assigned_tasks}
                    </p>

                </div>

                <div className="bg-white shadow rounded p-6">

                    <h2 className="text-lg font-semibold">
                        Inventory Updates
                    </h2>

                    <p className="text-4xl font-bold text-green-600 mt-3">
                        {data.inventory_updates}
                    </p>

                </div>

                <div className="bg-white shadow rounded p-6">

                    <h2 className="text-lg font-semibold">
                        Orders Processed
                    </h2>

                    <p className="text-4xl font-bold text-purple-600 mt-3">
                        {data.orders_processed}
                    </p>

                </div>

            </div>

        </div>

    );

}

export default EmployeeDashboard;