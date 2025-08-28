"use client"

import {useState, useEffect} from "react"
import {Shield, Eye, Lock, BarChart3, Search, Download, Network, CloudSun as CloudSync} from "lucide-react"
import {ThemeToggle} from "@/components/theme-toggle"

export default function SecurityDashboard() {
    const [activeCard, setActiveCard] = useState<number | null>(null)
    const [stats, setStats] = useState({
        threatsBlocked: 0,
        systemHealth: 0,
        activeScans: 0,
        securityScore: 0,
    })

    useEffect(() => {
        // Animate counters on mount
        const timer = setTimeout(() => {
            setStats({
                threatsBlocked: 1247,
                systemHealth: 98,
                activeScans: 12,
                securityScore: 94,
            })
        }, 500)

        return () => clearTimeout(timer)
    }, [])

    const securityModules = [
        {
            icon: Shield,
            title: "PhishRadar",
            description: "AI-powered phishing detection with real-time URL analysis and visual threat assessment",
            status: "Active",
            statusClass: "status-active",
            threats: 127,
            accuracy: "99.3%",
        },
        {
            icon: Eye,
            title: "SocialArmor",
            description: "Advanced deepfake detection and social engineering protection using neural networks",
            status: "Active",
            statusClass: "status-active",
            threats: 89,
            accuracy: "98.7%",
        },
        {
            icon: Lock,
            title: "NewsGuard AI",
            description: "Machine learning-based fake news detection with sentiment analysis and source verification",
            status: "Scanning",
            statusClass: "status-scanning",
            threats: 234,
            accuracy: "97.8%",
        },
        {
            icon: Network,
            title: "PhishTrap Pi",
            description: "Distributed honeypot network monitoring system with automated threat intelligence gathering",
            status: "Monitoring",
            statusClass: "status-monitoring",
            threats: 56,
            accuracy: "99.1%",
        },
    ]

    const quickActions = [
        {
            icon: CloudSync,
            title: "AI Deep Scan",
            description: "Advanced AI-powered threat analysis",
            status: "Ready",
            statusClass: "status-ready",
        },
        {
            icon: Search,
            title: "Threat Hunt",
            description: "Proactive threat hunting system",
            status: "Active",
            statusClass: "status-active",
        },
        {
            icon: Download,
            title: "Export Intel",
            description: "Generate comprehensive reports",
            status: "Available",
            statusClass: "status-scanning",
        },
        {
            icon: BarChart3,
            title: "Network Analysis",
            description: "Real-time network monitoring",
            status: "Monitoring",
            statusClass: "status-monitoring",
        },
    ]

    return (
        <div className="min-h-screen bg-background cyber-grid">
            <div className="fixed top-6 right-6 z-50">
                <ThemeToggle/>
            </div>

            <header className="sticky top-0 z-40 backdrop-blur-md bg-card/80 border-b border-border cyber-border">
                <div className="max-w-7xl mx-auto px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div
                                className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center animate-pulse-glow">
                                <Shield className="w-6 h-6 text-primary-foreground"/>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-foreground tracking-tight">A.E.G.I.S.</h1>
                                <p className="text-sm text-muted-foreground">Artificial Engine for Guarding Internet
                                    Security</p>
                            </div>
                        </div>
                        <nav className="hidden md:flex items-center space-x-8">
                            <a href="#" className="text-sm font-medium text-primary border-b-2 border-primary pb-1">
                                Dashboard
                            </a>
                            <a
                                href="/phishradar"
                                className="text-sm text-muted-foreground hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary"
                            >
                                PhishRadar
                            </a>
                            <a
                                href="#"
                                className="text-sm text-muted-foreground hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary"
                            >
                                Analytics
                            </a>
                            <a
                                href="#"
                                className="text-sm text-muted-foreground hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary"
                            >
                                Reports
                            </a>
                        </nav>
                        <div className="flex items-center space-x-4"></div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-8 py-16 space-y-24">
                <section className="flex flex-col md:flex-row items-center justify-between gap-16">
                    <div className="w-full md:w-1/2 space-y-8">
                        <div
                            className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                            Next Generation AI Protection
                        </div>
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground">
                            Your AI Shield <br className="hidden md:block"/>
                            Against Digital Threats
                        </h2>
                        <p className="text-muted-foreground text-xl max-w-lg leading-relaxed">
                            Advanced threat detection powered by machine learning. Protect yourself from phishing, fake
                            news, and
                            sophisticated cyberattacks in real-time.
                        </p>
                        <div className="flex flex-wrap gap-6 pt-6">
                            <button
                                className="bg-primary hover:bg-primary/90 px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-primary/25 focus:ring-2 focus:ring-primary/50">
                                Start Deep Scan
                            </button>
                            <button
                                className="bg-card/80 hover:bg-card border border-border px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg backdrop-blur-sm">
                                Explore Features
                            </button>
                        </div>
                    </div>
                    <div className="w-full md:w-1/2 flex justify-center">
                        <div className="relative w-80 h-80">
                            <div
                                className="absolute inset-0 rounded-full border-4 border-primary/20 animate-pulse"></div>
                            <div
                                className="absolute inset-4 rounded-full border-2 border-primary/40 animate-pulse"
                                style={{animationDelay: "0.5s"}}
                            ></div>
                            <div
                                className="absolute inset-8 rounded-full border border-primary/60 animate-pulse"
                                style={{animationDelay: "1s"}}
                            ></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div
                                    className="w-36 h-36 rounded-full bg-gradient-to-br from-primary/30 to-primary/60 flex items-center justify-center backdrop-blur-sm">
                                    <div
                                        className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/40 animate-pulse-glow"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="space-y-12">
                    <div className="flex justify-between items-center">
                        <h2 className="text-3xl font-bold text-foreground">Security Modules</h2>
                        <div className="flex items-center space-x-3">
                            <span className="h-3 w-3 bg-chart-2 rounded-full animate-pulse"></span>
                            <span className="text-sm text-muted-foreground">4 Active Systems</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                        {securityModules.map((module, index) => {
                            const getModuleRoute = (title: string) => {
                                switch (title) {
                                    case "PhishRadar":
                                        return "/phishradar"
                                    case "SocialArmor":
                                        return "/socialarmor"
                                    case "NewsGuard AI":
                                        return "/newsguard"
                                    case "PhishTrap Pi":
                                        return "/phishtrap"
                                    default:
                                        return "/phishradar"
                                }
                            }

                            return (
                                <div
                                    key={module.title}
                                    className="group bg-card hover:bg-card/80 border border-border/50 rounded-xl p-8 transition-all hover:shadow-lg hover:-translate-y-2 cursor-pointer cyber-border backdrop-blur-sm card-shadow card-shadow-hover"
                                    style={{animationDelay: `${index * 0.1}s`}}
                                    onClick={() => setActiveCard(activeCard === index ? null : index)}
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div
                                            className="p-4 bg-primary/10 rounded-xl text-primary group-hover:bg-primary/20 transition-colors">
                                            <module.icon className="w-6 h-6"/>
                                        </div>
                                        <span
                                            className={`status-indicator ${module.statusClass} px-3 py-1 rounded-full text-xs font-medium bg-card border border-border/50`}
                                        >
                      {module.status}
                    </span>
                                    </div>
                                    <h3 className="text-xl font-semibold mb-3 text-foreground">{module.title}</h3>
                                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{module.description}</p>
                                    <div className="space-y-3">
                                        <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                                            <Lock className="w-4 h-4 text-primary"/>
                                            <span>{module.threats} threats blocked</span>
                                        </div>
                                        <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                                            <Shield className="w-4 h-4 text-chart-2"/>
                                            <span>{module.accuracy} threat assessment</span>
                                        </div>
                                    </div>
                                    <a
                                        href={getModuleRoute(module.title)}
                                        className="text-primary hover:text-primary/80 text-sm mt-6 inline-block font-medium transition-colors"
                                    >
                                        View details →
                                    </a>
                                </div>
                            )
                        })}
                    </div>
                </section>

                <section className="space-y-12">
                    <div className="text-center max-w-3xl mx-auto space-y-4">
                        <span className="text-sm font-medium text-muted-foreground">Quick Actions Hub</span>
                        <h2 className="text-4xl font-bold text-foreground">Rapid Response Center</h2>
                        <p className="text-muted-foreground text-lg">
                            Execute critical security operations with one-click deployment
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                        {quickActions.map((action, index) => (
                            <div
                                key={action.title}
                                className="group bg-card hover:bg-card/80 border border-border/50 rounded-xl p-8 flex flex-col items-center text-center transition-all hover:shadow-lg hover:-translate-y-2 cursor-pointer cyber-border backdrop-blur-sm card-shadow card-shadow-hover"
                                style={{animationDelay: `${(index + 4) * 0.1}s`}}
                            >
                                <div
                                    className="p-6 bg-primary/10 rounded-full text-primary mb-6 group-hover:bg-primary/20 transition-colors">
                                    <action.icon className="w-8 h-8"/>
                                </div>
                                <h3 className="text-xl font-semibold mb-3 text-foreground">{action.title}</h3>
                                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{action.description}</p>
                                <span
                                    className={`status-indicator ${action.statusClass} px-3 py-1 rounded-full text-xs font-medium bg-card border border-border/50 mb-6`}
                                >
                  {action.status}
                </span>
                                <button
                                    className="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
                                    Execute →
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center">
                        <div
                            className="inline-flex items-center space-x-3 px-6 py-3 bg-chart-2/10 text-chart-2 rounded-full text-sm border border-chart-2/20">
                            <span className="h-3 w-3 bg-chart-2 rounded-full animate-pulse"></span>
                            <span>All systems operational</span>
                        </div>
                    </div>
                </section>

                <section className="space-y-12">
                    <div className="text-center max-w-3xl mx-auto space-y-4">
                        <span className="text-sm font-medium text-muted-foreground">User Dashboard</span>
                        <h2 className="text-4xl font-bold text-foreground">Personal Security Center</h2>
                        <p className="text-muted-foreground text-lg">
                            Monitor your security metrics and manage your protection settings
                        </p>
                    </div>
                    <div
                        className="bg-card/50 border border-border/50 rounded-xl p-12 shadow-lg backdrop-blur-sm cyber-border card-shadow">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {[
                                    {label: "Security", value: "94%", color: "text-chart-2"},
                                    {label: "Blocked", value: "1,247", color: "text-destructive"},
                                    {label: "Health", value: "98%", color: "text-chart-2"},
                                    {label: "AI Efficiency", value: "87%", color: "text-chart-3"},
                                ].map((metric, index) => (
                                    <div
                                        key={metric.label}
                                        className="bg-card/80 rounded-xl p-8 flex flex-col items-center text-center backdrop-blur-sm card-shadow"
                                    >
                                        <div className="relative w-28 h-28 mb-6">
                                            <svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
                                                <circle
                                                    className="text-border stroke-current"
                                                    strokeWidth="8"
                                                    cx="50"
                                                    cy="50"
                                                    r="40"
                                                    fill="none"
                                                ></circle>
                                                <circle
                                                    className={`${metric.color} stroke-current`}
                                                    strokeWidth="8"
                                                    cx="50"
                                                    cy="50"
                                                    r="40"
                                                    fill="none"
                                                    strokeDasharray="251.2"
                                                    strokeDashoffset="25.12"
                                                ></circle>
                                            </svg>
                                            <div className="absolute inset-0 flex items-center justify-center flex-col">
                                                <span
                                                    className="text-3xl font-bold text-foreground">{metric.value}</span>
                                                <span className="text-sm text-muted-foreground">{metric.label}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="bg-card/80 rounded-xl p-8 space-y-6 backdrop-blur-sm card-shadow">
                                <div className="flex justify-between items-center border-b border-border/50 pb-6">
                                    <h3 className="font-semibold text-xl text-foreground">User Panel</h3>
                                    <div className="flex space-x-4 text-sm">
                                        <a href="#" className="text-primary hover:text-primary/80 transition-colors">
                                            Action
                                        </a>
                                        <a href="#"
                                           className="text-muted-foreground hover:text-primary transition-colors">
                                            Stats
                                        </a>
                                    </div>
                                </div>
                                <ul className="space-y-6">
                                    {[
                                        {
                                            title: "View Security Report",
                                            description: "Comprehensive security analysis",
                                            status: "Ready",
                                            statusClass: "status-ready",
                                        },
                                        {
                                            title: "Export PDF Report",
                                            description: "Download detailed threat intelligence",
                                            status: "Available",
                                            statusClass: "status-scanning",
                                        },
                                        {
                                            title: "Performance Analytics",
                                            description: "View system performance metrics",
                                            status: "Active",
                                            statusClass: "status-active",
                                        },
                                        {
                                            title: "System Configuration",
                                            description: "Customize security settings",
                                            status: "Available",
                                            statusClass: "status-ready",
                                        },
                                    ].map((item, index) => (
                                        <li key={item.title}
                                            className="hover:bg-card/50 p-4 rounded-xl transition-colors cursor-pointer">
                                            <div className="flex justify-between items-center">
                                                <span className="font-medium text-foreground">{item.title}</span>
                                                <span
                                                    className={`status-indicator ${item.statusClass} px-3 py-1 rounded-full text-xs font-medium bg-card border border-border/50`}
                                                >
                          {item.status}
                        </span>
                                            </div>
                                            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{item.description}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="space-y-12">
                    <h2 className="text-4xl font-bold text-center text-foreground">About A.E.G.I.S</h2>
                    <div
                        className="bg-card/50 border border-border/50 rounded-xl p-12 shadow-lg backdrop-blur-sm cyber-border card-shadow">
                        <div className="max-w-5xl mx-auto space-y-8">
                            <p className="text-foreground leading-relaxed text-lg">
                                <strong>A.E.G.I.S (Artificial Engine for Guarding Internet Security)</strong> represents
                                the cutting
                                edge of cybersecurity technology. Our AI-driven platform combines machine learning with
                                real-time threat
                                intelligence to provide unparalleled protection against digital threats.
                            </p>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                Built on advanced neural networks and powered by continuous learning algorithms,
                                A.E.G.I.S adapts to
                                emerging threats in real-time, ensuring your digital assets remain secure in an
                                ever-evolving threat
                                landscape.
                            </p>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                Our comprehensive defense system integrates phishing detection, deepfake recognition,
                                fake news
                                identification, and advanced honeypot networks to create a multi-layered security
                                approach that evolves
                                with emerging cyber threats.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4 mt-12">
                                {[
                                    "AI-Powered",
                                    "Real-time Protection",
                                    "Advanced Analytics",
                                    "Threat Intelligence",
                                    "Machine Learning",
                                    "Neural Networks",
                                ].map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-4 py-2 rounded-full text-sm font-medium bg-card/50 text-muted-foreground border border-border/50 hover:bg-card transition-colors cursor-default"
                                    >
                    {tag}
                  </span>
                                ))}
                            </div>
                            <div className="text-center mt-12">
                                <a
                                    href="#"
                                    className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors text-lg"
                                >
                                    <span>Learn More About A.E.G.I.S</span>
                                    <span>→</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="bg-card/30 border-t border-border/50 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-8 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <Shield className="w-5 h-5 text-primary-foreground"/>
                            </div>
                            <span className="font-bold text-foreground">A.E.G.I.S.</span>
                            <span className="text-sm text-muted-foreground">© 2024 All rights reserved.</span>
                        </div>
                        <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                            <a href="#" className="hover:text-primary transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#" className="hover:text-primary transition-colors">
                                Terms of Service
                            </a>
                            <a href="#" className="hover:text-primary transition-colors">
                                Contact
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
