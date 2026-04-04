import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Save } from "lucide-react";
import { toast } from "sonner";

const defaultKeys = [
  { key: "phone", label: "Telefone" },
  { key: "email", label: "Email" },
  { key: "location", label: "Localização" },
  { key: "about_text", label: "Texto 'Sobre Nós'" },
  { key: "years_experience", label: "Anos de Experiência" },
];

const AdminCompanyInfo = () => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.from("company_info").select("*").then(({ data }) => {
      const map: Record<string, string> = {};
      data?.forEach((row) => { map[row.key] = row.value ?? ""; });
      setValues(map);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    for (const { key } of defaultKeys) {
      const value = values[key] ?? "";
      await supabase.from("company_info").upsert({ key, value }, { onConflict: "key" });
    }
    setSaving(false);
    toast.success("Informações guardadas!");
  };

  if (loading) return <p className="text-muted-foreground">A carregar...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold text-foreground mb-4">Informações da Empresa</h2>
      <div className="bg-card border rounded-xl p-6 space-y-4">
        {defaultKeys.map(({ key, label }) => (
          <div key={key}>
            <label className="block text-sm font-medium text-foreground mb-1">{label}</label>
            {key === "about_text" ? (
              <textarea rows={4} value={values[key] ?? ""} onChange={(e) => setValues({ ...values, [key]: e.target.value })}
                className="w-full rounded-lg border border-border px-4 py-2 text-sm bg-background text-foreground" />
            ) : (
              <input value={values[key] ?? ""} onChange={(e) => setValues({ ...values, [key]: e.target.value })}
                className="w-full rounded-lg border border-border px-4 py-2 text-sm bg-background text-foreground" />
            )}
          </div>
        ))}
        <button onClick={handleSave} disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-accent/90 disabled:opacity-50">
          <Save className="h-4 w-4" /> {saving ? "A guardar..." : "Guardar Alterações"}
        </button>
      </div>
    </div>
  );
};

export default AdminCompanyInfo;
