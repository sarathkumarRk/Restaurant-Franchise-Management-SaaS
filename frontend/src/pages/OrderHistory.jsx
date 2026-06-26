import { useEffect, useState } from "react";
import api from "../api/axios";

function OrderHistory() {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadOrders();

    }, []);

    async function loadOrders() {

        try {

            const res = await api.get(
                "/orders/"
            );

            setOrders(res.data);

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to load orders"
            );

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <div className="p-10 text-xl">

                Loading Orders...

            </div>

        );

    }

    return (

        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">

                Order History

            </h1>

            {

                orders.length === 0

                ?

                <div className="bg-gray-100 p-5 rounded">

                    No Orders Found

                </div>

                :

                orders.map((order) => (

                    <div

                        key={order.id}

                        className="bg-white shadow rounded p-5 mb-4"

                    >

                        <h2 className="text-xl font-bold">

                            Order #{order.id}

                        </h2>

                        <p>

                            Branch ID :
                            {order.branch_id}

                        </p>

                        <p>

                            Total :
                            ₹ {order.total_amount}

                        </p>

                        <p>

                            Payment :
                            <span className="font-semibold">

                                {order.payment_status}

                            </span>

                        </p>

                        <p>

                            Status :
                            <span className="font-semibold">

                                {order.order_status}

                            </span>

                        </p>

                        <p>

                            Ordered At :
                            {" "}
                            {new Date(
                                order.created_at
                            ).toLocaleString()}

                        </p>

                    </div>

                ))

            }

        </div>

    );

}

export default OrderHistory;