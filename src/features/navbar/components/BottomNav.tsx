"use client";

import { useState } from "react";
import { BottomNavItems } from "../data/navigation";

export default function BottomNav() {
  const [active, setActive] = useState("Home");
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {BottomNavItems.map(({ id, label, icon: Icon, href }) => (
        <a key={id} href={href} className={active === label ? "nav-item active" : "nav-item"} onClick={() => setActive(label)}>
          <Icon size={20} strokeWidth={active === label ? 2.2 : 1.7} /><span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
