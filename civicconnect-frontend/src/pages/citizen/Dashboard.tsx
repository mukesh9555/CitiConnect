import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import { PlusCircle, Activity, CheckCircle, Clock, LogOut } from 'lucide-react';

const CitizenDashboard = () => {
    const [complaints, setComplaints] = useState<any[]>([]);
    const [stats, setStats] = useState({ total: 0, pending: 0, resolved: 0 });
    const navigate = useNavigate();

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const res = await api.get('/complaints/my');
            const data = res.data;
            setComplaints(data);
            
            setStats({
                total: data.length,
                pending: data.filter((c: any) => !['RESOLVED', 'REJECTED'].includes(c.status)).length,
                resolved: data.filter((c: any) => c.status === 'RESOLVED').length
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        window.dispatchEvent(new Event('storage'));
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-12">
            <nav className="bg-white shadow border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                   <Activity className="text-blue-600"/> CivicConnect
                </h1>
                <div className="flex items-center gap-4">
                    <span className="text-gray-600 font-medium">{localStorage.getItem('name')}</span>
                    <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 transition">
                        <LogOut size={20} />
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 mt-8">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Your Dashboard</h2>
                    <Link to="/citizen/report" className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition font-medium shadow-sm">
                        <PlusCircle size={20} /> Report Issue
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="p-4 bg-blue-100 text-blue-600 rounded-full">
                            <Activity size={28} />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Total Reports</p>
                            <h3 className="text-3xl font-bold text-gray-900">{stats.total}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="p-4 bg-orange-100 text-orange-600 rounded-full">
                            <Clock size={28} />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Pending Issues</p>
                            <h3 className="text-3xl font-bold text-gray-900">{stats.pending}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="p-4 bg-green-100 text-green-600 rounded-full">
                            <CheckCircle size={28} />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Resolved Issues</p>
                            <h3 className="text-3xl font-bold text-gray-900">{stats.resolved}</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-800">Recent Complaints</h3>
                    </div>
                    <div className="divide-y divide-gray-200">
                        {complaints.length === 0 ? (
                            <div className="p-8 text-center text-gray-500">No complaints reported yet.</div>
                        ) : (
                            complaints.map((c) => (
                                <div key={c.id} className="p-6 flex flex-col md:flex-row justify-between hover:bg-gray-50 transition cursor-pointer">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                                                {c.category}
                                            </span>
                                            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                                c.severity === 'HIGH' || c.severity === 'EMERGENCY' ? 'bg-red-100 text-red-800' :
                                                c.severity === 'MEDIUM' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'
                                            }`}>
                                                {c.severity} Priority
                                            </span>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">{c.title}</h4>
                                        <p className="text-gray-500 text-sm mb-2">{c.description.substring(0, 100)}{c.description.length > 100 ? '...' : ''}</p>
                                        <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                                            {new Date(c.createdAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <div className="mt-4 md:mt-0 flex items-center md:items-start md:justify-end md:w-48">
                                        <span className="font-medium text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-md border border-gray-200 inline-block text-center w-full">
                                            {c.status}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CitizenDashboard;
