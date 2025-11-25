import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageSquare, MapPin, AlertCircle, Activity, Shield, Clock, Heart, Stethoscope, ArrowUp, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState, useEffect } from "react";

const Index = () => {
  const navigate = useNavigate();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const features = [
    {
      icon: MessageSquare,
      title: "AI Health Assistant",
      description: "Get instant answers to your health questions 24/7",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: MapPin,
      title: "Find Doctors",
      description: "Locate nearby healthcare providers and specialists",
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      icon: AlertCircle,
      title: "Emergency Support",
      description: "Quick access to emergency services when you need them",
      color: "text-destructive",
      bgColor: "bg-destructive/10"
    },
    {
      icon: Activity,
      title: "Health Tracking",
      description: "Monitor your health metrics and wellness journey",
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your health data is encrypted and protected",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: Clock,
      title: "Always Available",
      description: "Round-the-clock healthcare support at your fingertips",
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    }
  ];

  return (
    <div className="min-h-screen medical-pattern">
      {/* Navigation Bar */}
      <nav className="glass fixed top-0 left-0 right-0 z-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => navigate(-1)}
                className="hover-scale"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                AI Healthcare Bot System
              </span>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="ghost" onClick={() => navigate("/auth")}>Login</Button>
              <Button onClick={() => navigate("/auth")} className="shadow-lg glow-primary">Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
                <Stethoscope className="w-20 h-20 text-primary relative" strokeWidth={1.5} />
              </div>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-fade-in">
              Your AI Healthcare Companion
            </h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
              Get instant medical guidance, find healthcare providers, and access emergency support — all powered by advanced AI technology.
            </p>
            <div className="flex gap-4 justify-center animate-fade-in">
              <Button size="lg" onClick={() => navigate("/chat")} className="shadow-xl glow-primary">
                <MessageSquare className="mr-2 h-5 w-5" />
                Start Chatting
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/find-providers")} className="glass-card">
                <MapPin className="mr-2 h-5 w-5" />
                Find Doctors
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="glass-card hover:scale-105 transition-all duration-300 animate-fade-in border-0">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <Card className="glass-card max-w-2xl mx-auto border-0">
              <CardContent className="p-8">
                <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
                <p className="text-muted-foreground mb-6">
                  Join thousands of users who trust our AI healthcare system for their medical guidance and support.
                </p>
                <Button size="lg" onClick={() => navigate("/auth")} className="shadow-xl glow-primary">
                  Create Free Account
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="glass border-t py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; 2025 AI Healthcare Bot System. Professional medical guidance powered by AI.</p>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full glass-card shadow-xl glow-primary flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          showBackToTop ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0 pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5 text-primary" />
      </button>
    </div>
  );
};

export default Index;
