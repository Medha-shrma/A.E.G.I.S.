"use client"

import {useState, useEffect} from "react"
import {Network, Shield, Activity, MapPin, AlertTriangle, TrendingUp, Server, ArrowLeft} from "lucide-react"
import {ThemeToggle} from "@/components/theme-toggle"

export default function PhishTrapPage() {
    const [liveAttacks, setLiveAttacks] = useState(0)
    const [activeHoneypots, setActiveHoneypots] = useState(0)

    useEffect(() => {
        // Simulate live attack counter
        const interval = setInterval(() => {
            setLiveAttacks((prev) => prev + Math.floor(Math.random() * 3))
            setActiveHoneypots(12 + Math.floor(Math.random() * 3))
        }, 2000)

        return () => clearInterval(interval)
    }, [])

    const recentAttacks = [
        {ip: "192.168.1.45", country: "Russia", type: "Brute Force", time: "2 min ago", severity: "High"},
        {ip: "10.0.0.23", country: "China", type: "Phishing", time: "5 min ago", severity: "Medium"},
        {ip: "172.16.0.8", country: "North Korea", type: "Malware", time: "8 min ago", severity: "High"},
        {ip: "203.0.113.5", country: "Iran", type: "SQL Injection", time: "12 min ago", severity: "Critical"},
        {ip: "198.51.100.3", country: "Unknown", type: "Port Scan", time: "15 min ago", severity: "Low"},
    ]

    const honeypotLocations = [
        {location: "New York, US", attacks: 234, status: "Active"},
        {location: "London, UK", attacks: 189, status: "Active"},
        {location: "Tokyo, JP", attacks: 156, status: "Active"},
        {location: "Sydney, AU", attacks: 98, status: "Active"},
        {location: "Mumbai, IN", attacks: 145, status: "Maintenance"},
        {location: "São Paulo, BR", attacks: 87, status: "Active"},
    ]

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case "Critical":
                return "text-red-500"
            case "High":
                return "text-destructive"
            case "Medium":
                return "text-chart-3"
            case "Low":
                return "text-chart-2"
            default:
                return "text-muted-foreground"
        }
    }

    return (
        <div className="min-h-screen bg-background cyber-grid">
            <div className="fixed top-6 right-6 z-50">
                <ThemeToggle/>
            </div>

            <header className="sticky top-0 z-40 backdrop-blur-md bg-card/80 border-b border-border cyber-border">
                <div className="max-w-7xl mx-auto px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <a href="/" className="p-2 hover:bg-card rounded-lg transition-colors">
                                <ArrowLeft className="w-5 h-5 text-muted-foreground"/>
                            </a>
                            <div
                                className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center animate-pulse-glow">
                                <Network className="w-6 h-6 text-primary-foreground"/>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-foreground tracking-tight">PhishTrap Pi</h1>
                                <p className="text-sm text-muted-foreground">Distributed Honeypot Network</p>
                            </div>
                        </div>
                        <nav className="hidden md:flex items-center space-x-8">
                            <a href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                Dashboard
                            </a>
                            <a href="#" className="text-sm font-medium text-primary border-b-2 border-primary pb-1">
                                PhishTrap Pi
                            </a>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-8 py-16 space-y-24">
                {/* Hero Section */}
                <section className="text-center space-y-8">
                    <div
                        className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                        Real-Time Threat Intelligence
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold leading-tight text-foreground">
                        Honeypot Network
                        <br/>
                        <span className="text-primary">Monitoring Global Threats</span>
                    </h2>
                    <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
                        Distributed Raspberry Pi honeypots capture live cyberattacks, providing real-world threat
                        intelligence and
                        proactive defense insights
                    </p>
                </section>

                {/* How It Works */}
                <section className="space-y-12">
                    <div className="text-center space-y-4">
                        <h3 className="text-3xl font-bold text-foreground">How PhishTrap Pi Works</h3>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Raspberry Pi devices deployed as honeypots to attract and analyze cyberattacks
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            {
                                step: "1",
                                title: "Deploy Honeypots",
                                description: "Raspberry Pi devices are deployed as vulnerable systems to attract attackers",
                                icon: Server,
                            },
                            {
                                step: "2",
                                title: "Capture Attacks",
                                description: "Log malicious payloads, IP addresses, and intrusion patterns in real-time",
                                icon: Network,
                            },
                            {
                                step: "3",
                                title: "Analyze Threats",
                                description: "AI algorithms analyze attack patterns and identify new threat vectors",
                                icon: Activity,
                            },
                            {
                                step: "4",
                                title: "Share Intelligence",
                                description: "Threat data is shared with A.E.G.I.S. for proactive defense updates",
                                icon: Shield,
                            },
                        ].map((step, index) => (
                            <div
                                key={step.step}
                                className="bg-card/50 border border-border/50 rounded-xl p-8 text-center backdrop-blur-sm card-shadow"
                            >
                                <div
                                    className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg mb-4 mx-auto">
                                    {step.step}
                                </div>
                                <div className="p-4 bg-primary/10 rounded-xl text-primary inline-block mb-4">
                                    <step.icon className="w-6 h-6"/>
                                </div>
                                <h4 className="text-lg font-semibold text-foreground mb-3">{step.title}</h4>
                                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Live Stats */}
                <section className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div
                        className="bg-card/50 border border-border/50 rounded-xl p-8 text-center backdrop-blur-sm cyber-border card-shadow">
                        <div className="p-4 bg-destructive/10 rounded-xl text-destructive inline-block mb-4">
                            <AlertTriangle className="w-8 h-8"/>
                        </div>
                        <div className="text-3xl font-bold text-foreground mb-2">{liveAttacks}</div>
                        <div className="text-sm text-muted-foreground">Live Attacks Today</div>
                        <div className="flex items-center justify-center space-x-2 mt-2">
                            <div className="w-2 h-2 bg-destructive rounded-full animate-pulse"></div>
                            <span className="text-xs text-destructive">Live</span>
                        </div>
                    </div>

                    <div
                        className="bg-card/50 border border-border/50 rounded-xl p-8 text-center backdrop-blur-sm cyber-border card-shadow">
                        <div className="p-4 bg-chart-2/10 rounded-xl text-chart-2 inline-block mb-4">
                            <Server className="w-8 h-8"/>
                        </div>
                        <div className="text-3xl font-bold text-foreground mb-2">{activeHoneypots}</div>
                        <div className="text-sm text-muted-foreground">Active Honeypots</div>
                        <div className="flex items-center justify-center space-x-2 mt-2">
                            <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse"></div>
                            <span className="text-xs text-chart-2">Online</span>
                        </div>
                    </div>

                    <div
                        className="bg-card/50 border border-border/50 rounded-xl p-8 text-center backdrop-blur-sm cyber-border card-shadow">
                        <div className="p-4 bg-primary/10 rounded-xl text-primary inline-block mb-4">
                            <MapPin className="w-8 h-8"/>
                        </div>
                        <div className="text-3xl font-bold text-foreground mb-2">15</div>
                        <div className="text-sm text-muted-foreground">Global Locations</div>
                    </div>

                    <div
                        className="bg-card/50 border border-border/50 rounded-xl p-8 text-center backdrop-blur-sm cyber-border card-shadow">
                        <div className="p-4 bg-chart-3/10 rounded-xl text-chart-3 inline-block mb-4">
                            <TrendingUp className="w-8 h-8"/>
                        </div>
                        <div className="text-3xl font-bold text-foreground mb-2">99.1%</div>
                        <div className="text-sm text-muted-foreground">Uptime</div>
                    </div>
                </section>

                {/* Live Attack Feed */}
                <section className="space-y-8">
                    <div className="flex justify-between items-center">
                        <h3 className="text-3xl font-bold text-foreground">Live Attack Feed</h3>
                        <div className="flex items-center space-x-3">
                            <div className="w-3 h-3 bg-destructive rounded-full animate-pulse"></div>
                            <span className="text-sm text-muted-foreground">Real-time monitoring</span>
                        </div>
                    </div>

                    <div
                        className="bg-card/50 border border-border/50 rounded-xl p-8 backdrop-blur-sm cyber-border card-shadow">
                        <div className="space-y-4">
                            {recentAttacks.map((attack, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between p-4 bg-card/80 rounded-lg border border-border/50 hover:bg-card transition-colors"
                                >
                                    <div className="flex items-center space-x-4">
                                        <div
                                            className={`w-3 h-3 rounded-full ${getSeverityColor(attack.severity).replace("text-", "bg-")}`}
                                        ></div>
                                        <div>
                                            <div className="font-medium text-foreground">{attack.ip}</div>
                                            <div className="text-sm text-muted-foreground">{attack.country}</div>
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <div className="font-medium text-foreground">{attack.type}</div>
                                        <div className="text-sm text-muted-foreground">{attack.time}</div>
                                    </div>
                                    <div
                                        className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(attack.severity)} bg-card border border-border/50`}
                                    >
                                        {attack.severity}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Honeypot Locations */}
                <section className="space-y-8">
                    <div className="text-center space-y-4">
                        <h3 className="text-3xl font-bold text-foreground">Global Honeypot Network</h3>
                        <p className="text-muted-foreground text-lg">Distributed monitoring stations worldwide</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {honeypotLocations.map((location, index) => (
                            <div
                                key={index}
                                className="bg-card/50 border border-border/50 rounded-xl p-6 backdrop-blur-sm cyber-border card-shadow"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center space-x-3">
                                        <MapPin className="w-5 h-5 text-primary"/>
                                        <span className="font-medium text-foreground">{location.location}</span>
                                    </div>
                                    <span
                                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            location.status === "Active"
                                                ? "text-chart-2 bg-chart-2/10 border border-chart-2/20"
                                                : "text-chart-3 bg-chart-3/10 border border-chart-3/20"
                                        }`}
                                    >
                    {location.status}
                  </span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-muted-foreground">Attacks Captured</span>
                                        <span className="text-sm font-medium text-foreground">{location.attacks}</span>
                                    </div>
                                    <div className="w-full bg-border rounded-full h-2">
                                        <div
                                            className="bg-primary h-2 rounded-full transition-all"
                                            style={{width: `${Math.min((location.attacks / 250) * 100, 100)}%`}}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Attack Types */}
                <section className="space-y-12">
                    <div className="text-center space-y-4">
                        <h3 className="text-3xl font-bold text-foreground">Common Attack Types Captured</h3>
                        <p className="text-muted-foreground text-lg">Real-world threats detected by our honeypot
                            network</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: "Brute Force Attacks",
                                description: "Automated attempts to crack passwords and gain unauthorized access",
                                percentage: "34%",
                                color: "text-destructive",
                            },
                            {
                                title: "Phishing Attempts",
                                description: "Malicious links and fake login pages designed to steal credentials",
                                percentage: "28%",
                                color: "text-chart-3",
                            },
                            {
                                title: "Malware Injection",
                                description: "Attempts to install malicious software and backdoors",
                                percentage: "22%",
                                color: "text-red-500",
                            },
                            {
                                title: "Port Scanning",
                                description: "Reconnaissance activities to identify vulnerable services",
                                percentage: "16%",
                                color: "text-chart-2",
                            },
                        ].map((attack, index) => (
                            <div
                                key={attack.title}
                                className="bg-card/50 border border-border/50 rounded-xl p-8 backdrop-blur-sm card-shadow"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-xl font-semibold text-foreground">{attack.title}</h4>
                                    <span className={`text-2xl font-bold ${attack.color}`}>{attack.percentage}</span>
                                </div>
                                <p className="text-muted-foreground leading-relaxed">{attack.description}</p>
                                <div className="mt-4 w-full bg-border rounded-full h-2">
                                    <div
                                        className={`h-2 rounded-full transition-all ${attack.color.replace("text-", "bg-")}`}
                                        style={{width: attack.percentage}}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Stats */}
                <section
                    className="bg-card/30 border border-border/50 rounded-xl p-12 backdrop-blur-sm cyber-border card-shadow">
                    <div className="text-center space-y-8">
                        <h3 className="text-3xl font-bold text-foreground">PhishTrap Pi Statistics</h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {[
                                {label: "Total Attacks Captured", value: "2.1M+", color: "text-destructive"},
                                {label: "Unique IP Addresses", value: "450K", color: "text-primary"},
                                {label: "Malware Samples", value: "56K", color: "text-chart-3"},
                                {label: "Countries Monitored", value: "195", color: "text-chart-2"},
                            ].map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <div className={`text-4xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                                    <div className="text-muted-foreground">{stat.label}</div>
                                </div>
                            ))}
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