import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Users } from "lucide-react";
import { Link } from "react-router-dom"; // ✅ use React Router Link

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/10"
        style={{
          background: "var(--hero-gradient)",
          opacity: 0.1
        }}
      />
      
      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-20">
        <div className="space-y-8">
          {/* Main Heading */}
          <div className="space-y-4 mt-20 md:mt-32 lg:mt-40">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              Freedom Coach, Startup Mentor<br />
              <span className="text-primary"> & MBAx Creator</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              From job struggles to financial freedom — I help professionals build a second source of income
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-center">
            <div className="flex items-center space-x-2">
              <Users className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">17+ Years Experience</span>
            </div>
            <div className="flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">Published Author</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Start Your Journey Button */}
            <Link to="https://mbax.imtiyazkhan.in/">
              <Button size="lg" className="px-8 py-3 text-lg">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            {/* Learn More Button */}
            <a 
              href="https://imtiyazkhan.in/ebooks/MBAx_7-Steps-to-Build-a-Second-Source-of-Income.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
                Learn More
              </Button>
            </a>

          </div>
        </div>
      </div>

      {/* Scroll Indicator (Fixed at bottom) */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-0.5 h-2 md:w-1 md:h-3 bg-primary rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
