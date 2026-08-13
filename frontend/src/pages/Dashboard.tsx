import { useEffect, useRef, useState } from "react";
import api from "../services/api";
import "../Dashboard.css";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";

function Dashboard() {
    const formRef = useRef<HTMLDivElement>(null);
    const [transactions, setTransactions] = useState<any[]>([]);
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
    const [editId, setEditId] = useState<number | null>(null);
    const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
    const [date, setDate] = useState("");

    const categories = [
        "Business Services",
        "Educational Expenses",
        "Food Expenses",
        "Healthcare",
        "Other",
        "Personal & Family",
        "Travel"
    ];

    const fetchTransactions = () => {
        api.get("/transactions")
            .then((res) => {
                setTransactions(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        try {
            if (editId) {
                await handleEdit(editId);
            } else {
                await api.post("/transactions", {
                    description,
                    amount: parseFloat(amount),
                    category,
                    date,
                });

                setDescription("");
                setAmount("");
                setCategory("");
            }

            fetchTransactions();
        } catch (err) {
            console.log("SUBMIT ERROR:", err);
        }
    };

    const handleEdit = async (id: number) => {
        try {
            await api.put(`/transactions/${id}`, {
                description,
                amount: parseFloat(amount),
                category,
                date,
            });

            setEditId(null);
            setDescription("");
            setAmount("");
            setCategory("");
            setDate("");

            fetchTransactions();
        } catch (err) {
            console.log(err);
        }
    };

    const handleDelete = async (id: number) => {
        try {
            await api.delete(`/transactions/${id}`);
            fetchTransactions();
        } catch (err) {
            console.log(err);
        }
    };

    function getNiceYAxisMax(maxValue: number) {
        if (maxValue === 0) return 100;

        const padded = maxValue * 1.1;

        if (padded <= 100) return Math.ceil(padded / 10) * 10;
        if (padded <= 1000) return Math.ceil(padded / 100) * 100;
        if (padded <= 10000) return Math.ceil(padded / 1000) * 1000;

        return Math.ceil(padded / 5000) * 5000;
    }

    const filteredTransactions =
        selectedMonth === null
            ? transactions
            : transactions.filter(
                (t) => new Date(t.date).getMonth() === selectedMonth
            );

    const displayedTransactions = [...filteredTransactions].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    const totalSpent = transactions.reduce(
        (sum, t) => sum + t.amount,
        0
    );

    const highestExpense =
        transactions.length > 0
            ? Math.max(...transactions.map((t) => t.amount))
            : 0;

    const topCategory = (() => {
        const counts: Record<string, number> = {};

        transactions.forEach((t) => {
            counts[t.category] = (counts[t.category] || 0) + 1;
        });

        const entries = Object.entries(counts);

        return entries.length > 0
            ? entries.sort((a, b) => b[1] - a[1])[0][0]
            : "None";
    })();

    const transactionCount = transactions.length;

        const chartData = categories
            .map((category) => {
                const total = transactions
                    .filter((t) => t.category === category)
                    .reduce((sum, t) => sum + t.amount, 0);

                return {
                    name: category,
                    value: total,
                };
            })
            .filter((item) => item.value > 0);

    const CATEGORY_COLORS: Record<string, string> = {
        "Business Services": "#2563eb",
        "Educational Expenses": "#7c3aed",
        "Food Expenses": "#16a34a",
        "Healthcare": "#dc2626",
        "Other": "#6b7280",
        "Personal & Family": "#ea580c",
        "Travel": "#0891b2",
    };

    const monthlyData = [
        { month: "Jan", total: 0 },
        { month: "Feb", total: 0 },
        { month: "Mar", total: 0 },
        { month: "Apr", total: 0 },
        { month: "May", total: 0 },
        { month: "Jun", total: 0 },
        { month: "Jul", total: 0 },
        { month: "Aug", total: 0 },
        { month: "Sep", total: 0 },
        { month: "Oct", total: 0 },
        { month: "Nov", total: 0 },
        { month: "Dec", total: 0 },
    ];

    transactions.forEach((t) => {
        const monthIndex = new Date(t.date).getMonth();
        monthlyData[monthIndex].total += t.amount;
    });

    const maxSpending = Math.max(
        ...monthlyData.map((m) => m.total)
    );

    const yMax = getNiceYAxisMax(maxSpending);

    return (
        <div className="dashboard">
            <h1>Personal Finance Tracker</h1>

            <div className="stats">

                <div className="stat-card">
                    <h3>Transactions</h3>
                    <p>{transactionCount}</p>
                </div>

                <div className="stat-card">
                    <h3>Total Spent</h3>
                    <p>${totalSpent.toFixed(2)}</p>
                </div>

                <div className="stat-card">
                    <h3>Highest Expense</h3>
                    <p>${highestExpense.toFixed(2)}</p>
                </div>

                <div className="stat-card">
                    <h3>Top Category</h3>
                    <p>{topCategory}</p>
                </div>
            </div>

            <div className="card" ref={formRef}>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="text"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="">Select Category</option>

                            {categories.map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <input
                            type="number"
                            placeholder="Amount"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        className={editId ? "save-button" : "add-button"}
                    >
                        {editId ? "Save Changes" : "Add Transaction"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            className="cancel-edit-button"
                            onClick={() => {
                                setEditId(null);
                                setDescription("");
                                setAmount("");
                                setCategory("");
                                setDate("");
                            }}
                        >
                            Cancel Edit
                        </button>
                    )}
                </form>
            </div>

            <div className="card">
                <h2>Spending by Category</h2>

                <div style={{ width: "100%", height: 350 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={120}
                                label={({ name, percent }) =>
                                    `${(percent * 100).toFixed(1)}%`
                                }
                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={CATEGORY_COLORS[entry.name]}
                                    />
                                ))}
                            </Pie>

                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="card">
                <h2>Monthly Spending</h2>

                <div style={{ width: "100%", height: 350 }}>
                    <ResponsiveContainer>
                        <BarChart
                            data={monthlyData}
                            margin={{
                                top: 20,
                                right: 20,
                                left: 10,
                                bottom:10,
                            }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="#444"
                            />

                            <XAxis
                                dataKey="month"
                                stroke="#f3f4f6"
                            />

                            <YAxis
                                domain={[0, yMax]}
                                stroke="#f3f4f6"
                                tick={{ fill: "#f3f4f6" }}
                                tickFormatter={(value) => `$${value.toLocaleString()}`}
                            />

                            <Tooltip
                                formatter={(value: number) => [
                                    `$${value.toFixed(2)}`,
                                    "Spent",
                                ]}
                            />

                            <Bar
                                dataKey="total"
                                fill="#2563eb"
                                radius={[8, 8, 0, 0]}
                                animationDuration={900}
                                activeBar={{ fill: "#3b82f6"}}
                                onClick={(data) => {
                                    const monthIndex = monthlyData.findIndex(
                                        (m) => m.month === data.month
                                    );

                                    console.log(monthIndex)

                                    setSelectedMonth(
                                        selectedMonth === monthIndex ? null : monthIndex
                                    );
                                }}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="card">
                <h2>Transactions</h2>

                {displayedTransactions.map((t) => (
                    <div className="transaction" key={t.id}>

                        <div className="transaction-info">
                            <strong>{t.description}</strong>

                            <div
                                className={`transaction-category ${t.category
                                    .toLowerCase()
                                    .replace(/ & /g, "-")
                                    .replace(/\s+/g, "-")}`}
                            >
                                {t.category}
                            </div>

                            <div className="transaction-amount">
                                ${t.amount.toFixed(2)}
                            </div>

                            <div className="transaction-date">
                                {new Date(t.date).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                            })}
                            </div>
                        </div>

                        {confirmDeleteId === t.id ? (
                            <div className="delete-actions">
                                <button
                                    className="cancel-button"
                                    onClick={() => setConfirmDeleteId(null)}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="confirm-button"
                                    onClick={() => {
                                        handleDelete(t.id);
                                        setConfirmDeleteId(null);
                                    }}
                                >
                                    Confirm
                                </button>
                            </div>
                        ) : (
                            <div className="transaction-actions">
                                <button
                                    className="edit-button"
                                    onClick={() => {
                                        setEditId(t.id);
                                        setDescription(t.description);
                                        setAmount(t.amount.toString());
                                        setCategory(t.category);
                                        setDate(t.date.split("T")[0]);

                                        const y =
                                            formRef.current!.getBoundingClientRect().top +
                                            window.scrollY -
                                            100;

                                        window.scrollTo({
                                            top: y,
                                            behavior: "smooth",
                                        });
                                    }}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() => setConfirmDeleteId(t.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        )}

                    </div>
                ))}
            </div>
        </div>
    );
}

export default Dashboard;