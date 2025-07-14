import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BookingZoneSelector } from '../widgets/bookingZoneSelector';
import { BillyardPage } from '@/pages/BillyardPage/BillyardPage';
import { PlayStationPage } from '@/pages/PlayStationPage/PlayStationPage';
import { KaraokePage } from '@/pages/KaraokePage/KaraokePage';
import { AdminPage } from '@/pages/Admin/components/Admin';
import { Zone } from '@/pages/Zone/components/Zone';
import { Login } from '@/pages/Admin/components/Login';
import { CanvasPage } from '@/pages/Canvas/components/CanvasPage';
import { BookingPage } from '@/pages/BookingPage/BookingPage';

export const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate replace to="/booking" />} />
      <Route path="/booking" element={<Zone />} />
      <Route path="/booking/karaoke" element={<KaraokePage />} />
      <Route path="/booking/playstation" element={<PlayStationPage />} />
      <Route path="/booking/billyard" element={<BillyardPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/canvas" element={<CanvasPage />} />
      <Route path="/booking/:zoneId" element={<BookingPage />} />
    </Routes>
  </BrowserRouter>
);
