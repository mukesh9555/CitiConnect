import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Activity, LogOut, Flame } from 'lucide-react';

const AuthorityDashboard = () => {
    const [complaints, setComplaints] = useState<any[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const res = await api.get('/authority/complaints');
            // sort by priority score descending
            const sorted = res.data.sort((a: any, b: any) => (b.priorityScore || 0) - (a.priorityScore || 0));
            setComplaints(sorted);
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdateStatus = async (id: number, status: string) => {
        try {
            await api.put(`/authority/update-status/${id}?status=${status}`);
            fetchComplaints();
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
            <nav className="bg-indigo-900 text-white shadow px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                   <Activity className="text-indigo-300"/> Authority Portal
                </h1>
                <div className="flex items-center gap-4">
                    <span className="font-medium">{localStorage.getItem('name')}</span>
                    <button onClick={handleLogout} className="text-indigo-300 hover:text-white transition">
                        <LogOut size={20} />
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 mt-8">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Issue Management Board</h2>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-gray-800">All Reported Complaints (Smart Sorted)</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-200 bg-gray-50">
                                    <th className="p-4 font-semibold text-gray-600 text-sm">Priority Score</th>
                                    <th className="p-4 font-semibold text-gray-600 text-sm">Issue</th>
                                    <th className="p-4 font-semibold text-gray-600 text-sm">Category / Severity</th>
                                    <th className="p-4 font-semibold text-gray-600 text-sm">Status / Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {complaints.map((c) => (
                                    <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                                        <td className="p-4 align-top w-32">
                                            <div className="flex items-center gap-1 font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded inline-flex">
                                                <Flame size={16} /> {c.priorityScore || 0}
                                            </div>
                                        </td>
                                        <td className="p-4 align-top">
                                            <p className="font-semibold text-gray-900">{c.title}</p>
                                            <p className="text-sm text-gray-500 mt-1 max-w-xs">{c.description}</p>
                                        </td>
                                        <td className="p-4 align-top">
                                            <span className="block mb-1 w-max px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold">{c.category}</span>
                                            <span className={`block w-max px-2 py-1 rounded text-xs font-bold ${
                                                c.severity === 'HIGH' || c.severity === 'EMERGENCY' ? 'text-red-700 bg-red-100' : 'text-orange-700 bg-orange-100'
                                            }`}>{c.severity}</span>
                                        </td>
                                        <td className="p-4 align-top text-right">
                                            <select 
                                                value={c.status} 
                                                onChange={(e) => handleUpdateStatus(c.id, e.target.value)}
                                                className="border border-gray-300 rounded p-1.5 text-sm font-medium bg-white cursor-pointer hover:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 w-full"
                                            >
                                                <option value="RECEIVED">RECEIVED</option>
                                                <option value="IN_REVIEW">IN_REVIEW</option>
                                                <option value="ASSIGNED">ASSIGNED</option>
                                                <option value="IN_PROGRESS">IN_PROGRESS</option>
                                                <option value="RESOLVED">RESOLVED</option>
                                                <option value="REJECTED">REJECTED</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {complaints.length === 0 && (
                            <div className="p-8 text-center text-gray-500">No complaints found.</div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AuthorityDashboard;
