import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, MapPin, IndianRupee, LayoutGrid, List as ListIcon, X, ArrowRight } from 'lucide-react';
import { useRooms } from '../context/RoomContext';
import RoomCard from '../components/RoomCard';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../utils/cn';
import EmptyState from '../components/EmptyState';

const Rooms: React.FC = () => {
  const { rooms } = useRooms();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(25000);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const locations = useMemo(() => {
    const locs = rooms.map(r => r.location);
    return ['All', ...Array.from(new Set(locs))];
  }, [rooms]);

  const roomTypes = ['All', 'Single', 'Double', 'Shared', 'PG'];

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          room.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || room.type === selectedType;
    const matchesLocation = selectedLocation === 'All' || room.location === selectedLocation;
    const matchesPrice = room.rent <= maxPrice;

    return matchesSearch && matchesType && matchesLocation && matchesPrice;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedType('All');
    setSelectedLocation('All');
    setMaxPrice(25000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-6 tracking-tight">
          Find your next <span className="text-blue-600">home</span>
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg">
          Browse through {rooms.length} available rooms and PGs. No hidden charges.
        </p>
      </div>

      {/* Search & Main Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-grow group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors underline-offset-4" size={20} />
          <input
            type="text"
            placeholder="Search by location, title or college..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all text-zinc-900 dark:text-white shadow-sm"
          />
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "flex items-center space-x-2 px-6 py-4 rounded-2xl font-bold transition-all border",
              showFilters 
                ? "bg-blue-600 text-white border-blue-600" 
                : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800"
            )}
          >
            <SlidersHorizontal size={20} />
            <span>Filters</span>
          </button>
          
          <div className="hidden sm:flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-700">
             <button 
               onClick={() => setViewMode('grid')}
               className={cn("p-3 rounded-xl transition-all", viewMode === 'grid' ? "bg-white dark:bg-zinc-700 shadow-sm text-blue-600" : "text-zinc-500")}
             >
               <LayoutGrid size={20} />
             </button>
             <button 
               onClick={() => setViewMode('list')}
               className={cn("p-3 rounded-xl transition-all", viewMode === 'list' ? "bg-white dark:bg-zinc-700 shadow-sm text-blue-600" : "text-zinc-500")}
             >
               <ListIcon size={20} />
             </button>
          </div>
        </div>
      </div>

      {/* Expanded Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-10 overflow-hidden"
          >
            <div className="bg-zinc-50 dark:bg-zinc-900/50 p-8 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Type Filter */}
              <div>
                <label className="block text-sm font-bold text-zinc-900 dark:text-white mb-4 flex items-center space-x-2">
                   <LayoutGrid size={16} />
                   <span>Room Type</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {roomTypes.map(type => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-sm font-semibold transition-all border",
                        selectedType === type 
                          ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/30" 
                          : "bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:border-blue-400"
                      )}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Filter */}
              <div className="flex flex-col">
                <label className="block text-sm font-bold text-zinc-900 dark:text-white mb-4 flex items-center space-x-2">
                   <MapPin size={16} />
                   <span>Area / Location</span>
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all dark:text-white text-sm"
                >
                  {locations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              {/* Price Range Filter */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-bold text-zinc-900 dark:text-white flex items-center space-x-2">
                    <IndianRupee size={16} />
                    <span>Max Monthly Rent</span>
                  </label>
                  <span className="text-blue-600 font-black text-lg">₹{maxPrice.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="30000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full h-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between mt-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  <span>₹2,000</span>
                  <span>₹30,000</span>
                </div>
              </div>

              <div className="md:col-span-3 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex justify-end items-center space-x-4">
                <button 
                  onClick={clearFilters}
                  className="px-6 py-2 text-sm font-semibold text-zinc-500 hover:text-red-500 transition-colors uppercase tracking-wider"
                >
                  Reset All
                </button>
                <button 
                  onClick={() => setShowFilters(false)}
                  className="px-10 py-3 bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white rounded-xl font-bold hover:opacity-90 transition-opacity flex items-center space-x-2"
                >
                   <span>Find Results</span>
                   <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Header */}
      <div className="flex justify-between items-center mb-8 border-b border-zinc-100 dark:border-zinc-800 pb-4">
        <p className="text-zinc-500 dark:text-zinc-400 font-medium">
          Showing <span className="text-zinc-900 dark:text-white font-bold">{filteredRooms.length}</span> rooms
        </p>
        {(searchTerm || selectedType !== 'All' || selectedLocation !== 'All' || maxPrice < 25000) && (
           <div className="flex items-center space-x-2">
             <span className="text-xs font-bold text-zinc-400 uppercase tracking-tighter">Active Filters:</span>
             <button 
               onClick={clearFilters}
               className="flex items-center space-x-1 px-2 py-1 bg-blue-50 dark:bg-blue-500/10 text-blue-600 text-[10px] font-bold rounded-md hover:bg-red-50 hover:text-red-500 transition-all"
             >
                <X size={10} />
                <span>Clear</span>
             </button>
           </div>
        )}
      </div>

      {/* Room Grid / List */}
      {filteredRooms.length > 0 ? (
        <div className={cn(
          "grid gap-8",
          viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
        )}>
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <EmptyState 
          title="No rooms matched your search" 
          description="Try adjusting your filters or search for a broader location."
        />
      )}
    </div>
  );
};

export default Rooms;
