"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { LayoutDashboard, Calendar, Users, Music, Flag, Image as ImageIcon, Settings, LogOut, Plus, Search, ExternalLink, Loader2, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useFirebase, useDoc, useMemoFirebase, setDocumentNonBlocking } from "@/firebase";
import { doc } from "firebase/firestore";
import { signOut } from "firebase/auth";

export default function AdminDashboard() {
  const router = useRouter();
  const { auth, user, isUserLoading, firestore } = useFirebase();
  const [isPromoting, setIsPromoting] = useState(false);

  const adminDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [firestore, user]);

  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminDocRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/admin/login");
    }
  }, [user, isUserLoading, router]);

  const handleBecomeCurator = () => {
    if (!firestore || !user) return;
    setIsPromoting(true);
    const docRef = doc(firestore, 'roles_admin', user.uid);
    setDocumentNonBlocking(docRef, { 
      id: user.uid,
      role: 'curator',
      assignedAt: new Date().toISOString() 
    }, { merge: true });
    // The useDoc hook will automatically update the UI when the document is created
  };

  if (isUserLoading || isAdminRoleLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !adminRole) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-background p-4 text-center space-y-6 max-w-md mx-auto">
        <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
          <ShieldCheck className="h-10 w-10 text-destructive" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Access Denied</h1>
          <p className="text-muted-foreground italic">"You are not yet a member of the Eurovision Archive Curators."</p>
        </div>
        <div className="space-y-4 w-full">
          <Button 
            onClick={handleBecomeCurator} 
            disabled={isPromoting}
            className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-12"
          >
            {isPromoting ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : "Become a Curator (Prototype Only)"}
          </Button>
          <Button variant="outline" onClick={() => signOut(auth)} className="w-full rounded-xl h-12">
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AdminSidebar auth={auth} />
      <SidebarInset className="bg-muted/30">
        <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b bg-white">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-xl font-bold font-headline">Overview</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input type="search" placeholder="Search entries..." className="h-9 w-64 rounded-lg bg-muted pl-8 pr-4 text-sm" />
            </div>
            <Link href="/" target="_blank">
              <Button variant="outline" size="sm" className="gap-2">
                View Site <ExternalLink className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </header>

        <main className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Years" count="68" trend="+1" icon={Calendar} />
            <StatCard title="Eurostars" count="1,452" trend="+12" icon={Users} />
            <StatCard title="Entries" count="1,684" trend="+37" icon={Music} />
            <StatCard title="Countries" count="52" trend="0" icon={Flag} />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2 shadow-sm border-none">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-headline">Recent Entries</CardTitle>
                  <CardDescription>Latest historical content added to the archive.</CardDescription>
                </div>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-lg">
                  <Plus className="h-4 w-4 mr-1" /> New Entry
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { year: "2024", city: "Malmö", status: "Published", date: "2 days ago" },
                    { year: "2023", city: "Liverpool", status: "Published", date: "1 week ago" },
                    { year: "1974", city: "Brighton", status: "Review", date: "3 hours ago" }
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl border hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                          {row.year}
                        </div>
                        <div>
                          <p className="font-bold text-foreground">{row.city}</p>
                          <p className="text-xs text-muted-foreground">Updated {row.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={row.status === "Published" ? "default" : "secondary"}>
                          {row.status}
                        </Badge>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-none">
              <CardHeader>
                <CardTitle className="text-xl font-headline">Media Quick Upload</CardTitle>
                <CardDescription>Drag and drop assets here.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-primary/20 rounded-2xl h-48 flex flex-col items-center justify-center bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer text-center px-4">
                  <ImageIcon className="h-8 w-8 text-primary/40 mb-2" />
                  <p className="text-sm font-medium text-foreground">Click or Drag to Upload</p>
                  <p className="text-xs text-muted-foreground mt-1">Supports JPG, PNG, WEBP (Max 5MB)</p>
                </div>
                <div className="mt-6 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Recent Media</p>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="aspect-square rounded-lg bg-muted animate-pulse" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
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
            <SidebarMenuButton isActive>
              <LayoutDashboard /> Dashboard
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Calendar /> Years & Eras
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

function StatCard({ title, count, trend, icon: Icon }: any) {
  return (
    <Card className="shadow-sm border-none bg-white">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="p-2 rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </div>
          {trend !== "0" && (
            <Badge variant="outline" className="text-emerald-600 border-emerald-100 bg-emerald-50 text-[10px]">
              {trend} this month
            </Badge>
          )}
        </div>
        <div className="mt-4">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <h3 className="text-2xl font-bold text-foreground mt-1">{count}</h3>
        </div>
      </CardContent>
    </Card>
  );
}