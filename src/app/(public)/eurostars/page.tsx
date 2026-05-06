"use client";

import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ArrowRight, Loader2, Music } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useFirebase, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";

export default function EurostarsPage() {
  const { firestore } = useFirebase();

  const starsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'eurostars'), orderBy('name', 'asc'));
  }, [firestore]);

  const { data: stars, isLoading } = useCollection(starsQuery);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-16 space-y-12">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-5xl font-headline font-bold">The <span className="text-primary italic">Eurostars</span></h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            The icons, the voices, and the performers who shaped Eurovision into a global phenomenon.
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : stars && stars.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stars.map((artist) => (
              <Card key={artist.id} className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-white">
                <div className="relative h-64 overflow-hidden">
                  <Image 
                    src={`https://picsum.photos/seed/${artist.id}/600/400`}
                    alt={artist.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint="singer profile"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <Badge className="mb-2 bg-primary/90 hover:bg-primary border-none">{artist.countryId || "Artist"}</Badge>
                    <h3 className="text-2xl font-headline font-bold">{artist.name}</h3>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-2 text-sm text-secondary font-bold">
                    <Star className="h-4 w-4 fill-secondary" />
                    Archive Legend
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {artist.bio || "No biography available in the archive yet."}
                  </p>
                  <div className="pt-2">
                    <Link href={`/eurostars/${artist.id}`} className="text-sm font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      View Legacy <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed">
            <Music className="h-12 w-12 mx-auto mb-4 opacity-20" />
            <p className="text-lg font-medium">The hall of fame is waiting.</p>
            <p className="text-sm text-muted-foreground">Log in as a curator to add the first Eurostar.</p>
          </div>
        )}
      </main>
    </div>
  );
}