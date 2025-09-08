import { Button } from "@/components/ui/button";
import { Linkedin, Youtube, Facebook, Instagram, PenTool } from "lucide-react";
import Logo from "../assets/imtiyaz-khan-logo.png"; // adjust path if needed
import { Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div className="space-y-4">
            <a href="/" className="inline-block">
              <img
                src={Logo}
                alt="Imtiyaz Khan Logo"
                className="h-10 w-auto"
              />
            </a>
            <p className="text-sm opacity-90">
              As a Freedom Coach, I help professionals create a second source of income—without quitting their jobs—by turning their knowledge and skills into opportunities. I also mentor startups to scale their products, services, and businesses 10x.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="#who-i-am" className="hover:text-primary transition-colors">Who I Am</a>
              <a href="#my-story" className="hover:text-primary transition-colors">My Story</a>
              <a href="#realization" className="hover:text-primary transition-colors">Realization</a>
              <a href="#transformation" className="hover:text-primary transition-colors">Transformation</a>
              <a href="#mbax-program" className="hover:text-primary transition-colors">MBAx Program</a>
              <a href="#startup-journey" className="hover:text-primary transition-colors">Startup Journey</a>
            </div>
          </div>

          {/* Contact & Social */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Connect With Me</h3>
          <div className="flex space-x-3">
          <Button asChild variant="outline" size="icon" className="h-10 w-10 border-green-600 text-green-600 transition-transform transform hover:scale-110 hover:shadow-lg">
              <a
                href="https://talks.imtiyazkhan.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe className="h-4 w-4 text-green-600" />
              </a>
            </Button>
            {/* LinkedIn */}
            <Button asChild variant="outline" size="icon" className="h-10 w-10 border-blue-700 text-blue-700 transition-transform transform hover:scale-110 hover:shadow-lg">
              <a
                href="https://www.linkedin.com/in/imtiyaazkhan"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-4 w-4 text-blue-700" />
              </a>
            </Button>

            {/* Facebook */}
            <Button asChild variant="outline" size="icon" className="h-10 w-10 border-blue-600 text-blue-600 transition-transform transform hover:scale-110 hover:shadow-lg">
              <a
                href="https://www.facebook.com/imtiyaz83"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="h-4 w-4 text-blue-600" />
              </a>
            </Button>

            {/* Instagram */}
            <Button asChild variant="outline" size="icon" className="h-10 w-10 border-pink-500 text-pink-500 transition-transform transform hover:scale-110 hover:shadow-lg">
              <a
                href="https://www.instagram.com/imtiyazkhan10x"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-4 w-4 text-pink-500" />
              </a>
            </Button>

            {/* YouTube */}
            <Button asChild variant="outline" size="icon" className="h-10 w-10 border-red-600 text-red-600 transition-transform transform hover:scale-110 hover:shadow-lg">
              <a
                href="https://www.youtube.com/@imtiyaz-khan"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube className="h-4 w-4 text-red-600" />
              </a>
            </Button>

            {/* Medium */}
            <Button asChild variant="outline" size="icon" className="h-10 w-10 border-gray-800 text-gray-800 transition-transform transform hover:scale-110 hover:shadow-lg">
              <a
                href="https://medium.com/@imtiyaazkhan"
                target="_blank"
                rel="noopener noreferrer"
              >
                <PenTool className="h-4 w-4 text-gray-800" />
              </a>
            </Button>
            
          </div>
          <p className="text-xs opacity-75">
            Just say hi on social media - I'm one message away!
          </p>
        </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/20 mt-12 pt-12">
          <div className="flex justify-center items-center">
            <div className="text-sm opacity-75 text-center">
              All Rights Reserved © 2025 Imtiyaz Khan
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
