import AdminNav from "@/components/admin/AdminNav";

export const metadata = { title: { default: "Admin | Wacu", template: "%s | Wacu Admin" } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-wrap">
      <AdminNav />
      <div className="admin-body">{children}</div>
    </div>
  );
}
