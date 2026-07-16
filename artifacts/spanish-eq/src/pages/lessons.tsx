import { useState, useMemo } from "react";
import { useGetLessons } from "@workspace/api-client-react";
import { AppLayout } from "@/components/AppLayout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { BookOpen, Compass, Search, Filter, PlayCircle, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function LessonsBrowser() {
  const { data: lessons, isLoading } = useGetLessons();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");

  const categories = useMemo(() => {
    if (!lessons) return ["All"];
    const cats = new Set(lessons.map((l) => l.category));
    return ["All", ...Array.from(cats)].sort();
  }, [lessons]);

  const difficulties = ["All", "beginner", "intermediate", "advanced"];

  const filteredLessons = useMemo(() => {
    if (!lessons) return [];
    return lessons.filter((lesson) => {
      const matchesSearch = lesson.title.toLowerCase().includes(search.toLowerCase()) || 
                            lesson.description.toLowerCase().includes(search.toLowerCase());
      const matchesCat = selectedCategory === "All" || lesson.category === selectedCategory;
      const matchesDiff = selectedDifficulty === "All" || lesson.difficulty === selectedDifficulty;
      return matchesSearch && matchesCat && matchesDiff;
    });
  }, [lessons, search, selectedCategory, selectedDifficulty]);

  return (
    <AppLayout>
      <div className="p-6 md:p-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <header className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary mb-4 text-sm font-bold tracking-wide uppercase">
            <Compass className="w-4 h-4" /> Curriculum
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Explore Lessons
          </h1>
          <p className="text-muted-foreground text-lg">
            Journey through the language. From bustling markets in Malabo to the quiet villages of Bioko.
          </p>
        </header>

        <div className="bg-card border rounded-2xl p-4 flex flex-col md:flex-row gap-4 sticky top-0 z-10 shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search lessons..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-background/50 border-muted"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            <div className="flex items-center gap-2 border-r pr-4 mr-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Category:</span>
              <select 
                className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Level:</span>
              <select 
                className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer capitalize"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
              >
                {difficulties.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="flex py-20 items-center justify-center">
            <Loader2 className="h-10 w-10 animate-spin text-primary/40" />
          </div>
        ) : filteredLessons.length === 0 ? (
          <div className="py-20 text-center border-2 border-dashed rounded-2xl border-muted">
            <Compass className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="font-serif font-bold text-xl mb-2">No lessons found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search term.</p>
            <Button 
              variant="outline" 
              className="mt-6"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
                setSelectedDifficulty("All");
              }}
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredLessons.map((lesson) => (
              <Link key={lesson.id} href={`/lessons/${lesson.id}`}>
                <Card className="group h-full flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border/60 cursor-pointer bg-card/50 backdrop-blur-sm">
                  <div className="h-48 bg-muted relative overflow-hidden flex items-center justify-center text-7xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors duration-500"></div>
                    {lesson.imageEmoji || "🌍"}
                    
                    {lesson.isFeatured && (
                      <div className="absolute top-4 left-4 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-md">
                        Featured
                      </div>
                    )}
                    
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full border shadow-sm capitalize">
                      {lesson.difficulty}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{lesson.category}</div>
                    <h3 className="font-serif font-bold text-xl mb-2 group-hover:text-primary transition-colors">{lesson.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">{lesson.description}</p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-border/50 mt-auto">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                        <BookOpen className="w-4 h-4" />
                        {lesson.vocabCount} words
                      </div>
                      <div className="flex items-center gap-2 font-bold text-sm text-primary group-hover:translate-x-1 transition-transform">
                        Start <PlayCircle className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
