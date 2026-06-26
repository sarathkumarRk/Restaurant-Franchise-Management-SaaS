import { useEffect, useState } from "react";
import api from "../api/axios";

function Orders() {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        branch_id: "",
        items: [
            {
                menu_item_id: "",
                quantity: ""
            }
        ]
    });

    useEffect(() => {
        loadOrders();
    }, []);

    async function loadOrders() {

        try {

            const res = await api.get("/orders/");

            setOrders(res.data);

        }

        catch {

            alert("Failed to load orders");

        }

    }

    function addItem() {

        setForm({
            ...form,
            items: [
                ...form.items,
                {
                    menu_item_id: "",
                    quantity: ""
                }
            ]
        });

    }

    function removeItem(index) {

        const items = [...form.items];

        items.splice(index, 1);

        setForm({
            ...form,
            items
        });

    }

    function updateItem(index, field, value) {

        const items = [...form.items];

        items[index][field] = value;

        setForm({
            ...form,
            items
        });

    }

    async function createOrder(e) {

        e.preventDefault();

        try {

            setLoading(true);

            const res = await api.post(
                "/orders/",
                {
                    branch_id: Number(form.branch_id),
                    total_amount: 0,
                    items: form.items.map(item => ({
                        menu_item_id: Number(item.menu_item_id),
                        quantity: Number(item.quantity)
                    }))
                }
            );

            // Save Order ID for Checkout
            localStorage.setItem(
                "order_id",
                res.data.id
            );

            alert("Order Created Successfully");

            setForm({
                branch_id: "",
                items: [
                    {
                        menu_item_id: "",
                        quantity: ""
                    }
                ]
            });

            loadOrders();

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to create order"
            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">
                Orders
            </h1>

            <form
                onSubmit={createOrder}
                className="bg-white shadow rounded p-6 mb-8"
            >

                <input
                    type="number"
                    placeholder="Branch ID"
                    value={form.branch_id}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            branch_id: e.target.value
                        })
                    }
                    className="border w-full p-3 rounded mb-4"
                    required
                />

                <h2 className="text-xl font-bold mb-3">
                    Order Items
                </h2>

                {form.items.map((item, index) => (

                    <div
                        key={index}
                        className="flex gap-3 mb-3"
                    >

                        <input
                            type="number"
                            placeholder="Menu Item ID"
                            value={item.menu_item_id}
                            onChange={(e) =>
                                updateItem(
                                    index,
                                    "menu_item_id",
                                    e.target.value
                                )
                            }
                            className="border p-2 flex-1"
                            required
                        />

                        <input
                            type="number"
                            placeholder="Quantity"
                            value={item.quantity}
                            onChange={(e) =>
                                updateItem(
                                    index,
                                    "quantity",
                                    e.target.value
                                )
                            }
                            className="border p-2 flex-1"
                            required
                        />

                        {form.items.length > 1 && (

                            <button
                                type="button"
                                onClick={() => removeItem(index)}
                                className="bg-red-600 text-white px-3 rounded"
                            >
                                Remove
                            </button>

                        )}

                    </div>

                ))}

                <button
                    type="button"
                    onClick={addItem}
                    className="bg-green-600 text-white px-4 py-2 rounded mr-3"
                >
                    Add Item
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-6 py-2 rounded"
                >
                    {loading ? "Creating..." : "Create Order"}
                </button>

            </form>

            <h2 className="text-2xl font-bold mb-5">
                My Orders
            </h2>

            {orders.length === 0 ? (

                <div className="bg-gray-100 p-5 rounded">
                    No Orders Found
                </div>

            ) : (

                orders.map((order) => (

                    <div
                        key={order.id}
                        className="bg-white shadow rounded p-5 mb-4"
                    >

                        <h2 className="text-xl font-bold">
                            Order #{order.id}
                        </h2>

                        <p>
                            Branch ID : {order.branch_id}
                        </p>

                        <p>
                            Total : ₹ {order.total_amount}
                        </p>

                        <p>
                            Payment : {order.payment_status}
                        </p>

                        <p>
                            Status : {order.order_status}
                        </p>

                    </div>

                ))

            )}

        </div>

    );

}

export default Orders;