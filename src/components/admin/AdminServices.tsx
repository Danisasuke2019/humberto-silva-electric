import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2, Save, X } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import { toast } from "sonner";

type Service = Tables<"services">;

const AdminServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [editing, setEditing] = useState<Partial<Service> | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchServices = async () => {
    const { data } = await supabase.from("services").select("*").order("sort_order");
    setServices(data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchServices(); }, []);

  const handleSave = async () => {
    if (!editing?.title) return;
    if (editing.id) {
      await supabase.from("services").update({
        title: editing.title, description: editing.description, icon: editing.icon, sort_order: editing.sort_order,
      }).eq("id", editing.id);
    } else {
      await supabase.from("services").insert({
        title: editing.title, description: editing.description, icon: editing.icon, sort_order: editing.sort_order ?? 0,
      });
    }
    toast.success("Serviço guardado!");
    setEditing(null);
    fetchServices();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apagar este serviço?")) return;
    await supabase.from("services").delete().eq("id", id);
    toast.success("Serviço apagado");
    fetchServices();
  };

  if (loading) return <p className="text-muted-foreground">A carregar...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-foreground">Serviços</h2>
        <button onClick={() => setEditing({ title: "", description: "", icon: "", sort_order: 0 })}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-accent/90">
          <Plus className="h-4 w-4" /> Novo Serviço
        </button>
      </div>

      {editing && (
        <div className="bg-card border rounded-xl p-6 mb-6 space-y-4">
          <input placeholder="Título" value={editing.title ?? ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })}
            className="w-full rounded-lg border border-border px-4 py-2 text-sm bg-background text-foreground" />
          <textarea placeholder="Descrição" rows={3} value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            className="w-full rounded-lg border border-border px-4 py-2 text-sm bg-background text-foreground" />
          <div className="grid grid-cols-2 gap-4">
            <input placeholder="Ícone (ex: Zap, Shield, Network)" value={editing.icon ?? ""} onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
              className="w-full rounded-lg border border-border px-4 py-2 text-sm bg-background text-foreground" />
            <input placeholder="Ordem" type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: parseInt(e.target.value) })}
              className="w-full rounded-lg border border-border px-4 py-2 text-sm bg-background text-foreground" />
          </div>
          <div className="flex gap-2">
            <button onClick={handleSave} className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
              <Save className="h-4 w-4" /> Guardar
            </button>
            <button onClick={() => setEditing(null)} className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground">
              <X className="h-4 w-4" /> Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {services.map((s) => (
          <div key={s.id} className="flex items-center gap-4 bg-card border rounded-xl p-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm truncate">{s.description}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => setEditing(s)} className="p-2 rounded-lg hover:bg-muted"><Pencil className="h-4 w-4 text-foreground" /></button>
              <button onClick={() => handleDelete(s.id)} className="p-2 rounded-lg hover:bg-muted"><Trash2 className="h-4 w-4 text-destructive" /></button>
            </div>
          </div>
        ))}
        {services.length === 0 && <p className="text-muted-foreground text-sm text-center py-8">Nenhum serviço.</p>}
      </div>
    </div>
  );
};

export default AdminServices;
