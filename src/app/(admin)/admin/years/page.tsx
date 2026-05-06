"use client";

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { LayoutDashboard, Calendar, Users, Music, Flag, Image as ImageIcon, Settings, LogOut, Plus, Loader2, Edit, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useFirebase, useCollection, useMemoFirebase, deleteDocumentNonBlocking } from "@/firebase";
import { collection, doc, query, orderBy } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AdminYearsPage() {
  const { auth, firestore } = useFirebase();

  const yearsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'years'), orderBy('yearNumber', 'desc'));
  }, [firestore]);

  const { data: years, isLoading } = useCollection(yearsQuery);

  const handleDelete = (id: string) => {
    if (!firestore || !confirm("Are you sure you want to delete this year?")) return;
    const docRef = doc(firestore, 'years', id);
    deleteDocumentNonBlocking(docRef);
  };

  return (
    <SidebarProvider>
      <AdminSidebar auth={auth} />
      <SidebarInset className="bg-muted/30">
        <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b bg-white">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-xl font-bold font-headline">Years & Eras</h1>
          </div>
          <Link href="/admin/years/new">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-lg gap-2">
              <Plus className="h-4 w-4" /> Add Year
            </Button>
          </Link>
        </header>

        <main className="p-8">
          <Card className="shadow-sm border-none">
            <CardHeader>
              <CardTitle>All Contest Years</CardTitle>
              <CardDescription>Manage the historical data for each Eurovision year.</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="h-10 w-10 animate-spin text-primary" />
                </div>
              ) : years && years.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Year</TableHead>
                      <TableHead>Host City</TableHead>
                      <TableHead>Host Country</TableHead>
                      <TableHead>Countries</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {years.map((y) => (
                      <TableRow key={y.id}>
                        <TableCell className="font-bold">{y.yearNumber}</TableCell>
                        <TableCell>{y.hostCity}</TableCell>
                        <TableCell>{y.hostCountryId}</TableCell>
                        <TableCell>{y.numParticipatingCountries}</TableCell>
                        <TableCell className="text-right space-x-2">
                          <Link href={`/admin/years/${y.id}`}>
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(y.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-20 text-muted-foreground bg-muted/20 rounded-xl border-2 border-dashed">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p className="text-lg font-medium">No years found</p>
                  <p className="text-sm">Start by adding a new contest year to the archive.</p>
                </div>
              )}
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
