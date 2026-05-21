"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart3, CheckCircle, XCircle, ArrowRight, RotateCcw, FileDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Question {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correct: number;
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    topic: "Temel Kavramlar",
    question: "Aşağıdakilerden hangisi bir doğal sayıdır?",
    options: ["-3", "0", "1/2", "√2"],
    correct: 1,
  },
  {
    id: 2,
    topic: "Temel Kavramlar",
    question: "|-5| + |3| işleminin sonucu kaçtır?",
    options: ["2", "-2", "8", "-8"],
    correct: 2,
  },
  {
    id: 3,
    topic: "Bölme ve Bölünebilme",
    question: "72 sayısının asal çarpanları aşağıdakilerden hangisidir?",
    options: ["2³ × 3²", "2² × 3³", "2⁴ × 3", "2 × 3⁴"],
    correct: 0,
  },
  {
    id: 4,
    topic: "Bölme ve Bölünebilme",
    question: "36 ve 48 sayılarının EKOK'u kaçtır?",
    options: ["6", "12", "144", "72"],
    correct: 2,
  },
  {
    id: 5,
    topic: "Rasyonel Sayılar",
    question: "3/4 + 2/3 işleminin sonucu aşağıdakilerden hangisidir?",
    options: ["5/7", "17/12", "6/12", "5/12"],
    correct: 1,
  },
  {
    id: 6,
    topic: "Rasyonel Sayılar",
    question: "0.375 sayısının kesir karşılığı aşağıdakilerden hangisidir?",
    options: ["3/8", "375/100", "3/7", "7/20"],
    correct: 0,
  },
  {
    id: 7,
    topic: "Üslü Sayılar",
    question: "2³ × 2⁴ işleminin sonucu kaçtır?",
    options: ["2¹²", "2⁷", "4⁷", "4¹²"],
    correct: 1,
  },
  {
    id: 8,
    topic: "Üslü Sayılar",
    question: "(-3)² ifadesinin değeri kaçtır?",
    options: ["-9", "9", "-6", "6"],
    correct: 1,
  },
  {
    id: 9,
    topic: "Köklü Sayılar",
    question: "√50 ifadesini sadeleştirilmiş hali aşağıdakilerden hangisidir?",
    options: ["5√2", "2√5", "10√5", "5√10"],
    correct: 0,
  },
  {
    id: 10,
    topic: "Köklü Sayılar",
    question: "√18 + √8 işleminin sonucu aşağıdakilerden hangisidir?",
    options: ["√26", "5√2", "26", "6√2"],
    correct: 1,
  },
];

export default function Roentgen() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleNext = () => {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setCurrentQuestion(0);
    setAnswers({});
    setFinished(false);
  };

  const calculateResults = () => {
    const topicResults: Record<string, { correct: number; total: number }> = {};

    sampleQuestions.forEach((q) => {
      if (!topicResults[q.topic]) {
        topicResults[q.topic] = { correct: 0, total: 0 };
      }
      topicResults[q.topic].total++;
      if (answers[q.id] === q.correct) {
        topicResults[q.topic].correct++;
      }
    });

    return topicResults;
  };

  const totalCorrect = sampleQuestions.filter((q) => answers[q.id] === q.correct).length;
  const percentage = Math.round((totalCorrect / sampleQuestions.length) * 100);

  // Intro Screen
  if (!started) {
    return (
      <div className="pt-24 pb-20">
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.15),transparent_60%)]" />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary mx-auto mb-6 flex items-center justify-center">
                <BarChart3 className="w-10 h-10 text-white" />
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="gradient-text">Matematik Röntgen</span>
              </h1>

              <p className="text-lg text-muted-foreground mb-8">
                Bu test ile matematik temelinizdeki güçlü ve zayıf yönleri keşfedin.
                10 sorudan oluşan testimiz yaklaşık 15 dakika sürmektedir.
              </p>

              <Card className="text-left mb-8">
                <h3 className="font-semibold mb-4">Test Hakkında:</h3>
                <ul className="space-y-3">
                  {[
                    "10 çoktan seçmeli soru",
                    "5 farklı konu başlığı",
                    "Konu bazlı analiz raporu",
                    "Kişiselleştirilmiş öneriler",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>

              <Button variant="gradient" size="lg" onClick={() => setStarted(true)}>
                Teste Başla
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }

  // Results Screen
  if (finished) {
    const topicResults = calculateResults();

    return (
      <div className="pt-24 pb-20">
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.1),transparent_60%)]" />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <SectionHeading title="Röntgen Sonuçları" subtitle="Matematik temel analiz raporunuz" />

              {/* Overall Score */}
              <Card className="text-center mb-8 glow">
                <div className="text-6xl font-bold gradient-text mb-2">
                  %{percentage}
                </div>
                <p className="text-muted-foreground">
                  {totalCorrect} / {sampleQuestions.length} doğru
                </p>
                <div className="mt-4">
                  {percentage >= 80 && (
                    <p className="text-green-400 font-medium">Tebrikler! Matematik temeliniz çok güçlü.</p>
                  )}
                  {percentage >= 50 && percentage < 80 && (
                    <p className="text-yellow-400 font-medium">İyi bir temeliniz var, bazı konularda geliştirmelisiniz.</p>
                  )}
                  {percentage < 50 && (
                    <p className="text-red-400 font-medium">Temel konularda eksikleriniz var. Düzenli çalışmayla başarabilirsiniz!</p>
                  )}
                </div>
              </Card>

              {/* Topic Analysis */}
              <h3 className="text-xl font-bold mb-4">Konu Bazlı Analiz</h3>
              <div className="space-y-4 mb-8">
                {Object.entries(topicResults).map(([topic, result]) => {
                  const topicPct = Math.round((result.correct / result.total) * 100);
                  return (
                    <Card key={topic}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{topic}</span>
                        <span className={`font-bold ${
                          topicPct >= 80 ? "text-green-400" : topicPct >= 50 ? "text-yellow-400" : "text-red-400"
                        }`}>
                          {result.correct}/{result.total}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${topicPct}%` }}
                          transition={{ duration: 1, delay: 0.3 }}
                          className={`h-full rounded-full ${
                            topicPct >= 80 ? "bg-green-400" : topicPct >= 50 ? "bg-yellow-400" : "bg-red-400"
                          }`}
                        />
                      </div>
                    </Card>
                  );
                })}
              </div>

              {/* AI Recommendation */}
              <Card className="mb-8">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Öneriler
                </h3>
                <div className="space-y-2 text-muted-foreground">
                  {Object.entries(topicResults)
                    .filter(([, r]) => r.correct / r.total < 0.6)
                    .map(([topic]) => (
                      <p key={topic}>
                        • <strong className="text-foreground">{topic}</strong> konusunda eksikleriniz bulunuyor. Bu konuyu tekrar etmenizi öneririm.
                      </p>
                    ))}
                  {Object.entries(topicResults).filter(([, r]) => r.correct / r.total < 0.6).length === 0 && (
                    <p>Tüm konularda güçlü bir temeliniz var. İleri düzey sorularla kendinizi geliştirmeye devam edin!</p>
                  )}
                </div>
              </Card>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 justify-center">
                <Button variant="gradient" size="lg" onClick={handleRestart}>
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Tekrar Çöz
                </Button>
                <Button variant="outline" size="lg">
                  <FileDown className="w-5 h-5 mr-2" />
                  Raporu İndir (PDF)
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }

  // Quiz Screen
  const question = sampleQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / sampleQuestions.length) * 100;

  return (
    <div className="pt-24 pb-20">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.1),transparent_60%)]" />
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">
                Soru {currentQuestion + 1} / {sampleQuestions.length}
              </span>
              <span className="text-sm text-muted-foreground">
                {question.topic}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
              <motion.div
                animate={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              />
            </div>
          </div>

          {/* Question */}
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="mb-8">
                <h2 className="text-xl font-semibold mb-6">{question.question}</h2>

                <div className="space-y-3">
                  {question.options.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(question.id, i)}
                      className={`w-full text-left px-5 py-4 rounded-xl border transition-all cursor-pointer ${
                        answers[question.id] === i
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-glass-border hover:border-primary/30 hover:bg-muted"
                      }`}
                    >
                      <span className="font-medium mr-3">{String.fromCharCode(65 + i)})</span>
                      {option}
                    </button>
                  ))}
                </div>
              </Card>

              <div className="flex justify-end">
                <Button
                  variant="gradient"
                  size="lg"
                  onClick={handleNext}
                  disabled={answers[question.id] === undefined}
                >
                  {currentQuestion < sampleQuestions.length - 1 ? (
                    <>
                      Sonraki Soru
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </>
                  ) : (
                    <>
                      Testi Bitir
                      <CheckCircle className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
