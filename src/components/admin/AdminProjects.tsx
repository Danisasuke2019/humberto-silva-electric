import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2, Save, X } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import { toast } from "sonner";

type Project = Tables<"projects">;

const AdminProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Partial<Project> | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    const { data } = await supabase.from("projects").select("*").order("sort_order");
    setProjects(data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleSave = async () => {
    if (!editing?.title) return;
    if (editing.id) {
      const { error } = await supabase.from("projects").update({
        title: editing.title, description: editing.description,
        category: editing.category, image_url: editing.image_url,
        featured: editing.featured, sort_order: editing.sort_order,
      }).eq("id", editing.id);
      if (error) { toast.error("Erro ao guardar"); return; }
    } else {
      const { error } = await supabase.from("projects").insert({
        title: editing.title, description: editing.description,
        category: editing.category, image_url: editing.image_url,
        featured: editing.featured ?? false, sort_order: editing.sort_order ?? 0,
      });
      if (error) { toast.error("Erro ao criar"); return; }
    }
    toast.success("Projecto guardado!");
    setEditing(null);
    fetchProjects();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apagar este projecto?")) return;
    await supabase.from("projects").delete().eq("id", id);
    toast.success("Projecto apagado");
    fetchProjects();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split(".").pop();
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("project-images").upload(path, file);
    if (error) { toast.error("Erro ao enviar imagem"); return; }
    const { data } = supabase.storage.from("project-images").getPublicUrl(path);
    setEditing((prev) => prev ? { ...prev, image_url: data.publicUrl } : prev);
  };

  if (loading) return <p className="text-muted-foreground">A carregar...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-foreground">Projectos</h2>
        <button onClick={() => setEditing({ title: "", description: "", category: "", featured: false, sort_order: 0 })}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-accent/90">
          <Plus className="h-4 w-4" /> Novo Projecto
        </button>
      </div>

      {editing && (
        <div className="bg-card border rounded-xl p-6 mb-6 space-y-4">
          <input placeholder="Título" value={editing.title ?? ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })}
            className="w-full rounded-lg border border-border px-4 py-2 text-sm bg-background text-foreground" />
          <textarea placeholder="Descrição" rows={3} value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            className="w-full rounded-lg border border-border px-4 py-2 text-sm bg-background text-foreground" />
          <div className="grid grid-cols-2 gap-4">
            <input placeholder="Categoria" value={editing.category ?? ""} onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className="w-full rounded-lg border border-border px-4 py-2 text-sm bg-background text-foreground" />
            <input placeholder="Ordem" type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: parseInt(e.target.value) })}
              className="w-full rounded-lg border border-border px-4 py-2 text-sm bg-background text-foreground" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Imagem</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm" />
            {editing.image_url && <img src={editing.image_url} alt="Preview" className="mt-2 h-32 rounded-lg object-cover" />}
          </div>
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input type="checkbox" checked={editing.featured ?? false} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} />
            Destaque
          </label>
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
        {projects.map((p) => (
          <div key={p.id} className="flex items-center gap-4 bg-card border rounded-xl p-4">
            {p.image_url && <img src={p.image_url} alt={p.title} className="h-16 w-24 rounded-lg object-cover" />}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">{p.title}</h3>
              <p className="text-muted-foreground text-sm truncate">{p.category}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => setEditing(p)} className="p-2 rounded-lg hover:bg-muted"><Pencil className="h-4 w-4 text-foreground" /></button>
              <button onClick={() => handleDelete(p.id)} className="p-2 rounded-lg hover:bg-muted"><Trash2 className="h-4 w-4 text-destructive" /></button>
            </div>
          </div>
        ))}
        {projects.length === 0 && <p className="text-muted-foreground text-sm text-center py-8">Nenhum projecto encontrado.</p>}
      </div>
    </div>
  );
};

export default AdminProjects;
