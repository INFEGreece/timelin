"use client";

import { use } from "react";
import { Navigation } from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Star, Music, Award, Globe, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { HistoricalContextAI } from "@/components/HistoricalContextAI";
import { useFirebase, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

export default function ArtistDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { firestore } = useFirebase();

  const artistRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'eurostars', id);
  }, [firestore, id]);

  const { data: artist, isLoading } = useDoc(artistRef);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!artist) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <h1 className="text-4xl font-headline font-bold mb-4">Eurostar Not Found</h1>
        <Link href="/eurostars">
          <Button variant="outline">Back to Eurostars</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-12">
        <Link href="/eurostars" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="h-4 w-4" /> Back to Legends
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="relative aspect-square md:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
            <Image 
              src={`https://picsum.photos/seed/${artist.id}/1200/1500`}
              alt={artist.name}
              fill
              className="object-cover"
              data-ai-hint="singer on stage"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-12 left-12 right-12 text-white space-y-4">
              <Badge className="bg-primary/90 text-white border-none">{artist.countryId || "Eurostar"}</Badge>
              <h1 className="text-6xl font-headline font-bold leading-tight">{artist.name}</h1>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                  <span className="font-bold">Archival Legend</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <Badge variant="outline" className="uppercase tracking-widest text-[10px] font-bold">Biography</Badge>
                <div className="h-px flex-1 bg-border" />
              </div>
              <p className="text-2xl font-body text-foreground/80 leading-relaxed italic">
                {artist.bio || "Their journey through the Eurovision Song Contest remains a celebrated part of our musical heritage."}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Beyond their historic participation, {artist.name} has left an indelible mark on the contest. Their performances are often cited as defining moments for {artist.countryId || "their nation"} and the wider Eurovision community.
              </p>
            </section>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-white border shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
                  <Music className="h-6 w-6" />
                </div>
                <h4 className="font-bold">Born/Formed</h4>
                <p className="text-sm text-muted-foreground">{artist.birthDate || "Unknown"}</p>
              </div>
              <div className="p-6 rounded-3xl bg-white border shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Globe className="h-6 w-6" />
                </div>
                <h4 className="font-bold">Impact</h4>
                <p className="text-sm text-muted-foreground">A legacy that spans across borders and generations of Eurovision fans.</p>
              </div>
            </div>

            <HistoricalContextAI entityType="artist" query={artist.name} />

            <section className="pt-8 border-t">
              <h4 className="font-headline font-bold text-2xl mb-6">Accolades & Achievements</h4>
              <div className="space-y-4">
                {[
                  { icon: Award, label: "Archive Spotlight Artist" },
                  { icon: Star, label: "Eurovision Hall of Fame" },
                  { icon: Globe, label: "Cultural Ambassador" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-dashed hover:border-primary/50 transition-colors">
                    <item.icon className="h-5 w-5 text-primary" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}