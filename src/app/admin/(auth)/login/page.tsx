"use client";

import React, { useState, Suspense } from "react";
import { Button, Input, Card, CardContent } from "@/components/admin/ui";
import { createClient } from "@/lib/supabase/client";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  // Show "unauthorized" if redirected from dashboard layout
  const authError = searchParams?.get("error") === "unauthorized" 
    ? "You don't have permission to access the Admin Dashboard." 
    : null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        // Use a generic message to prevent user enumeration attacks.
        // Never expose the raw Supabase error (e.g. "Email not confirmed").
        setError("Invalid email or password. Please try again.");
        setIsLoading(false);
        return;
      }

      // Successful login - redirect to dashboard.
      // Dashboard layout handles the admin authorization verification.
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2">
          MF<span className="text-brand-orange">.</span> ADMIN
        </h1>
        <p className="text-brand-gray text-sm">Welcome back. Please sign in.</p>
      </div>
      
      {(error || authError) && (
        <div className="mb-6 rounded-md bg-red-500/10 p-4 border border-red-500/20">
          <p className="text-sm font-medium text-red-500 text-center">
            {error || authError}
          </p>
        </div>
      )}

      <form className="space-y-6" onSubmit={handleLogin}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-gray" htmlFor="email">Email</label>
          <Input 
            id="email"
            type="email" 
            placeholder="admin@marketingflash.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-gray" htmlFor="password">Password</label>
          <Input 
            id="password"
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>
        
        <Button type="submit" className="w-full font-bold" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign In"}
        </Button>
      </form>
    </>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0D10] p-4">
      <Card className="w-full max-w-md border-brand-gray/10 bg-brand-black/50 backdrop-blur-md">
        <CardContent className="p-8">
          <Suspense fallback={<div className="text-center text-brand-white">Loading...</div>}>
            <LoginForm />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
