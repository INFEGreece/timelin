"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Calendar } from "lucide-react";
import { YEARS, EurovisionYear } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function EurovisionTimeline() {
  const [activeYear, setActiveYear] = useState<EurovisionYear>(YEARS[0]);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full space-y-12">
      <div className="relative">
        <div 
          ref={scrollRef}
          className="timeline-scroll flex overflow-x-auto gap-8 pb-8 pt-4 px-4 scroll-smooth no-scrollbar"
        >
          {YEARS.map((year) => (
            <motion.button
              key={year.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveYear(year)}
              className={`flex-shrink-0 flex flex-col items-center gap-4 group ${
                activeYear.id === year.id ? "opacity-100" : "opacity-60"
              }`}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                activeYear.id === year.id 
                  ? "border-primary bg-primary text-white shadow-lg shadow-primary/20 scale-110" 
                  : "border-muted group-hover:border-primary/50 text-muted-foreground"
              }`}>
                <span className="text-lg font-bold font-headline">{year.year}</span>
              </div>
              <div className={`h-1 w-full rounded-full ${
                activeYear.id === year.id ? "bg-primary" : "bg-muted"
              }`} />
            </motion.button>
          ))}
        </div>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      </div>

      <motion.div
        key={activeYear.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="overflow-hidden border-none shadow-2xl bg-white/50 backdrop-blur-sm">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative h-64 md:h-auto overflow-hidden">
              <Image 
                src={`https://picsum.photos/seed/esc-${activeYear.year}/800/600`}
                alt={`${activeYear.year} Eurovision`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                data-ai-hint="eurovision stage"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
              <div className="absolute bottom-4 left-4 md:hidden">
                <Badge variant="secondary" className="bg-primary/90 text-white border-none">
                  {activeYear.hostCountry}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-8 md:p-12 space-y-6">
              <div className="space-y-2">
                <Badge variant="outline" className="text-primary border-primary/20 uppercase tracking-widest text-[10px] font-bold">
                  Historical Highlight
                </Badge>
                <h2 className="text-4xl md:text-5xl font-headline font-bold text-foreground leading-tight">
                  {activeYear.year}: {activeYear.hostCity}
                </h2>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <span className="flex items-center gap-1.5 text-sm">
                    <Calendar className="h-4 w-4" />
                    {activeYear.hostCountry}
                  </span>
                </div>
              </div>

              <p className="text-lg text-foreground/70 leading-relaxed font-body">
                {activeYear.summary}
              </p>

              <div className="grid grid-cols-2 gap-8 pt-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Winner</h4>
                  <p className="text-xl font-headline font-bold text-secondary">{activeYear.winnerArtist}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Song</h4>
                  <p className="text-xl font-headline font-bold text-primary italic">"{activeYear.winner}"</p>
                </div>
              </div>

              <div className="pt-6">
                <Link href={`/years/${activeYear.id}`}>
                  <Button className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white font-medium gap-2">
                    Explore Year <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
