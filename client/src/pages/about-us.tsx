import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutUs() {
  return (
    <div className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-card border border-border">
          <CardHeader>
            <div className="flex flex-col items-center mb-4">
              <img 
                src="/sketchbook-logo.png" 
                alt="Sketchbook Society Logo" 
                className="w-32 h-32 object-contain mb-4"
              />
            </div>
            <CardTitle className="text-3xl font-bold text-center title-blue">About Us</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-lg leading-relaxed text-muted-foreground">
              <p>
                Sketchbook Society is a friendly, supportive community where artists of all levels come together to share, inspire, and grow. We showcase daily art, run fun challenges, host collaborative projects, and provide constructive feedback. Whether you're a beginner or experienced, you'll find a welcoming space here! Feel free to{" "}
                <a 
                  href="https://www.facebook.com/share/17G4j1a6YJ/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors font-medium"
                  data-testid="link-follow-us"
                >
                  follow us
                </a>
                , and{" "}
                <a 
                  href="https://forms.gle/mXAc3npFNHdzV4189" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors font-medium"
                  data-testid="link-click-here"
                >
                  click here
                </a>
                {" "}if you'd like to become an official member! 😊
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}