import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Award, TrendingUp } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To empower businesses with exceptional web solutions that drive growth and success in the digital landscape.",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description: "We prioritize understanding your unique needs and delivering solutions that exceed expectations.",
    },
    {
      icon: Award,
      title: "Quality First",
      description: "Every project is crafted with attention to detail, ensuring the highest standards of design and development.",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "We stay ahead of technology trends to provide cutting-edge solutions for your business.",
    },
  ];

  const team = [
    { name: "Eric Van Zyl", position: "Managing Director", image: "/placeholder.svg" },
    { name: "Joel Chipoya k", position: "Software Engineer", image: "/placeholder.svg" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-5xl font-bold mb-6">About SimplyFound</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Your trusted partner in creating stunning, high-performance websites that help businesses succeed online.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 animate-fade-in">Our Story</h2>
            <div className="space-y-4 text-lg text-muted-foreground animate-fade-in">
              <p>
                SimplyFound was established with a clear vision: to help businesses establish a strong online presence
                through exceptional web design and development. Based in Windhoek, Namibia, we've grown to become a
                trusted partner for businesses looking to thrive in the digital age.
              </p>
              <p>
                Our team of experienced designers and developers combines creativity with technical expertise to deliver
                websites that not only look stunning but also perform exceptionally. We believe that every business
                deserves a professional online presence that reflects their brand and connects with their audience.
              </p>
              <p>
                Whether you're a startup looking for your first website or an established business seeking to revamp
                your online presence, we have the expertise and passion to bring your vision to life. We take pride in
                our work and are committed to delivering results that exceed expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 animate-fade-in">What Drives Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center border-2 hover:border-primary hover:shadow-xl transition-all group animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-primary transition-all">
                    <value.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="text-4xl font-bold mb-6">Our Team</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're a dedicated team of designers, developers, and digital strategists passionate about creating
              exceptional web experiences. With diverse skills and a shared commitment to excellence, we work together
              to bring your vision to life.
            </p>
            <p className="text-lg text-muted-foreground">
              Located in Windhoek, we serve clients across Namibia and beyond, delivering world-class web solutions
              that help businesses grow and succeed in the digital marketplace.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="overflow-hidden border-2 hover:border-primary hover:shadow-xl transition-all group animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={member.image}
                    alt={`${member.name} photo`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="text-center">
                  <h3 className="text-xl font-semibold mt-4">{member.name}</h3>
                  <p className="text-muted-foreground">{member.position}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
