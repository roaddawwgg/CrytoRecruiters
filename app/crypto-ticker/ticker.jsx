'use client';

import { useState, useEffect, useRef } from 'react';

// Sample cryptocurrency job data with AI-enhanced descriptions
const cryptoJobs = [
    {
        id: 1,
        title: 'Senior Blockchain Developer',
        company: 'DeFi Protocol Labs',
        location: 'Remote',
        salary: '$150K - $220K',
        skills: ['Solidity', 'Rust', 'Web3.js'],
        aiScore: 94,
        trending: true,
        posted: '2h ago'
    },
    {
        id: 2,
        title: 'Smart Contract Auditor',
        company: 'CryptoSecure Inc.',
        location: 'New York, NY',
        salary: '$180K - $250K',
        skills: ['Security', 'Solidity', 'Vyper'],
        aiScore: 97,
        trending: true,
        posted: '4h ago'
    },
    {
        id: 3,
        title: 'Web3 Frontend Engineer',
        company: 'NFT Marketplace Co.',
        location: 'San Francisco, CA',
        salary: '$130K - $180K',
        skills: ['React', 'ethers.js', 'TypeScript'],
        aiScore: 89,
        trending: false,
        posted: '6h ago'
    },
    {
        id: 4,
        title: 'Crypto Trading Bot Developer',
        company: 'AlgoTrade Crypto',
        location: 'Remote',
        salary: '$140K - $200K',
        skills: ['Python', 'ML/AI', 'APIs'],
        aiScore: 91,
        trending: true,
        posted: '8h ago'
    },
    {
        id: 5,
        title: 'Blockchain Data Analyst',
        company: 'ChainMetrics',
        location: 'Austin, TX',
        salary: '$120K - $160K',
        skills: ['SQL', 'Python', 'Dune Analytics'],
        aiScore: 86,
        trending: false,
        posted: '12h ago'
    },
    {
        id: 6,
        title: 'DeFi Protocol Engineer',
        company: 'Yield Finance',
        location: 'Remote',
        salary: '$160K - $230K',
        skills: ['Solidity', 'DeFi', 'Hardhat'],
        aiScore: 95,
        trending: true,
        posted: '1d ago'
    },
    {
        id: 7,
        title: 'Crypto Compliance Officer',
        company: 'RegTech Solutions',
        location: 'Miami, FL',
        salary: '$110K - $150K',
        skills: ['AML', 'KYC', 'Regulations'],
        aiScore: 82,
        trending: false,
        posted: '1d ago'
    },
    {
        id: 8,
        title: 'Layer 2 Solutions Architect',
        company: 'ScaleChain Labs',
        location: 'Remote',
        salary: '$170K - $240K',
        skills: ['zkRollups', 'Optimism', 'Arbitrum'],
        aiScore: 96,
        trending: true,
        posted: '2d ago'
    },
    {
        id: 9,
        title: 'Tokenomics Designer',
        company: 'Token Economics Inc.',
        location: 'Singapore',
        salary: '$130K - $190K',
        skills: ['Economics', 'Game Theory', 'Modeling'],
        aiScore: 88,
        trending: false,
        posted: '2d ago'
    },
    {
        id: 10,
        title: 'Crypto Product Manager',
        company: 'Web3 Ventures',
        location: 'London, UK',
        salary: '$140K - $200K',
        skills: ['Product', 'Crypto', 'Agile'],
        aiScore: 85,
        trending: false,
        posted: '3d ago'
    },
    {
        id: 11,
        title: 'NFT Platform Developer',
        company: 'Digital Collectibles',
        location: 'Los Angeles, CA',
        salary: '$125K - $175K',
        skills: ['ERC-721', 'IPFS', 'React'],
        aiScore: 87,
        trending: true,
        posted: '3d ago'
    },
    {
        id: 12,
        title: 'Crypto Research Analyst',
        company: 'BlockInsights',
        location: 'Remote',
        salary: '$100K - $140K',
        skills: ['Research', 'Writing', 'Analysis'],
        aiScore: 83,
        trending: false,
        posted: '4d ago'
    }
];

// AI insight messages that rotate
const aiInsights = [
    'AI Prediction: Blockchain developer demand up 47% this quarter',
    'Hot Skill: zkRollup expertise commands 35% salary premium',
    'Market Alert: DeFi sector hiring surge detected',
    'AI Analysis: Remote crypto positions increased 62% YoY',
    'Trend: Smart contract auditors most sought-after role',
    'Insight: Layer 2 skills showing highest growth trajectory',
    'AI Forecast: Web3 frontend roles expected to double by Q4',
    'Alert: Security expertise now required for 78% of positions'
];

function JobCard({ job, isHighlighted }) {
    return (
        <div
            className={`flex-shrink-0 w-80 p-5 rounded-xl transition-all duration-500 ${
                isHighlighted
                    ? 'bg-gradient-to-br from-primary/30 to-secondary/30 border-2 border-primary shadow-lg shadow-primary/20 scale-105'
                    : 'bg-white/10 border border-white/20 hover:bg-white/15'
            }`}
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                    {job.trending && (
                        <span className="px-2 py-0.5 text-xs font-bold bg-orange-500 rounded-full animate-pulse">
                            HOT
                        </span>
                    )}
                    <span className="text-xs text-white/60">{job.posted}</span>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-primary/20">
                    <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                    </svg>
                    <span className="text-xs font-bold text-primary">{job.aiScore}%</span>
                </div>
            </div>

            <h3 className="mb-1 text-lg font-bold text-white truncate">{job.title}</h3>
            <p className="mb-2 text-sm text-primary">{job.company}</p>

            <div className="flex items-center gap-2 mb-3 text-sm text-white/70">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{job.location}</span>
            </div>

            <div className="mb-3 text-lg font-bold text-green-400">{job.salary}</div>

            <div className="flex flex-wrap gap-1">
                {job.skills.map((skill, i) => (
                    <span key={i} className="px-2 py-0.5 text-xs bg-white/10 rounded-full text-white/80">
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}

export function CryptoJobsTicker() {
    const [currentInsight, setCurrentInsight] = useState(0);
    const [highlightedJob, setHighlightedJob] = useState(0);
    const [marketStats, setMarketStats] = useState({
        totalJobs: 2847,
        avgSalary: 168,
        newToday: 47,
        remotePercent: 68
    });
    const scrollRef = useRef(null);

    // Rotate AI insights
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentInsight((prev) => (prev + 1) % aiInsights.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // Highlight jobs sequentially
    useEffect(() => {
        const interval = setInterval(() => {
            setHighlightedJob((prev) => (prev + 1) % cryptoJobs.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    // Simulate live market updates
    useEffect(() => {
        const interval = setInterval(() => {
            setMarketStats((prev) => ({
                totalJobs: prev.totalJobs + Math.floor(Math.random() * 3),
                avgSalary: prev.avgSalary + (Math.random() > 0.5 ? 1 : -1),
                newToday: prev.newToday + Math.floor(Math.random() * 2),
                remotePercent: Math.min(99, Math.max(50, prev.remotePercent + (Math.random() > 0.5 ? 1 : -1)))
            }));
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    // Auto-scroll ticker
    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let scrollPosition = 0;
        const scrollSpeed = 1;

        const scroll = () => {
            scrollPosition += scrollSpeed;
            if (scrollPosition >= scrollContainer.scrollWidth / 2) {
                scrollPosition = 0;
            }
            scrollContainer.scrollLeft = scrollPosition;
        };

        const interval = setInterval(scroll, 30);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 flex flex-col bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900">
            {/* Header */}
            <header className="flex items-center justify-between px-8 py-4 border-b bg-black/30 border-white/10">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-lg bg-primary blur-md opacity-50" />
                            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold">
                                <span className="text-primary">AI</span> Crypto Jobs
                            </h1>
                            <p className="text-xs text-white/50">Powered by Machine Learning</p>
                        </div>
                    </div>
                </div>

                {/* Live Stats */}
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-sm text-white/70">LIVE</span>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{marketStats.totalJobs.toLocaleString()}</div>
                        <div className="text-xs text-white/50">Total Jobs</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-green-400">${marketStats.avgSalary}K</div>
                        <div className="text-xs text-white/50">Avg Salary</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-orange-400">+{marketStats.newToday}</div>
                        <div className="text-xs text-white/50">New Today</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-400">{marketStats.remotePercent}%</div>
                        <div className="text-xs text-white/50">Remote</div>
                    </div>
                </div>
            </header>

            {/* AI Insight Banner */}
            <div className="px-8 py-3 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20">
                <div className="flex items-center justify-center gap-3">
                    <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-primary animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm font-bold text-primary">AI INSIGHT</span>
                    </div>
                    <span className="text-sm text-white/90 transition-all duration-500">
                        {aiInsights[currentInsight]}
                    </span>
                </div>
            </div>

            {/* Main Ticker Area */}
            <div className="flex-1 flex flex-col justify-center py-8 overflow-hidden">
                {/* Top Row - Scrolling Left */}
                <div className="mb-6">
                    <div
                        ref={scrollRef}
                        className="flex gap-4 px-4 overflow-hidden"
                        style={{ scrollBehavior: 'auto' }}
                    >
                        {/* Double the jobs for infinite scroll effect */}
                        {[...cryptoJobs, ...cryptoJobs].map((job, index) => (
                            <JobCard
                                key={`${job.id}-${index}`}
                                job={job}
                                isHighlighted={index % cryptoJobs.length === highlightedJob}
                            />
                        ))}
                    </div>
                </div>

                {/* Featured Job Section */}
                <div className="px-8 py-6">
                    <div className="max-w-4xl mx-auto p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border border-primary/30">
                        <div className="flex items-center gap-2 mb-4">
                            <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="text-sm font-bold text-primary">AI TOP PICK</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold mb-1">{cryptoJobs[highlightedJob].title}</h2>
                                <p className="text-primary text-lg">{cryptoJobs[highlightedJob].company}</p>
                                <div className="flex items-center gap-4 mt-2 text-white/70">
                                    <span>{cryptoJobs[highlightedJob].location}</span>
                                    <span className="text-green-400 font-bold">{cryptoJobs[highlightedJob].salary}</span>
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-5xl font-bold text-primary mb-1">{cryptoJobs[highlightedJob].aiScore}%</div>
                                <div className="text-sm text-white/50">AI Match Score</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Stats Bar */}
            <footer className="px-8 py-4 border-t bg-black/30 border-white/10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-8 text-sm text-white/60">
                        <span>Blockchain: <span className="text-green-400">+23% jobs</span></span>
                        <span>DeFi: <span className="text-green-400">+45% jobs</span></span>
                        <span>NFT: <span className="text-yellow-400">+12% jobs</span></span>
                        <span>Security: <span className="text-green-400">+67% jobs</span></span>
                        <span>Trading: <span className="text-red-400">-5% jobs</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white/50">
                        <span>Last updated:</span>
                        <span className="text-primary">{new Date().toLocaleTimeString()}</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
