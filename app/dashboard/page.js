import { Suspense } from "react";
import DashboardAuth from "./dashboard-auth";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Suspense
        fallback={<div className="text-center py-8">جاري التحميل...</div>}
      >
        <DashboardAuth />
      </Suspense>
    </div>
  );
}
