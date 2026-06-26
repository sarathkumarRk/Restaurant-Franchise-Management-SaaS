import { useEffect, useState } from "react";
import api from "../api/axios";

function BranchRevenue() {

    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRevenue();
    }, []);

    async function loadRevenue() {

        try {

            const res = await api.get(
                "/dashboard/branch-revenue"
            );

            setData(res.data);

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to load revenue"
            );

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <div className="p-10 text-xl">

                Loading Revenue...

            </div>

        );

    }

    return (

        <div className="max-w-5xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">

                Branch Revenue

            </h1>

            {

                data.length === 0

                ?

                <div className="bg-gray-100 p-5 rounded">

                    No Revenue Data Found

                </div>

                :

                data.map((item) => (

                    <div
                        key={item.branch_name}
                        className="bg-white shadow rounded p-5 mb-4"
                    >

                        <h2 className="text-xl font-bold">

                            {item.branch_name}

                        </h2>

                        <p className="mt-2 text-lg">

                            Revenue :
                            <span className="font-semibold text-green-600">

                                ₹ {item.revenue}

                            </span>

                        </p>

                    </div>

                ))

            }

        </div>

    );

}

export default BranchRevenue;