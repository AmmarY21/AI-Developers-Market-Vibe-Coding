import { Card } from "@/components/ui/card";
import { Github, Linkedin, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Built by an AI Engineer
              <br />
              <span className="gradient-primary bg-clip-text text-transparent">
                Who Builds for Engineers
              </span>
            </h2>
          </div>

          <Card className="p-8 md:p-12 shadow-elegant animate-fade-in-up">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full gradient-primary flex items-center justify-center text-white text-5xl font-bold">
                  AR
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold mb-4">Ammar Ragab</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  I'm an AI Engineer & Developer passionate about open-source, machine learning, and automation tools. 
                  With years of experience in the AI/ML industry, I've created this store to share high-quality, 
                  battle-tested resources that I wish existed when I started my journey.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Every product here is carefully crafted, thoroughly tested, and designed to save you countless 
                  hours of development time. Whether you're building the next big AI application or just getting 
                  started, you'll find something valuable here.
                </p>

                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="mr-2 h-4 w-4" />
                      LinkedIn
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://kaggle.com" target="_blank" rel="noopener noreferrer">
                      <Globe className="mr-2 h-4 w-4" />
                      Kaggle
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
