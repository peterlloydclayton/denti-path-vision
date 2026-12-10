import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PathModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const pathCards = [
  {
    title: "Frictionless Intake",
    subtitle: "2-minute application that removes awkward conversations",
    points: [
      "A 2-minute application that removes awkward financial conversations",
      "Empowers patients to say 'yes' to treatment confidently",
      "Unified form captures symptoms, financial data, and consent in one flow",
      "Smart form logic adapts questions based on previous answers"
    ],
    visual: "📱 Mobile-friendly intake form mockup"
  },
  {
    title: "Smart, Fast Decisions",
    subtitle: "Real-time pre-approvals with clear terms",
    points: [
      "Real-time pre-approvals with clear terms—no uncertainty, no waiting, no embarrassment",
      "Fast underwriting using 30+ data points (vs traditional 3-5)",
      "Real-time banking verification through Plaid integration",
      "94% approval rate with decisions in less than 24 hours"
    ],
    visual: "✅ Animation showing APPROVED status"
  },
  {
    title: "Higher Case Acceptance",
    subtitle: "Boost approval rates to 80% vs 45% industry average",
    points: [
      "Boost approval rates to 80% (vs. 45% industry average)",
      "Unlocking larger treatment plans and increased revenue",
      "PATH eliminates friction points that historically derail treatment acceptance",
      "Creates a direct route from diagnosis to treatment"
    ],
    visual: "📈 Case acceptance rate comparison"
  },
  {
    title: "Psychology-Driven Acceptance",
    subtitle: "Understanding how patients make financial decisions",
    points: [
      "AI presents financing options in order of likelihood to accept",
      "Customizes payment terms based on individual comfort zones",
      "Times financing presentation at moment of highest acceptance"
    ],
    visual: "🧠 Behavioral pattern visualization"
  },
  {
    title: "Works With Your Existing Systems",
    subtitle: "API-first design for any practice management software",
    points: [
      "Direct integration with 50+ practice management systems",
      "No double entry - automatic data sync",
      "HIPAA-compliant with white-label options for DSOs"
    ],
    visual: "⚡ Connected software system icons"
  }
];

export const PathModal = ({ isOpen, onClose }: PathModalProps) => {
  const [currentCard, setCurrentCard] = useState(0);

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % pathCards.length);
  };

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + pathCards.length) % pathCards.length);
  };

  const goToCard = (index: number) => {
    setCurrentCard(index);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          
          {/* Modal */}
          <motion.div
            className="relative w-full max-w-4xl mx-4 md:mx-6 bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>


            {/* Content */}
            <div className="p-8 md:p-12">
              <div className="text-left mb-8">
                <h2 className="text-xl font-bold text-black">PATH</h2>
                <p className="text-lg text-muted-foreground">The Patient Acceptance Treatment Hub</p>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCard}
                  className="text-center"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold mb-2 text-dental-blue-dark">
                      {pathCards[currentCard].title}
                    </h3>
                    <p className="text-lg text-muted-foreground mb-6">
                      {pathCards[currentCard].subtitle}
                    </p>
                  </div>

                  <ul className="space-y-3 text-left max-w-2xl mx-auto">
                    {pathCards[currentCard].points.map((point, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* Navigation with dots */}
              <div className="flex justify-center items-center space-x-4 mt-8">
                <button
                  onClick={prevCard}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                
                <div className="flex space-x-2">
                  {pathCards.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToCard(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentCard ? 'bg-primary' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={nextCard}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};