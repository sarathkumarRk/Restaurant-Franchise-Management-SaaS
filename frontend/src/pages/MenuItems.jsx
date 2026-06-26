import { useEffect, useState } from "react";
import api from "../api/axios";

function MenuItems() {

    const [items, setItems] = useState([]);

    const [loading, setLoading] = useState(false);

    const [imageFile, setImageFile] = useState(null);

    const [form, setForm] = useState({
        category_id: "",
        name: "",
        description: "",
        price: "",
        image_url: ""
    });

    useEffect(() => {
        loadItems();
    }, []);

    async function loadItems() {

        try {

            const res = await api.get(
                "/menu-items/"
            );

            setItems(res.data);

        }

        catch (error) {

            alert("Failed to load menu items");

        }

    }

    async function uploadImage() {

        if (!imageFile) {
            return "";
        }

        const data = new FormData();

        data.append(
            "file",
            imageFile
        );

        const res = await api.post(
            "/uploads/",
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }
        );

        return res.data.url;

    }

    async function createMenuItem(e) {

        e.preventDefault();

        try {

            setLoading(true);

            let imageUrl = form.image_url;

            if (imageFile) {

                imageUrl = await uploadImage();

            }

            await api.post(
                "/menu-items/",
                {
                    category_id: Number(form.category_id),
                    name: form.name,
                    description: form.description,
                    price: Number(form.price),
                    image_url: imageUrl
                }
            );

            alert(
                "Menu Item Created Successfully"
            );

            setForm({
                category_id: "",
                name: "",
                description: "",
                price: "",
                image_url: ""
            });

            setImageFile(null);

            loadItems();

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to create menu item"
            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">
                Menu Items
            </h1>

            <form
                onSubmit={createMenuItem}
                className="bg-white shadow rounded p-6 mb-8"
            >

                <input
                    type="number"
                    placeholder="Category ID"
                    value={form.category_id}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            category_id:e.target.value
                        })
                    }
                    className="border w-full p-3 rounded mb-4"
                    required
                />

                <input
                    type="text"
                    placeholder="Item Name"
                    value={form.name}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            name:e.target.value
                        })
                    }
                    className="border w-full p-3 rounded mb-4"
                    required
                />

                <textarea
                    placeholder="Description"
                    value={form.description}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            description:e.target.value
                        })
                    }
                    className="border w-full p-3 rounded mb-4"
                    required
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={form.price}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            price:e.target.value
                        })
                    }
                    className="border w-full p-3 rounded mb-4"
                    required
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e)=>
                        setImageFile(
                            e.target.files[0]
                        )
                    }
                    className="border w-full p-3 rounded mb-4"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-6 py-3 rounded"
                >
                    {
                        loading
                        ?
                        "Creating..."
                        :
                        "Create Menu Item"
                    }
                </button>

            </form>

            <h2 className="text-2xl font-bold mb-5">
                Menu Items
            </h2>

            {
                items.length === 0
                ?
                <div className="bg-gray-100 p-5 rounded">
                    No Menu Items Found
                </div>
                :
                items.map((item)=>(

                    <div
                        key={item.id}
                        className="bg-white shadow rounded p-5 mb-4"
                    >

                        {
                            item.image_url &&
                            <img
                                src={item.image_url}
                                alt={item.name}
                                className="w-40 h-40 object-cover rounded mb-3"
                            />
                        }

                        <h2 className="text-xl font-bold">
                            {item.name}
                        </h2>

                        <p>
                            {item.description}
                        </p>

                        <p>
                            ₹ {item.price}
                        </p>

                        <p>
                            Status :
                            {
                                item.is_available
                                ?
                                " Available"
                                :
                                " Not Available"
                            }
                        </p>

                    </div>

                ))
            }

        </div>

    );

}

export default MenuItems;