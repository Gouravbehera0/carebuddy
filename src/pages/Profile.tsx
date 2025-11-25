import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  Heart, 
  Activity, 
  Stethoscope, 
  Droplet, 
  User, 
  Mail, 
  Calendar,
  Upload,
  FileText,
  AlertCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { ThemeToggle } from "@/components/ThemeToggle";
import { supabase } from "@/integrations/supabase/client";

const Profile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);

  // User profile state
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    age: "",
    bloodGroup: "",
    bmi: "",
    allergies: "",
    phone: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
        return;
      }

      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;

      if (profile) {
        setProfileData({
          name: `${profile.first_name || ''} ${profile.last_name || ''}`.trim(),
          email: profile.email || '',
          age: profile.age?.toString() || '',
          bloodGroup: profile.blood_group || '',
          bmi: profile.bmi?.toString() || '',
          allergies: profile.allergies || '',
          phone: profile.phone || '',
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveChanges = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const nameParts = profileData.name.split(' ');
      const { error } = await supabase
        .from('profiles')
        .update({
          first_name: nameParts[0],
          last_name: nameParts.slice(1).join(' '),
          phone: profileData.phone,
          age: profileData.age ? parseInt(profileData.age) : null,
          blood_group: profileData.bloodGroup,
          bmi: profileData.bmi ? parseFloat(profileData.bmi) : null,
          allergies: profileData.allergies,
        })
        .eq('id', user.id);

      if (error) throw error;

      setIsEditing(false);
      toast({
        title: "Profile Updated",
        description: "Your profile information has been saved successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleViewMedicalHistory = () => {
    toast({
      title: "Medical History",
      description: "Opening your medical records...",
    });
  };

  const getInitials = (name: string) => {
    if (!name) return 'U';
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase();
  };

  if (loading) {
    return (
      <div className="min-h-screen medical-pattern flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen medical-pattern">
      {/* Medical icons background with blur */}
      <div className="fixed inset-0 overflow-hidden opacity-5 dark:opacity-[0.03] pointer-events-none">
        <Stethoscope className="absolute top-20 left-20 w-32 h-32 text-primary animate-pulse" />
        <Heart className="absolute bottom-40 right-40 w-40 h-40 text-secondary animate-pulse" style={{ animationDelay: '1s' }} />
        <Activity className="absolute top-1/2 right-20 w-28 h-28 text-primary animate-pulse" style={{ animationDelay: '0.5s' }} />
        <Droplet className="absolute bottom-20 left-40 w-24 h-24 text-secondary animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Header */}
      <header className="glass border-b p-4 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate(-1)}
              className="hover-scale"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Profile Settings
              </h1>
              <p className="text-xs text-muted-foreground">Manage your health profile</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6 relative z-10">
        {/* Profile Header Card */}
        <Card className="glass-card border-0 shadow-xl">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Profile Picture */}
              <div className="relative group">
                <Avatar className="w-32 h-32 border-4 border-primary/20 shadow-lg">
                  <AvatarImage src="/placeholder.svg" alt={profileData.name} />
                  <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-3xl">
                    {getInitials(profileData.name)}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="icon"
                  className="absolute bottom-0 right-0 rounded-full shadow-lg glow-primary"
                  onClick={() => toast({ title: "Upload Photo", description: "Photo upload feature coming soon!" })}
                >
                  <Upload className="w-4 h-4" />
                </Button>
              </div>

              {/* Profile Info Summary */}
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-3xl font-bold mb-2">{profileData.name || 'User'}</h2>
                <p className="text-muted-foreground mb-4">{profileData.email}</p>
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  {profileData.age && (
                    <div className="glass px-3 py-1 rounded-full text-sm flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-primary" />
                      {profileData.age} years
                    </div>
                  )}
                  {profileData.bloodGroup && (
                    <div className="glass px-3 py-1 rounded-full text-sm flex items-center gap-1">
                      <Droplet className="w-3 h-3 text-destructive" />
                      {profileData.bloodGroup}
                    </div>
                  )}
                  {profileData.bmi && (
                    <div className="glass px-3 py-1 rounded-full text-sm flex items-center gap-1">
                      <Activity className="w-3 h-3 text-success" />
                      BMI: {profileData.bmi}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 w-full sm:w-auto">
                <Button
                  onClick={() => setIsEditing(!isEditing)}
                  variant={isEditing ? "secondary" : "default"}
                  className="w-full sm:w-auto"
                >
                  {isEditing ? "Cancel" : "Edit Profile"}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleViewMedicalHistory}
                  className="w-full sm:w-auto glass"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Medical History
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card className="glass-card border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Personal Information
              </CardTitle>
              <CardDescription>Your basic profile details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  Full Name
                </Label>
                <Input
                  id="name"
                  value={profileData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  disabled={!isEditing}
                  className="glass"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={profileData.email}
                  disabled
                  className="glass"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-muted-foreground" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  disabled={!isEditing}
                  className="glass"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  Age
                </Label>
                <Input
                  id="age"
                  type="number"
                  value={profileData.age}
                  onChange={(e) => handleInputChange("age", e.target.value)}
                  disabled={!isEditing}
                  className="glass"
                />
              </div>
            </CardContent>
          </Card>

          {/* Health Information */}
          <Card className="glass-card border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-destructive" />
                Health Information
              </CardTitle>
              <CardDescription>Your medical profile details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="bloodGroup" className="flex items-center gap-2">
                  <Droplet className="w-4 h-4 text-destructive" />
                  Blood Group
                </Label>
                <Input
                  id="bloodGroup"
                  value={profileData.bloodGroup}
                  onChange={(e) => handleInputChange("bloodGroup", e.target.value)}
                  disabled={!isEditing}
                  className="glass"
                  placeholder="e.g., O+, A-, B+"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bmi" className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-success" />
                  BMI (Body Mass Index)
                </Label>
                <Input
                  id="bmi"
                  type="number"
                  step="0.1"
                  value={profileData.bmi}
                  onChange={(e) => handleInputChange("bmi", e.target.value)}
                  disabled={!isEditing}
                  className="glass"
                  placeholder="e.g., 22.5"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="allergies" className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-warning" />
                  Allergies
                </Label>
                <Input
                  id="allergies"
                  value={profileData.allergies}
                  onChange={(e) => handleInputChange("allergies", e.target.value)}
                  disabled={!isEditing}
                  className="glass"
                  placeholder="e.g., Peanuts, Penicillin"
                />
              </div>

              <div className="glass-card p-4 rounded-lg border border-primary/20">
                <p className="text-xs text-muted-foreground flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  Your health information is securely stored and only accessible to you and your authorized healthcare providers.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Save Button */}
        {isEditing && (
          <Card className="glass-card border-0 shadow-lg bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Unsaved Changes</p>
                    <p className="text-sm text-muted-foreground">
                      You have made changes to your profile. Don't forget to save them.
                    </p>
                  </div>
                </div>
                <Button
                  size="lg"
                  onClick={handleSaveChanges}
                  className="w-full sm:w-auto glow-primary shadow-lg"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Health Stats Overview */}
        <Card className="glass-card border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Health Overview
            </CardTitle>
            <CardDescription>Quick view of your health metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card p-4 rounded-lg text-center">
                <Droplet className="w-8 h-8 text-destructive mx-auto mb-2" />
                <p className="text-2xl font-bold">{profileData.bloodGroup || 'N/A'}</p>
                <p className="text-xs text-muted-foreground">Blood Type</p>
              </div>
              <div className="glass-card p-4 rounded-lg text-center">
                <Activity className="w-8 h-8 text-success mx-auto mb-2" />
                <p className="text-2xl font-bold">{profileData.bmi || 'N/A'}</p>
                <p className="text-xs text-muted-foreground">BMI</p>
              </div>
              <div className="glass-card p-4 rounded-lg text-center">
                <Heart className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold">{profileData.age || 'N/A'}</p>
                <p className="text-xs text-muted-foreground">Age (years)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;