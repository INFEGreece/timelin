"use client";

import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flag, Music, Trophy, Loader2 } from "lucide-react";
import Image from "next/image";
import { useFirebase, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";

export default function CountriesPage() {
  const { firestore } = useFirebase();

  const countriesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'countries'), orderBy('name', 'asc'));
  }, [firestore]);

  const { data: countries, isLoading } = useCollection(countriesQuery);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-16 space-y-12">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-5xl font-headline font-bold">Participating <span className="text-primary italic">Nations</span></h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            From the founding seven to the modern era. Explore the legacy of every nation that has graced the Eurovision stage.
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : countries && countries.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((country) => (
              <Card key={country.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all bg-white group">
                <div className="relative h-32">
                  <Image 
                    src={`https://picsum.photos/seed/${country.id}/800/400`}
                    alt={country.name}
                    fill
                    className="object-cover opacity-20 grayscale group-hover:grayscale-0 transition-all"
                    data-ai-hint="european flag"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-3xl font-headline font-bold">{country.name}</h3>
                  </div>
                </div>
                <CardContent className="p-6 grid grid-cols-2 gap-4 border-t">
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">ISO Code</p>
                    <p className="font-bold flex items-center justify-center gap-1">
                      <Flag className="h-3 w-3 text-primary" /> {country.isoCode}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">ID</p>
                    <p className="font-bold text-xs truncate">
                      {country.id}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed">
            <Flag className="h-12 w-12 mx-auto mb-4 opacity-20" />
            <p className="text-lg font-medium">Borders are opening.</p>
            <p className="text-sm text-muted-foreground">Admin: Start adding countries to see the map grow.</p>
          </div>
        )}
      </main>
    </div>
  );
}