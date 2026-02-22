import { SpecialtyEntry, ScoreResult, getBaseUniversityName } from "@/lib/dataUtils";
import { GraduationCap } from "lucide-react";

interface SpecialtyCardProps {
  specialty: SpecialtyEntry;
  highlightUni?: string; // base university name
  scoreResult?: ScoreResult;
  onClick: () => void;
}

const SpecialtyCard = ({ specialty, highlightUni, scoreResult, onClick }: SpecialtyCardProps) => {
  const entry = scoreResult?.matchedEntry
    ?? (highlightUni
      ? specialty.entries.find((e) => getBaseUniversityName(e.university) === highlightUni)
      : null)
    ?? specialty.entries[0];

  const isDovlet = scoreResult?.matchType === "dovlet";
  const displayScore = scoreResult?.matchScore;

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-card rounded-xl p-5 border border-border shadow-[var(--card-shadow)] hover:shadow-[var(--card-hover-shadow)] hover:border-primary/30 transition-all duration-200 group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
            {specialty.cleanName}
          </h3>
          {scoreResult && (
            <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-medium ${
              isDovlet
                ? "bg-green-500/15 text-green-700 dark:text-green-400"
                : "bg-orange-500/15 text-orange-700 dark:text-orange-400"
            }`}>
              {isDovlet ? "Dövlət sifarişi" : "Ödənişli"}
            </span>
          )}
          {entry && (
            <p className="text-sm text-muted-foreground mt-1">
              {entry.university} — <span className="font-semibold text-primary">{displayScore ?? entry.dovlet ?? entry.odenisli} bal</span>
            </p>
          )}
        </div>
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-primary" />
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {specialty.is_imkanlari.slice(0, 2).map((j) => (
          <span key={j} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
            {j}
          </span>
        ))}
        <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
          {specialty.ortalama_maas.senior}
        </span>
      </div>
    </button>
  );
};

export default SpecialtyCard;
