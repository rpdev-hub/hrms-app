import { useState, useEffect } from 'react';
import { Plus, Search, Filter, MoreVertical, Edit2, Trash2 } from 'lucide-react';

const Employees = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch Employees from Backend
    useEffect(() => {
        fetch('http://localhost:8080/api/employees')
            .then(res => {
                if (!res.ok) throw new Error("Failed to connect to backend");
                return res.json();
            })
            .then(data => {
                setEmployees(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching employees:", err);
                setError("Could not load employees. Ensure Backend is running.");
                setLoading(false);
            });
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this employee?")) return;
        try {
            const res = await fetch(`http://localhost:8080/api/employees/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setEmployees(employees.filter(e => e.id !== id));
            } else {
                alert("Failed to delete");
            }
        } catch (err) {
            console.error(err);
            alert("Error deleting employee");
        }
    };

    return (
        <div className="flex flex-col gap-6">

            {/* Page Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">All Employees</h2>
                <button className="btn btn-primary">
                    <Plus size={18} />
                    Add Employee
                </button>
            </div>

            {/* Filters & Search - Toolbar */}
            <div className="flex items-center justify-between gap-4 bg-white p-2 rounded-lg border" style={{ borderColor: 'var(--border-color)' }}>
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                    <input
                        type="text"
                        placeholder="Search employees..."
                        className="input pl-10"
                        style={{ border: 'none', background: 'transparent' }}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <button className="btn btn-secondary">
                        <Filter size={18} />
                        Filter
                    </button>
                    <button className="btn btn-secondary">
                        Export
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div className="table-container" style={{ border: 'none', borderRadius: 0 }}>
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Role</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && <tr><td colSpan="5" className="text-center p-4">Loading employees...</td></tr>}

                            {error && <tr><td colSpan="5" className="text-center p-4 text-danger">{error}</td></tr>}

                            {!loading && !error && employees.length === 0 && (
                                <tr><td colSpan="5" className="text-center p-4">No employees found.</td></tr>
                            )}

                            {employees.map(emp => (
                                <tr key={emp.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar" style={{ width: 32, height: 32, fontSize: '0.8rem' }}>
                                                {emp.firstName ? emp.firstName.charAt(0) : '?'}
                                            </div>
                                            <div>
                                                <div className="font-medium">{emp.firstName} {emp.lastName}</div>
                                                <div className="text-xs text-muted">{emp.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{emp.role}</td>
                                    <td>{emp.department}</td>
                                    <td>
                                        <span className={`status-badge ${emp.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                                            {emp.status}
                                        </span>
                                    </td>
                                    <td className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="btn-icon">
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                className="btn-icon text-danger"
                                                style={{ color: 'var(--danger)' }}
                                                onClick={() => handleDelete(emp.id)}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-4 border-t flex items-center justify-between text-sm text-muted" style={{ borderColor: 'var(--border-color)' }}>
                    <span>Showing {employees.length} entries</span>
                    <div className="flex gap-2">
                        <button className="btn btn-secondary" disabled>Previous</button>
                        <button className="btn btn-secondary" disabled>Next</button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Employees;
