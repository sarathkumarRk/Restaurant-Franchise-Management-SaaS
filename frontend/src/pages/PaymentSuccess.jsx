import { useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function PaymentSuccess() {

    useEffect(() => {

        completePayment();

    }, []);

    async function completePayment() {

        const orderId = localStorage.getItem("order_id");

        if (!orderId) {

            return;

        }

        try {

            // Replace this with the real Stripe payment ID when available
            const stripePaymentId = "test_payment_123";

            await api.put(
                `/payments/${orderId}/complete`,
                null,
                {
                    params: {
                        stripe_payment_id: stripePaymentId
                    }
                }
            );

        }

        catch (error) {

            console.log(
                error.response?.data?.detail ||
                "Payment completion failed"
            );

        }

    }

    return (

        <div className="flex flex-col items-center justify-center min-h-screen">

            <h1 className="text-4xl font-bold text-green-600 mb-5">
                Payment Successful
            </h1>

            <p className="text-lg mb-8">
                Thank you for your payment.
            </p>

            <div className="flex gap-4">

                <Link
                    to="/orders/history"
                    className="bg-blue-600 text-white px-6 py-3 rounded"
                >
                    View Orders
                </Link>

                <Link
                    to="/menu"
                    className="bg-green-600 text-white px-6 py-3 rounded"
                >
                    Continue Shopping
                </Link>

            </div>

        </div>

    );

}

export default PaymentSuccess;