"use client";

import { useState } from "react";
import { Home, Compass, MessageSquare, UserRound } from "lucide-react";

const items = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Explore", icon: Compass, href: "/categories" },
  { label: "Enquiries", icon: MessageSquare, href: "mailto:hello@ayursetu.in?subject=My%20enquiries" },
  { label: "Profile", icon: UserRound, href: "mailto:hello@ayursetu.in?subject=AyurSetu%20profile" }
];

export function BottomNav() {
  const [active, setActive] = useState("Home");
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map(({ label, icon: Icon, href }) => (
        <a key={label} href={href} className={active === label ? "nav-item active" : "nav-item"} onClick={() => setActive(label)}>
          <Icon size={20} strokeWidth={active === label ? 2.2 : 1.7} /><span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
