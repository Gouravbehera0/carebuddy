import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, MapPin, AlertCircle, Activity, Heart, Calendar, FileText, User, LogOut, Home, ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [userName, setUserName] = useState("User");

  useEffect(() => {
    const checkAuthAndFetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
        return;
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('first_name, last_name')
        .eq('id', user.id)
        .single();

      if (profile) {
        setUserName(`${profile.first_name || ''} ${profile.last_name || ''}`.trim() || 'User');
      }
    };

    checkAuthAndFetchProfile();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast({
        title: "Logged out",
        description: "You have been logged out successfully",
      });
      navigate('/auth');
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const quickActions = [
    {
      icon: MessageSquare,
      title: "Chat with AI",
      description: "Ask health questions",
      route: "/chat",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: MapPin,
      title: "Find Doctors",
      description: "Locate providers nearby",
      route: "/find-providers",
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      icon: AlertCircle,
      title: "Emergency",
      description: "Quick emergency access",
      route: "/emergency",
      color: "text-destructive",
      bgColor: "bg-destructive/10"
    },
  ];

  const stats = [
    { label: "Consultations", value: "12", icon: MessageSquare, color: "text-primary" },
    { label: "Appointments", value: "3", icon: Calendar, color: "text-secondary" },
    { label: "Health Score", value: "85%", icon: Activity, color: "text-success" },
  ];

  const recentActivity = [
    { title: "Chatted with CareBuddy", time: "2 hours ago", icon: MessageSquare },
    { title: "Found nearby clinic", time: "1 day ago", icon: MapPin },
    { title: "Health checkup reminder", time: "2 days ago", icon: Heart },
  ];

  return (
    <div className="min-h-screen medical-pattern flex">
      {/* Sidebar */}
      <div className="w-64 glass border-r p-4 hidden lg:block">
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
            <Heart className="w-6 h-6 text-white" fill="white" />
          </div>
          <span className="font-bold text-lg bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            CareBuddy
          </span>
        </div>

        <nav className="space-y-2">
          {(() => {
            const isHome = location.pathname === "/";
            const isDashboard = location.pathname === "/dashboard";

            return (
              <>
                <Button variant={isHome ? "secondary" : "ghost"} className="w-full justify-start gap-2" onClick={() => navigate("/") }>
                  <Home className="w-4 h-4" />
                  Home
                </Button>
                <Button variant={isDashboard ? "secondary" : "ghost"} className="w-full justify-start gap-2" onClick={() => navigate("/dashboard")}>
                  <Activity className="w-4 h-4" />
                  Dashboard
                </Button>
              </>
            );
          })()}
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => navigate("/chat")}>
            <MessageSquare className="w-4 h-4" />
            Chat
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => navigate("/find-providers")}>
            <MapPin className="w-4 h-4" />
            Find Doctors
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => navigate("/emergency")}>
            <AlertCircle className="w-4 h-4" />
            Emergency
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => navigate("/appointments")}>
            <Calendar className="w-4 h-4" />
            Appointments
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => navigate("/medical-records")}>
            <FileText className="w-4 h-4" />
            Medical Records
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => navigate("/profile")}>
            <User className="w-4 h-4" />
            Profile
          </Button>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:text-destructive" onClick={handleLogout}>
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="glass border-b p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => navigate(-1)}
                className="hover-scale"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Welcome back, {userName}! 👋</h1>
                <p className="text-muted-foreground">Here's your health overview</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="outline" className="glass" onClick={() => navigate("/")}>
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((stat, index) => (
              <Card key={index} className="glass-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <Card
                  key={index}
                  className="glass-card border-0 cursor-pointer hover:scale-105 transition-all duration-300"
                  onClick={() => navigate(action.route)}
                >
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 ${action.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                      <action.icon className={`w-6 h-6 ${action.color}`} />
                    </div>
                    <h3 className="font-semibold mb-1">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Recent Activity & Health Tip */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest healthcare interactions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <activity.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Daily Health Tip */}
            <Card className="glass-card border-0 bg-gradient-to-br from-primary/10 to-secondary/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary" />
                  Daily Health Tip
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">
                  Stay hydrated! Drinking 8 glasses of water daily helps maintain body temperature, keeps joints lubricated, and helps transport nutrients throughout your body.
                </p>
                <Button variant="link" className="px-0 mt-2">Learn more →</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
