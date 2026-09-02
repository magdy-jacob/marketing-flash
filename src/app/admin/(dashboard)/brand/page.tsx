"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from "@/components/admin/ui";

export default function BrandPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-bricolage text-brand-white mb-2">Brand System</h1>
          <p className="text-brand-gray">Design system and component playground.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Colors */}
        <Card>
          <CardHeader>
            <CardTitle>Color Palette</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-brand-gray mb-3 uppercase tracking-wider">Primary</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-brand-orange border border-brand-gray/20"></div>
                  <div className="text-xs font-medium text-brand-white">Brand Orange</div>
                  <div className="text-[10px] text-brand-gray font-mono">#ef8819</div>
                </div>
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-brand-black border border-brand-gray/20"></div>
                  <div className="text-xs font-medium text-brand-white">Brand Black</div>
                  <div className="text-[10px] text-brand-gray font-mono">#2e363b</div>
                </div>
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-brand-black-section border border-brand-gray/20"></div>
                  <div className="text-xs font-medium text-brand-white">Black Section</div>
                  <div className="text-[10px] text-brand-gray font-mono">#0B0D10</div>
                </div>
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-brand-white border border-brand-gray/20"></div>
                  <div className="text-xs font-medium text-brand-white">Brand White</div>
                  <div className="text-[10px] text-brand-gray font-mono">#fff8e7</div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-brand-gray mb-3 uppercase tracking-wider">Grayscale</h4>
              <div className="flex rounded-lg overflow-hidden h-12 border border-brand-gray/20">
                <div className="flex-1 bg-brand-white"></div>
                <div className="flex-1 bg-brand-soft-gray"></div>
                <div className="flex-1 bg-brand-gray-light"></div>
                <div className="flex-1 bg-brand-gray"></div>
                <div className="flex-1 bg-[#5C5C5C]"></div>
                <div className="flex-1 bg-[#2e363b]"></div>
                <div className="flex-1 bg-[#1a1f26]"></div>
                <div className="flex-1 bg-[#0a0a0a]"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Typography */}
        <Card>
          <CardHeader>
            <CardTitle>Typography</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-brand-gray uppercase tracking-wider">English (Bricolage Grotesque)</h4>
              <div className="space-y-4 pt-2">
                <div className="flex items-baseline gap-4 border-b border-brand-gray/10 pb-2">
                  <span className="text-brand-gray text-sm w-12">H1</span>
                  <span className="text-4xl font-black font-bricolage text-brand-white">Make it bold.</span>
                </div>
                <div className="flex items-baseline gap-4 border-b border-brand-gray/10 pb-2">
                  <span className="text-brand-gray text-sm w-12">H2</span>
                  <span className="text-3xl font-bold font-bricolage text-brand-white">Section Title</span>
                </div>
                <div className="flex items-baseline gap-4 border-b border-brand-gray/10 pb-2">
                  <span className="text-brand-gray text-sm w-12">H3</span>
                  <span className="text-xl font-semibold font-bricolage text-brand-white">Card Heading</span>
                </div>
                <div className="flex items-baseline gap-4 pb-2">
                  <span className="text-brand-gray text-sm w-12">Body</span>
                  <span className="text-base font-normal font-sans text-brand-gray">The quick brown fox jumps over the lazy dog.</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-brand-gray uppercase tracking-wider">Arabic (Zain)</h4>
              <div className="space-y-4 pt-2" dir="rtl">
                <div className="flex items-baseline gap-4 border-b border-brand-gray/10 pb-2">
                  <span className="text-4xl font-black font-zain text-brand-white">نصنع الفارق.</span>
                  <span className="text-brand-gray text-sm mr-auto font-sans" dir="ltr">H1</span>
                </div>
                <div className="flex items-baseline gap-4 border-b border-brand-gray/10 pb-2">
                  <span className="text-3xl font-bold font-zain text-brand-white">عنوان القسم</span>
                  <span className="text-brand-gray text-sm mr-auto font-sans" dir="ltr">H2</span>
                </div>
                <div className="flex items-baseline gap-4 pb-2">
                  <span className="text-base font-normal font-zain text-brand-gray">الثعلب البني السريع يقفز فوق الكلب الكسول.</span>
                  <span className="text-brand-gray text-sm mr-auto font-sans" dir="ltr">Body</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Components UI */}
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Components</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h4 className="text-sm font-semibold text-brand-gray uppercase tracking-wider">Buttons</h4>
                <div className="flex flex-wrap gap-4 items-center">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                </div>
                <div className="flex flex-wrap gap-4 items-center pt-2">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-sm font-semibold text-brand-gray uppercase tracking-wider">Badges</h4>
                <div className="flex flex-wrap gap-4 items-center">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="danger">Danger</Badge>
                  <Badge variant="outline">Outline</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
