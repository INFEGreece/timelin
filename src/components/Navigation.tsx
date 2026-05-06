"use client";

import Link from "next/link";
import { Search, History, Star, Flag, Music, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-headline font-bold text-primary italic">Eurovision Chronicle</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="flex items-center gap-1 hover:text-primary transition-colors">
              <History className="h-4 w-4" /> Timeline
            </Link>
            <Link href="/eurostars" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Star className="h-4 w-4" /> Eurostars
            </Link>
            <Link href="/countries" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Flag className="h-4 w-4" /> Countries
            </Link>
            <Link href="/national-finals" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Music className="h-4 w-4" /> Finals
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
          </Button>
          <div className="hidden md:flex items-center relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input 
              type="search" 
              placeholder="Search history..." 
              className="h-9 w-64 rounded-full bg-muted pl-8 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <Link href="/admin/login">
            <Button variant="outline" size="sm" className="gap-2">
              <UserCircle className="h-4 w-4" />
              Admin
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
