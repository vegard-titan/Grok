import { AdminLeads } from "@/components/AdminLeads";
import { isAdminConfigured } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Lead dashboard",
  robots: { index: false, follow: false },
};

export default function AdminLeadsPage() {
  return (
    <div className="container-site py-10">
      <AdminLeads configured={isAdminConfigured()} />
    </div>
  );
}
