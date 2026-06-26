import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {

    const navigate = useNavigate();

    const [cart, setCart] = useState([]);

    useEffect(() => {

        loadCart();

    }, []);

    function loadCart() {

        const items = JSON.parse(
            localStorage.getItem("cart")
        ) || [];

        setCart(items);

    }

    function saveCart(items) {

        localStorage.setItem(
            "cart",
            JSON.stringify(items)
        );

        setCart(items);

    }

    function increase(index) {

        const items = [...cart];

        items[index].quantity++;

        saveCart(items);

    }

    function decrease(index) {

        const items = [...cart];

        if (items[index].quantity > 1) {

            items[index].quantity--;

        }

        else {

            items.splice(index, 1);

        }

        saveCart(items);

    }

    function removeItem(index) {

        const items = [...cart];

        items.splice(index, 1);

        saveCart(items);

    }

    const total = cart.reduce(

        (sum, item) =>

            sum + item.price * item.quantity,

        0

    );

    return (

        <div className="max-w-5xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">

                Shopping Cart

            </h1>

            {

                cart.length === 0

                ?

                <div className="bg-gray-100 p-5 rounded">

                    Cart is Empty

                </div>

                :

                <>

                    {

                        cart.map((item, index) => (

                            <div

                                key={item.id}

                                className="bg-white shadow rounded p-5 mb-4"

                            >

                                <h2 className="text-xl font-bold">

                                    {item.name}

                                </h2>

                                <p>

                                    Price :
                                    ₹ {item.price}

                                </p>

                                <p>

                                    Quantity :
                                    {item.quantity}

                                </p>

                                <p>

                                    Total :
                                    ₹ {item.price * item.quantity}

                                </p>

                                <div className="flex gap-3 mt-3">

                                    <button

                                        onClick={() => decrease(index)}

                                        className="bg-yellow-500 text-white px-3 py-1 rounded"

                                    >

                                        -

                                    </button>

                                    <button

                                        onClick={() => increase(index)}

                                        className="bg-green-600 text-white px-3 py-1 rounded"

                                    >

                                        +

                                    </button>

                                    <button

                                        onClick={() => removeItem(index)}

                                        className="bg-red-600 text-white px-3 py-1 rounded"

                                    >

                                        Remove

                                    </button>

                                </div>

                            </div>

                        ))

                    }

                    <div className="bg-white shadow rounded p-5">

                        <h2 className="text-2xl font-bold">

                            Grand Total

                        </h2>

                        <p className="text-xl mt-2">

                            ₹ {total}

                        </p>

                        <button

                            onClick={() => navigate("/checkout")}

                            className="bg-blue-600 text-white px-6 py-3 rounded mt-5"

                        >

                            Proceed To Checkout

                        </button>

                    </div>

                </>

            }

        </div>

    );

}

export default Cart;