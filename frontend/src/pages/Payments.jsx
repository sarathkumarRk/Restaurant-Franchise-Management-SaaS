import { useEffect, useState } from "react";
import api from "../api/axios";

function Payments() {

    const [payments, setPayments] = useState([]);

    useEffect(() => {

        loadPayments();

    }, []);

    async function loadPayments() {

        try {

            const res = await api.get(
                "/payments/"
            );

            setPayments(res.data);

        }

        catch {

            alert("Failed to load payments");

        }

    }

    return (

        <div className="max-w-5xl mx-auto p-10">

            <h1 className="text-3xl font-bold mb-6">

                Payment History

            </h1>

            {

                payments.length === 0 ?

                (

                    <div className="bg-gray-100 p-5 rounded">

                        No Payments Found

                    </div>

                )

                :

                (

                    payments.map((payment) => (

                        <div
                            key={payment.id}
                            className="bg-white shadow rounded p-5 mb-4"
                        >

                            <h2 className="text-xl font-bold">

                                Payment #{payment.id}

                            </h2>

                            <p>

                                Order ID : {payment.order_id}

                            </p>

                            <p>

                                Stripe Payment ID :
                                {payment.stripe_payment_id}

                            </p>

                            <p>

                                Amount :
                                ₹ {payment.amount}

                            </p>

                            <p>

                                Status :
                                {payment.status}

                            </p>

                        </div>

                    ))

                )

            }

        </div>

    );

}

export default Payments;