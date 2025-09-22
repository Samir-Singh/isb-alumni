import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Building2,
  Users,
  Star,
  Clock,
  Shield,
  Globe,
} from "lucide-react";
const dayPassImage =
  "/lovable-uploads/26dc5311-837d-4b4b-818c-d5426bf7935c.png";
const cabinDayPassImage =
  "/lovable-uploads/fcd46e17-3500-4042-9dd0-4393e94a7e0a.png";
const meetingRoomImage =
  "/lovable-uploads/b8ce48f3-986d-4687-b199-db84b98e8732.png";
const virtualOfficeImage =
  "/lovable-uploads/5092860f-be62-4aa3-97c3-39acc5bc32cb.png";

export const AwfisInfo = () => {
  const products = [
    {
      title: "Day Pass",
      description:
        "Freedom to work anywhere, without the monthly lock-in. Book your all-day access with high-speed Wi-Fi at your nearest Awfis centre.",
      image: dayPassImage,
      discount: "40% OFF",
      url: "https://www.awfis.com/day-pass?utm_source=isbalumnipage&utm_medium=direct&utm_campaign=isbalumniconnect",
    },
    {
      title: "Cabin Day Pass",
      description:
        "Your own four walls of focus, just for the day. Get a private cabin with Wi-Fi, power, and coffee on tap.",
      image: cabinDayPassImage,
      discount: "40% OFF",
      url: "https://www.awfis.com/cabin-daypass?utm_source=isbalumnipage&utm_medium=direct&utm_campaign=isbalumniconnect",
    },
    {
      title: "Meeting Room",
      description:
        "Close deals and spark ideas in rooms built to impress. Reserve by the hour (and extend as needed) with screens and conferencing ready.",
      image: meetingRoomImage,
      discount: "40% OFF",
      url: "https://www.awfis.com/meeting-rooms/mumbai?utm_source=isbalumnipage&utm_medium=direct&utm_campaign=isbalumniconnect",
    },
    {
      title: "Virtual Office",
      description:
        "Give your business a premium address in top locations. Build credibility without the cost of a full-time office. Upgrade to Virtual Office Plus and get GSTIN for your company.",
      image: virtualOfficeImage,
      discount: "15% OFF",
      url: "https://www.awfis.com/virtual-office?utm_source=isbalumnipage&utm_medium=direct&utm_campaign=isbalumniconnect",
    },
  ];

  return (
    <section className="py-16 px-6 bg-background">
      <div className="container mx-auto">
        {/* Product Tiles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {products.map((product, index) => (
            <Card
              key={index}
              className="shadow-card border-border hover:shadow-corporate transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-4 right-4 bg-awfis-red text-white font-bold">
                  {product.discount}
                </Badge>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl text-foreground">
                  {product.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 pt-2">
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {product.description}
                </CardDescription>
              </CardContent>
              <CardFooter className="pt-4">
                <Button
                  asChild
                  className="w-full bg-awfis-red hover:bg-awfis-red/90 text-white font-semibold"
                >
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book Now
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Exclusive Discounts Banner */}
        <div className="bg-awfis-dark rounded-lg p-8 md:p-12 mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Exclusive for ISB Alumni
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">40% OFF</div>
              <div className="text-white text-lg">
                Day Pass, Cabin Day Pass & Meeting Room
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">15% OFF</div>
              <div className="text-white text-lg">
                Virtual Office & Virtual Office Plus
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Section */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
            Your Professional Journey{" "}
            <span className="text-awfis-red">Starts Here</span>
          </h1>

          <div className="max-w-5xl mx-auto space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Awfis is India's largest workspace solutions platform first in its
              category to be listed on NSE and BSE. Present across India in{" "}
              <strong className="text-foreground">18 Cities</strong> with{" "}
              <strong className="text-foreground">200+ centres</strong> and more
              than{" "}
              <strong className="text-foreground">1.35L seats booked</strong>.
              As a proud ISB Alumni member, access privileged discounts on
              premium workspaces.
            </p>

            <p>
              Awfis offers ready-to-move-in and On-demand workspaces across
              India tailored for leaders like you. Perfect for client
              presentations, team meetings, or focused work sessions. Choose
              from flexible booking options by hour, day, or longer terms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
