"use client"

import {useState} from "react"
import {Lock, Shield, FileText, AlertTriangle, CheckCircle, Search, TrendingUp, ArrowLeft} from "lucide-react"
import {ThemeToggle} from "@/components/theme-toggle"

export default function NewsGuardPage() {
    const [newsText, setNewsText] = useState("")
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [analysisResult, setAnalysisResult] = useState<any>(null)

    const handleAnalyze = async () => {
        if (!newsText.trim()) return

        setIsAnalyzing(true)
        // Simulate API call
        setTimeout(() => {
            setAnalysisResult({
                credibilityScore: Math.floor(Math.random() * 40) + 60,
                isFakeNews: Math.random() > 0.7,
                biasLevel: ["Low", "Medium", "High"][Math.floor(Math.random() * 3)],
                sentiment: ["Positive", "Neutral", "Negative"][Math.floor(Math.random() * 3)],
                sourceReliability: Math.floor(Math.random() * 30) + 70,
                factCheckSources: Math.floor(Math.random() * 5) + 3,
                languagePatterns: Math.random() > 0.6 ? "Suspicious" : "Normal",
            })
            setIsAnalyzing(false)
        }, 3500)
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
                                <Lock className="w-6 h-6 text-primary-foreground"/>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-foreground tracking-tight">NewsGuard AI</h1>
                                <p className="text-sm text-muted-foreground">Fake News & Misinformation Detection</p>
                            </div>
                        </div>
                        <nav className="hidden md:flex items-center space-x-8">
                            <a href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                Dashboard
                            </a>
                            <a href="#" className="text-sm font-medium text-primary border-b-2 border-primary pb-1">
                                NewsGuard AI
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
                        AI-Powered Fact Checking
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold leading-tight text-foreground">
                        Combat Misinformation
                        <br/>
                        <span className="text-primary">With AI Intelligence</span>
                    </h2>
                    <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
                        Advanced NLP and machine learning algorithms analyze news content for credibility, bias, and
                        factual
                        accuracy with 97.8% precision
                    </p>
                </section>

                {/* Detection Methods */}
                <section className="space-y-12">
                    <div className="text-center space-y-4">
                        <h3 className="text-3xl font-bold text-foreground">How NewsGuard AI Works</h3>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Multi-layered analysis combining NLP, sentiment analysis, and fact-checking databases
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: FileText,
                                title: "Content Analysis",
                                description: "NLP algorithms analyze language patterns, sentiment, and writing style for credibility",
                            },
                            {
                                icon: Search,
                                title: "Source Verification",
                                description: "Cross-references content with trusted news APIs and fact-checking databases",
                            },
                            {
                                icon: TrendingUp,
                                title: "Bias Detection",
                                description: "Identifies political bias, emotional manipulation, and propaganda techniques",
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

                {/* Analysis Interface */}
                <section className="max-w-4xl mx-auto">
                    <div
                        className="bg-card/50 border border-border/50 rounded-xl p-12 shadow-lg backdrop-blur-sm cyber-border card-shadow">
                        <div className="space-y-8">
                            <div className="text-center space-y-4">
                                <h3 className="text-2xl font-bold text-foreground">News Credibility Analyzer</h3>
                                <p className="text-muted-foreground">Paste news content, headlines, or social media
                                    posts to verify</p>
                            </div>

                            <div className="space-y-4">
                <textarea
                    placeholder="Paste news article, headline, or social media post here..."
                    value={newsText}
                    onChange={(e) => setNewsText(e.target.value)}
                    rows={8}
                    className="w-full px-6 py-4 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                />
                                <div className="flex justify-between items-center text-sm text-muted-foreground">
                                    <span>{newsText.length} characters</span>
                                    <span>Minimum 50 characters recommended</span>
                                </div>
                            </div>

                            <div className="flex justify-center">
                                <button
                                    onClick={handleAnalyze}
                                    disabled={!newsText.trim() || newsText.length < 20 || isAnalyzing}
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
                                            <Search className="w-5 h-5"/>
                                            <span>Analyze Content</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Analysis Results */}
                            {analysisResult && (
                                <div className="mt-12 space-y-8 animate-fade-in">
                                    <div className="text-center">
                                        <div
                                            className={`inline-flex items-center space-x-3 px-6 py-3 rounded-full text-lg font-medium ${
                                                !analysisResult.isFakeNews
                                                    ? "bg-chart-2/10 text-chart-2 border border-chart-2/20"
                                                    : "bg-destructive/10 text-destructive border border-destructive/20"
                                            }`}
                                        >
                                            {!analysisResult.isFakeNews ? (
                                                <CheckCircle className="w-6 h-6"/>
                                            ) : (
                                                <AlertTriangle className="w-6 h-6"/>
                                            )}
                                            <span>
                        {!analysisResult.isFakeNews ? "Content Appears Credible" : "Potential Misinformation Detected"}
                      </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div
                                            className="bg-card/80 rounded-xl p-6 text-center backdrop-blur-sm card-shadow">
                                            <div
                                                className="text-3xl font-bold text-foreground mb-2">{analysisResult.credibilityScore}%
                                            </div>
                                            <div className="text-sm text-muted-foreground">Credibility Score</div>
                                        </div>
                                        <div
                                            className="bg-card/80 rounded-xl p-6 text-center backdrop-blur-sm card-shadow">
                                            <div
                                                className="text-3xl font-bold text-foreground mb-2">{analysisResult.sourceReliability}%
                                            </div>
                                            <div className="text-sm text-muted-foreground">Source Reliability</div>
                                        </div>
                                        <div
                                            className="bg-card/80 rounded-xl p-6 text-center backdrop-blur-sm card-shadow">
                                            <div
                                                className="text-3xl font-bold text-foreground mb-2">{analysisResult.biasLevel}</div>
                                            <div className="text-sm text-muted-foreground">Bias Level</div>
                                        </div>
                                    </div>

                                    <div className="bg-card/80 rounded-xl p-8 backdrop-blur-sm card-shadow">
                                        <h4 className="text-lg font-semibold text-foreground mb-6">Detailed Analysis
                                            Report</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="flex items-center space-x-3">
                                                <div
                                                    className={`w-3 h-3 rounded-full ${
                                                        analysisResult.sentiment === "Neutral" ? "bg-chart-2" : "bg-chart-3"
                                                    }`}
                                                />
                                                <span
                                                    className="text-muted-foreground">Sentiment: {analysisResult.sentiment}</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <FileText className="w-4 h-4 text-primary"/>
                                                <span className="text-muted-foreground">
                          Fact-Check Sources: {analysisResult.factCheckSources}
                        </span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <TrendingUp className="w-4 h-4 text-primary"/>
                                                <span className="text-muted-foreground">
                          Language Patterns: {analysisResult.languagePatterns}
                        </span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Shield className="w-4 h-4 text-primary"/>
                                                <span className="text-muted-foreground">
                          Overall Risk: {analysisResult.isFakeNews ? "High" : "Low"}
                        </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Recommendations */}
                                    <div className="bg-card/80 rounded-xl p-8 backdrop-blur-sm card-shadow">
                                        <h4 className="text-lg font-semibold text-foreground mb-4">Recommendations</h4>
                                        <div className="space-y-3">
                                            {analysisResult.isFakeNews ? (
                                                <>
                                                    <div className="flex items-start space-x-3">
                                                        <AlertTriangle className="w-5 h-5 text-destructive mt-0.5"/>
                                                        <p className="text-muted-foreground">
                                                            Cross-verify this information with multiple trusted news
                                                            sources
                                                        </p>
                                                    </div>
                                                    <div className="flex items-start space-x-3">
                                                        <Search className="w-5 h-5 text-primary mt-0.5"/>
                                                        <p className="text-muted-foreground">
                                                            Check fact-checking websites like Snopes, PolitiFact, or
                                                            FactCheck.org
                                                        </p>
                                                    </div>
                                                </>
                                            ) : (
                                                <>
                                                    <div className="flex items-start space-x-3">
                                                        <CheckCircle className="w-5 h-5 text-chart-2 mt-0.5"/>
                                                        <p className="text-muted-foreground">
                                                            Content appears credible but always verify important
                                                            information
                                                        </p>
                                                    </div>
                                                    <div className="flex items-start space-x-3">
                                                        <Shield className="w-5 h-5 text-primary mt-0.5"/>
                                                        <p className="text-muted-foreground">
                                                            Consider the source and publication date when sharing
                                                        </p>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Common Misinformation Types */}
                <section className="space-y-12">
                    <div className="text-center space-y-4">
                        <h3 className="text-3xl font-bold text-foreground">Types of Misinformation Detected</h3>
                        <p className="text-muted-foreground text-lg">
                            Common patterns and tactics used to spread false information
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: "Fabricated Stories",
                                description: "Completely false news stories created to mislead or generate clicks",
                                examples: "Fake celebrity deaths, false political scandals",
                                risk: "High",
                                color: "text-destructive",
                            },
                            {
                                title: "Misleading Headlines",
                                description: "Sensationalized or out-of-context headlines that misrepresent the actual story",
                                examples: "Clickbait titles, cherry-picked statistics",
                                risk: "Medium",
                                color: "text-chart-3",
                            },
                            {
                                title: "Manipulated Context",
                                description: "Real information presented in a misleading context or timeframe",
                                examples: "Old photos used for recent events, quotes taken out of context",
                                risk: "Medium",
                                color: "text-chart-3",
                            },
                            {
                                title: "Propaganda & Bias",
                                description: "Content designed to promote a particular political or ideological agenda",
                                examples: "One-sided reporting, emotional manipulation",
                                risk: "High",
                                color: "text-destructive",
                            },
                        ].map((type, index) => (
                            <div
                                key={type.title}
                                className="bg-card/50 border border-border/50 rounded-xl p-8 backdrop-blur-sm card-shadow"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-xl font-semibold text-foreground">{type.title}</h4>
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-medium ${type.color} bg-card border border-border/50`}
                                    >
                    {type.risk} Risk
                  </span>
                                </div>
                                <p className="text-muted-foreground leading-relaxed mb-4">{type.description}</p>
                                <div className="text-sm text-muted-foreground">
                                    <span className="font-medium">Examples:</span> {type.examples}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Stats */}
                <section
                    className="bg-card/30 border border-border/50 rounded-xl p-12 backdrop-blur-sm cyber-border card-shadow">
                    <div className="text-center space-y-8">
                        <h3 className="text-3xl font-bold text-foreground">NewsGuard AI Statistics</h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {[
                                {label: "Accuracy Rate", value: "97.8%", color: "text-chart-2"},
                                {label: "Articles Analyzed", value: "3.2M+", color: "text-primary"},
                                {label: "Fake News Detected", value: "234K", color: "text-destructive"},
                                {label: "Fact-Check Sources", value: "150+", color: "text-chart-3"},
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