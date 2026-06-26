import { useEffect, useState } from "react";
import api from "../api/axios";

function Inventory() {

    const [inventory, setInventory] = useState([]);

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        branch_id: "",
        item_name: "",
        quantity: "",
        minimum_stock: ""
    });

    const [stockUpdate, setStockUpdate] = useState({});

    useEffect(() => {
        loadInventory();
    }, []);

    async function loadInventory() {

        try {

            const res = await api.get("/inventory/");

            setInventory(res.data);

        }

        catch {

            alert("Failed to load inventory");

        }

    }

    async function createInventory(e) {

        e.preventDefault();

        try {

            setLoading(true);

            await api.post("/inventory/", {
                branch_id: Number(form.branch_id),
                item_name: form.item_name,
                quantity: Number(form.quantity),
                minimum_stock: Number(form.minimum_stock)
            });

            alert("Inventory Created Successfully");

            setForm({
                branch_id: "",
                item_name: "",
                quantity: "",
                minimum_stock: ""
            });

            loadInventory();

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to create inventory"
            );

        }

        finally {

            setLoading(false);

        }

    }

    async function updateStock(id) {

        const qty = Number(stockUpdate[id] || 0);

        try {

            await api.put(
                `/inventory/${id}/update-stock?quantity=${qty}`
            );

            alert("Stock Updated");

            loadInventory();

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Update Failed"
            );

        }

    }

    return (

        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">
                Inventory
            </h1>

            <form
                onSubmit={createInventory}
                className="bg-white shadow rounded p-6 mb-8"
            >

                <input
                    type="number"
                    placeholder="Branch ID"
                    value={form.branch_id}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            branch_id:e.target.value
                        })
                    }
                    className="border w-full p-3 rounded mb-3"
                    required
                />

                <input
                    type="text"
                    placeholder="Item Name"
                    value={form.item_name}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            item_name:e.target.value
                        })
                    }
                    className="border w-full p-3 rounded mb-3"
                    required
                />

                <input
                    type="number"
                    placeholder="Quantity"
                    value={form.quantity}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            quantity:e.target.value
                        })
                    }
                    className="border w-full p-3 rounded mb-3"
                    required
                />

                <input
                    type="number"
                    placeholder="Minimum Stock"
                    value={form.minimum_stock}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            minimum_stock:e.target.value
                        })
                    }
                    className="border w-full p-3 rounded mb-4"
                    required
                />

                <button
                    disabled={loading}
                    className="bg-blue-600 text-white px-6 py-3 rounded"
                >
                    {loading ? "Creating..." : "Create Inventory"}
                </button>

            </form>

            <h2 className="text-2xl font-bold mb-5">
                Inventory List
            </h2>

            {inventory.map((item) => (

                <div
                    key={item.id}
                    className="bg-white shadow rounded p-5 mb-4"
                >

                    <h2 className="text-xl font-bold">
                        {item.item_name}
                    </h2>

                    <p>
                        Branch : {item.branch_id}
                    </p>

                    <p>
                        Quantity : {item.quantity}
                    </p>

                    <p>
                        Minimum Stock : {item.minimum_stock}
                    </p>

                    {item.quantity <= item.minimum_stock && (

                        <p className="text-red-600 font-bold">
                            Low Stock
                        </p>

                    )}

                    <div className="flex gap-3 mt-3">

                        <input
                            type="number"
                            placeholder="+ / - Quantity"
                            value={stockUpdate[item.id] || ""}
                            onChange={(e)=>
                                setStockUpdate({
                                    ...stockUpdate,
                                    [item.id]: e.target.value
                                })
                            }
                            className="border p-2"
                        />

                        <button
                            onClick={() => updateStock(item.id)}
                            className="bg-green-600 text-white px-4 rounded"
                        >
                            Update
                        </button>

                    </div>

                </div>

            ))}

        </div>

    );

}

export default Inventory;