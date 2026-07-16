import { Link, useLocation } from "wouter";
import { BookOpen, Compass, GraduationCap, Home, Library, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/lessons", label: "Lessons", icon: Compass },
    { href: "/grammar", label: "Grammar", icon: GraduationCap },
    { href: "/vocab", label: "Vocabulary", icon: Library },
    { href: "/progress", label: "Progress", icon: Trophy },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 border-r bg-card/50 backdrop-blur-sm fixed inset-y-0 left-0 z-50">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-serif text-xl font-bold shadow-lg shadow-primary/20">
              EQ
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg leading-none tracking-tight">Equatorial</h1>
              <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase">Spanish</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium group",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                    : "hover:bg-primary/10 text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className={cn("w-5 h-5 transition-transform duration-200", isActive ? "" : "group-hover:scale-110")} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-6">
          <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-4 text-center">
            <BookOpen className="w-6 h-6 text-secondary mx-auto mb-2" />
            <h3 className="font-serif font-bold text-sm mb-1 text-foreground">Daily Goal</h3>
            <p className="text-xs text-muted-foreground">Keep your streak alive!</p>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 border-t bg-card/90 backdrop-blur-md z-50 pb-safe">
        <nav className="flex items-center justify-around p-2">
          {navItems.map((item) => {
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 min-w-[4rem] transition-colors rounded-lg",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <item.icon className={cn("w-6 h-6", isActive && "fill-primary/20")} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
