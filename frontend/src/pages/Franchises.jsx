import { useEffect, useState } from "react";
import api from "../api/axios";

function Franchises() {

    const [franchises, setFranchises] = useState([]);

    const [form, setForm] = useState({
        franchise_name: "",
        subscription_plan: "basic"
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadFranchises();
    }, []);

    async function loadFranchises() {

        try {

            const res = await api.get(
                "/franchises/"
            );

            setFranchises(
                res.data
            );

        }

        catch (error) {

            console.log(error);

        }

    }

    async function createFranchise(e) {

        e.preventDefault();

        try {

            setLoading(true);

            await api.post(
                "/franchises/",
                form
            );

            alert(
                "Franchise Created Successfully"
            );

            setForm({
                franchise_name: "",
                subscription_plan: "basic"
            });

            loadFranchises();

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Failed to create franchise"
            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="p-10">

            <h1 className="text-3xl font-bold mb-6">
                Franchise Management
            </h1>

            <form
                onSubmit={createFranchise}
                className="bg-white shadow rounded p-6 mb-8"
            >

                <input

                    type="text"

                    placeholder="Franchise Name"

                    value={form.franchise_name}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            franchise_name:e.target.value

                        })

                    }

                    className="border w-full p-3 rounded mb-4"

                    required

                />

                <select

                    value={form.subscription_plan}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            subscription_plan:e.target.value

                        })

                    }

                    className="border w-full p-3 rounded mb-4"

                >

                    <option value="basic">

                        Basic

                    </option>

                    <option value="pro">

                        Pro

                    </option>

                </select>

                <button

                    type="submit"

                    disabled={loading}

                    className="bg-blue-600 text-white px-5 py-3 rounded"

                >

                    {

                        loading

                        ?

                        "Creating..."

                        :

                        "Create Franchise"

                    }

                </button>

            </form>

            <h2 className="text-2xl font-bold mb-4">

                My Franchises

            </h2>

            {

                franchises.length === 0

                ?

                <p>

                    No Franchises Found

                </p>

                :

                franchises.map((item)=>(

                    <div

                        key={item.id}

                        className="border rounded p-5 mb-4 bg-white shadow"

                    >

                        <h2 className="text-xl font-bold">

                            {item.franchise_name}

                        </h2>

                        <p>

                            Owner ID :
                            {item.owner_id}

                        </p>

                        <p>

                            Plan :
                            {item.subscription_plan}

                        </p>

                        <p>

                            Created :
                            {

                                new Date(

                                    item.created_at

                                ).toLocaleString()

                            }

                        </p>

                    </div>

                ))

            }

        </div>

    );

}

export default Franchises;