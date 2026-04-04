import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { LogOut, FolderOpen, Mail, Settings, Users, Wrench } from "lucide-react";
import AdminProjects from "@/components/admin/AdminProjects";
import AdminMessages from "@/components/admin/AdminMessages";
import AdminServices from "@/components/admin/AdminServices";
import AdminCompanyInfo from "@/components/admin/AdminCompanyInfo";
import AdminUsers from "@/components/admin/AdminUsers";

type Tab = "projects" | "messages" | "services" | "company" | "users";

const tabs: { key: Tab; label: string; icon: typeof FolderOpen }[] = [
  { key: "projects", label: "Projectos", icon: FolderOpen },
  { key: "services", label: "Serviços", icon: Wrench },
  { key: "messages", label: "Mensagens", icon: Mail },
  { key: "company", label: "Empresa", icon: Settings },
  { key: "users", label: "Utilizadores", icon: Users },
];

const Admin = () => {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("projects");
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      navigate("/login");
    }
  }, [user, isAdmin, loading, navigate]);

  useEffect(() => {
    if (isAdmin) {
      supabase
        .from("contact_messages")
        .select("id", { count: "exact", head: true })
        .eq("read", false)
        .then(({ count }) => setUnreadCount(count ?? 0));
    }
  }, [isAdmin, activeTab]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">A carregar...</p>
      </div>
    );
  }

  if (!isAdmin) return null;

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold text-foreground">Painel de Administração</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden md:block">{user?.email}</span>
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? "bg-accent text-accent-foreground"
                  : "bg-card border text-foreground hover:bg-muted"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
              {tab.key === "messages" && unreadCount > 0 && (
                <span className="bg-destructive text-destructive-foreground text-xs rounded-full px-2 py-0.5">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {activeTab === "projects" && <AdminProjects />}
        {activeTab === "services" && <AdminServices />}
        {activeTab === "messages" && <AdminMessages />}
        {activeTab === "company" && <AdminCompanyInfo />}
        {activeTab === "users" && <AdminUsers />}
      </div>
    </div>
  );
};

export default Admin;
