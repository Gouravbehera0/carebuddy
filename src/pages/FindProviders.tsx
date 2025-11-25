import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Star, Search, ArrowLeft, Home, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import LeafletMap from "@/components/Map/LeafletMap";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { AppointmentBooking } from "@/components/AppointmentBooking";

interface Provider {
  id: string;
  name: string;
  type: string;
  specialization: string;
  address: string;
  distance: string;
  rating: number;
  phone: string;
  availability: string;
}

const FindProviders = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState<{ id: string; name: string } | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number }>({ lat: 20.5937, lng: 78.9629 });
  const [markers, setMarkers] = useState<any[]>([]);

  useEffect(() => {
    checkAuthAndFetchProviders();
  }, []);

  const checkAuthAndFetchProviders = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
        return;
      }

      const { data, error } = await supabase
        .from('healthcare_providers')
        .select('*')
        .order('name');

      if (error) throw error;

      setProviders(data.map(provider => ({
        id: provider.id,
        name: provider.name,
        type: provider.type,
        specialization: provider.specialization,
        address: provider.address,
        distance: calculateDistance(provider.latitude, provider.longitude),
        rating: provider.rating || 0,
        phone: provider.phone,
        availability: provider.availability || 'Available'
      })));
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

  const calculateDistance = (lat?: number, lng?: number) => {
    if (!lat || !lng) return "Unknown";
    return `${(Math.random() * 10).toFixed(1)} km`;
  };

  // Mock providers as fallback
  const mockProviders: Provider[] = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      type: "doctor",
      specialization: "General Physician",
      address: "123 Medical Center, Downtown",
      distance: "0.5 km",
      rating: 4.8,
      phone: "+1 234-567-8900",
      availability: "Available Today"
    },
    {
      id: "2",
      name: "City General Hospital",
      type: "hospital",
      specialization: "Multi-specialty",
      address: "456 Health Ave, Central District",
      distance: "1.2 km",
      rating: 4.6,
      phone: "+1 234-567-8901",
      availability: "24/7 Emergency"
    },
    {
      id: "3",
      name: "Wellness Clinic",
      type: "clinic",
      specialization: "Primary Care",
      address: "789 Care Street, North Side",
      distance: "2.0 km",
      rating: 4.7,
      phone: "+1 234-567-8902",
      availability: "Open Now"
    },
    {
      id: "4",
      name: "Dr. Michael Chen",
      type: "doctor",
      specialization: "Cardiologist",
      address: "321 Heart Center, Medical District",
      distance: "1.8 km",
      rating: 4.9,
      phone: "+1 234-567-8903",
      availability: "Next Available: Tomorrow"
    }
  ];

  const allProviders = providers.length > 0 ? providers : mockProviders;

  // Build marker list from providers (use lat/lng from provider if available, otherwise place near center)
  useEffect(() => {
    const built = allProviders.map((p, idx) => {
      // if provider has lat/lng (from DB), use them — assume provider object may have `latitude` and `longitude`
      // otherwise create a small offset around the current center so markers appear on the map
      const lat = (p as any).latitude ?? mapCenter.lat + (Math.random() - 0.5) * 0.02;
      const lng = (p as any).longitude ?? mapCenter.lng + (Math.random() - 0.5) * 0.02;
      return {
        id: p.id,
        name: p.name,
        position: { lat, lng },
        address: p.address,
        type: p.type,
      };
    });

    setMarkers(built);
  }, [providers, mapCenter]);

  const filteredProviders = allProviders.filter((provider) => {
    const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      provider.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "all" || provider.type.toLowerCase() === selectedType.toLowerCase();
    return matchesSearch && matchesType;
  });

  const handleBookAppointment = (providerId: string, providerName: string) => {
    setSelectedProvider({ id: providerId, name: providerName });
    setBookingOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen medical-pattern flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading providers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen medical-pattern">
      {/* Header */}
      <nav className="glass border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate(-1)}
              className="hover-scale"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <span className="font-bold text-xl">Find Healthcare Providers</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
              <Home className="mr-2 h-4 w-4" />
              Home
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Search Section */}
        <Card className="glass-card p-6 mb-8 border-0">
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 glass"
                />
              </div>
              <Button
                className="glow-primary"
                onClick={() => {
                  if (!navigator.geolocation) {
                    toast({ title: "Geolocation not available", description: "Your browser does not support location services.", variant: "destructive" });
                    return;
                  }

                  navigator.geolocation.getCurrentPosition(
                    (pos) => {
                      const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                      setMapCenter(coords);
                      toast({ title: "Location detected", description: "Map centered to your current location." });
                    },
                    (err) => {
                      toast({ title: "Location error", description: err.message, variant: "destructive" });
                    },
                    { enableHighAccuracy: true, timeout: 10000 },
                  );
                }}
              >
                <MapPin className="mr-2 h-4 w-4" />
                Use My Location
              </Button>
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedType === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType("all")}
                className={selectedType === "all" ? "glow-primary" : ""}
              >
                All
              </Button>
              <Button
                variant={selectedType === "doctor" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType("doctor")}
                className={selectedType === "doctor" ? "glow-primary" : ""}
              >
                Doctors
              </Button>
              <Button
                variant={selectedType === "clinic" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType("clinic")}
                className={selectedType === "clinic" ? "glow-primary" : ""}
              >
                Clinics
              </Button>
              <Button
                variant={selectedType === "hospital" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType("hospital")}
                className={selectedType === "hospital" ? "glow-primary" : ""}
              >
                Hospitals
              </Button>
            </div>
          </div>
        </Card>

        {/* Map */}
        <div className="mb-6">
          <LeafletMap center={mapCenter} zoom={13} markers={markers} />
        </div>

        {/* Results */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">
            {filteredProviders.length} Provider{filteredProviders.length !== 1 ? "s" : ""} Found
          </h2>
          
          <div className="grid gap-4">
            {filteredProviders.map((provider) => (
              <Card key={provider.id} className="glass-card p-6 border-0 hover:scale-[1.02] transition-all duration-300 shadow-lg">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-semibold">{provider.name}</h3>
                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full capitalize">
                          {provider.type}
                        </span>
                      </div>
                      <p className="text-muted-foreground">{provider.specialization}</p>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{provider.address}</span>
                      </div>
                      <div className="flex items-center gap-1 text-primary font-medium">
                        <MapPin className="h-4 w-4" />
                        <span>{provider.distance} away</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{provider.phone}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-success font-medium">{provider.availability}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{provider.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <Button 
                      className="w-full md:w-auto glow-primary"
                      onClick={() => handleBookAppointment(provider.id, provider.name)}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      Book Appointment
                    </Button>
                    <Button variant="outline" className="w-full md:w-auto glass">View Details</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {selectedProvider && (
        <AppointmentBooking
          providerId={selectedProvider.id}
          providerName={selectedProvider.name}
          open={bookingOpen}
          onOpenChange={setBookingOpen}
        />
      )}
    </div>
  );
};

export default FindProviders;