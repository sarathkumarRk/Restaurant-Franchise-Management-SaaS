import { useState } from "react";
import api from "../api/axios";

function Checkout() {

    const [orderId, setOrderId] = useState(
        localStorage.getItem("order_id") || ""
    );

    async function checkout() {

        if (!orderId) {

            alert("Please Enter Order ID");

            return;

        }

        try {

            localStorage.setItem(
                "order_id",
                orderId
            );

            const res = await api.post(
                `/payments/${orderId}/checkout`
            );

            window.location.href =
                res.data.checkout_url;

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Checkout Failed"
            );

        }

    }

    return (

        <div className="max-w-3xl mx-auto p-10">

            <h1 className="text-3xl font-bold mb-6">
                Checkout
            </h1>

            <label className="block text-lg font-semibold mb-2">
                Order ID
            </label>

            <input
                type="number"
                value={orderId}
                onChange={(e) =>
                    setOrderId(e.target.value)
                }
                placeholder="Enter Order ID"
                className="border w-full p-3 rounded mb-6"
            />

            <button
                onClick={checkout}
                className="bg-green-600 text-white px-6 py-3 rounded"
            >
                Pay with Stripe
            </button>

        </div>

    );

}

export default Checkout;