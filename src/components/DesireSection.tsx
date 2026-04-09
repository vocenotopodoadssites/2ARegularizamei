import { motion } from "motion/react";
import { CheckCircle2, TrendingUp, ShieldCheck, Zap, HeartPulse } from "lucide-react";

const benefits = [
  {
    icon: <ShieldCheck className="text-brand-secondary" />,
    title: "Sem dívidas",
    desc: "Limpe seu histórico e durma tranquilo."
  },
  {
    icon: <Zap className="text-brand-secondary" />,
    title: "Emitindo nota normalmente",
    desc: "Não perca vendas por falta de nota fiscal."
  },
  {
    icon: <HeartPulse className="text-brand-secondary" />,
    title: "Acesso a benefícios do INSS",
    desc: "Garanta sua proteção e da sua família."
  },
  {
    icon: <TrendingUp className="text-brand-secondary" />,
    title: "Tranquilidade com a Receita",
    desc: "Fique em dia e evite fiscalizações surpresas."
  }
];

export default function DesireSection() {
  return (
    <section className="py-24 px-4 bg-brand-secondary/5 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Agora imagine seu MEI 100% regularizado
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            A liberdade de empreender sem o peso da burocracia nas suas costas.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl border-brand-secondary/20 hover:border-brand-secondary/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-brand-secondary" />
                {benefit.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ObjectionSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto glass p-12 md:p-20 rounded-[40px] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 blur-[100px] -z-10" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
            Regularizar seu MEI é mais simples do que você imagina
          </h2>
          
          <div className="space-y-6 text-lg md:text-xl text-white/60 leading-relaxed">
            <p>
              Você não precisa entender de burocracia, leis ou sistemas complicados do governo que vivem fora do ar.
            </p>
            <p className="text-white font-medium">
              Um contador profissional faz tudo pra você — <span className="text-brand-primary underline decoration-brand-primary/30 underline-offset-8">rápido e sem dor de cabeça</span>.
            </p>
          </div>

          <motion.div 
            className="mt-12 flex justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm">
              <span className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-brand-dark bg-brand-primary/20 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </span>
              <span className="text-white/60">+ de 500 MEIs regularizados este mês</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
