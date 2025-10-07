import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { ArrowRight, ArrowLeft, Send } from "lucide-react";

interface QuestionnaireModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuestionnaireModal = ({ isOpen, onClose }: QuestionnaireModalProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    websiteType: "",
    features: [] as string[],
    budget: "",
    timeline: "",
    description: "",
  });

  const websiteTypes = [
    { id: "business", label: "Business/Corporate Website" },
    { id: "ecommerce", label: "E-Commerce Store" },
    { id: "portfolio", label: "Portfolio/Personal Website" },
    { id: "blog", label: "Blog/News Website" },
    { id: "custom", label: "Custom Application" },
  ];

  const featureOptions = [
    "Contact Forms",
    "Newsletter Integration",
    "Social Media Integration",
    "Blog/News Section",
    "Online Booking",
    "Payment Processing",
    "User Accounts",
    "Analytics Dashboard",
  ];

  const handleNext = () => {
    if (step === 1) {
      if (!formData.name || !formData.email) {
        toast.error("Please fill in your name and email");
        return;
      }
    }
    if (step === 2) {
      if (!formData.websiteType) {
        toast.error("Please select a website type");
        return;
      }
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    toast.success("Thank you! We'll be in touch soon.");
    onClose();
    setStep(1);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      websiteType: "",
      features: [],
      budget: "",
      timeline: "",
      description: "",
    });
  };

  const toggleFeature = (feature: string) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Get Your Website Started</DialogTitle>
          <DialogDescription>
            Tell us about your project - Step {step} of 3
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Step 1: Contact Information */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+264 61 232 232"
                />
              </div>
              <div>
                <Label htmlFor="company">Company Name</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Your Company"
                />
              </div>
            </div>
          )}

          {/* Step 2: Website Type & Features */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <Label className="text-base mb-3 block">What type of website do you need? *</Label>
                <RadioGroup
                  value={formData.websiteType}
                  onValueChange={(value) => setFormData({ ...formData, websiteType: value })}
                >
                  {websiteTypes.map((type) => (
                    <div key={type.id} className="flex items-center space-x-2">
                      <RadioGroupItem value={type.id} id={type.id} />
                      <Label htmlFor={type.id} className="font-normal cursor-pointer">
                        {type.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div>
                <Label className="text-base mb-3 block">What features do you need?</Label>
                <div className="space-y-3">
                  {featureOptions.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <Checkbox
                        id={feature}
                        checked={formData.features.includes(feature)}
                        onCheckedChange={() => toggleFeature(feature)}
                      />
                      <Label htmlFor={feature} className="font-normal cursor-pointer">
                        {feature}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Budget, Timeline & Description */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <Label htmlFor="budget">Budget Range</Label>
                <RadioGroup
                  value={formData.budget}
                  onValueChange={(value) => setFormData({ ...formData, budget: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="under-5k" id="under-5k" />
                    <Label htmlFor="under-5k" className="font-normal cursor-pointer">
                      Under $5,000
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="5k-10k" id="5k-10k" />
                    <Label htmlFor="5k-10k" className="font-normal cursor-pointer">
                      $5,000 - $10,000
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="10k-20k" id="10k-20k" />
                    <Label htmlFor="10k-20k" className="font-normal cursor-pointer">
                      $10,000 - $20,000
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="over-20k" id="over-20k" />
                    <Label htmlFor="over-20k" className="font-normal cursor-pointer">
                      Over $20,000
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="timeline">Desired Timeline</Label>
                <RadioGroup
                  value={formData.timeline}
                  onValueChange={(value) => setFormData({ ...formData, timeline: value })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="urgent" id="urgent" />
                    <Label htmlFor="urgent" className="font-normal cursor-pointer">
                      ASAP (1-2 weeks)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="normal" id="normal" />
                    <Label htmlFor="normal" className="font-normal cursor-pointer">
                      Normal (3-4 weeks)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="flexible" id="flexible" />
                    <Label htmlFor="flexible" className="font-normal cursor-pointer">
                      Flexible (1-2 months)
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="description">Project Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Tell us more about your project, goals, and any specific requirements..."
                  rows={5}
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4">
            {step > 1 && (
              <Button type="button" onClick={handleBack} variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            )}
            {step < 3 ? (
              <Button type="button" onClick={handleNext} className="ml-auto">
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" className="ml-auto">
                Submit
                <Send className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default QuestionnaireModal;
