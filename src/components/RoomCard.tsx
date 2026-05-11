import React from 'react';
import { MapPin, Heart, ArrowRight, User, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Room } from '../data/mockRooms';
import { useRooms } from '../context/RoomContext';
import { cn } from '../utils/cn';
import { motion } from 'motion/react';

interface RoomCardProps {
  room: Room;
}

const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
  const { toggleSavedRoom, isRoomSaved } = useRooms();
  const saved = isRoomSaved(room.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 border border-zinc-100 dark:border-zinc-800"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={room.imageUrl}
          alt={room.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleSavedRoom(room.id);
            }}
            className={cn(
              "p-2.5 rounded-full backdrop-blur-md shadow-lg transition-all duration-300 transform active:scale-90",
              saved 
                ? "bg-red-500 text-white" 
                : "bg-white/90 text-zinc-600 hover:text-red-500 dark:bg-zinc-900/90 dark:text-zinc-400"
            )}
          >
            <Heart size={18} fill={saved ? "currentColor" : "none"} strokeWidth={2} />
          </button>
        </div>
        
        <div className="absolute bottom-4 left-4 z-10 flex space-x-2">
          <span className={cn(
            "px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md shadow-sm border",
            room.availability === 'available' 
              ? "bg-green-500/90 text-white border-green-400/50" 
              : "bg-zinc-500/90 text-white border-zinc-400/50"
          )}>
            {room.availability.charAt(0).toUpperCase() + room.availability.slice(1)}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-600/90 text-white border border-blue-400/50 backdrop-blur-md shadow-sm">
            {room.type}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white line-clamp-1 group-hover:text-blue-600 transition-colors">
            {room.title}
          </h3>
          <div className="flex flex-col items-end">
            <span className="text-xl font-bold text-blue-600">₹{room.rent.toLocaleString()}</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">per month</span>
          </div>
        </div>

        <div className="flex items-center text-zinc-500 dark:text-zinc-400 text-sm mb-4">
          <MapPin size={16} className="mr-1.5 text-zinc-400" />
          <span className="line-clamp-1">{room.location}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 h-12 overflow-hidden">
          {room.facilities.slice(0, 3).map((facility) => (
            <div key={facility} className="flex items-center space-x-1 bg-zinc-50 dark:bg-zinc-800/50 px-2 py-1 rounded-lg border border-zinc-100 dark:border-zinc-800">
              <CheckCircle2 size={12} className="text-blue-500" />
              <span className="text-[10px] font-medium text-zinc-600 dark:text-zinc-400">{facility}</span>
            </div>
          ))}
          {room.facilities.length > 3 && (
            <div className="text-[10px] font-medium text-zinc-400 px-2 py-1">
              +{room.facilities.length - 3} more
            </div>
          )}
        </div>

        <Link
          to={`/rooms/${room.id}`}
          className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-semibold group/btn transition-all active:scale-95"
        >
          <span>View Details</span>
          <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

export default RoomCard;
