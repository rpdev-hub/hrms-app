import { Users, UserPlus, DollarSign, Briefcase } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, color }) => (
    <div className="card">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-muted text-sm font-medium mb-1">{title}</p>
                <h3 className="text-2xl font-bold">{value}</h3>
            </div>
            <div className={`p-2 rounded-lg ${color} bg-opacity-10 text-white`} style={{ backgroundColor: color + '20', color: color }}>
                <Icon size={24} />
            </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
            <span className="text-success font-medium flex items-center gap-1">
                {change}
            </span>
            <span className="text-muted ml-2">from last month</span>
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                <StatCard
                    title="Total Employees"
                    value="1,234"
                    change="+12%"
                    icon={Users}
                    color="#6366f1"
                />
                <StatCard
                    title="New Hires"
                    value="42"
                    change="+5%"
                    icon={UserPlus}
                    color="#10b981"
                />
                <StatCard
                    title="Active Projects"
                    value="24"
                    change="+2%"
                    icon={Briefcase}
                    color="#f59e0b"
                />
                <StatCard
                    title="Payroll Cost"
                    value="$142k"
                    change="+8%"
                    icon={DollarSign}
                    color="#ec4899"
                />
            </div>

            {/* Recent Activity Section */}
            <div className="card">
                <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
                <div className="flex flex-col gap-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: 'var(--border-color)' }}>
                            <div className="flex items-center gap-3">
                                <div className="avatar" style={{ width: 32, height: 32, fontSize: '0.8rem' }}>JD</div>
                                <div>
                                    <p className="text-sm font-medium">John Doe joined the engineering team</p>
                                    <p className="text-xs text-muted">2 hours ago</p>
                                </div>
                            </div>
                            <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>View</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
