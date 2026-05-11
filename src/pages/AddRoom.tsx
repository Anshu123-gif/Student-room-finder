import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  PlusCircle, 
  MapPin, 
  IndianRupee, 
  Phone, 
  Image as ImageIcon, 
  Upload,
  FileText, 
  CheckSquare, 
  ArrowRight,
  Info,
  Zap,
  X
} from 'lucide-react';
import { useRooms } from '../context/RoomContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { useLayout } from '../hooks/useLayout';
import { cn } from '../utils/cn';

const AddRoom: React.FC = () => {
  const { addRoom } = useRooms();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useLayout();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    rent: '',
    location: '',
    description: '',
    contact: '',
    imageUrl: '',
    type: 'Single' as any,
    availability: 'available' as any,
    facilities: [] as string[],
  });

  const [newFacility, setNewFacility] = useState('');
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        showToast('Image size should be less than 2MB', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData(prev => ({ ...prev, imageUrl: base64String }));
        setPreviewImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const facilityOptions = [
    'Wi-Fi', 'AC', 'Power Backup', 'Laundry', 'Food', 'Cleaning', 
    'Parking', 'Gym', 'Fridge', 'CCTV', 'Attached Bathroom', 'LIFT'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsLoading(true);
    try {
      if (!formData.imageUrl) {
        showToast('Please upload an image or provide an image link', 'error');
        setIsLoading(false);
        return;
      }
      const parsedRent = parseInt(formData.rent.replace(/,/g, ''));
      if (isNaN(parsedRent)) {
        showToast('Please enter a valid rent amount', 'error');
        setIsLoading(false);
        return;
      }

      addRoom({
        ...formData,
        rent: parsedRent,
        ownerId: user.id,
      });
      showToast('Room listed successfully!', 'success');
      navigate('/rooms');
    } catch (err) {
      showToast('Failed to add room', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFacility = (facility: string) => {
    setFormData(prev => ({
      ...prev,
      facilities: prev.facilities.includes(facility)
        ? prev.facilities.filter(f => f !== facility)
        : [...prev.facilities, facility]
    }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-4 tracking-tighter leading-tight italic">
          List your <span className="text-blue-600">property</span>
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg">
          Reach thousands of students searching for their next home.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
        {/* Basic Info Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl shadow-zinc-200/50 dark:shadow-none"
        >
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-8 border-b border-zinc-50 dark:border-zinc-800 pb-4 flex items-center space-x-3">
             <Info className="text-blue-600" size={24} />
             <span>Basic Information</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Property Title</label>
              <div className="relative group">
                <FileText className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                <input
                  type="text"
                  required
                  placeholder="e.g., Luxury Single Room near IIT Delhi"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Monthly Rent</label>
              <div className="relative group">
                <IndianRupee className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                <input
                  type="number"
                  required
                  placeholder="e.g., 8500"
                  value={formData.rent}
                  onChange={e => setFormData({ ...formData, rent: e.target.value })}
                  className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Location</label>
              <div className="relative group">
                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                <input
                  type="text"
                  required
                  placeholder="Area, City"
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })}
                  className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white font-medium"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Detailed Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-[3.5rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl shadow-zinc-200/50 dark:shadow-none"
        >
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-8 border-b border-zinc-50 dark:border-zinc-800 pb-4 flex items-center space-x-3">
             <Zap className="text-yellow-500" size={24} />
             <span>Facilities & Details</span>
          </h3>

          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Available Amenities</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {facilityOptions.map(facility => (
                  <button
                    key={facility}
                    type="button"
                    onClick={() => toggleFacility(facility)}
                    className={cn(
                      "group p-4 rounded-2xl border-2 transition-all flex items-center justify-between font-bold text-sm h-14",
                      formData.facilities.includes(facility)
                        ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20"
                        : "bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-blue-300"
                    )}
                  >
                    <span>{facility}</span>
                    {formData.facilities.includes(facility) ? <PlusCircle size={16} className="rotate-45 transition-transform" /> : <div className="w-4 h-4 rounded-full border-2 border-zinc-200" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
               <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Room Type</label>
                  <select
                    value={formData.type}
                    onChange={e => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full px-6 py-5 rounded-[1.5rem] bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all dark:text-white font-bold"
                  >
                    <option value="Single">Single Room</option>
                    <option value="Double">Double Sharing</option>
                    <option value="Shared">Multiple Sharing</option>
                    <option value="PG">Full PG</option>
                  </select>
               </div>
               
               <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Contact Number</label>
                  <div className="relative group">
                    <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                    <input
                      type="tel"
                      required
                      placeholder="+91 12345 67890"
                      value={formData.contact}
                      onChange={e => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white font-medium"
                    />
                  </div>
               </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between ml-1">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Image</label>
                <span className="text-[10px] text-zinc-400 italic">Upload or paste URL</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="relative group">
                    <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                    <input
                      type="url"
                      placeholder="Paste image link (Unsplash, etc.)"
                      value={formData.imageUrl.startsWith('data:') ? '' : formData.imageUrl}
                      onChange={e => {
                        setFormData({ ...formData, imageUrl: e.target.value });
                        setPreviewImage(e.target.value);
                      }}
                      className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white font-medium italic"
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="flex items-center justify-center space-x-3 w-full py-5 rounded-[1.5rem] bg-blue-50 dark:bg-blue-900/10 border-2 border-dashed border-blue-200 dark:border-blue-800 hover:border-blue-400 transition-all cursor-pointer group"
                    >
                      <Upload size={20} className="text-blue-600 group-hover:scale-110 transition-transform" />
                      <span className="font-bold text-blue-600">Choose Image File</span>
                    </label>
                  </div>
                </div>

                <div className="relative aspect-video rounded-[1.5rem] bg-zinc-100 dark:bg-zinc-800 overflow-hidden border border-zinc-200 dark:border-zinc-700 flex items-center justify-center">
                  {(previewImage || formData.imageUrl) ? (
                    <>
                      <img 
                        src={previewImage || formData.imageUrl} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                        onError={() => setPreviewImage(null)}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setFormData(prev => ({ ...prev, imageUrl: '' }));
                          setPreviewImage(null);
                        }}
                        className="absolute top-3 right-3 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors backdrop-blur-md"
                      >
                        <X size={16} />
                      </button>
                    </>
                  ) : (
                    <div className="text-center space-y-2 text-zinc-400">
                      <ImageIcon size={32} className="mx-auto opacity-20" />
                      <p className="text-xs font-medium">Image Preview</p>
                    </div>
                  )}
                </div>
              </div>
              <p className="text-[10px] text-zinc-400 italic ml-1">Images should be square or landscape. Max size 2MB.</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Room Description</label>
              <textarea
                required
                rows={4}
                placeholder="Mention specific details about locality, rules, move-in date etc."
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-8 py-6 rounded-[2rem] bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white font-medium italic"
              />
            </div>
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 0.2 }}
           className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-blue-600 p-10 rounded-[3rem] shadow-2xl shadow-blue-500/20"
        >
          <div className="text-white">
            <h4 className="text-2xl font-black mb-2 tracking-tight">Final Step</h4>
            <p className="text-blue-100 font-medium opacity-80">By listing, you agree to our fair house guidelines for students.</p>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto px-16 py-6 bg-white text-blue-600 rounded-[2rem] font-black text-xl hover:bg-zinc-100 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center space-x-3 shadow-xl"
          >
            {isLoading ? (
              <div className="w-7 h-7 border-4 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
            ) : (
              <>
                <span>Publish Listing</span>
                <ArrowRight size={24} />
              </>
            )}
          </button>
        </motion.div>
      </form>
    </div>
  );
};

export default AddRoom;
