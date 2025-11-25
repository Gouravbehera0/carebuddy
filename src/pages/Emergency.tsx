import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Activity, Phone, MapPin, AlertCircle, Home, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Emergency = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleEmergencyCall = () => {
    toast({
      title: "Emergency Services Contacted",
      description: "Help is on the way. Stay calm and safe.",
      variant: "default",
    });
  };

  const emergencyContacts = [
    { name: "Emergency Hotline", number: "911", description: "Immediate emergency response" },
    { name: "Poison Control", number: "1-800-222-1222", description: "24/7 poison emergency" },
    { name: "Mental Health Crisis", number: "988", description: "Suicide & Crisis Lifeline" }
  ];

  const nearbyHospitals = [
    { name: "City General Hospital", distance: "1.2 km", eta: "5 min", emergency: true },
    { name: "St. Mary's Medical Center", distance: "2.5 km", eta: "8 min", emergency: true },
    { name: "Regional Emergency Center", distance: "3.0 km", eta: "10 min", emergency: true }
  ];

  return (
    <div className="min-h-screen medical-pattern">
      {/* Header */}
      <nav className="border-b bg-destructive text-white sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate(-1)}
              className="text-white hover:text-white/80 hover-scale"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <AlertCircle className="h-8 w-8" />
            <span className="font-bold text-xl">Emergency Assistance</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="text-white hover:text-white/80">
            <Home className="mr-2 h-4 w-4" />
            Home
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Main Emergency Button */}
        <Card className="p-8 mb-8 text-center bg-destructive/10 border-destructive">
          <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Need Immediate Help?</h1>
          <p className="text-muted-foreground mb-6">
            If this is a life-threatening emergency, call emergency services immediately
          </p>
          <Button
            size="lg"
            className="bg-destructive hover:bg-destructive/90 text-white text-lg px-8 py-6"
            onClick={handleEmergencyCall}
          >
            <Phone className="mr-2 h-6 w-6" />
            Call Emergency Services
          </Button>
        </Card>

        {/* Emergency Contacts */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Emergency Hotlines</h2>
          <div className="grid gap-4">
            {emergencyContacts.map((contact, index) => (
              <Card key={index} className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{contact.name}</h3>
                  <p className="text-sm text-muted-foreground">{contact.description}</p>
                </div>
                <Button variant="outline">
                  <Phone className="mr-2 h-4 w-4" />
                  {contact.number}
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Nearby Hospitals */}
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <MapPin className="h-6 w-6 text-primary" />
            Nearby Emergency Hospitals
          </h2>
          <div className="grid gap-4">
            {nearbyHospitals.map((hospital, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{hospital.name}</h3>
                      {hospital.emergency && (
                        <span className="px-2 py-1 bg-destructive/10 text-destructive text-xs rounded-full">
                          24/7 Emergency
                        </span>
                      )}
                    </div>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>{hospital.distance} away</span>
                      <span>•</span>
                      <span>~{hospital.eta} drive</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1">
                    <MapPin className="mr-2 h-4 w-4" />
                    Get Directions
                  </Button>
                  <Button variant="outline">
                    <Phone className="mr-2 h-4 w-4" />
                    Call
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Safety Tips */}
        <Card className="p-6 mt-8 bg-muted">
          <h3 className="font-semibold text-lg mb-3">⚠️ Emergency Safety Tips</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Stay calm and assess the situation</li>
            <li>• Call emergency services if there's immediate danger</li>
            <li>• Provide clear location information to responders</li>
            <li>• Follow dispatcher instructions carefully</li>
            <li>• Keep your phone charged and accessible</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default Emergency;
