import { useEffect, useState } from "react";
import api from "../api/axios";

function ManagerDashboard() {

    const [data, setData] = useState({});

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {
        const res = await api.get("/dashboard/manager");
        setData(res.data);
    }

    return (
        <div className="p-10">

            <h1 className="text-3xl mb-5">
                Manager Dashboard
            </h1>

            <div className="grid grid-cols-3 gap-5">

                <div className="bg-white shadow p-5 rounded">
                    Today's Orders
                    <h2>{data.today_orders}</h2>
                </div>

                <div className="bg-white shadow p-5 rounded">
                    Employees
                    <h2>{data.employee_count}</h2>
                </div>

                <div className="bg-white shadow p-5 rounded">
                    Inventory
                    <h2>{data.inventory_status}</h2>
                </div>

            </div>

        </div>
    );
}

export default ManagerDashboard;