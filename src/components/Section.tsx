import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
  imageSrc?: string;
  imageAlt?: string;
}

const Section = ({ id, title, children, className = "", imageSrc, imageAlt }: SectionProps) => {
  return (
    <section id={id} className={`py-20 ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {title}
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>
        
        <Card className="shadow-lg border-border/50">
          <CardContent className="p-8 md:p-12">
            {imageSrc && (
              <div className="mb-8 flex justify-center">
                <img 
                  src={imageSrc} 
                  alt={imageAlt || title}
                  className="rounded-lg shadow-md max-w-md w-full h-auto object-cover"
                />
              </div>
            )}
            <div className="prose prose-lg max-w-none text-foreground">
              {children}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Section;