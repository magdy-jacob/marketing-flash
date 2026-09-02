"use client";

import React, { createContext, useContext } from "react";

export type AdminProfile = {
  id: string;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
};

const AdminAuthContext = createContext<{ profile: AdminProfile | null }>({ profile: null });

export function AdminAuthProvider({ 
  profile, 
  children 
}: { 
  profile: AdminProfile; 
  children: React.ReactNode;
}) {
  return (
    <AdminAuthContext.Provider value={{ profile }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminProfile() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminProfile must be used within an AdminAuthProvider");
  }
  return context.profile;
}
