import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, MapPin, Calendar, Users, Coffee } from "lucide-react";

export const WorkspaceBooking = () => {
  const handleAwfisBooking = (type: 'meeting-room' | 'day-pass') => {
    // Redirect to Awfis with ISB alumni discount parameters
    const baseUrl = "https://www.awfis.com";
    const params = new URLSearchParams({
      source: 'isb-alumni',
      discount: 'alumni-exclusive'
    });
    
    window.open(`${baseUrl}?${params.toString()}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-isb-navy">Book Your Workspace</h2>
        <p className="text-muted-foreground">
          Exclusive discounts for ISB Alumni on premium workspaces
        </p>
        <Badge variant="secondary" className="bg-isb-gold/10 text-isb-gold border-isb-gold/20">
          Alumni Exclusive Pricing
        </Badge>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <Card className="shadow-card bg-gradient-card hover:shadow-corporate transition-all duration-300">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Users className="h-6 w-6 text-isb-blue" />
              <CardTitle className="text-isb-navy">Meeting Rooms</CardTitle>
            </div>
            <CardDescription>
              Professional meeting spaces for your business needs
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2" />
                Multiple locations across major cities
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-2" />
                Hourly, half-day, and full-day options
              </div>
            </div>
            <ul className="text-sm space-y-1 text-foreground">
              <li>• State-of-the-art AV equipment</li>
              <li>• High-speed internet</li>
              <li>• Complimentary refreshments</li>
              <li>• Flexible booking options</li>
            </ul>
            <Button 
              onClick={() => handleAwfisBooking('meeting-room')}
              className="w-full bg-isb-blue hover:bg-isb-navy text-white"
            >
              Book Meeting Room
              <ExternalLink className="h-4 w-4 ml-2" />
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-card bg-gradient-card hover:shadow-corporate transition-all duration-300">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Coffee className="h-6 w-6 text-isb-blue" />
              <CardTitle className="text-isb-navy">Day Pass</CardTitle>
            </div>
            <CardDescription>
              Flexible workspace access for productivity and networking
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2" />
                Premium coworking locations
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-2" />
                Daily and weekly passes available
              </div>
            </div>
            <ul className="text-sm space-y-1 text-foreground">
              <li>• Access to all common areas</li>
              <li>• Networking opportunities</li>
              <li>• Complimentary beverages</li>
              <li>• Print and scan facilities</li>
            </ul>
            <Button 
              onClick={() => handleAwfisBooking('day-pass')}
              className="w-full bg-isb-blue hover:bg-isb-navy text-white"
            >
              Get Day Pass
              <ExternalLink className="h-4 w-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="bg-muted/50 rounded-lg p-6 max-w-4xl mx-auto">
        <h3 className="font-semibold text-isb-navy mb-2">Why Choose Awfis?</h3>
        <p className="text-sm text-muted-foreground mb-3">
          As an ISB Alumni, you get exclusive access to premium workspace solutions at discounted rates.
        </p>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="font-medium text-foreground">Pan-India Presence</span>
            <p className="text-muted-foreground">Over 100+ centers in major cities</p>
          </div>
          <div>
            <span className="font-medium text-foreground">Enterprise Grade</span>
            <p className="text-muted-foreground">Professional infrastructure & security</p>
          </div>
          <div>
            <span className="font-medium text-foreground">Community Focus</span>
            <p className="text-muted-foreground">Network with like-minded professionals</p>
          </div>
        </div>
      </div>
    </div>
  );
};