import { motion, AnimatePresence } from "motion/react";
import { X, MessageCircle, UserCheck } from "lucide-react";

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const contacts = [
  {
    name: "Contador Especialista 1",
    number: "5521993889435",
    desc: "Especialista em Regularização de Dívidas"
  },
  {
    name: "Contador Especialista 2",
    number: "5521968996088",
    desc: "Especialista em Declarações e Baixas"
  }
];

export default function WhatsAppModal({ isOpen, onClose }: WhatsAppModalProps) {
  const handleContactClick = (number: string) => {
    const message = encodeURIComponent("Olá, quero regularizar meu MEI");
    window.open(`https://wa.me/${number}?text=${message}`, "_blank");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md glass p-8 rounded-[32px] border-brand-primary/20 shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-brand-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageCircle size={32} className="text-brand-primary" />
              </div>
              <h3 className="text-2xl font-display font-bold">Com quem deseja falar?</h3>
              <p className="text-white/40 mt-2">Selecione um de nossos contadores disponíveis agora.</p>
            </div>

            <div className="space-y-4">
              {contacts.map((contact, i) => (
                <button
                  key={i}
                  onClick={() => handleContactClick(contact.number)}
                  className="w-full p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-brand-primary/10 hover:border-brand-primary/50 transition-all text-left flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                    <UserCheck size={24} className="text-brand-primary" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">{contact.name}</div>
                    <div className="text-xs text-white/40">{contact.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            <p className="text-center text-[10px] text-white/20 uppercase tracking-widest mt-8">
              Atendimento imediato via WhatsApp
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
