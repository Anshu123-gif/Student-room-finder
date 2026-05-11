import React, { createContext, useContext, useEffect, useState } from 'react';
import { Room, mockRooms } from '../data/mockRooms';

interface RoomContextType {
  rooms: Room[];
  addRoom: (room: Omit<Room, 'id' | 'createdAt'>) => void;
  toggleSavedRoom: (roomId: string) => void;
  savedRoomIds: string[];
  isRoomSaved: (roomId: string) => boolean;
}

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [savedRoomIds, setSavedRoomIds] = useState<string[]>([]);

  useEffect(() => {
    const storedRooms = localStorage.getItem('rooms');
    if (storedRooms) {
      setRooms(JSON.parse(storedRooms));
    } else {
      setRooms(mockRooms);
      localStorage.setItem('rooms', JSON.stringify(mockRooms));
    }

    const storedSaved = localStorage.getItem('savedRooms');
    if (storedSaved) {
      setSavedRoomIds(JSON.parse(storedSaved));
    }
  }, []);

  const addRoom = (roomData: Omit<Room, 'id' | 'createdAt'>) => {
    const newRoom: Room = {
      ...roomData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updatedRooms = [newRoom, ...rooms];
    setRooms(updatedRooms);
    localStorage.setItem('rooms', JSON.stringify(updatedRooms));
  };

  const toggleSavedRoom = (roomId: string) => {
    setSavedRoomIds(prev => {
      const isSaved = prev.includes(roomId);
      const updated = isSaved 
        ? prev.filter(id => id !== roomId) 
        : [...prev, roomId];
      localStorage.setItem('savedRooms', JSON.stringify(updated));
      return updated;
    });
  };

  const isRoomSaved = (roomId: string) => savedRoomIds.includes(roomId);

  return (
    <RoomContext.Provider value={{ rooms, addRoom, toggleSavedRoom, savedRoomIds, isRoomSaved }}>
      {children}
    </RoomContext.Provider>
  );
};

export const useRooms = () => {
  const context = useContext(RoomContext);
  if (!context) throw new Error('useRooms must be used within RoomProvider');
  return context;
};
