import { useState, useMemo } from "react";
import { Search, Hash, BookOpen, Building2, GraduationCap, Filter } from "lucide-react";
import {
  searchByScore,
  searchByName,
  searchByUniversity,
  getUniversities,
  groups,
  SpecialtyEntry,
  ScoreFilter,
} from "@/lib/dataUtils";
import SpecialtyCard from "@/components/SpecialtyCard";
import SpecialtyDetail from "@/components/SpecialtyDetail";

type Tab = "score" | "specialty" | "university";

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "score", label: "Bala görə", icon: <Hash className="w-4 h-4" /> },
  { id: "specialty", label: "İxtisasa görə", icon: <BookOpen className="w-4 h-4" /> },
  { id: "university", label: "Universitetə görə", icon: <Building2 className="w-4 h-4" /> },
];

const scoreFilters: { id: ScoreFilter; label: string }[] = [
  { id: "all", label: "Hamısı" },
  { id: "dovlet", label: "Dövlət sifarişi" },
  { id: "odenisli", label: "Ödənişli" },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState<Tab>("score");
  const [selectedGroup, setSelectedGroup] = useState(1);
  const [scoreInput, setScoreInput] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [selectedUni, setSelectedUni] = useState("");
  const [scoreFilter, setScoreFilter] = useState<ScoreFilter>("all");
  const [selectedSpec, setSelectedSpec] = useState<SpecialtyEntry | null>(null);

  const maxScore = selectedGroup === 5 ? 300 : 700;
  const universities = useMemo(() => getUniversities(selectedGroup), [selectedGroup]);

  const scoreResults = useMemo(() => {
    const n = parseFloat(scoreInput);
    return isNaN(n) ? [] : searchByScore(n, selectedGroup, scoreFilter);
  }, [scoreInput, selectedGroup, scoreFilter]);

  const nameResults = useMemo(() => searchByName(nameInput), [nameInput]);

  const uniResults = useMemo(
    () => (selectedUni ? searchByUniversity(selectedUni, selectedGroup) : []),
    [selectedUni, selectedGroup]
  );

  // Reset uni selection when group changes
  const handleGroupChange = (groupId: number) => {
    setSelectedGroup(groupId);
    setSelectedUni("");
  };

  if (selectedSpec) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <SpecialtyDetail specialty={selectedSpec} onBack={() => setSelectedSpec(null)} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[image:var(--hero-gradient)] opacity-95" />
        <div className="relative max-w-2xl mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <GraduationCap className="w-5 h-5 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">Azərbaycan İxtisas Axtarışı</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-3 tracking-tight">
            İxtisasını Seç
          </h1>
          <p className="text-primary-foreground/80 text-lg">
            Balına, ixtisasa və ya universitetə görə axtarış et
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-8 relative z-10 pb-16">
        {/* Tabs */}
        <div className="bg-card rounded-2xl shadow-[var(--card-shadow)] border border-border p-1.5 flex gap-1 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Group selector - shown for score and university tabs */}
        {(activeTab === "score" || activeTab === "university") && (
          <div className="bg-card rounded-2xl shadow-[var(--card-shadow)] border border-border p-4 mb-4">
            <p className="text-sm text-muted-foreground mb-2.5 font-medium">Qrup seçin</p>
            <div className="flex gap-2">
              {groups.map((g) => (
                <button
                  key={g.id}
                  onClick={() => handleGroupChange(g.id)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                    selectedGroup === g.id
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search inputs */}
        <div className="bg-card rounded-2xl shadow-[var(--card-shadow)] border border-border p-5 mb-6">
          {activeTab === "score" && (
            <>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={maxScore}
                  value={scoreInput}
                  onWheel={(e) => e.currentTarget.blur()}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === "") { setScoreInput(""); return; }
                    const n = parseInt(v, 10);
                    if (!isNaN(n) && n >= 0 && n <= maxScore) setScoreInput(v);
                  }}
                  placeholder={`Balınızı daxil edin (0-${maxScore})`}
                  className="w-full pl-12 pr-4 py-3.5 bg-muted rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all text-lg font-medium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
              {/* Score type filter */}
              <div className="flex gap-2 mt-3">
                {scoreFilters.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setScoreFilter(f.id)}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                      scoreFilter === f.id
                        ? f.id === "dovlet"
                          ? "bg-green-500/15 text-green-700 dark:text-green-400 ring-1 ring-green-500/30"
                          : f.id === "odenisli"
                          ? "bg-orange-500/15 text-orange-700 dark:text-orange-400 ring-1 ring-orange-500/30"
                          : "bg-primary/10 text-primary ring-1 ring-primary/30"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </>
          )}
          {activeTab === "specialty" && (
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="İxtisas adını yazın (məs: kompüter)"
                className="w-full pl-12 pr-4 py-3.5 bg-muted rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all text-lg font-medium"
              />
            </div>
          )}
          {activeTab === "university" && (
            <select
              value={selectedUni}
              onChange={(e) => setSelectedUni(e.target.value)}
              className="w-full px-4 py-3.5 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all text-lg font-medium"
            >
              <option value="">Universitet seçin</option>
              {universities.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Results */}
        <div className="grid gap-3">
          {activeTab === "score" &&
            scoreResults.map((r, i) => (
              <SpecialtyCard
                key={`${r.spec.name}-${r.matchedEntry.university}-${r.matchType}-${i}`}
                specialty={r.spec}
                scoreResult={r}
                onClick={() => setSelectedSpec(r.spec)}
              />
            ))}
          {activeTab === "specialty" &&
            nameResults.map((s) => (
              <SpecialtyCard key={s.name} specialty={s} onClick={() => setSelectedSpec(s)} />
            ))}
          {activeTab === "university" &&
            uniResults.map((s) => (
              <SpecialtyCard
                key={s.name}
                specialty={s}
                highlightUni={selectedUni}
                onClick={() => setSelectedSpec(s)}
              />
            ))}

          {activeTab === "score" && scoreInput && scoreResults.length === 0 && (
            <p className="text-center text-muted-foreground py-8">Bu bala uyğun ixtisas tapılmadı</p>
          )}
          {activeTab === "specialty" && nameInput && nameResults.length === 0 && (
            <p className="text-center text-muted-foreground py-8">İxtisas tapılmadı</p>
          )}
          {activeTab === "university" && selectedUni && uniResults.length === 0 && (
            <p className="text-center text-muted-foreground py-8">Bu universitetdə ixtisas tapılmadı</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
