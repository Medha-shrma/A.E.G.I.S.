"use client"

import {useState} from "react"
import {Shield, AlertTriangle, CheckCircle, Globe, Clock, Database, ArrowLeft} from "lucide-react"
import {ThemeToggle} from "@/components/theme-toggle"

export default function PhishRadarPage() {
    const [url, setUrl] = useState("")
    const [isScanning, setIsScanning] = useState(false)
    const [scanResult, setScanResult] = useState<any>(null)

    const handleScan = async () => {
        if (!url) return

        setIsScanning(true)
        // Simulate API call
        setTimeout(() => {
            setScanResult({
                riskScore: Math.floor(Math.random() * 100),
                status: Math.random() > 0.3 ? "safe" : "dangerous",
                domainAge: "2 years",
                sslValid: Math.random() > 0.2,
                reputation: Math.random() > 0.4 ? "Good" : "Suspicious",
                threats: Math.floor(Math.random() * 50),
            })
            setIsScanning(false)
        }, 3000)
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
                                <Shield className="w-6 h-6 text-primary-foreground"/>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-foreground tracking-tight">PhishRadar</h1>
                                <p className="text-sm text-muted-foreground">AI-Powered Phishing Detection</p>
                            </div>
                        </div>
                        <nav className="hidden md:flex items-center space-x-8">
                            <a href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                Dashboard
                            </a>
                            <a href="#" className="text-sm font-medium text-primary border-b-2 border-primary pb-1">
                                PhishRadar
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
                        Real-Time Phishing Detection
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold leading-tight text-foreground">
                        Detect Phishing Sites
                        <br/>
                        <span className="text-primary">Before They Strike</span>
                    </h2>
                    <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
                        Advanced AI analyzes URLs, domain reputation, and visual elements to identify phishing attempts
                        with 99.3%
                        accuracy
                    </p>
                </section>
                
                {/* Features */}
                <section className="space-y-12">
                    <div className="text-center space-y-4">
                        <h3 className="text-3xl font-bold text-foreground">How PhishRadar Works</h3>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Our AI-powered system uses multiple detection methods to identify phishing threats
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Globe,
                                title: "URL Analysis",
                                description: "Analyzes domain reputation, suspicious patterns, and typosquatting attempts",
                            },
                            {
                                icon: Shield,
                                title: "Visual Assessment",
                                description: "Compares website screenshots with legitimate sources using computer vision",
                            },
                            {
                                icon: Database,
                                title: "Threat Intelligence",
                                description: "Cross-references with global threat databases and real-time feeds",
                            },
                        ].map((feature, index) => (
                            <div
                                key={feature.title}
                                className="bg-card/50 border border-border/50 rounded-xl p-8 text-center backdrop-blur-sm card-shadow"
                            >
                                <div className="p-4 bg-primary/10 rounded-xl text-primary inline-block mb-6">
                                    <feature.icon className="w-8 h-8"/>
                                </div>
                                <h4 className="text-xl font-semibold text-foreground mb-4">{feature.title}</h4>
                                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Scan Interface */}
                <section className="max-w-4xl mx-auto">
                    <div
                        className="bg-card/50 border border-border/50 rounded-xl p-12 shadow-lg backdrop-blur-sm cyber-border card-shadow">
                        <div className="space-y-8">
                            <div className="text-center space-y-4">
                                <h3 className="text-2xl font-bold text-foreground">URL Security Scanner</h3>
                                <p className="text-muted-foreground">Enter a URL to analyze for phishing threats</p>
                            </div>

                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex-1">
                                    <input
                                        type="url"
                                        placeholder="https://example.com"
                                        value={url}
                                        onChange={(e) => setUrl(e.target.value)}
                                        className="w-full px-6 py-4 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                    />
                                </div>
                                <button
                                    onClick={handleScan}
                                    disabled={!url || isScanning}
                                    className="bg-primary hover:bg-primary/90 disabled:opacity-50 px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-primary/25 focus:ring-2 focus:ring-primary/50 flex items-center space-x-2"
                                >
                                    {isScanning ? (
                                        <>
                                            <div
                                                className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"/>
                                            <span>Scanning...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Shield className="w-5 h-5"/>
                                            <span>Scan URL</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Scan Results */}
                            {scanResult && (
                                <div className="mt-12 space-y-8 animate-fade-in">
                                    <div className="text-center">
                                        <div
                                            className={`inline-flex items-center space-x-3 px-6 py-3 rounded-full text-lg font-medium ${
                                                scanResult.status === "safe"
                                                    ? "bg-chart-2/10 text-chart-2 border border-chart-2/20"
                                                    : "bg-destructive/10 text-destructive border border-destructive/20"
                                            }`}
                                        >
                                            {scanResult.status === "safe" ? (
                                                <CheckCircle className="w-6 h-6"/>
                                            ) : (
                                                <AlertTriangle className="w-6 h-6"/>
                                            )}
                                            <span>{scanResult.status === "safe" ? "Safe Website" : "Potential Threat Detected"}</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div
                                            className="bg-card/80 rounded-xl p-6 text-center backdrop-blur-sm card-shadow">
                                            <div
                                                className="text-3xl font-bold text-foreground mb-2">{scanResult.riskScore}%
                                            </div>
                                            <div className="text-sm text-muted-foreground">Risk Score</div>
                                        </div>
                                        <div
                                            className="bg-card/80 rounded-xl p-6 text-center backdrop-blur-sm card-shadow">
                                            <div
                                                className="text-3xl font-bold text-foreground mb-2">{scanResult.domainAge}</div>
                                            <div className="text-sm text-muted-foreground">Domain Age</div>
                                        </div>
                                        <div
                                            className="bg-card/80 rounded-xl p-6 text-center backdrop-blur-sm card-shadow">
                                            <div
                                                className="text-3xl font-bold text-foreground mb-2">{scanResult.reputation}</div>
                                            <div className="text-sm text-muted-foreground">Reputation</div>
                                        </div>
                                    </div>

                                    <div className="bg-card/80 rounded-xl p-8 backdrop-blur-sm card-shadow">
                                        <h4 className="text-lg font-semibold text-foreground mb-6">Detailed
                                            Analysis</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="flex items-center space-x-3">
                                                <div
                                                    className={`w-3 h-3 rounded-full ${scanResult.sslValid ? "bg-chart-2" : "bg-destructive"}`}
                                                />
                                                <span className="text-muted-foreground">
                          SSL Certificate: {scanResult.sslValid ? "Valid" : "Invalid"}
                        </span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Database className="w-4 h-4 text-primary"/>
                                                <span
                                                    className="text-muted-foreground">Threats Blocked: {scanResult.threats}</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Globe className="w-4 h-4 text-primary"/>
                                                <span
                                                    className="text-muted-foreground">Domain Reputation: {scanResult.reputation}</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Clock className="w-4 h-4 text-primary"/>
                                                <span className="text-muted-foreground">Last Scanned: Just now</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section
                    className="bg-card/30 border border-border/50 rounded-xl p-12 backdrop-blur-sm cyber-border card-shadow">
                    <div className="text-center space-y-8">
                        <h3 className="text-3xl font-bold text-foreground">PhishRadar Statistics</h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {[
                                {label: "Accuracy Rate", value: "99.3%", color: "text-chart-2"},
                                {label: "Sites Analyzed", value: "2.4M+", color: "text-primary"},
                                {label: "Threats Blocked", value: "127K", color: "text-destructive"},
                                {label: "Response Time", value: "<2s", color: "text-chart-3"},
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