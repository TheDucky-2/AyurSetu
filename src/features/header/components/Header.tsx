"use client";

import { Bell, ChevronDown, MapPin, Menu } from "lucide-react";
import { useState } from "react";
import { Brand } from "@/components/brand/Brand";
import {MobileNavMenu} from "@/features/navbar";
import { Button } from "@/components/ui/button";

const cities = ["Dehradun", "Rishikesh", "Delhi", "Jaipur", "Bengaluru", "Kochi", "Mumbai"];



export default function Header() {
  const [city, setCity] = useState("Dehradun");
  const [open, setOpen] = useState(false);
  const [openMobileNavMenu, setOpenMobileNavMenu] = useState(false);




  const OnCloseMobileNavMenu = () => {
    setOpenMobileNavMenu(false)
  }

  return (
    <header className="topbar">
      <div className="topbar-main">
        <Brand />
        <Button
        size={`lg`}
        onClick={() => setOpenMobileNavMenu(true)}
        variant={`ghost`}>

            <Menu size={20}/>
        </Button>
        <MobileNavMenu isOpen={openMobileNavMenu} onClose={OnCloseMobileNavMenu}/>
      </div>
      <div className="welcome-row " >
        <div>
          <p className="eyebrow">A LITTLE MORE BALANCE, EVERY DAY</p>
          <h1>Discover your path<br /><em>to wellness.</em></h1>
        </div>
        <div className="location-wrap">
          <button className="location-pill" onClick={() => setOpen(!open)} aria-expanded={open}>
            <MapPin size={15} />
            <span><small>YOUR LOCATION</small><strong>{city}</strong></span>
            <ChevronDown size={15} />
          </button>
          {open && (
            <div className="city-menu">
              {cities.map((item) => (
                <button key={item} onClick={() => { setCity(item); setOpen(false); }}>
                  {item}{city === item ? " ✓" : ""}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
