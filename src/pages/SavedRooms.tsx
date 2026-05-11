import React from 'react';
import { useRooms } from '../context/RoomContext';
import RoomCard from '../components/RoomCard';
import EmptyState from '../components/EmptyState';
import { Bookmark, LayoutGrid } from 'lucide-react';
import { motion } from 'motion/react';

const SavedRooms: React.FC = () => {
  const { rooms, savedRoomIds } = useRooms();
  const savedRooms = rooms.filter(room => savedRoomIds.includes(room.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <header className="mb-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 dark:bg-blue-500/10 rounded-[2rem] text-blue-600 mb-6 shadow-sm border border-blue-100 dark:border-blue-900/30">
          <Bookmark size={40} fill="currentColor" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-4 tracking-tighter italic">
          Your <span className="text-blue-600">Saved</span> Stays
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg">
          {savedRooms.length === 0 
            ? "You haven't saved any rooms yet." 
            : `You have ${savedRooms.length} room${savedRooms.length > 1 ? 's' : ''} in your shortlist.`}
        </p>
      </header>

      {savedRooms.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {savedRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </motion.div>
      ) : (
        <EmptyState
          title="Shortlist is empty"
          description="Found something you like? Click the heart icon to save it here for later."
          actionText="Browse Rooms"
          actionPath="/rooms"
        />
      )}
    </div>
  );
};

export default SavedRooms;
