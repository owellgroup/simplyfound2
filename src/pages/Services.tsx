import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Monitor, ShoppingCart, Smartphone, Wrench } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Monitor,
      title: "Website Design & Development",
      description: "Custom-built websites tailored to your business needs. From simple landing pages to complex web applications, we create digital experiences that convert visitors into customers.",
      features: ["Responsive Design", "Modern UI/UX", "Cross-browser Compatible", "Fast Loading Speed"],
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce Solutions",
      description: "Complete online store solutions with secure payment processing, inventory management, and a seamless shopping experience for your customers.",
      features: ["Payment Integration", "Product Management", "Order Tracking", "Customer Accounts"],
    },
    {
      icon: Smartphone,
      title: "Mobile-First Development",
      description: "Websites optimized for mobile devices first, ensuring your site looks perfect and functions flawlessly on any screen size.",
      features: ["Mobile Responsive", "Touch Optimized", "App-like Experience", "Progressive Web Apps"],
    },
    {
      icon: Wrench,
      title: "Maintenance & Support",
      description: "Ongoing website maintenance, updates, and technical support to keep your site running smoothly and securely.",
      features: ["Regular Updates", "Security Monitoring", "Performance Optimization", "24/7 Support"],
    },
  ];

  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive web solutions designed to help your business thrive in the digital world.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-2 hover:border-primary transition-all hover:shadow-2xl group animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <service.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
