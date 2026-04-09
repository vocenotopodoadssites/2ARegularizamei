import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle, CheckCircle2, XCircle } from "lucide-react";

export default function Simulator({ onOpenWhatsApp }: { onOpenWhatsApp: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    "Você pagou todos os boletos DAS nos últimos 6 meses?",
    "Você entregou a Declaração Anual (DASN-SIMEI) este ano?",
    "Seu faturamento está dentro do limite permitido?",
    "Você tem certeza que não há pendências no seu CPF vinculadas ao MEI?"
  ];

  const handleAnswer = (ans: boolean) => {
    const newAnswers = [...answers, ans];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  };

  const isIrregular = answers.some(a => a === false);

  return (
    <section className="py-24 px-4">
      <div className="max-w-3xl mx-auto glass p-8 md:p-12 rounded-[32px] border-brand-primary/20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-display font-bold mb-4">Veja se seu MEI pode estar irregular</h2>
          <p className="text-white/40">Responda 4 perguntas rápidas e descubra seu nível de risco.</p>
        </div>

        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/30 mb-2">
                <span>Pergunta {step + 1} de {questions.length}</span>
                <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-brand-primary" 
                  initial={{ width: 0 }}
                  animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                />
              </div>

              <h3 className="text-2xl font-medium leading-tight min-h-[80px]">
                {questions[step]}
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => handleAnswer(true)}
                  className="py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-brand-secondary/20 hover:border-brand-secondary/50 transition-all font-bold flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={20} className="text-brand-secondary" />
                  Sim
                </button>
                <button 
                  onClick={() => handleAnswer(false)}
                  className="py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-brand-danger/20 hover:border-brand-danger/50 transition-all font-bold flex items-center justify-center gap-2"
                >
                  <XCircle size={20} className="text-brand-danger" />
                  Não
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8"
            >
              {isIrregular ? (
                <div className="space-y-6">
                  <div className="w-20 h-20 bg-brand-danger/20 rounded-full flex items-center justify-center mx-auto">
                    <AlertCircle size={40} className="text-brand-danger" />
                  </div>
                  <h3 className="text-3xl font-display font-bold text-brand-danger">Seu MEI pode estar irregular!</h3>
                  <p className="text-white/60 text-lg">
                    Detectamos possíveis pendências que podem gerar multas e bloqueios no seu CPF. Não corra esse risco desnecessário.
                  </p>
                  <button 
                    onClick={onOpenWhatsApp} 
                    className="btn-whatsapp w-full justify-center py-6 text-xl"
                  >
                    Falar com contador agora
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="w-20 h-20 bg-brand-secondary/20 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={40} className="text-brand-secondary" />
                  </div>
                  <h3 className="text-3xl font-display font-bold text-brand-secondary">Aparentemente tudo em ordem!</h3>
                  <p className="text-white/60 text-lg">
                    Mas lembre-se: a Receita Federal pode encontrar pendências antigas. Quer uma consulta profissional gratuita para ter 100% de certeza?
                  </p>
                  <button 
                    onClick={() => {setStep(0); setAnswers([]); setShowResult(false);}}
                    className="text-white/40 hover:text-white transition-colors text-sm underline"
                  >
                    Refazer simulador
                  </button>
                  <button 
                    onClick={onOpenWhatsApp} 
                    className="btn-whatsapp w-full justify-center py-6 text-xl"
                  >
                    Garantir 100% de regularidade
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
