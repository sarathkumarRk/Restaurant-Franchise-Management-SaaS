import { useEffect, useState } from "react";
import api from "../api/axios";

function Employees() {

    const [employees, setEmployees] = useState([]);

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        branch_id: "",
        user_id: "",
        designation: "",
        salary: ""
    });

    useEffect(() => {

        loadEmployees();

    }, []);

    async function loadEmployees() {

        try {

            const res = await api.get(
                "/employees/"
            );

            setEmployees(
                res.data
            );

        }

        catch (error) {

            console.log(error);

            alert(
                "Failed to load employees"
            );

        }

    }

    async function createEmployee(e) {

        e.preventDefault();

        try {

            setLoading(true);

            await api.post(
                "/employees/",
                {
                    branch_id: Number(form.branch_id),
                    user_id: Number(form.user_id),
                    designation: form.designation,
                    salary: Number(form.salary)
                }
            );

            alert(
                "Employee Created Successfully"
            );

            setForm({
                branch_id: "",
                user_id: "",
                designation: "",
                salary: ""
            });

            loadEmployees();

        }

        catch (error) {

            alert(

                error.response?.data?.detail ||

                "Failed to create employee"

            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">

                Employee Management

            </h1>

            <form

                onSubmit={createEmployee}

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

                    type="number"

                    placeholder="User ID"

                    value={form.user_id}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            user_id:e.target.value

                        })

                    }

                    className="border w-full p-3 rounded mb-4"

                    required

                />

                <input

                    type="text"

                    placeholder="Designation"

                    value={form.designation}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            designation:e.target.value

                        })

                    }

                    className="border w-full p-3 rounded mb-4"

                    required

                />

                <input

                    type="number"

                    placeholder="Salary"

                    value={form.salary}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            salary:e.target.value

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

                        "Create Employee"

                    }

                </button>

            </form>

            <h2 className="text-2xl font-bold mb-5">

                Employees

            </h2>

            {

                employees.length === 0

                ?

                <div className="bg-gray-100 p-5 rounded">

                    No Employees Found

                </div>

                :

                employees.map((employee)=>(

                    <div

                        key={employee.id}

                        className="bg-white shadow rounded p-5 mb-4"

                    >

                        <h2 className="text-xl font-bold">

                            Employee #{employee.id}

                        </h2>

                        <p>

                            Branch ID :
                            {employee.branch_id}

                        </p>

                        <p>

                            User ID :
                            {employee.user_id}

                        </p>

                        <p>

                            Designation :
                            {employee.designation}

                        </p>

                        <p>

                            Salary :
                            ₹{employee.salary}

                        </p>

                    </div>

                ))

            }

        </div>

    );

}

export default Employees;