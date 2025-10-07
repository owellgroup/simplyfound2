import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "N$2,999",
      description: "Perfect for small businesses and startups",
      features: [
        "Up to 5 pages",
        "Responsive design",
        "Contact form integration",
        "Social media links",
        "Basic SEO optimization",
        "1 month support",
        "Mobile-friendly",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "N$5,999",
      description: "Ideal for growing businesses",
      features: [
        "Up to 15 pages",
        "Advanced responsive design",
        "Contact & custom forms",
        "Newsletter integration",
        "Advanced SEO optimization",
        "Blog/News section",
        "3 months support",
        "Analytics integration",
        "Content management system",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "N$12,999+",
      description: "For large businesses with complex needs",
      features: [
        "Unlimited pages",
        "Custom design & features",
        "E-commerce capabilities",
        "User authentication",
        "Advanced integrations",
        "Database management",
        "6 months support",
        "Priority support",
        "Performance optimization",
        "Security features",
        "Custom CMS",
      ],
      popular: false,
    },
  ];

  const addons = [
    { name: "E-Commerce Store", price: "From N$3,000" },
    { name: "Custom Web Application", price: "From N$5,000" },
    { name: "Advanced SEO Package", price: "N$800/month" },
    { name: "Website Maintenance", price: "N$200/month" },
    { name: "Logo & Brand Design", price: "From N$500" },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4">Transparent Pricing</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect plan for your business. All plans include hosting setup assistance and training.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative border-2 transition-all hover:shadow-2xl animate-slide-up ${
                plan.popular
                  ? "border-primary shadow-xl scale-105"
                  : "hover:border-primary"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-3xl mb-2">{plan.name}</CardTitle>
                <div className="mb-2">
                  <span className="text-5xl font-bold">{plan.price}</span>
                </div>
                <CardDescription className="text-base">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact">
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-primary hover:bg-primary/90"
                        : ""
                    }`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add-ons Section */}
        <section className="bg-muted/20 rounded-2xl p-8 md:p-12 animate-fade-in">
          <h2 className="text-3xl font-bold text-center mb-8">Additional Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {addons.map((addon, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-all">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{addon.name}</h3>
                  <p className="text-secondary font-semibold">{addon.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ Note */}
        <div className="text-center mt-16 animate-fade-in">
          <p className="text-muted-foreground mb-4">
            Not sure which plan is right for you? Let us help you decide.
          </p>
          <Link to="/contact">
            <Button size="lg">Contact Us for a Free Consultation</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
