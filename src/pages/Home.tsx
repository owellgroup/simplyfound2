import { useState } from "react";
import HeroSlider from "@/components/HeroSlider";
import QuestionnaireModal from "@/components/QuestionnaireModal";
import { Card, CardContent } from "@/components/ui/card";
import { Palette, Code, Rocket, Search } from "lucide-react";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const features = [
    {
      icon: Palette,
      title: "Creative Design",
      description: "Beautiful, modern designs that capture your brand's essence and engage your audience.",
    },
    {
      icon: Code,
      title: "Clean Development",
      description: "Well-structured, maintainable code built with the latest web technologies.",
    },
    {
      icon: Rocket,
      title: "Fast Performance",
      description: "Optimized websites that load quickly and provide excellent user experiences.",
    },
    {
      icon: Search,
      title: "SEO Optimized",
      description: "Built-in SEO best practices to help your website rank higher in search results.",
    },
  ];

  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider onCTAClick={() => setIsModalOpen(true)} />

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Why Choose SimplyFound?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We combine creativity, technology, and strategy to deliver exceptional web solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary transition-all hover:shadow-xl animate-slide-up group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Questionnaire Modal */}
      <QuestionnaireModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Home;
