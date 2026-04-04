import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Trash2, UserPlus } from "lucide-react";
import { toast } from "sonner";

interface UserRole {
  id: string;
  user_id: string;
  role: "admin" | "user";
  created_at: string;
}

const AdminUsers = () => {
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const fetchRoles = async () => {
    const { data } = await supabase.from("user_roles").select("*").eq("role", "admin");
    setRoles((data as UserRole[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchRoles(); }, []);

  const handleRemoveAdmin = async (id: string) => {
    if (!confirm("Remover este administrador?")) return;
    await supabase.from("user_roles").delete().eq("id", id);
    toast.success("Admin removido");
    fetchRoles();
  };

  if (loading) return <p className="text-muted-foreground">A carregar...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold text-foreground mb-4">Administradores</h2>

      <div className="bg-card border rounded-xl p-6 mb-6">
        <p className="text-sm text-muted-foreground mb-4">
          Para adicionar um novo admin, o utilizador deve primeiro criar conta na página de login.
          Depois, adicione a role de admin pela base de dados (Cloud → Database → user_roles).
        </p>
      </div>

      <div className="space-y-3">
        {roles.map((r) => (
          <div key={r.id} className="flex items-center gap-4 bg-card border rounded-xl p-4">
            <div className="flex-1">
              <p className="font-semibold text-foreground text-sm">{r.user_id}</p>
              <p className="text-muted-foreground text-xs">Admin</p>
            </div>
            <button onClick={() => handleRemoveAdmin(r.id)} className="p-2 rounded-lg hover:bg-muted">
              <Trash2 className="h-4 w-4 text-destructive" />
            </button>
          </div>
        ))}
        {roles.length === 0 && <p className="text-muted-foreground text-sm text-center py-8">Nenhum administrador encontrado.</p>}
      </div>
    </div>
  );
};

export default AdminUsers;
