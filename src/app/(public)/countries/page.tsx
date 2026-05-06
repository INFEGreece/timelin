"use client";

import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flag, Music, Trophy } from "lucide-react";
import Image from "next/image";

const COUNTRIES = [
  { name: "Sweden", joinYear: 1958, wins: 7, entries: 63, color: "bg-blue-600" },
  { name: "Ireland", joinYear: 1965, wins: 7, entries: 56, color: "bg-green-600" },
  { name: "Norway", joinYear: 1960, wins: 3, entries: 61, color: "bg-red-600" },
  { name: "Switzerland", joinYear: 1956, wins: 3, entries: 64, color: "bg-red-700" },
  { name: "Italy", joinYear: 1956, wins: 3, entries: 49, color: "bg-green-700" },
  { name: "Luxembourg", joinYear: 1956, wins: 5, entries: 38, color: "bg-blue-400" },
];

export default function CountriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-16 space-y-12">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-5xl font-headline font-bold">Participating <span className="text-primary italic">Nations</span></h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            From the founding seven to the modern era of 50+ participants. Explore the legacy of every nation that has graced the Eurovision stage.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COUNTRIES.map((country) => (
            <Card key={country.name} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all bg-white group">
              <div className="relative h-32">
                <Image 
                  src={`https://picsum.photos/seed/${country.name}/800/400`}
                  alt={country.name}
                  fill
                  className="object-cover opacity-20 grayscale group-hover:grayscale-0 transition-all"
                  data-ai-hint="european flag"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-3xl font-headline font-bold">{country.name}</h3>
                </div>
              </div>
              <CardContent className="p-6 grid grid-cols-3 gap-4 border-t">
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Joined</p>
                  <p className="font-bold flex items-center justify-center gap-1">
                    <Flag className="h-3 w-3 text-primary" /> {country.joinYear}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Wins</p>
                  <p className="font-bold flex items-center justify-center gap-1">
                    <Trophy className="h-3 w-3 text-amber-500" /> {country.wins}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Entries</p>
                  <p className="font-bold flex items-center justify-center gap-1">
                    <Music className="h-3 w-3 text-secondary" /> {country.entries}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
