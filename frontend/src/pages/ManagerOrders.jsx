import { useState } from "react";
import api from "../api/axios";

function ManagerOrders() {

    const [orderId, setOrderId] = useState("");

    const [status, setStatus] = useState("pending");

    async function updateStatus(e) {

        e.preventDefault();

        try {

            const res = await api.put(
                `/orders/${orderId}/status`,
                null,
                {
                    params: {
                        status
                    }
                }
            );

            alert(res.data.message);

            setOrderId("");

            setStatus("pending");

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to update order"
            );

        }

    }

    return (

        <div className="max-w-xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">
                Update Order Status
            </h1>

            <form
                onSubmit={updateStatus}
                className="bg-white shadow rounded p-6"
            >

                <input
                    type="number"
                    placeholder="Order ID"
                    value={orderId}
                    onChange={(e)=>setOrderId(e.target.value)}
                    className="border w-full p-3 mb-4 rounded"
                    required
                />

                <select
                    value={status}
                    onChange={(e)=>setStatus(e.target.value)}
                    className="border w-full p-3 mb-4 rounded"
                >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="preparing">Preparing</option>
                    <option value="ready">Ready</option>
                    <option value="completed">Completed</option>
                </select>

                <button
                    className="bg-blue-600 text-white px-6 py-3 rounded"
                >
                    Update Status
                </button>

            </form>

        </div>

    );

}

export default ManagerOrders;