import { useEffect, useState } from "react";
import api from "../api/axios";

function Menu() {

    const [items, setItems] = useState([]);

    useEffect(() => {
        loadMenu();
    }, []);

    async function loadMenu() {

        try {

            const res = await api.get(
                "/menu-items/"
            );

            setItems(res.data);

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to load menu"
            );

        }

    }

    function addToCart(item) {

        const cart = JSON.parse(
            localStorage.getItem("cart")
        ) || [];

        const existingItem = cart.find(
            cartItem => cartItem.id === item.id
        );

        if (existingItem) {

            existingItem.quantity += 1;

        }

        else {

            cart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: 1
            });

        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        alert("Item Added To Cart");

    }

    return (

        <div className="max-w-7xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">

                Restaurant Menu

            </h1>

            <div className="grid md:grid-cols-3 gap-6">

                {

                    items.map((item) => (

                        <div
                            key={item.id}
                            className="bg-white shadow rounded p-5"
                        >

                            {

                                item.image_url &&

                                <img
                                    src={item.image_url}
                                    alt={item.name}
                                    className="w-full h-48 object-cover rounded mb-3"
                                />

                            }

                            <h2 className="text-xl font-bold">

                                {item.name}

                            </h2>

                            <p className="mt-2">

                                {item.description}

                            </p>

                            <h3 className="mt-3 text-green-600 text-lg font-bold">

                                ₹ {item.price}

                            </h3>

                            <button
                                onClick={() => addToCart(item)}
                                className="bg-blue-600 text-white px-4 py-2 rounded mt-4 w-full"
                            >
                                Add To Cart
                            </button>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default Menu;