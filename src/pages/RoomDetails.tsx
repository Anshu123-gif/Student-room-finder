import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  MapPin, 
  IndianRupee, 
  Phone, 
  User, 
  Calendar, 
  CheckCircle2, 
  ArrowLeft, 
  Heart, 
  Share2,
  Clock,
  ChevronRight,
  Info,
  ShieldCheck,
  Zap,
  LayoutGrid
} from 'lucide-react';
import { useRooms } from '../context/RoomContext';
import { Room } from '../data/mockRooms';
import { cn } from '../utils/cn';
import { motion } from 'motion/react';
import Loader from '../components/Loader';
import { useLayout } from '../hooks/useLayout';

const RoomDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { rooms, toggleSavedRoom, isRoomSaved } = useRooms();
  const { showToast } = useLayout();
  const [room, setRoom] = useState<Room | null>(null);

  useEffect(() => {
    const foundRoom = rooms.find(r => r.id === id);
    if (!foundRoom) {
      setTimeout(() => navigate('/404'), 2000);
    } else {
      setRoom(foundRoom);
    }
    window.scrollTo(0, 0);
  }, [id, rooms, navigate]);

  if (!room) return <Loader />;

  const saved = isRoomSaved(room.id);

  const handleShare = () => {
     navigator.clipboard.writeText(window.location.href);
     showToast('Link copied to clipboard', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm text-zinc-500 mb-8 overflow-x-auto whitespace-nowrap pb-2">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link to="/rooms" className="hover:text-blue-600 transition-colors">Find Rooms</Link>
        <ChevronRight size={14} />
        <span className="text-zinc-900 dark:text-white font-semibold truncate">{room.title}</span>
      </nav>

      {/* Hero Header */}
      <div className="grid lg:grid-cols-12 gap-8 mb-12">
        {/* Image Section */}
        <div className="lg:col-span-8">
          <div className="relative aspect-video md:aspect-[21/9] rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700">
             <img src={room.imageUrl} alt={room.title} className="w-full h-full object-cover" />
             <div className="absolute top-6 left-6 flex space-x-2">
                <button 
                  onClick={() => navigate(-1)}
                  className="p-3 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-2xl shadow-lg text-zinc-700 dark:text-zinc-300 hover:bg-white transition-all transform active:scale-90"
                >
                  <ArrowLeft size={20} />
                </button>
             </div>
             <div className="absolute top-6 right-6 flex space-x-3">
                <button 
                  onClick={handleShare}
                  className="p-3 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-2xl shadow-lg text-zinc-700 dark:text-zinc-300 hover:bg-white transition-all transform active:scale-90"
                >
                  <Share2 size={20} />
                </button>
                <button 
                  onClick={() => toggleSavedRoom(room.id)}
                  className={cn(
                    "p-3 rounded-2xl shadow-lg backdrop-blur-md transition-all transform active:scale-90",
                    saved ? "bg-red-500 text-white" : "bg-white/90 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-300"
                  )}
                >
                  <Heart size={20} fill={saved ? "currentColor" : "none"} />
                </button>
             </div>

             <div className="absolute bottom-6 left-6 flex space-x-3">
                <span className={cn(
                  "px-6 py-2 rounded-2xl text-xs font-bold backdrop-blur-md shadow-xl uppercase tracking-widest border",
                  room.availability === 'available' ? "bg-green-500/90 text-white border-green-400" : "bg-zinc-500/90 text-white border-zinc-400"
                )}>
                  {room.availability}
                </span>
                <span className="px-6 py-2 rounded-2xl text-xs font-bold bg-blue-600/90 text-white shadow-xl uppercase tracking-widest border border-blue-400 backdrop-blur-md">
                   {room.type} Room
                </span>
             </div>
          </div>
        </div>

        {/* Quick Info Box */}
        <div className="lg:col-span-4 h-full">
           <div className="bg-zinc-900 dark:bg-zinc-800 text-white p-8 md:p-10 rounded-[3rem] h-full shadow-2xl flex flex-col justify-between">
              <div>
                <h4 className="text-zinc-400 font-bold uppercase tracking-widest text-xs mb-4">Monthly Rent</h4>
                <div className="flex items-baseline space-x-1 mb-8">
                  <span className="text-5xl font-black">₹{room.rent.toLocaleString()}</span>
                  <span className="text-zinc-500 font-medium">/mo</span>
                </div>

                <div className="space-y-6 mb-10">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                       <ShieldCheck className="text-emerald-400" size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold">Direct Owner</h5>
                      <p className="text-zinc-400 text-xs tracking-tight italic">Verified Identity</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                       <Zap className="text-yellow-400" size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold">Zero Brokerage</h5>
                      <p className="text-zinc-400 text-xs tracking-tight italic">Save ₹{room.rent.toLocaleString()} Fee</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <a 
                  href={`tel:${room.contact}`}
                  className="w-full flex items-center justify-center space-x-3 py-5 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black text-lg transition-all shadow-xl shadow-blue-600/20 active:scale-95"
                >
                  <Phone size={24} fill="currentColor" />
                  <span>Call Owner</span>
                </a>

                <a 
                  href={`https://wa.me/${room.contact.replace(/\+/g, '').replace(/\s+/g, '')}?text=${encodeURIComponent(`Hi, I'm interested in your room: "${room.title}" listed on Studestay. Is it still available?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-3 py-5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-black text-lg transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="currentColor" 
                    className="w-6 h-6"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
           </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-12 gap-12 mb-16">
        <div className="lg:col-span-8">
           <div className="mb-12">
              <h2 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white mb-4 tracking-tighter">{room.title}</h2>
              <div className="flex items-center text-zinc-500 dark:text-zinc-400 text-lg mb-8">
                <MapPin size={20} className="mr-2 text-blue-600" />
                <span>{room.location}</span>
              </div>
              
              <div className="flex flex-wrap gap-8 py-8 border-y border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-zinc-50 dark:bg-zinc-900 rounded-xl flex items-center justify-center">
                     <LayoutGrid size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Type</p>
                    <p className="font-bold text-zinc-900 dark:text-white underline decoration-blue-600/30">{room.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-zinc-50 dark:bg-zinc-900 rounded-xl flex items-center justify-center">
                     <Clock size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Posted</p>
                    <p className="font-bold text-zinc-900 dark:text-white underline decoration-blue-600/30">2 days ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-zinc-50 dark:bg-zinc-900 rounded-xl flex items-center justify-center">
                     <User size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Host</p>
                    <p className="font-bold text-zinc-900 dark:text-white underline decoration-blue-600/30">Anshu Singh</p>
                  </div>
                </div>
              </div>
           </div>

           <div className="mb-12">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6 flex items-center space-x-2">
                 <Info size={24} className="text-blue-600" />
                 <span>Description</span>
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg italic bg-zinc-50 dark:bg-zinc-900/50 p-8 rounded-[2rem] border-l-4 border-blue-600">
                {room.description}
              </p>
           </div>

           <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6 flex items-center space-x-2">
                 <Zap size={24} className="text-yellow-500" />
                 <span>Amenities & Facilities</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                 {room.facilities.map((fac) => (
                   <div key={fac} className="flex items-center space-x-3 p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-all group">
                      <CheckCircle2 size={24} className="text-emerald-500 group-hover:scale-110 transition-transform" />
                      <span className="font-bold text-zinc-700 dark:text-zinc-300">{fac}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="lg:col-span-4">
           {/* Guidelines Card */}
           <div className="bg-zinc-50 dark:bg-zinc-900/50 p-10 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 top-24 sticky">
              <h4 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">Booking Guidelines</h4>
              <ul className="space-y-6">
                {[
                  "Must provide valid student ID card",
                  "One month security deposit (Refundable)",
                  "Minimum stay period: 3 months",
                  "Guests are allowed till 10:00 PM",
                  "Noise levels must be kept low after 11:00 PM"
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3 text-zinc-600 dark:text-zinc-400 text-sm">
                    <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                    <span className="font-medium italic leading-snug">"{item}"</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-10 p-6 bg-white dark:bg-zinc-800 rounded-3xl border border-zinc-100 dark:border-zinc-700">
                <p className="text-xs text-zinc-400 font-bold uppercase tracking-tight mb-2">Safety Note</p>
                <p className="text-xs text-zinc-500 leading-relaxed italic">Never pay any advance money online before visiting the property and meeting the owner in person. We don't charge any fee for booking.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;
