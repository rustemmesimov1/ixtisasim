import { SpecialtyEntry } from "@/lib/dataUtils";
import { Briefcase, DollarSign, BookOpen, ArrowLeft, Building2 } from "lucide-react";

interface SpecialtyDetailProps {
  specialty: SpecialtyEntry;
  onBack: () => void;
}

const SpecialtyDetail = ({ specialty, onBack }: SpecialtyDetailProps) => {
  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Geri qayıt
      </button>

      <div className="bg-card rounded-2xl p-8 shadow-[var(--card-shadow)] border border-border">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          {specialty.cleanName}
        </h2>

        {/* Universities */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Building2 className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Universitetlər üzrə ballar</h3>
          </div>
          <div className="grid gap-2">
            {specialty.entries.map((entry) => (
              <div key={entry.university} className="bg-muted rounded-xl px-4 py-3">
                <span className="font-medium text-foreground">{entry.university}</span>
                <div className="flex flex-wrap gap-3 mt-1.5">
                  {entry.dovlet !== null && (
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs bg-green-500/15 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full font-medium">
                        Dövlət
                      </span>
                      <span className="font-bold text-foreground tabular-nums text-sm">{entry.dovlet}</span>
                    </div>
                  )}
                  {entry.odenisli !== null && (
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs bg-orange-500/15 text-orange-700 dark:text-orange-400 px-2 py-0.5 rounded-full font-medium">
                        Ödənişli
                      </span>
                      <span className="font-bold text-foreground tabular-nums text-sm">{entry.odenisli}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-secondary" />
            <h3 className="text-lg font-semibold text-foreground">Lazımi bacarıqlar</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {specialty.lazimi_bacariqlar.map((b) => (
              <span key={b} className="bg-secondary/10 text-secondary px-3 py-1.5 rounded-full text-sm font-medium">
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* Job opportunities */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <Briefcase className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-semibold text-foreground">İş imkanları</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {specialty.is_imkanlari.map((j) => (
              <span key={j} className="bg-accent/10 text-accent-foreground px-3 py-1.5 rounded-full text-sm font-medium border border-accent/20">
                {j}
              </span>
            ))}
          </div>
        </div>

        {/* Salary */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <DollarSign className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Ortalama maaş</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-muted rounded-xl p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Junior</p>
              <p className="text-lg font-bold text-foreground">{specialty.ortalama_maas.junior}</p>
            </div>
            <div className="bg-primary/5 rounded-xl p-4 text-center border border-primary/10">
              <p className="text-sm text-muted-foreground mb-1">Senior</p>
              <p className="text-lg font-bold text-primary">{specialty.ortalama_maas.senior}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialtyDetail;
