import { Navigation } from "@/components/Navigation";
import { EurovisionTimeline } from "@/components/EurovisionTimeline";
import { HistoricalContextAI } from "@/components/HistoricalContextAI";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-12 md:py-24 space-y-24">
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <MotionWrapper>
            <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight text-foreground">
              A Symphony of <span className="text-primary italic">History</span>
            </h1>
          </MotionWrapper>
          <p className="text-xl text-muted-foreground leading-relaxed font-body">
            Journey through decades of music, glamour, and cultural connection. 
            From the very first broadcast to the modern phenomenon.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/eurostars">
              <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white">
                Meet the Legends
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="rounded-full px-8 border-primary/20 hover:bg-primary/5">
              Learn the Origins
            </Button>
          </div>
        </section>

        <section id="timeline" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <h2 className="text-4xl font-headline font-bold">The Interactive Timeline</h2>
              <p className="text-muted-foreground">Select a year to revisit its unforgettable moments.</p>
            </div>
            <div className="w-full md:w-80">
              <HistoricalContextAI entityType="year" query="Eurovision Origins" />
            </div>
          </div>
          <EurovisionTimeline />
        </section>

        <section className="grid md:grid-cols-3 gap-8 pb-12">
          {[
            { title: "70+ Years", desc: "A rich tapestry of European musical heritage spanning seven decades.", icon: "History" },
            { title: "2000+ Songs", desc: "Every entry recorded, from timeless classics to avant-garde experiments.", icon: "Music" },
            { title: "52 Nations", desc: "A contest that unites a continent through the universal language of melody.", icon: "Flag" }
          ].map((item, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-white border shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-headline font-bold">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t bg-white py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4 text-center md:text-left">
            <h4 className="text-xl font-headline font-bold text-primary italic">Eurovision Chronicle</h4>
            <p className="text-sm text-muted-foreground">Preserving the legacy of the world's biggest music competition.</p>
          </div>
          <div className="flex gap-12 text-sm">
            <div className="space-y-4">
              <h5 className="font-bold text-foreground">Explore</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/" className="hover:text-primary">Timeline</Link></li>
                <li><Link href="/eurostars" className="hover:text-primary">Artists</Link></li>
                <li><Link href="/countries" className="hover:text-primary">Countries</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-bold text-foreground">Project</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
                <li><Link href="/admin/login" className="hover:text-primary">Curator Login</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Eurovision Chronicle. Non-official historical archive.
        </div>
      </footer>
    </div>
  );
}

function MotionWrapper({children}: {children: React.ReactNode}) {
  return <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both">{children}</div>;
}
