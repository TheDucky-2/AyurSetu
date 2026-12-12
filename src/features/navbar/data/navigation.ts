import { Home, Compass, MessageSquare, UserRound,
    House,
  MapPin,
  Leaf,
  Flower2,
  Bookmark,
  ClipboardList,
  Info,
  Phone,
 } from "lucide-react";
import { BottomNavItem, MobileNavMenuLink } from "../types";


export const BottomNavItems: BottomNavItem[] = [
  { id: "home", label: "Home", icon: Home, href: "/" },
  { id: "explore", label: "Explore", icon: Compass, href: "/categories" },
  { id: "enquiries", label: "Enquiries", icon: MessageSquare, href: "/enquiries" },
  { id: "profile", label: "Profile", icon: UserRound, href: "/profile" }
];


export const MobileMenuExploreLinks: MobileNavMenuLink[] = [
  { id: "home", label: "Home", href: "/", icon: House },
  { id: "explore-centres", label: "Explore Centres", href: "/centres", icon: MapPin },
  { id: "ayurvedic-therapies", label: "Ayurvedic Therapies", href: "/wellness", icon: Leaf },
  { id: "panchakarma", label: "Panchakarma", href: "/panchakarma", icon: Flower2 },
];

export const MobileMenuAccountLinks: MobileNavMenuLink[] = [
  { id: "saved-centres", label: "Saved Centres", href: "/saved-centres", icon: Bookmark },
  { id: "my-enquiries", label: "My Enquiries", href: "/enquiries", icon: ClipboardList },
  { id: "my-profile", label: "My Profile", href: "/profile", icon: UserRound },
];

export const MobileMenuMoreLinks: MobileNavMenuLink[] = [
  { id: "about-ayursetu", label: "About AyurSetu", href: "/about", icon: Info },
  { id: "contact-us", label: "Contact Us", href: "/contact", icon: Phone },
];