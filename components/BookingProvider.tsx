'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import BookingModal from '@/components/home/BookingModal';

interface BookingContextType {
    openBooking: () => void;
}

const BookingContext = createContext<BookingContextType>({ openBooking: () => { } });

export const useBooking = () => useContext(BookingContext);

export default function BookingProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <BookingContext.Provider value={{ openBooking: () => setIsOpen(true) }}>
            {children}
            <BookingModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </BookingContext.Provider>
    );
}
