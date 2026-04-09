import { motion } from "motion/react";
import { Star, Users, Clock, ShieldCheck, MessageCircle } from "lucide-react";

const stats = [
  { label: "MEIs Regularizados", value: "2.500+", icon: <Users size={20} /> },
  { label: "Atendimento Rápido", value: "15 min", icon: <Clock size={20} /> },
  { label: "Satisfação", value: "99.8%", icon: <Star size={20} /> },
];

const testimonials = [
  {
    name: "Ricardo Silva",
    role: "Marceneiro",
    text: "Estava há 2 anos sem pagar o DAS e com medo de perder meu CPF. Em 24h o pessoal resolveu tudo e parcelou minha dívida. Recomendo demais!",
    avatar: "https://picsum.photos/seed/ricardo/100/100"
  },
  {
    name: "Ana Oliveira",
    role: "Esteticista",
    text: "Tentei fazer sozinha e quase fiz besteira. O contador me orientou em tudo e agora estou com meu CNPJ limpo para emitir notas.",
    avatar: "https://picsum.photos/seed/ana/100/100"
  }
];

export default function AuthoritySection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
              Você não está sozinho
            </h2>
            <p className="text-white/60 text-lg mb-12">
              Nossa equipe de especialistas já ajudou milhares de empreendedores a recuperarem a paz de espírito e a regularidade de seus negócios.
            </p>

            <div className="grid sm:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="glass p-6 rounded-2xl border-white/5">
                  <div className="text-brand-primary mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold font-display">{stat.value}</div>
                  <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass p-8 rounded-3xl relative"
              >
                <div className="flex gap-4 mb-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
                <p className="text-white/70 italic">"{t.text}"</p>
                <div className="absolute top-8 right-8 flex gap-1">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} className="fill-brand-secondary text-brand-secondary" />)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Clique no botão e fale no WhatsApp",
      desc: "Um especialista vai te atender imediatamente para entender seu caso."
    },
    {
      num: "02",
      title: "Envie seus dados básicos",
      desc: "Não precisa de pilhas de documentos. Apenas o essencial para consulta."
    },
    {
      num: "03",
      title: "Seu MEI é regularizado",
      desc: "Nós cuidamos de toda a burocracia e te entregamos tudo pronto."
    }
  ];

  return (
    <section className="py-24 px-4 bg-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            3 passos simples para sua tranquilidade
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent -translate-y-1/2" />
          
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-brand-dark border-2 border-brand-primary flex items-center justify-center text-2xl font-display font-bold text-brand-primary mb-8 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                {step.num}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-white/50">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
