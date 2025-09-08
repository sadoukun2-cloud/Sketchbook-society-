import { BookOpen } from "lucide-react";

export default function Footer() {
  const footerSections = [
    {
      title: "Explore",
      links: [
        { label: "Browse Manga", href: "#" },
        { label: "New Releases", href: "#" },
        { label: "Popular Series", href: "#" },
        { label: "Genres", href: "#" },
      ],
    },
    {
      title: "Community",
      links: [
        { label: "Forums", href: "#" },
        { label: "Artist Showcase", href: "#" },
        { label: "Contests", href: "#" },
        { label: "Guidelines", href: "#" },
      ],
    },
  ];

  const socialLinks = [
    { icon: "fab fa-twitter", href: "#", label: "Twitter" },
    { icon: "fab fa-discord", href: "#", label: "Discord" },
    { icon: "fab fa-instagram", href: "#", label: "Instagram" },
    { icon: "fab fa-youtube", href: "#", label: "YouTube" },
  ];

  return (
    <footer className="border-t border-border bg-card mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="text-primary-foreground text-sm" size={16} />
              </div>
              <span className="text-xl font-bold">Sketchbook Society</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Where ideas take shape. Connecting artists worldwide through the power of creativity.
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-foreground transition-colors"
                      data-testid={`link-${link.label.toLowerCase().replace(" ", "-")}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid={`link-${social.label.toLowerCase()}`}
                >
                  <i className={`${social.icon} text-xl`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Sketchbook Society. All rights reserved. Built with passion for the art community.</p>
        </div>
      </div>
    </footer>
  );
}
