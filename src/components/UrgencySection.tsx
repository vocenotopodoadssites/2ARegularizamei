import { motion } from "motion/react";
import { AlertCircle, MessageCircle, ShieldCheck } from "lucide-react";

export function UrgencySection() {
  return (
    <section className="py-24 px-4 bg-brand-danger/5">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-danger/20 text-brand-danger font-bold text-sm mb-8 animate-pulse"
        >
          <AlertCircle size={18} />
          Atenção: O tempo está correndo
        </motion.div>
        
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
          Quanto mais você espera, <span className="text-brand-danger">maior pode ser o prejuízo</span>
        </h2>
        
        <p className="text-xl text-white/60 leading-relaxed mb-12">
          Multas e pendências não param de crescer. A Receita Federal está automatizando as cobranças e o bloqueio de CPFs. Resolver agora pode te poupar milhares de reais e meses de dor de cabeça.
        </p>
      </div>
    </section>
  );
}

export function FinalCTA({ onOpenWhatsApp }: { onOpenWhatsApp: () => void }) {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-10 text-gradient">
            Resolva seu MEI hoje mesmo
          </h2>
          
          <div className="flex flex-col items-center gap-8">
            <button onClick={onOpenWhatsApp} className="btn-whatsapp text-2xl px-12 py-6">
              <MessageCircle size={32} />
              Falar com contador no WhatsApp agora
            </button>
            
            <p className="text-white/40 flex items-center gap-2">
              <ShieldCheck size={16} className="text-brand-secondary" />
              Atendimento 100% seguro e sigiloso
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
