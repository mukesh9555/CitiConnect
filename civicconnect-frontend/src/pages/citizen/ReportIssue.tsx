import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import api from '../../services/api';
import { MapPin, ArrowLeft, AlertTriangle } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const LocationMarker = ({ position, setPosition }: { position: any, setPosition: any }) => {
    useMapEvents({
        click(e) {
            setPosition(e.latlng);
        },
    });

    return position === null ? null : (
        <Marker position={position}></Marker>
    );
};

const ReportIssue = () => {
    const [formData, setFormData] = useState({
        title: '', description: '', category: 'POTHOLE', severity: 'MEDIUM', address: ''
    });
    const [position, setPosition] = useState<any>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [duplicates, setDuplicates] = useState<any[]>([]);
    const navigate = useNavigate();

    const handleChange = (e: any) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const checkDuplicates = async () => {
        if (formData.title.length < 5) return;
        try {
            const res = await api.get(`/complaints/check-duplicate?title=${encodeURIComponent(formData.title)}&category=${formData.category}`);
            setDuplicates(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            checkDuplicates();
        }, 800);
        return () => clearTimeout(delayDebounceFn);
    }, [formData.title, formData.category]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const payload = {
                ...formData,
                latitude: position?.lat,
                longitude: position?.lng
            };
            await api.post('/complaints', payload);
            navigate('/citizen');
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-12">
            <nav className="bg-white shadow border-b border-gray-200 px-6 py-4 flex items-center">
                <Link to="/citizen" className="text-gray-500 hover:text-gray-900 transition mr-4">
                    <ArrowLeft size={24} />
                </Link>
                <h1 className="text-2xl font-bold text-gray-800">Report a New Issue</h1>
            </nav>

            <main className="max-w-4xl mx-auto px-6 mt-8">
                <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 relative">
                    
                    {duplicates.length > 0 && (
                        <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-3">
                            <AlertTriangle className="text-orange-500 flex-shrink-0 mt-0.5" size={20} />
                            <div>
                                <h4 className="font-semibold text-orange-800">AI Warning: Possible Duplicates Detected</h4>
                                <p className="text-sm text-orange-700 mt-1 mb-2">We found {duplicates.length} recent issue(s) that sound similar. Consider upvoting instead of creating a new report.</p>
                                <ul className="list-disc pl-5 text-sm text-orange-800 font-medium">
                                    {duplicates.map(d => <li key={d.id}>{d.title} (Status: {d.status})</li>)}
                                </ul>
                            </div>
                        </div>
                    )}

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Issue Title</label>
                            <input 
                                type="text" 
                                name="title" 
                                required 
                                onChange={handleChange}
                                placeholder="e.g. Large pothole on Main St"
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" 
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                            <textarea 
                                name="description" 
                                required 
                                rows={4}
                                onChange={handleChange}
                                placeholder="Provide more details about the issue..."
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none" 
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                                <select 
                                    name="category" 
                                    onChange={handleChange}
                                    defaultValue="POTHOLE"
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                >
                                    <option value="POTHOLE">Pothole</option>
                                    <option value="GARBAGE">Garbage / Illegal Dumping</option>
                                    <option value="WATER_LEAKAGE">Water Leakage</option>
                                    <option value="ELECTRICITY">Streetlight / Electricity</option>
                                    <option value="DRAINAGE">Drainage</option>
                                    <option value="ROAD_BLOCKAGE">Road Blockage</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Severity Level</label>
                                <select 
                                    name="severity" 
                                    onChange={handleChange}
                                    defaultValue="MEDIUM"
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                >
                                    <option value="LOW">Low - Not Urgent</option>
                                    <option value="MEDIUM">Medium - Needs Attention</option>
                                    <option value="HIGH">High - Urgent</option>
                                    <option value="EMERGENCY">Emergency - Immediate Action</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-medium text-gray-700">Location Information</label>
                                {!position && <span className="text-xs font-semibold text-red-500">* Map pin required</span>}
                            </div>
                            <input 
                                type="text" 
                                name="address" 
                                onChange={handleChange}
                                placeholder="Nearest landmark or street address"
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition mb-4" 
                            />
                            
                            <div className="h-[300px] w-full rounded-lg overflow-hidden border border-gray-300 relative z-0">
                                <div className="absolute top-2 right-2 z-[1000] bg-white px-3 py-1.5 rounded shadow text-sm font-medium text-gray-700 flex items-center gap-2">
                                    <MapPin size={16} className="text-blue-600"/>
                                    Click map to set pin
                                </div>
                                <MapContainer center={[20.5937, 78.9629]} zoom={4} style={{ height: '100%', width: '100%' }}>
                                    <TileLayer
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    />
                                    <LocationMarker position={position} setPosition={setPosition} />
                                </MapContainer>
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end">
                            <button 
                                type="submit" 
                                disabled={isSubmitting || !position}
                                className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition font-semibold shadow-md"
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Report'}
                            </button>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default ReportIssue;
