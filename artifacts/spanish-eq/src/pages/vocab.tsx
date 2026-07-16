import { useState } from "react";
import { useGetVocab } from "@workspace/api-client-react";
import { AppLayout } from "@/components/AppLayout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Volume2, Globe, Library, Loader2, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

const LANGUAGE_TABS = [
  { id: "all",     label: "All Languages" },
  { id: "spanish", label: "Spanish" },
  { id: "fang",    label: "Fang" },
];

function hasTag(tags: string | null | undefined, tag: string): boolean {
  if (!tags) return false;
  return tags.split(",").map((t) => t.trim().toLowerCase()).includes(tag.toLowerCase());
}

export default function VocabularyBrowser() {
  const [search, setSearch] = useState("");
  const [activeLanguage, setActiveLanguage] = useState("all");

  const queryParams = search.length >= 2 ? { q: search } : undefined;
  const { data: vocabList, isLoading } = useGetVocab(queryParams);

  const filtered = vocabList?.filter((item) => {
    if (activeLanguage === "fang") return hasTag(item.tags, "fang");
    if (activeLanguage === "spanish") return !hasTag(item.tags, "fang");
    return true;
  });

  return (
    <AppLayout>
      <div className="p-6 md:p-10 space-y-8 animate-in fade-in duration-500">

        <header className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent mb-4 text-sm font-bold tracking-wide uppercase">
            <Library className="w-4 h-4" /> Dictionary
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-4">
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground flex-1">
              Equatorial Glossary
            </h1>
            <Link
              href="/vocab/study"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors shadow-md shadow-primary/20 shrink-0"
            >
              <BookOpen className="w-4 h-4" /> Study Vocabulary
            </Link>
          </div>
          <p className="text-muted-foreground text-lg">
            Search for words, phrases, and local slang unique to the region.
          </p>
        </header>

        {/* Search */}
        <div className="relative max-w-2xl sticky top-0 z-10 py-4 bg-background/80 backdrop-blur-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
          <Input
            placeholder="Search in Spanish, Fang, or English..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-14 h-16 text-lg rounded-2xl bg-card border-border/60 shadow-sm"
          />
        </div>

        {/* Language tabs */}
        <div className="flex gap-2 flex-wrap">
          {LANGUAGE_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveLanguage(tab.id)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-colors border ${
                activeLanguage === tab.id
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-card text-muted-foreground border-border/60 hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {tab.label}
              {!isLoading && vocabList && (
                <span className="ml-2 opacity-60 font-normal text-xs">
                  {tab.id === "all"
                    ? vocabList.length
                    : tab.id === "fang"
                    ? vocabList.filter((v) => hasTag(v.tags, "fang")).length
                    : vocabList.filter((v) => !hasTag(v.tags, "fang")).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Language label */}
        {activeLanguage !== "all" && !isLoading && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground -mt-2">
            <Globe className="w-4 h-4" />
            {activeLanguage === "fang"
              ? "Fang — spoken by the largest ethnic group in mainland Equatorial Guinea"
              : "Spanish — the official language of Equatorial Guinea"}
          </div>
        )}

        {isLoading ? (
          <div className="flex py-20 items-center justify-center">
            <Loader2 className="h-10 w-10 animate-spin text-primary/40" />
          </div>
        ) : filtered?.length === 0 ? (
          <div className="py-20 text-center">
            <Library className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="font-serif font-bold text-xl mb-2">No words found</h3>
            <p className="text-muted-foreground">Try a different search term or language filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered?.map((item) => {
              const isFang = hasTag(item.tags, "fang");
              return (
                <Card key={item.id} className="p-6 flex flex-col h-full bg-card hover:shadow-md transition-shadow border-border/50">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-2xl font-serif font-bold text-foreground">{item.spanish}</h3>
                        {isFang && (
                          <Badge className="bg-accent/20 text-accent border-accent/30 text-xs font-bold">
                            Fang
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-primary font-mono text-sm">
                        <Volume2 className="w-4 h-4" />
                        {item.pronunciation}
                      </div>
                    </div>
                    {item.tags && (
                      <Badge variant="outline" className="bg-muted text-xs capitalize shrink-0">
                        {item.tags.split(",").filter((t) => t.trim().toLowerCase() !== "fang")[0]?.trim()}
                      </Badge>
                    )}
                  </div>

                  <p className="text-lg font-medium text-foreground/80 mb-6 pb-6 border-b border-border/50">
                    {item.english}
                  </p>

                  <div className="mt-auto space-y-4">
                    <div className="text-sm">
                      <span className="font-bold text-muted-foreground block mb-1">Example</span>
                      <p className="italic">"{item.exampleSentence}"</p>
                      <p className="text-muted-foreground">"{item.exampleTranslation}"</p>
                    </div>

                    {item.eqContext && (
                      <div className="bg-secondary/10 rounded-lg p-3 text-sm">
                        <div className="flex items-center gap-1.5 font-bold text-secondary mb-1">
                          <Globe className="w-4 h-4" /> EQ Context
                        </div>
                        <p className="text-foreground/80">{item.eqContext}</p>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
