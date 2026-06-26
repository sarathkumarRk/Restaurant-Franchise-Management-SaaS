import { useState } from "react";
import api from "../api/axios";

function Subscription() {

    const [franchiseId, setFranchiseId] = useState("");

    const [plan, setPlan] = useState("basic");

    const [subscription, setSubscription] = useState("");

    const [loading, setLoading] = useState(false);

    async function checkout() {

        try {

            setLoading(true);

            const res = await api.post(
                `/subscriptions/checkout?plan=${plan}`
            );

            window.location.href = res.data.checkout_url;

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Checkout Failed"
            );

        }

        finally {

            setLoading(false);

        }

    }

    async function completeSubscription() {

        try {

            await api.put(
                `/subscriptions/complete?franchise_id=${franchiseId}&plan=${plan}`
            );

            alert(
                "Subscription Updated Successfully"
            );

            getSubscription();

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Update Failed"
            );

        }

    }

    async function getSubscription() {

        try {

            const res = await api.get(
                `/subscriptions/${franchiseId}`
            );

            setSubscription(
                res.data.subscription_plan
            );

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to Load Subscription"
            );

        }

    }

    return (

        <div className="max-w-3xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">

                Subscription

            </h1>

            <input

                type="number"

                placeholder="Franchise ID"

                value={franchiseId}

                onChange={(e)=>
                    setFranchiseId(
                        e.target.value
                    )
                }

                className="border w-full p-3 rounded mb-4"

            />

            <select

                value={plan}

                onChange={(e)=>
                    setPlan(
                        e.target.value
                    )
                }

                className="border w-full p-3 rounded mb-5"

            >

                <option value="basic">

                    Basic

                </option>

                <option value="pro">

                    Pro

                </option>

            </select>

            <div className="flex gap-3">

                <button

                    onClick={checkout}

                    disabled={loading}

                    className="bg-blue-600 text-white px-5 py-3 rounded"

                >

                    {

                        loading

                        ?

                        "Redirecting..."

                        :

                        "Stripe Checkout"

                    }

                </button>

                <button

                    onClick={completeSubscription}

                    className="bg-green-600 text-white px-5 py-3 rounded"

                >

                    Complete Subscription

                </button>

                <button

                    onClick={getSubscription}

                    className="bg-gray-700 text-white px-5 py-3 rounded"

                >

                    View Plan

                </button>

            </div>

            {

                subscription &&

                <div className="mt-8 bg-white shadow rounded p-5">

                    <h2 className="text-xl font-bold">

                        Current Plan

                    </h2>

                    <p className="mt-2">

                        {subscription}

                    </p>

                </div>

            }

        </div>

    );

}

export default Subscription;