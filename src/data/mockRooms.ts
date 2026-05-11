export interface Room {
  id: string;
  title: string;
  rent: number;
  location: string;
  description: string;
  facilities: string[];
  contact: string;
  imageUrl: string;
  availability: 'available' | 'occupied';
  type: 'Single' | 'Double' | 'Shared' | 'PG';
  ownerId: string;
  createdAt: string;
}

export const mockRooms: Room[] = [
  {
    id: '1',
    title: 'Modern Single Room near University',
    rent: 8000,
    location: 'North Campus, Delhi',
    description: 'A cozy single room with great natural light, located 5 minutes away from the main university gate.',
    facilities: ['Wi-Fi', 'AC', 'Power Backup', 'Laundry'],
    contact: '+91 9876543210',
    imageUrl: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45?auto=format&fit=crop&q=80&w=800',
    availability: 'available',
    type: 'Single',
    ownerId: 'owner1',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Premium PG for Girls',
    rent: 12000,
    location: 'South Extension, Delhi',
    description: 'Fully furnished PG with 3-tier security, nutritious food, and attached balcony.',
    facilities: ['Food', 'CCTV', 'Attached Bathroom', 'Cleaning'],
    contact: '+91 9123456789',
    imageUrl: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=800',
    availability: 'available',
    type: 'PG',
    ownerId: 'owner2',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Spacious Double Sharing Room',
    rent: 6500,
    location: 'Laxmi Nagar, Delhi',
    description: 'Affordable double sharing room ideal for students starting their college journey.',
    facilities: ['Fan', 'Study Table', 'Common Kitchen'],
    contact: '+91 9988776655',
    imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800',
    availability: 'occupied',
    type: 'Double',
    ownerId: 'owner1',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Minimalist Studio Apartment',
    rent: 15000,
    location: 'Gurgaon, Sector 44',
    description: 'State-of-the-art studio apartment with all-in-one kitchen and living space.',
    facilities: ['Smart Lock', 'Gym', 'Parking', 'Fridge'],
    contact: '+91 9444455555',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
    availability: 'available',
    type: 'Single',
    ownerId: 'owner3',
    createdAt: new Date().toISOString(),
  }
];
