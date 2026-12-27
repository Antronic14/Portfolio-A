
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Github,
  ExternalLink,
  Target,
  Zap,
  CheckCircle,
  Shield,
  BarChart,
  Rocket,
  Activity,
  Bell,
  Server,
  Clock,
  Globe,
  Satellite,
  Mountain,
  Map,
  Database,
  Layers,
  Wallet,
  ArrowLeftRight,
  Lock,
  Workflow,
  CreditCard,
  FileCheck,
  HeartPulse,
  CalendarDays,
  LineChart,
  UserCheck,
  ClipboardList,
} from "lucide-react";

const projects = [
  // PayLedger
  {
    id: "payledger",
    title:
      "PayLedger – Multi-Party Escrow & Double-Entry Settlement Engine",
    description:
      "Engineered a full-stack financial transaction platform that manages multi-party escrow, double-entry accounting, automated settlements, and reliable payment workflows with transactional consistency and concurrency control.",
    image: "/attached_assets/payledger.png",
    github: "https://github.com/Antronic14/PayLedger",
    live: "",
    features: [
      {
        icon: Wallet,
        text: "Multi-party escrow and automated payment settlements",
      },
      {
        icon: ArrowLeftRight,
        text: "ACID-compliant double-entry ledger transactions",
      },
      {
        icon: Lock,
        text: "Redis-based idempotency and duplicate transaction prevention",
      },
      {
        icon: Workflow,
        text: "BullMQ-powered payout and reconciliation workers",
      },
      {
        icon: CreditCard,
        text: "Simulated payment provider with HMAC-secured webhooks",
      },
      {
        icon: FileCheck,
        text: "Transaction audit trails and concurrency testing sandbox",
      },
    ],
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "BullMQ",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "TanStack Query",
      "Recharts",
    ],
  },

  // SentinelOps
  {
    id: "sentinelops",
    title:
      "SentinelOps – Distributed API Uptime & Incident Response Platform",
    description:
      "Developed a distributed full-stack monitoring platform designed to track API availability, monitor service performance, detect failures, and streamline incident response through a real-time centralized dashboard.",
    image: "/attached_assets/sentinelops.png",
    github: "https://github.com/Antronic14/-SentinelOps",
    live: "",
    features: [
      {
        icon: Activity,
        text: "Automated API uptime and availability monitoring",
      },
      {
        icon: Bell,
        text: "Real-time incident detection and alert management",
      },
      {
        icon: Server,
        text: "Distributed monitoring with Redis and BullMQ workers",
      },
      {
        icon: Clock,
        text: "API response time and latency tracking",
      },
      {
        icon: BarChart,
        text: "Real-time monitoring dashboard using Socket.io",
      },
      {
        icon: Shield,
        text: "SSRF protection, rate limiting, and secure API architecture",
      },
    ],
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Socket.io",
      "Docker",
      "GitHub Actions",
    ],
  },

  // Sweety
  {
    id: "sweety",
    title: "Sweety – Blood Glucose Tracker",
    description:
      "Developed a full-stack health tracking application that enables users to securely record blood glucose readings, monitor daily and monthly trends, and manage historical health data through an intuitive and responsive interface.",
    image: "/attached_assets/sweety.png",
    github: "https://github.com/Antronic14/sweety-glucose-tracker",
    live: "",
    features: [
      {
        icon: HeartPulse,
        text: "Blood glucose tracking with up to four readings per day",
      },
      {
        icon: UserCheck,
        text: "Secure user registration and authentication",
      },
      {
        icon: CalendarDays,
        text: "Daily and monthly glucose monitoring reports",
      },
      {
        icon: LineChart,
        text: "Historical glucose trends and data visualization",
      },
      {
        icon: Database,
        text: "PostgreSQL database with Prisma ORM and data constraints",
      },
      {
        icon: ClipboardList,
        text: "Automated frontend and backend integration testing",
      },
    ],
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Tailwind CSS",
      "Vitest",
      "Jest",
      "Docker",
    ],
  },

  // Glacier Gauge
  {
    id: "glacier-gauge",
    title:
      "Glacier Gauge – Satellite-Based Glacier Monitoring & GLOF Warning System",
    description:
      "Developed a geospatial monitoring platform that analyzes Sentinel-2 satellite imagery to identify glacier changes, monitor glacial lakes, and support evidence-based assessment of Glacial Lake Outburst Flood risks.",
    image: "/attached_assets/glacier-gauge.png",
    github: "",
    live: "",
    features: [
      {
        icon: Satellite,
        text: "Sentinel-2 satellite imagery processing",
      },
      {
        icon: Mountain,
        text: "Glacier and glacial lake change detection",
      },
      {
        icon: Layers,
        text: "NDSI and NDWI spectral index analysis",
      },
      {
        icon: Map,
        text: "Interactive geospatial maps and visualization layers",
      },
      {
        icon: Globe,
        text: "Region-based glacier monitoring and AOI selection",
      },
      {
        icon: Database,
        text: "Historical analysis and monitoring data storage",
      },
    ],
    techStack: [
      "React.js",
      "Python Flask",
      "Tailwind CSS",
      "NumPy",
      "Rasterio",
      "SQLite",
      "Sentinel-2",
      "OpenStreetMap",
    ],
  },

  // Exam Seating Arrangement
  {
    id: "exam-seating",
    title: "Exam Seating Arrangement Web Application",
    description:
      "Engineered a full-stack web application using Python Flask, JavaScript ES6+, HTML5, and CSS3 to automate exam seating arrangements for 500+ students across 4 departments.",
    image: "/attached_assets/Screenshot.jpeg",
    github:
      "https://github.com/Antronic14/Exam-Seating-Arrangement-Application",
    live: "",
    features: [
      {
        icon: Target,
        text: "Intelligent seat allocation algorithms with round-robin distribution",
      },
      {
        icon: Zap,
        text: "80% reduction in manual arrangement time",
      },
      {
        icon: CheckCircle,
        text: "100% classroom utilization efficiency",
      },
      {
        icon: Shield,
        text: "Secure admin and student portals with authentication",
      },
      {
        icon: BarChart,
        text: "CSV data processing and real-time search functionality",
      },
      {
        icon: Rocket,
        text: "60% faster load times with optimized database queries",
      },
    ],
    techStack: [
      "Python Flask",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
      "MongoDB",
    ],
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-16 md:py-24 lg:py-32 bg-card/20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-chart-1 to-chart-2 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of projects showcasing my experience in
            full-stack development, scalable distributed systems,
            financial technology, and data-driven applications.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >
              <Card
                className="overflow-hidden backdrop-blur-md bg-card/30 border-chart-1/20 hover-elevate"
                data-testid={`card-project-${project.id}`}
              >
                <div className="grid lg:grid-cols-5 gap-4 lg:gap-8">

                  {/* Project Image */}
                  <div
                    className={`lg:col-span-2 bg-gradient-to-br from-chart-1/20 to-chart-2/20 flex items-center justify-center p-6 md:p-8 ${
                      index % 2 !== 0 ? "lg:order-2" : ""
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} cover image`}
                      loading="lazy"
                      className="w-full aspect-video object-cover rounded-lg border border-chart-1/30 shadow-lg"
                    />
                  </div>

                  {/* Project Details */}
                  <div className="lg:col-span-3 p-6 md:p-8">

                    {/* Project Title */}
                    <h3
                      className="text-2xl md:text-3xl font-bold mb-4"
                      data-testid={`text-project-title-${project.id}`}
                    >
                      {project.title}
                    </h3>

                    {/* Project Description */}
                    <p
                      className="text-muted-foreground mb-6 leading-relaxed"
                      data-testid={`text-project-description-${project.id}`}
                    >
                      {project.description}
                    </p>

                    {/* Project Features */}
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      {project.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex gap-2 items-start"
                          data-testid={`text-feature-${project.id}-${featureIndex}`}
                        >
                          <feature.icon className="h-5 w-5 text-chart-1 flex-shrink-0 mt-0.5" />

                          <span className="text-sm text-muted-foreground">
                            {feature.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Technology Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="border-chart-2/50 text-chart-2 bg-chart-2/10"
                          data-testid={`badge-tech-${project.id}-${tech
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Project Links */}
                    <div className="flex flex-wrap gap-4">

                      {/* GitHub Button */}
                      {project.github && (
                        <Button
                          asChild
                          variant="default"
                          className="bg-chart-1 hover:bg-chart-1/90 text-background"
                          data-testid={`button-github-${project.id}`}
                        >
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="mr-2 h-4 w-4" />
                            View on GitHub
                          </a>
                        </Button>
                      )}

                      {/* Live Demo Button */}
                      {project.live && (
                        <Button
                          asChild
                          variant="outline"
                          className="border-chart-1/50 hover:bg-chart-1/10"
                          data-testid={`button-live-${project.id}`}
                        >
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Live Demo
                          </a>
                        </Button>
                      )}

                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
