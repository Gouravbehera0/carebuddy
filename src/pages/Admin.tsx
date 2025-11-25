import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Stethoscope, AlertCircle, MessageSquare, Home, Activity, TrendingUp, Calendar, Heart, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";

const Admin = () => {
  const navigate = useNavigate();

  const stats = [
    { label: "Total Users", value: "1,234", change: "+12%", icon: Users, color: "text-primary", bgColor: "bg-primary/10" },
    { label: "Doctors", value: "156", change: "+5%", icon: Stethoscope, color: "text-secondary", bgColor: "bg-secondary/10" },
    { label: "Emergencies", value: "23", change: "-8%", icon: AlertCircle, color: "text-destructive", bgColor: "bg-destructive/10" },
    { label: "Active Chats", value: "89", change: "+15%", icon: MessageSquare, color: "text-success", bgColor: "bg-success/10" },
  ];

  const recentUsers = [
    { name: "John Doe", email: "john@example.com", joined: "2 hours ago", status: "Active" },
    { name: "Jane Smith", email: "jane@example.com", joined: "5 hours ago", status: "Active" },
    { name: "Bob Wilson", email: "bob@example.com", joined: "1 day ago", status: "Inactive" },
    { name: "Alice Brown", email: "alice@example.com", joined: "2 days ago", status: "Active" },
  ];

  const recentActivity = [
    { action: "New user registered", user: "Sarah Connor", time: "10 mins ago", type: "user" },
    { action: "Emergency alert triggered", user: "Mike Ross", time: "25 mins ago", type: "emergency" },
    { action: "New doctor added", user: "Dr. House", time: "1 hour ago", type: "doctor" },
    { action: "Chat session completed", user: "Rachel Green", time: "2 hours ago", type: "chat" },
  ];

  return (
    <div className="min-h-screen medical-pattern flex">
      {/* Admin Sidebar */}
      <div className="w-64 glass border-r p-4 hidden lg:block">
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
            <Heart className="w-6 h-6 text-white" fill="white" />
          </div>
          <div>
            <span className="font-bold text-sm bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Admin Panel
            </span>
            <p className="text-xs text-muted-foreground">System Management</p>
          </div>
        </div>

        <nav className="space-y-2">
          <Button variant="secondary" className="w-full justify-start gap-2">
            <Activity className="w-4 h-4" />
            Overview
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Users className="w-4 h-4" />
            Users
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Stethoscope className="w-4 h-4" />
            Doctors
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <MessageSquare className="w-4 h-4" />
            Chats
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <AlertCircle className="w-4 h-4" />
            Emergencies
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <TrendingUp className="w-4 h-4" />
            Analytics
          </Button>
        </nav>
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
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground">System overview and management</p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card key={index} className="glass-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <span className={`text-sm font-medium ${
                      stat.change.startsWith('+') ? 'text-success' : 'text-destructive'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Users */}
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Recent Users
                </CardTitle>
                <CardDescription>Newly registered users</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentUsers.map((user, index) => (
                    <div key={index} className="flex items-center justify-between p-3 glass rounded-xl">
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <p className="text-xs text-muted-foreground mt-1">{user.joined}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.status === "Active" 
                          ? "bg-success/20 text-success" 
                          : "bg-muted text-muted-foreground"
                      }`}>
                        {user.status}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Latest system events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 glass rounded-xl">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        activity.type === 'emergency' ? 'bg-destructive/20' :
                        activity.type === 'doctor' ? 'bg-secondary/20' :
                        activity.type === 'chat' ? 'bg-success/20' :
                        'bg-primary/20'
                      }`}>
                        {activity.type === 'emergency' && <AlertCircle className="w-4 h-4 text-destructive" />}
                        {activity.type === 'doctor' && <Stethoscope className="w-4 h-4 text-secondary" />}
                        {activity.type === 'chat' && <MessageSquare className="w-4 h-4 text-success" />}
                        {activity.type === 'user' && <Users className="w-4 h-4 text-primary" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.user}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common administrative tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="glass h-auto py-4 flex-col gap-2">
                  <Users className="w-6 h-6 text-primary" />
                  <span>Manage Users</span>
                </Button>
                <Button variant="outline" className="glass h-auto py-4 flex-col gap-2">
                  <Stethoscope className="w-6 h-6 text-secondary" />
                  <span>Add Doctor</span>
                </Button>
                <Button variant="outline" className="glass h-auto py-4 flex-col gap-2">
                  <TrendingUp className="w-6 h-6 text-success" />
                  <span>View Reports</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;
