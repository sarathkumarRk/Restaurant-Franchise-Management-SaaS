import { useEffect, useState } from "react";
import api from "../api/axios";

function MenuCategories() {

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        branch_id: "",
        name: ""
    });

    useEffect(() => {

        loadCategories();

    }, []);

    async function loadCategories() {

        try {

            const res = await api.get(
                "/menu-categories/"
            );

            setCategories(
                res.data
            );

        }

        catch (error) {

            console.log(error);

            alert(
                "Failed to load categories"
            );

        }

    }

    async function createCategory(e) {

        e.preventDefault();

        try {

            setLoading(true);

            await api.post(
                "/menu-categories/",
                {
                    branch_id: Number(form.branch_id),
                    name: form.name
                }
            );

            alert(
                "Category Created Successfully"
            );

            setForm({
                branch_id: "",
                name: ""
            });

            loadCategories();

        }

        catch (error) {

            alert(

                error.response?.data?.detail ||

                "Failed to create category"

            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="max-w-5xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">

                Menu Categories

            </h1>

            <form

                onSubmit={createCategory}

                className="bg-white shadow rounded p-6 mb-8"

            >

                <input

                    type="number"

                    placeholder="Branch ID"

                    value={form.branch_id}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            branch_id:e.target.value

                        })

                    }

                    className="border w-full p-3 rounded mb-4"

                    required

                />

                <input

                    type="text"

                    placeholder="Category Name"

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

                        "Create Category"

                    }

                </button>

            </form>

            <h2 className="text-2xl font-bold mb-5">

                Categories

            </h2>

            {

                categories.length === 0

                ?

                <div className="bg-gray-100 p-5 rounded">

                    No Categories Found

                </div>

                :

                categories.map((category)=>(

                    <div

                        key={category.id}

                        className="bg-white shadow rounded p-5 mb-4"

                    >

                        <h2 className="text-xl font-bold">

                            {category.name}

                        </h2>

                        <p>

                            Category ID :
                            {category.id}

                        </p>

                        <p>

                            Branch ID :
                            {category.branch_id}

                        </p>

                    </div>

                ))

            }

        </div>

    );

}

export default MenuCategories;