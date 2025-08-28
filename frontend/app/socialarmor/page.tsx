    "use client"

import type React from "react"

import {useState} from "react"
import {Eye, Shield, Upload, AlertTriangle, CheckCircle, Camera, User, ArrowLeft} from "lucide-react"
import {ThemeToggle} from "@/components/theme-toggle"

export default function SocialArmorPage() {
    const [file, setFile] = useState<File | null>(null)
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [analysisResult, setAnalysisResult] = useState<any>(null)

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFile = event.target.files?.[0]
        if (uploadedFile) {
            setFile(uploadedFile)
            setAnalysisResult(null)
        }
    }

    const handleAnalyze = async () => {
        if (!file) return

        setIsAnalyzing(true)
        // Simulate API call
        setTimeout(() => {
            setAnalysisResult({
                isDeepfake: Math.random() > 0.6,
                confidence: Math.floor(Math.random() * 40) + 60,
                faceConsistency: Math.floor(Math.random() * 30) + 70,
                lightingAnalysis: Math.random() > 0.3 ? "Natural" : "Inconsistent",
                metadataCheck: Math.random() > 0.4 ? "Clean" : "Modified",
                aiGenerated: Math.random() > 0.5,
            })
            setIsAnalyzing(false)
        }, 4000)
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
                                <Eye className="w-6 h-6 text-primary-foreground"/>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-foreground tracking-tight">SocialArmor</h1>
                                <p className="text-sm text-muted-foreground">Deepfake & Catfishing Detection</p>
                            </div>
                        </div>
                        <nav className="hidden md:flex items-center space-x-8">
                            <a href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                Dashboard
                            </a>
                            <a href="#" className="text-sm font-medium text-primary border-b-2 border-primary pb-1">
                                SocialArmor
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
                        Advanced Deepfake Detection
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold leading-tight text-foreground">
                        Protect Against
                        <br/>
                        <span className="text-primary">Digital Deception</span>
                    </h2>
                    <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
                        Neural network-powered analysis detects deepfakes, AI-generated faces, and catfishing attempts
                        with 98.7%
                        accuracy
                    </p>
                </section>

                {/* Detection Methods */}
                <section className="space-y-12">
                    <div className="text-center space-y-4">
                        <h3 className="text-3xl font-bold text-foreground">How SocialArmor Works</h3>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Multi-layered neural network analysis to detect sophisticated manipulation
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Eye,
                                title: "Facial Analysis",
                                description: "Detects inconsistencies in facial landmarks, lighting, and micro-expressions",
                            },
                            {
                                icon: Camera,
                                title: "Metadata Inspection",
                                description: "Examines EXIF data and editing traces to identify manipulation signs",
                            },
                            {
                                icon: Shield,
                                title: "Neural Networks",
                                description: "Advanced AI models trained on millions of authentic and synthetic media samples",
                            },
                        ].map((method, index) => (
                            <div
                                key={method.title}
                                className="bg-card/50 border border-border/50 rounded-xl p-8 text-center backdrop-blur-sm card-shadow"
                            >
                                <div className="p-4 bg-primary/10 rounded-xl text-primary inline-block mb-6">
                                    <method.icon className="w-8 h-8"/>
                                </div>
                                <h4 className="text-xl font-semibold text-foreground mb-4">{method.title}</h4>
                                <p className="text-muted-foreground leading-relaxed">{method.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Upload Interface */}
                <section className="max-w-4xl mx-auto">
                    <div
                        className="bg-card/50 border border-border/50 rounded-xl p-12 shadow-lg backdrop-blur-sm cyber-border card-shadow">
                        <div className="space-y-8">
                            <div className="text-center space-y-4">
                                <h3 className="text-2xl font-bold text-foreground">Media Analysis Center</h3>
                                <p className="text-muted-foreground">Upload images or videos to detect deepfakes and
                                    manipulation</p>
                            </div>

                            <div
                                className="border-2 border-dashed border-border/50 rounded-xl p-12 text-center hover:border-primary/50 transition-colors">
                                <input
                                    type="file"
                                    accept="image/*,video/*"
                                    onChange={handleFileUpload}
                                    className="hidden"
                                    id="file-upload"
                                />
                                <label htmlFor="file-upload" className="cursor-pointer">
                                    <div className="space-y-4">
                                        <div className="p-6 bg-primary/10 rounded-full text-primary inline-block">
                                            <Upload className="w-12 h-12"/>
                                        </div>
                                        <div>
                                            <p className="text-lg font-medium text-foreground">
                                                {file ? file.name : "Drop files here or click to upload"}
                                            </p>
                                            <p className="text-sm text-muted-foreground mt-2">Supports JPG, PNG, MP4,
                                                MOV files up to 50MB</p>
                                        </div>
                                    </div>
                                </label>
                            </div>

                            {file && (
                                <div className="flex justify-center">
                                    <button
                                        onClick={handleAnalyze}
                                        disabled={isAnalyzing}
                                        className="bg-primary hover:bg-primary/90 disabled:opacity-50 px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-primary/25 focus:ring-2 focus:ring-primary/50 flex items-center space-x-2"
                                    >
                                        {isAnalyzing ? (
                                            <>
                                                <div
                                                    className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"/>
                                                <span>Analyzing...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Eye className="w-5 h-5"/>
                                                <span>Analyze Media</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            )}

                            {/* Analysis Results */}
                            {analysisResult && (
                                <div className="mt-12 space-y-8 animate-fade-in">
                                    <div className="text-center">
                                        <div
                                            className={`inline-flex items-center space-x-3 px-6 py-3 rounded-full text-lg font-medium ${
                                                !analysisResult.isDeepfake
                                                    ? "bg-chart-2/10 text-chart-2 border border-chart-2/20"
                                                    : "bg-destructive/10 text-destructive border border-destructive/20"
                                            }`}
                                        >
                                            {!analysisResult.isDeepfake ? (
                                                <CheckCircle className="w-6 h-6"/>
                                            ) : (
                                                <AlertTriangle className="w-6 h-6"/>
                                            )}
                                            <span>{!analysisResult.isDeepfake ? "Authentic Media" : "Potential Deepfake Detected"}</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div
                                            className="bg-card/80 rounded-xl p-6 text-center backdrop-blur-sm card-shadow">
                                            <div
                                                className="text-3xl font-bold text-foreground mb-2">{analysisResult.confidence}%
                                            </div>
                                            <div className="text-sm text-muted-foreground">Confidence Score</div>
                                        </div>
                                        <div
                                            className="bg-card/80 rounded-xl p-6 text-center backdrop-blur-sm card-shadow">
                                            <div
                                                className="text-3xl font-bold text-foreground mb-2">{analysisResult.faceConsistency}%
                                            </div>
                                            <div className="text-sm text-muted-foreground">Face Consistency</div>
                                        </div>
                                        <div
                                            className="bg-card/80 rounded-xl p-6 text-center backdrop-blur-sm card-shadow">
                                            <div
                                                className="text-3xl font-bold text-foreground mb-2">{analysisResult.lightingAnalysis}</div>
                                            <div className="text-sm text-muted-foreground">Lighting Analysis</div>
                                        </div>
                                    </div>

                                    <div className="bg-card/80 rounded-xl p-8 backdrop-blur-sm card-shadow">
                                        <h4 className="text-lg font-semibold text-foreground mb-6">Detailed Analysis
                                            Report</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="flex items-center space-x-3">
                                                <div
                                                    className={`w-3 h-3 rounded-full ${
                                                        !analysisResult.aiGenerated ? "bg-chart-2" : "bg-destructive"
                                                    }`}
                                                />
                                                <span className="text-muted-foreground">
                          AI Generated: {analysisResult.aiGenerated ? "Yes" : "No"}
                        </span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Camera className="w-4 h-4 text-primary"/>
                                                <span
                                                    className="text-muted-foreground">Metadata: {analysisResult.metadataCheck}</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <User className="w-4 h-4 text-primary"/>
                                                <span className="text-muted-foreground">
                          Face Landmarks: {analysisResult.faceConsistency}% match
                        </span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Shield className="w-4 h-4 text-primary"/>
                                                <span className="text-muted-foreground">
                          Overall Risk: {analysisResult.isDeepfake ? "High" : "Low"}
                        </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Threat Types */}
                <section className="space-y-12">
                    <div className="text-center space-y-4">
                        <h3 className="text-3xl font-bold text-foreground">Protection Against</h3>
                        <p className="text-muted-foreground text-lg">Common social engineering and identity fraud
                            tactics</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: "Deepfake Videos",
                                description: "AI-generated videos that swap faces or manipulate expressions and speech",
                                risk: "High",
                                color: "text-destructive",
                            },
                            {
                                title: "Face Swapping",
                                description: "Sophisticated face replacement in photos and videos for impersonation",
                                risk: "High",
                                color: "text-destructive",
                            },
                            {
                                title: "Catfishing Profiles",
                                description: "Stolen or AI-generated profile pictures used for romantic scams",
                                risk: "Medium",
                                color: "text-chart-3",
                            },
                            {
                                title: "Identity Theft",
                                description: "Manipulated photos used to create fake documents or accounts",
                                risk: "High",
                                color: "text-destructive",
                            },
                        ].map((threat, index) => (
                            <div
                                key={threat.title}
                                className="bg-card/50 border border-border/50 rounded-xl p-8 backdrop-blur-sm card-shadow"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-xl font-semibold text-foreground">{threat.title}</h4>
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-medium ${threat.color} bg-card border border-border/50`}
                                    >
                    {threat.risk} Risk
                  </span>
                                </div>
                                <p className="text-muted-foreground leading-relaxed">{threat.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Stats */}
                <section
                    className="bg-card/30 border border-border/50 rounded-xl p-12 backdrop-blur-sm cyber-border card-shadow">
                    <div className="text-center space-y-8">
                        <h3 className="text-3xl font-bold text-foreground">SocialArmor Statistics</h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {[
                                {label: "Detection Rate", value: "98.7%", color: "text-chart-2"},
                                {label: "Media Analyzed", value: "1.8M+", color: "text-primary"},
                                {label: "Deepfakes Caught", value: "89K", color: "text-destructive"},
                                {label: "Processing Time", value: "<5s", color: "text-chart-3"},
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