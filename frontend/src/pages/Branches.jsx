import { useEffect, useState } from "react";
import api from "../api/axios";

function Branches() {

    const [branches, setBranches] = useState([]);

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        franchise_id: "",
        branch_name: "",
        address: "",
        phone: ""
    });

    useEffect(() => {

        loadBranches();

    }, []);

    async function loadBranches() {

        try {

            const res = await api.get(
                "/branches/"
            );

            setBranches(
                res.data
            );

        }

        catch (error) {

            console.log(error);

            alert(
                "Failed to load branches"
            );

        }

    }

    async function createBranch(e) {

        e.preventDefault();

        try {

            setLoading(true);

            await api.post(
                "/branches/",
                {
                    franchise_id: Number(form.franchise_id),
                    branch_name: form.branch_name,
                    address: form.address,
                    phone: form.phone
                }
            );

            alert(
                "Branch Created Successfully"
            );

            setForm({
                franchise_id: "",
                branch_name: "",
                address: "",
                phone: ""
            });

            loadBranches();

        }

        catch (error) {

            alert(

                error.response?.data?.detail ||

                "Failed to create branch"

            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="max-w-5xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">

                Branch Management

            </h1>

            <form

                onSubmit={createBranch}

                className="bg-white shadow rounded p-6 mb-8"

            >

                <input

                    type="number"

                    placeholder="Franchise ID"

                    value={form.franchise_id}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            franchise_id:e.target.value

                        })

                    }

                    className="border w-full p-3 rounded mb-4"

                    required

                />

                <input

                    type="text"

                    placeholder="Branch Name"

                    value={form.branch_name}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            branch_name:e.target.value

                        })

                    }

                    className="border w-full p-3 rounded mb-4"

                    required

                />

                <input

                    type="text"

                    placeholder="Address"

                    value={form.address}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            address:e.target.value

                        })

                    }

                    className="border w-full p-3 rounded mb-4"

                    required

                />

                <input

                    type="text"

                    placeholder="Phone"

                    value={form.phone}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            phone:e.target.value

                        })

                    }

                    className="border w-full p-3 rounded mb-4"

                    required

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

                        "Create Branch"

                    }

                </button>

            </form>

            <h2 className="text-2xl font-bold mb-4">

                My Branches

            </h2>

            {

                branches.length === 0

                ?

                <div className="bg-gray-100 p-5 rounded">

                    No Branches Found

                </div>

                :

                branches.map((branch)=>(

                    <div

                        key={branch.id}

                        className="bg-white shadow rounded p-5 mb-4"

                    >

                        <h2 className="text-xl font-bold">

                            {branch.branch_name}

                        </h2>

                        <p>

                            Branch ID :
                            {branch.id}

                        </p>

                        <p>

                            Franchise ID :
                            {branch.franchise_id}

                        </p>

                        <p>

                            Address :
                            {branch.address}

                        </p>

                        <p>

                            Phone :
                            {branch.phone}

                        </p>

                    </div>

                ))

            }

        </div>

    );

}

export default Branches;