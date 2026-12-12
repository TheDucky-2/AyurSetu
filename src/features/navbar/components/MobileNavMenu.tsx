
"use client";

import Link from "next/link";
import {
  Leaf,
  ChevronRight,
  ArrowUpRight,
  Menu,
  Handshake,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { MobileNavMenuLink } from "../types";
import { MobileMenuAccountLinks, MobileMenuExploreLinks, MobileMenuMoreLinks } from "../data/navigation";
import { Brand } from "@/features/Brand";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileNavMenu({ isOpen, onClose }: MobileMenuProps) {
  const renderLinks = (
    links: MobileNavMenuLink[]
  ) => (
    <div className="mobile-menu-links">
      {links.map(({ label, href, icon: Icon }) => (
        <SheetClose key={href}>
          <Link href={href} className="mobile-menu-link">
            <Icon size={19} strokeWidth={1.7} />
            <span>{label}</span>
            <ChevronRight size={16} className="mobile-menu-chevron" />
          </Link>
        </SheetClose>
      ))}
    </div>
  );

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()} >
    
      <SheetContent
        side="right"
        className="mobile-menu-drawer"
      >
        <SheetHeader className="mobile-menu-header">
          <div className="flex items-center">
            <Brand/>

            <SheetTitle className="sr-only">
              AyurSetu navigation
            </SheetTitle>
          </div>

          <div>
          <SheetDescription className="mobile-menu-tagline">
            <Handshake size={18}/>CONNECTING YOU WITH TRADITIONAL WELLNESS
          </SheetDescription>
          </div>

          

        </SheetHeader>

        <nav className="mobile-menu-content">

          <section className="mobile-menu-section">
            <p className="mobile-menu-label">EXPLORE</p>
            {renderLinks(MobileMenuExploreLinks)}
          </section>

          <section className="mobile-menu-section">
            <p className="mobile-menu-label">YOUR ACCOUNT</p>
            {renderLinks(MobileMenuAccountLinks)}
          </section>

          <section className="mobile-menu-section">
            <p className="mobile-menu-label">MORE</p>
            {renderLinks(MobileMenuMoreLinks)}
          </section>

          <SheetClose className={`w-full`}>
            <Link
              href="/partner-registration"
              className="mobile-menu-partner"
            >
              <span>
                <small>GROW WITH AYURSETU</small>
                <strong>Become a Partner</strong>
              </span>
              <ArrowUpRight size={19} />
            </Link>
          </SheetClose>
        </nav>

        <div className="mobile-menu-footer">
          <Leaf size={17} />
          <p>Your wellness journey starts here.</p>
          <small>© {new Date().getFullYear()} AyurSetu</small>
        </div>
      </SheetContent>
    </Sheet>
  );
}
