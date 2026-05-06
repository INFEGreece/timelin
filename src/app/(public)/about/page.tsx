"use client";

import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Sparkles, History, Globe } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-16 space-y-24">
        <section className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-6xl font-headline font-bold leading-tight">
              Preserving a <span className="text-primary italic">Musical Legacy</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Eurovision Chronicle is a non-profit archival project dedicated to documenting the rich history of the Eurovision Song Contest. From the early black-and-white broadcasts in Lugano to the dazzling digital spectacles of today.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-headline font-bold text-primary">1956</h4>
                <p className="text-sm text-muted-foreground">Archive Start Date</p>
              </div>
              <div>
                <h4 className="text-4xl font-headline font-bold text-secondary">70+</h4>
                <p className="text-sm text-muted-foreground">Years Cataloged</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl rotate-3">
            <Image 
              src="https://picsum.photos/seed/archive/1000/1000"
              alt="Archival footage"
              fill
              className="object-cover"
              data-ai-hint="old television"
            />
            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-12">
          <Card className="border-none shadow-sm bg-white p-8 space-y-4">
            <History className="h-10 w-10 text-primary" />
            <h3 className="text-2xl font-headline font-bold">Accuracy</h3>
            <p className="text-muted-foreground">Every result and date is cross-referenced with official European Broadcasting Union records.</p>
          </Card>
          <Card className="border-none shadow-sm bg-white p-8 space-y-4">
            <Sparkles className="h-10 w-10 text-secondary" />
            <h3 className="text-2xl font-headline font-bold">AI Enhanced</h3>
            <p className="text-muted-foreground">Leveraging generative AI to provide unique insights and hidden facts about contest history.</p>
          </Card>
          <Card className="border-none shadow-sm bg-white p-8 space-y-4">
            <Globe className="h-10 w-10 text-primary" />
            <h3 className="text-2xl font-headline font-bold">Community</h3>
            <p className="text-muted-foreground">A platform built by fans, for fans, to ensure our shared heritage is never forgotten.</p>
          </Card>
        </section>

        <section className="text-center max-w-3xl mx-auto space-y-8 bg-primary/5 p-12 rounded-[3rem]">
          <Heart className="h-12 w-12 text-primary mx-auto fill-primary" />
          <h2 className="text-4xl font-headline font-bold">Join the Chronicle</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Are you a Eurovision enthusiast with rare media or historical knowledge? We are always looking for curators to help expand our archive.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors">
              Contact Archive
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
