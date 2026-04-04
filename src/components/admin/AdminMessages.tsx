import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Mail, MailOpen, Trash2 } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import { toast } from "sonner";

type Message = Tables<"contact_messages">;

const AdminMessages = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    const { data } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
    setMessages(data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchMessages(); }, []);

  const markRead = async (id: string) => {
    await supabase.from("contact_messages").update({ read: true }).eq("id", id);
    fetchMessages();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apagar esta mensagem?")) return;
    await supabase.from("contact_messages").delete().eq("id", id);
    toast.success("Mensagem apagada");
    fetchMessages();
  };

  if (loading) return <p className="text-muted-foreground">A carregar...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold text-foreground mb-4">Mensagens de Contacto</h2>
      <div className="space-y-3">
        {messages.map((m) => (
          <div key={m.id} className={`bg-card border rounded-xl p-5 ${!m.read ? "border-accent/50" : ""}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {!m.read && <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />}
                  <h3 className="font-semibold text-foreground">{m.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{m.email} · {m.phone}</p>
                <p className="text-sm text-foreground mt-2 whitespace-pre-wrap">{m.message}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {new Date(m.created_at).toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                {!m.read && (
                  <button onClick={() => markRead(m.id)} className="p-2 rounded-lg hover:bg-muted" title="Marcar como lida">
                    <MailOpen className="h-4 w-4 text-foreground" />
                  </button>
                )}
                <button onClick={() => handleDelete(m.id)} className="p-2 rounded-lg hover:bg-muted" title="Apagar">
                  <Trash2 className="h-4 w-4 text-destructive" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {messages.length === 0 && <p className="text-muted-foreground text-sm text-center py-8">Nenhuma mensagem.</p>}
      </div>
    </div>
  );
};

export default AdminMessages;
