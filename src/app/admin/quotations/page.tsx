"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Pencil, Trash2 } from "lucide-react";

const initialQuotations = [
  { id: 1, name: "Alice Cooper", services: "Branding Package", budget: "$2,500", status: "pending" },
  { id: 2, name: "Bob Martin", services: "Website Redesign", budget: "$5,000", status: "confirmed" },
  { id: 3, name: "Carol White", services: "Product Photography", budget: "$1,200", status: "pending" },
  { id: 4, name: "Daniel Green", services: "Video Ad Campaign", budget: "$8,000", status: "cancelled" },
  { id: 5, name: "Eva Black", services: "Social Media Kit", budget: "$900", status: "confirmed" },
];

const statusOptions = ["pending", "confirmed", "cancelled"];

export default function QuotationsPage() {
  const [quotations, setQuotations] = useState(initialQuotations);

  const handleStatusChange = (id: number, newStatus: string) => {
    setQuotations((prev) =>
      prev.map((q) => (q.id === id ? { ...q, status: newStatus } : q))
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Quotations</h1>
        <p className="text-gray-500 mt-1">Review and manage quotation requests.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">All Quotations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Services</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Budget</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {quotations.map((quotation) => (
                  <tr key={quotation.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-gray-900">{quotation.name}</td>
                    <td className="py-3 px-4 text-gray-600">{quotation.services}</td>
                    <td className="py-3 px-4 text-gray-900 font-medium">{quotation.budget}</td>
                    <td className="py-3 px-4">
                      <select
                        value={quotation.status}
                        onChange={(e) => handleStatusChange(quotation.id, e.target.value)}
                        className={`border rounded-lg px-2 py-1 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          quotation.status === "confirmed"
                            ? "bg-green-50 border-green-200 text-green-800"
                            : quotation.status === "pending"
                              ? "bg-yellow-50 border-yellow-200 text-yellow-800"
                              : "bg-red-50 border-red-200 text-red-800"
                        }`}
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
