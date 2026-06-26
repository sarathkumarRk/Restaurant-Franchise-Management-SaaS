import { useEffect, useState } from "react";
import api from "../api/axios";

function MonthlySales() {

    const [sales, setSales] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSales();
    }, []);

    async function loadSales() {

        try {

            const res = await api.get(
                "/dashboard/monthly-sales-trend"
            );

            setSales(res.data);

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to load sales data"
            );

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <div className="p-10 text-xl">
                Loading Monthly Sales...
            </div>

        );

    }

    return (

        <div className="max-w-5xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">

                Monthly Sales Trend

            </h1>

            {

                sales.length === 0

                ?

                <div className="bg-gray-100 p-5 rounded">

                    No Sales Data Found

                </div>

                :

                sales.map((item) => (

                    <div
                        key={item.month}
                        className="bg-white shadow rounded p-5 mb-4"
                    >

                        <h2 className="text-xl font-bold">

                            Month {item.month}

                        </h2>

                        <p className="mt-2 text-lg">

                            Sales :
                            <span className="font-semibold text-green-600">

                                ₹ {item.sales}

                            </span>

                        </p>

                    </div>

                ))

            }

        </div>

    );

}

export default MonthlySales;