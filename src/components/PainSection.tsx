import { useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, CreditCard, HeartPulse, ShieldAlert } from "lucide-react";

const pains = [
  {
    icon: <AlertTriangle className="text-brand-danger" size={32} />,
    title: "Multas acumulando",
    front: "⚠️ Multas acumulando",
    back: "Valores aumentam com o tempo e podem virar dívida ativa, dificultando sua vida financeira.",
    color: "from-red-500/20 to-transparent"
  },
  {
    icon: <CreditCard className="text-brand-danger" size={32} />,
    title: "CPF pode ser afetado",
    front: "🚫 CPF pode ser afetado",
    back: "Dificuldade para conseguir crédito, financiamentos e até abertura de contas bancárias.",
    color: "from-orange-500/20 to-transparent"
  },
  {
    icon: <HeartPulse className="text-brand-danger" size={32} />,
    title: "Perda de benefícios",
    front: "📉 Perda de benefícios",
    back: "Você pode perder o direito ao INSS, aposentadoria, auxílio-doença e salário-maternidade.",
    color: "from-yellow-500/20 to-transparent"
  },
  {
    icon: <ShieldAlert className="text-brand-danger" size={32} />,
    title: "CNPJ bloqueado",
    front: "🔒 CNPJ bloqueado",
    back: "Impossível emitir nota fiscal ou trabalhar corretamente, travando o crescimento do seu negócio.",
    color: "from-purple-500/20 to-transparent"
  }
];

export default function PainSection() {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            O que acontece quando seu MEI fica irregular?
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            A irregularidade não é apenas um papel pendente, é um risco real para o seu futuro e seu patrimônio.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pains.map((pain, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group h-[300px] perspective-1000 cursor-pointer"
              onClick={() => setFlippedIndex(flippedIndex === index ? null : index)}
            >
              <div className={`relative w-full h-full transition-all duration-500 preserve-3d group-hover:rotate-y-180 ${flippedIndex === index ? 'rotate-y-180' : ''}`}>
                {/* Front */}
                <div className={`absolute inset-0 glass rounded-2xl p-8 flex flex-col items-center justify-center text-center backface-hidden bg-linear-to-b ${pain.color}`}>
                  <div className="mb-6 p-4 rounded-full bg-white/5">
                    {pain.icon}
                  </div>
                  <h3 className="text-xl font-bold">{pain.front}</h3>
                  <p className="mt-4 text-xs text-white/40 uppercase tracking-widest md:block hidden">Passe o mouse para ver</p>
                  <p className="mt-4 text-xs text-white/40 uppercase tracking-widest md:hidden block">Toque para ver</p>
                </div>

                {/* Back */}
                <div className="absolute inset-0 glass bg-brand-danger/10 border-brand-danger/30 rounded-2xl p-8 flex flex-col items-center justify-center text-center backface-hidden rotate-y-180">
                  <h3 className="text-xl font-bold mb-4 text-brand-danger">{pain.title}</h3>
                  <p className="text-white/70 leading-relaxed">
                    {pain.back}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
