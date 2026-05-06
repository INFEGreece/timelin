"use client";

import { use } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, MapPin, Music, Trophy, Info, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { HistoricalContextAI } from "@/components/HistoricalContextAI";
import { useFirebase, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

export default function YearDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { firestore } = useFirebase();

  const yearDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'years', id);
  }, [firestore, id]);

  const { data: yearData, isLoading } = useDoc(yearDocRef);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!yearData) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center space-y-6">
        <h1 className="text-4xl font-headline font-bold">Year Not Found</h1>
        <p className="text-muted-foreground">The year you are looking for has not been archived yet.</p>
        <Link href="/">
          <Button variant="outline">Back to Timeline</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-12 space-y-12">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="h-4 w-4" /> Back to Archive
        </Link>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="text-primary border-primary/20">{yearData.yearNumber}</Badge>
                <Badge className="bg-secondary text-white border-none">Grand Final</Badge>
              </div>
              <h1 className="text-6xl font-headline font-bold leading-tight">
                {yearData.hostCity} <span className="text-primary italic">{yearData.yearNumber}</span>
              </h1>
              <div className="flex flex-wrap gap-6 text-muted-foreground">
                <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {yearData.hostCountryId}</span>
                <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {yearData.dateFinal}</span>
              </div>
            </div>

            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src={`https://picsum.photos/seed/esc-${yearData.yearNumber}-large/1200/800`}
                alt={`${yearData.yearNumber} Stage`}
                fill
                className="object-cover"
                data-ai-hint="concert stage performance"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white space-y-2">
                <p className="text-sm font-bold uppercase tracking-widest opacity-80">Official Slogan</p>
                <h2 className="text-3xl font-headline font-bold">{yearData.slogan || "United By Music"}</h2>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <h3 className="text-3xl font-headline font-bold mb-6">Historical Overview</h3>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {yearData.description || "A remarkable year in Eurovision history that brought together artists from across the continent to share their musical heritage."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-primary/5 border-none shadow-none">
                <CardContent className="p-8 space-y-4">
                  <Trophy className="h-10 w-10 text-amber-500" />
                  <div>
                    <h4 className="font-bold text-xl">Winner Entry</h4>
                    <p className="text-primary font-bold italic">"{yearData.winnerEntryId || "TBA"}"</p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    A performance that resonated across Europe, marking its place in the history of the contest.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-secondary/5 border-none shadow-none">
                <CardContent className="p-8 space-y-4">
                  <Music className="h-10 w-10 text-secondary" />
                  <h4 className="font-bold text-xl">Event Statistics</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Participating Countries: {yearData.numParticipatingCountries}</li>
                    <li>• Host City: {yearData.hostCity}</li>
                    <li>• Year: {yearData.yearNumber}</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          <aside className="space-y-8">
            <HistoricalContextAI entityType="year" query={yearData.yearNumber.toString()} />
            
            <Card className="border-none shadow-sm bg-white">
              <CardContent className="p-6 space-y-6">
                <h4 className="font-headline font-bold text-xl flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" /> Key Moments
                </h4>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4">
                      <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center shrink-0">
                        {i}
                      </div>
                      <div>
                        <p className="font-bold text-sm">Archival Record {i}</p>
                        <p className="text-xs text-muted-foreground">Verified detail from the EBU historical collection for {yearData.yearNumber}.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}