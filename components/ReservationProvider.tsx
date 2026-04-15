"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ReservationModal from "@/components/ReservationModal";

export default function ReservationProvider() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Navbar onReserve={() => setOpen(true)} />
      <HeroSection onReserve={() => setOpen(true)} />
      <ReservationModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
