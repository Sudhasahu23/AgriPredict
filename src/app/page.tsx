"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Leaf } from "lucide-react";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.replace("/dashboard");
      } else {
        router.replace("/login");
      }
    }
  }, [user, loading, router]);

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="animate-pulse">
            <Leaf className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-2xl font-headline text-primary">AgriPredict</h1>
        <p className="text-muted-foreground">Loading your farming dashboard...</p>
      </div>
    </div>
  );
}
