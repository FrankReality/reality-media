"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2, Star } from "lucide-react";

const mockTestimonials = [
  { id: 1, name: "Chinedu Okafor", role: "CEO, TechStart NG", content: "Reality Media transformed our brand identity completely. Their attention to detail and creative vision exceeded our expectations.", rating: 5 },
  { id: 2, name: "Amina Bello", role: "Bride, 2024", content: "Our wedding photos are absolutely stunning. The team was professional, punctual, and so easy to work with throughout the entire day.", rating: 5 },
  { id: 3, name: "Emeka Udoh", role: "Marketing Director, FreshCo", content: "The video production quality was top-notch. They understood our vision perfectly and delivered a final product that went viral.", rating: 4 },
  { id: 4, name: "Fatima Hassan", role: "Founder, StyleHub", content: "From logo design to our full website, Reality Media delivered excellence at every step. Highly recommend their services.", rating: 5 },
];

export default function TestimonialsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Testimonials</h1>
          <p className="text-gray-500 mt-1">Manage client reviews and testimonials.</p>
        </div>
        <Button variant="premium">
          <Plus className="w-4 h-4" /> Add Testimonial
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockTestimonials.map((testimonial) => (
          <Card key={testimonial.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
