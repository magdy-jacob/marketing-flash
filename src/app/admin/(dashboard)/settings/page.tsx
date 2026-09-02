"use client";

import React from "react";
import { Save } from "lucide-react";
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from "@/components/admin/ui";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2">Settings</h1>
          <p className="text-brand-gray">Manage dashboard preferences and configuration.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-gray">Site Name</label>
              <Input defaultValue="Marketing Flash" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-gray">Site URL</label>
              <Input defaultValue="https://marketingflash.com" />
            </div>
          </div>

          <div className="space-y-2 border-t border-brand-gray/10 pt-6">
            <h4 className="text-sm font-medium text-brand-white mb-4">Localization</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-brand-gray">Default Language</label>
                <select className="w-full h-10 rounded-lg border border-brand-gray/30 bg-brand-black-section px-3 py-2 text-sm text-brand-white focus:border-brand-orange focus:outline-none focus:ring-1 focus:ring-brand-orange">
                  <option value="ar">Arabic (العربية)</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-brand-gray">Timezone</label>
                <select className="w-full h-10 rounded-lg border border-brand-gray/30 bg-brand-black-section px-3 py-2 text-sm text-brand-white focus:border-brand-orange focus:outline-none focus:ring-1 focus:ring-brand-orange">
                  <option value="UTC">UTC</option>
                  <option value="AST">Arabia Standard Time (AST)</option>
                  <option value="EST">Eastern Standard Time (EST)</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="space-y-2 border-t border-brand-gray/10 pt-6">
            <h4 className="text-sm font-medium text-brand-white mb-4">Notifications</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input type="checkbox" id="notif-leads" defaultChecked className="rounded border-brand-gray/30 bg-brand-black-pure text-brand-orange focus:ring-brand-orange" />
                <label htmlFor="notif-leads" className="text-sm text-brand-white cursor-pointer">Email me when a new lead is received</label>
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="notif-errors" defaultChecked className="rounded border-brand-gray/30 bg-brand-black-pure text-brand-orange focus:ring-brand-orange" />
                <label htmlFor="notif-errors" className="text-sm text-brand-white cursor-pointer">Alert me on system errors</label>
              </div>
            </div>
          </div>
          
          <div className="pt-6 flex justify-end">
            <Button className="gap-2"><Save className="h-4 w-4" /> Save Preferences</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
