"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { LayoutDashboard, Calendar, Users, Music, Flag, Image as ImageIcon, Settings, LogOut, ArrowLeft, Save, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { useFirebase, setDocumentNonBlocking } from "@/firebase";
import { doc, collection } from "firebase/firestore";
import { signOut } from "firebase/auth";

export default function AdminNewYearPage() {
  const router = useRouter();
  const { auth, firestore } = useFirebase();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firestore) return;
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const id = crypto.randomUUID();
    const yearNumber = Number(formData.get("yearNumber"));

    const data = {
      id,
      yearNumber,
      hostCity: formData.get("hostCity"),
      hostCountryId: formData.get("hostCountryId"),
      slogan: formData.get("slogan"),
      dateFinal: formData.get("dateFinal"),
      numParticipatingCountries: Number(formData.get("numParticipatingCountries")),
      description: formData.get("description"),
    };

    const docRef = doc(firestore, 'years', id);
    setDocumentNonBlocking(docRef, data, { merge: true });
    
    // Optimistic redirect
    router.push("/admin/years");
  };

  return (
    <SidebarProvider>
      <AdminSidebar auth={auth} />
      <SidebarInset className="bg-muted/30">
        <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b bg-white">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <Link href="/admin/years">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold font-headline">New Year Entry</h1>
          </div>
        </header>

        <main className="p-8 max-w-4xl mx-auto w-full">
          <Card className="shadow-sm border-none">
            <CardHeader>
              <CardTitle>Contest Details</CardTitle>
              <CardDescription>Fill out the primary information for this Eurovision year.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="yearNumber">Year (e.g., 1974)</Label>
                    <Input id="yearNumber" name="yearNumber" type="number" placeholder="2024" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateFinal">Grand Final Date</Label>
                    <Input id="dateFinal" name="dateFinal" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hostCity">Host City</Label>
                    <Input id="hostCity" name="hostCity" placeholder="Malmö" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hostCountryId">Host Country ID</Label>
                    <Input id="hostCountryId" name="hostCountryId" placeholder="sweden" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="numParticipatingCountries">Participating Countries</Label>
                    <Input id="numParticipatingCountries" name="numParticipatingCountries" type="number" placeholder="37" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="slogan">Official Slogan</Label>
                    <Input id="slogan" name="slogan" placeholder="United By Music" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Historical Summary</Label>
                  <Textarea id="description" name="description" placeholder="A brief overview of the contest this year..." className="h-32" />
                </div>

                <div className="flex justify-end gap-4 pt-4">
                  <Link href="/admin/years">
                    <Button variant="outline" type="button">Cancel</Button>
                  </Link>
                  <Button type="submit" className="bg-primary hover:bg-primary/90 text-white gap-2" disabled={loading}>
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Save Year
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

function AdminSidebar({ auth }: { auth: any }) {
  return (
    <Sidebar>
      <SidebarHeader className="h-16 flex items-center px-6 border-b">
        <span className="text-xl font-headline font-bold text-primary italic">Chronicle CMS</span>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/admin/dashboard">
                <LayoutDashboard /> Dashboard
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive>
              <Link href="/admin/years">
                <Calendar /> Years & Eras
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Users /> Eurostars
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Music /> Song Entries
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Flag /> Countries
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <ImageIcon /> Media Gallery
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Settings /> Settings
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton 
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => signOut(auth)}
            >
              <LogOut /> Log Out
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
