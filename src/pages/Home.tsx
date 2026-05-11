import React from 'react';
import { ArrowRight, Search, ShieldCheck, Zap, Users, Star, ArrowUpRight, Home as HomeIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useRooms } from '../context/RoomContext';
import { useAuth } from '../context/AuthContext';
import { useLayout } from '../hooks/useLayout';
import RoomCard from '../components/RoomCard';
import { cn } from '../utils/cn';

const Home: React.FC = () => {
  const { rooms } = useRooms();
  const { user } = useAuth();
  const { showToast } = useLayout();
  const navigate = useNavigate();
  const featuredRooms = rooms.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-16 md:py-32 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-6">
              <Star size={14} className="fill-blue-500" />
              <span>Trusted by 10,000+ Students</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1] mb-8">
              Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Perfect Stay</span> Without Brokerage.
            </h1>
            <p className="text-xl text-zinc-500 dark:text-zinc-400 mb-10 leading-relaxed max-w-lg">
              The easiest way for students and interns to find accommodation in a new city. Directly connect with owners.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => navigate('/rooms')}
                className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center transition-all shadow-xl shadow-blue-500/30 hover:-translate-y-1"
              >
                Explore Rooms
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => {
                  if (!user) {
                    navigate('/signup?role=owner&redirect=/add-room');
                  } else if (user.role === 'owner') {
                    navigate('/add-room');
                  } else {
                    showToast('Please login as a Property Owner to list rooms', 'error');
                  }
                }}
                className="px-8 py-4 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 rounded-2xl font-bold hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all"
              >
                Post a Room
              </button>
            </div>

            <div className="mt-12 flex items-center space-x-8 text-zinc-500">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-white dark:border-zinc-900"
                  />
                ))}
              </div>
              <p className="text-sm font-medium">Join 500+ student hosts</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl skew-y-1 transform scale-95 group hover:scale-100 hover:skew-y-0 transition-all duration-700">
              <img
                src="https://images.unsplash.com/photo-1522770179533-24471fcdba45?auto=format&fit=crop&q=80&w=1000"
                alt="Room"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute bottom-10 left-10 right-10">
                <div className="backdrop-blur-xl bg-white/20 border border-white/30 rounded-3xl p-6 text-white shadow-2xl">
                  <div className="flex justify-between items-center mb-4">
                    <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Featured</span>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Modern PG in South Delhi</h3>
                  <p className="text-white/80 text-sm mb-4 line-clamp-2">5 minutes walk from Metro Station. High-speed Wi-Fi, 3 meals included, and professional housekeeping.</p>
                  <div className="flex justify-between items-center">
                    <span className="text-3xl font-bold">₹10,500<span className="text-sm font-normal text-white/60">/mo</span></span>
                    <Link to="/rooms/1" className="bg-white text-zinc-900 p-3 rounded-2xl hover:scale-110 transition-transform">
                      <ArrowUpRight size={24} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background blobs */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -z-10 animate-pulse delay-700" />
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-zinc-50 dark:bg-zinc-900/50 py-24 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4">Why choose Studestay?</h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto text-lg underline-offset-4">
            We focus on making student life simpler by removing the middleman.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Zap,
              title: "Zero Brokerage",
              desc: "Don't pay hefty brokerage fees. Connect directly with owners and save one month's rent.",
              color: "blue"
            },
            {
              icon: ShieldCheck,
              title: "Verified Listings",
              desc: "Every listing on our platform undergoes a manual verification process to ensure your safety.",
              color: "emerald"
            },
            {
              icon: Users,
              title: "Verified Roommates",
              desc: "Looking for a roommate? Chat with other students and find someone with matching vibes.",
              color: "indigo"
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-zinc-900 p-10 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transform group-hover:rotate-6 transition-transform",
                item.color === 'blue' ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10" :
                item.color === 'emerald' ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10" :
                "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10"
              )}>
                <item.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">{item.title}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed italic">"{item.desc}"</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Search Bar Landing Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="bg-blue-600 rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Ready to find your new home?</h2>
              <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                Enter your preferred location or college name and see available rooms instantly.
              </p>
              
              <div className="max-w-xl mx-auto relative group">
                <input
                  type="text"
                  placeholder="Where are you moving to?"
                  className="w-full pl-14 pr-4 py-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all text-lg"
                  onFocus={() => navigate('/rooms')}
                />
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/70" size={24} />
              </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
         </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">Handpicked Rooms</h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg">Top rated rooms and PGs by students like you.</p>
          </div>
          <Link to="/rooms" className="group flex items-center space-x-2 text-blue-600 font-bold hover:text-blue-700 transition-colors">
            <span>View all rooms</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredRooms.map((room) => (
            <motion.div key={room.id} variants={itemVariants}>
              <RoomCard room={room} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-12 md:p-24 rounded-[3.5rem] bg-zinc-900 dark:bg-zinc-800 text-white relative overflow-hidden transition-all group">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Are you an owner?</h2>
            <p className="text-zinc-400 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              List your property for free and reach thousands of students searching for their next home. No intermediary fees.
            </p>
            <button
               onClick={() => {
                 if (!user) {
                   navigate('/signup?role=owner&redirect=/add-room');
                 } else if (user.role === 'owner') {
                   navigate('/add-room');
                 } else {
                   showToast('Please login as a Property Owner to list rooms', 'error');
                 }
               }}
              className="px-12 py-5 bg-white text-zinc-900 rounded-2xl font-black text-lg hover:bg-zinc-100 transition-all active:scale-95 shadow-xl shadow-black/20"
            >
              List Property Now
            </button>
          </div>
          <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
             <HomeIcon size={300} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
