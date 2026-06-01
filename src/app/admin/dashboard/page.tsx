"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, Image, FileText, ShoppingBag, Plus, Upload, Pencil } from "lucide-react";
import Link from "next/link";

const stats = [
  { title: "Total Services", value: "24", icon: Briefcase, color: "from-blue-500 to-blue-700" },
  { title: "Portfolio Items", value: "56", icon: Image, color: "from-yellow-500 to-yellow-600" },
  { title: "Blog Posts", value: "18", icon: FileText, color: "from-green-500 to-green-700" },
  { title: "Products", value: "42", icon: ShoppingBag, color: "from-purple-500 to-purple-700" },
];

const recentBookings = [
  { id: 1, name: "John Doe", service: "Wedding Photography", date: "2024-03-15", status: "confirmed" },
  { id: 2, name: "Jane Smith", service: "Logo Design", date: "2024-03-18", status: "pending" },
  { id: 3, name: "Mike Johnson", service: "Video Production", date: "2024-03-20", status: "confirmed" },
  { id: 4, name: "Sarah Williams", service: "Web Design", date: "2024-03-22", status: "cancelled" },
  { id: 5, name: "David Brown", service: "Event Coverage", date: "2024-03-25", status: "pending" },
];

const recentQuotations = [
  { id: 1, name: "Alice Cooper", services: "Branding Package", budget: "$2,500", status: "pending" },
  { id: 2, name: "Bob Martin", services: "Website Redesign", budget: "$5,000", status: "confirmed" },
  { id: 3, name: "Carol White", services: "Product Photography", budget: "$1,200", status: "pending" },
  { id: 4, name: "Daniel Green", services: "Video Ad Campaign", budget: "$8,000", status: "cancelled" },
  { id: 5, name: "Eva Black", services: "Social Media Kit", budget: "$900", status: "confirmed" },
];

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[status] || "bg-gray-100 text-gray-800"}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, Admin</h1>
        <p className="text-gray-500 mt-1">Here is an overview of your media business.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/services">
              <Button variant="premium" size="sm">
                <Plus className="w-4 h-4" /> Add Service
              </Button>
            </Link>
            <Link href="/admin/blog">
              <Button variant="gold" size="sm">
                <Pencil className="w-4 h-4" /> New Blog Post
              </Button>
            </Link>
            <Link href="/admin/media">
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4" /> Upload Media
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 font-medium text-gray-500">Name</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-500">Service</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-500">Date</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-2 font-medium text-gray-900">{booking.name}</td>
                      <td className="py-3 px-2 text-gray-600">{booking.service}</td>
                      <td className="py-3 px-2 text-gray-600">{booking.date}</td>
                      <td className="py-3 px-2"><StatusBadge status={booking.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Quotations */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Quotations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 font-medium text-gray-500">Name</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-500">Services</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-500">Budget</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentQuotations.map((quotation) => (
                    <tr key={quotation.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-2 font-medium text-gray-900">{quotation.name}</td>
                      <td className="py-3 px-2 text-gray-600">{quotation.services}</td>
                      <td className="py-3 px-2 text-gray-600">{quotation.budget}</td>
                      <td className="py-3 px-2"><StatusBadge status={quotation.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
