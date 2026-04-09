import { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, AlertCircle } from "lucide-react";

export default function Hero({ onOpenWhatsApp }: { onOpenWhatsApp: () => void }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-10 px-4">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-secondary/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-danger/10 border border-brand-danger/20 text-brand-danger text-xs font-bold uppercase tracking-wider mb-6">
            <AlertCircle size={14} />
            Atenção Microempreendedor
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 text-gradient">
            Você está irregular com o MEI e pode estar <span className="text-brand-danger">acumulando dívidas</span> sem saber
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
            Regularize seu MEI de forma rápida, segura e com orientação profissional. Evite multas, bloqueios e problemas com a Receita Federal.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={onOpenWhatsApp} className="btn-whatsapp group">
              <MessageCircle className="group-hover:rotate-12 transition-transform" />
              Falar com contador agora
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center items-center"
        >
          {/* 3D Card Visual */}
          <div 
            className="relative w-full max-w-[400px] aspect-square group perspective-1000 cursor-pointer"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <motion.div 
              animate={{ 
                rotateY: [0, 10, 0, -10, 0],
                rotateX: [0, 5, 0, -5, 0]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className={`w-full h-full relative preserve-3d transition-transform duration-700 group-hover:rotate-y-180 ${isFlipped ? 'rotate-y-180' : ''}`}
            >
              {/* Front: Irregular */}
              <div className="absolute inset-0 glass rounded-3xl p-8 flex flex-col items-center justify-center text-center backface-hidden shadow-2xl">
                <div className="w-20 h-20 rounded-full bg-brand-danger/20 flex items-center justify-center mb-6">
                  <span className="text-4xl">❌</span>
                </div>
                <h3 className="text-3xl font-display font-bold mb-2">MEI Irregular</h3>
                <p className="text-white/40">Dívidas acumulando, CPF bloqueado e sem benefícios.</p>
                
                <div className="mt-8 space-y-3 w-full">
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-[80%] bg-brand-danger" />
                  </div>
                  <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-brand-danger">
                    <span>Risco de Multa</span>
                    <span>80%</span>
                  </div>
                </div>
              </div>

              {/* Back: Regularized */}
              <div className="absolute inset-0 glass bg-brand-secondary/10 border-brand-secondary/30 rounded-3xl p-8 flex flex-col items-center justify-center text-center backface-hidden rotate-y-180 shadow-2xl">
                <div className="w-20 h-20 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-6">
                  <span className="text-4xl">✔️</span>
                </div>
                <h3 className="text-3xl font-display font-bold mb-2">MEI Regularizado</h3>
                <p className="text-white/60">Tranquilidade total, benefícios ativos e CNPJ pronto para crescer.</p>
                
                <div className="mt-8 space-y-3 w-full">
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-full bg-brand-secondary" />
                  </div>
                  <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-brand-secondary">
                    <span>Status: Ativo</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-primary/30 blur-3xl rounded-full animate-pulse" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-brand-secondary/30 blur-3xl rounded-full animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
