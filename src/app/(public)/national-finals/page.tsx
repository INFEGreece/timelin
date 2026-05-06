"use client";

import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music, Star, ExternalLink } from "lucide-react";
import Image from "next/image";

const FINALS = [
  { name: "Melodifestivalen", country: "Sweden", description: "The biggest music show in Sweden, selecting their Eurovision entry since 1959.", iconicWinner: "Waterloo (1974)" },
  { name: "Sanremo Music Festival", country: "Italy", description: "The inspiration for Eurovision itself, Italy's historic festival selects their champions.", iconicWinner: "Zitti e buoni (2021)" },
  { name: "Festival da Canção", country: "Portugal", description: "Portugal's longest-running television show and selection process.", iconicWinner: "Amar pelos dois (2017)" },
  { name: "Eesti Laul", country: "Estonia", description: "A modern, eclectic competition that has defined the Estonian sound for years.", iconicWinner: "Goodbye to Yesterday (2015)" },
];

export default function NationalFinalsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-16 space-y-12">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-5xl font-headline font-bold">The <span className="text-primary italic">National Finals</span></h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            The road to Eurovision begins at home. Discover the historic competitions where legends are born.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {FINALS.map((final) => (
            <Card key={final.name} className="overflow-hidden border-none shadow-sm bg-white">
              <div className="relative h-48">
                <Image 
                  src={`https://picsum.photos/seed/${final.name}/800/600`}
                  alt={final.name}
                  fill
                  className="object-cover"
                  data-ai-hint="music festival stage"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/90 text-primary border-none">{final.country}</Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-headline font-bold flex items-center justify-between">
                  {final.name}
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{final.description}</p>
                <div className="p-3 bg-muted rounded-lg flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Star className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Iconic Winner</p>
                    <p className="text-sm font-bold">{final.iconicWinner}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
