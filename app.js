const EMBEDDED_DATA = {
    config: {
        name: "Alex Rivera",
        title: "Senior Cloud Platform Engineer / AI Systems Architect",
        location: "Seattle, WA",
        email: "alex.rivera@example.com",
        linkedin: "linkedin.com/in/alexrivera",
        github: "github.com/alexrivera",
        pdfUrl: "/resume.pdf",
        summary: "Senior Cloud Platform Engineer and AI Systems Architect with 7+ years of experience designing scalable cloud infrastructure and deploying production ML systems. Currently pursuing PhD research in Machine Learning Systems with focus on efficient model serving and distributed training. Expert in Kubernetes, MLOps, and multi-cloud architectures. Proven track record of reducing infrastructure costs by 40% while improving system reliability to 99.9%+.",
        subjectId: "RIVERA_ALEX_2024"
    },
    skills: {
        summary: "Comprehensive technical expertise spanning cloud platforms, DevOps practices, AI/ML systems, and infrastructure automation.",
        categories: [
            {
                name: "Cloud Platforms",
                items: [
                    { name: "AWS", level: 9, years: 7 },
                    { name: "Azure", level: 7, years: 4 },
                    { name: "GCP", level: 7, years: 3 }
                ]
            },
            {
                name: "DevOps & Platform",
                items: [
                    { name: "Kubernetes", level: 9, years: 6 },
                    { name: "Docker", level: 9, years: 7 },
                    { name: "Terraform", level: 8, years: 5 },
                    { name: "CI/CD", level: 9, years: 7 },
                    { name: "GitOps", level: 8, years: 4 },
                    { name: "Infrastructure as Code", level: 9, years: 6 }
                ]
            },
            {
                name: "AI / ML",
                items: [
                    { name: "PyTorch", level: 8, years: 4 },
                    { name: "TensorFlow", level: 7, years: 3 },
                    { name: "MLOps", level: 9, years: 5 },
                    { name: "Model Deployment", level: 9, years: 5 },
                    { name: "LLM Fine-tuning", level: 8, years: 2 }
                ]
            },
            {
                name: "Programming",
                items: [
                    { name: "Python", level: 9, years: 7 },
                    { name: "Go", level: 8, years: 5 },
                    { name: "Bash", level: 9, years: 7 },
                    { name: "JavaScript", level: 7, years: 6 }
                ]
            },
            {
                name: "Observability",
                items: [
                    { name: "Prometheus", level: 9, years: 6 },
                    { name: "Grafana", level: 9, years: 6 },
                    { name: "ELK Stack", level: 8, years: 5 },
                    { name: "Distributed Tracing", level: 8, years: 4 }
                ]
            }
        ]
    },
    experience: {
        summary: "Progressive career trajectory in cloud engineering and AI systems with increasing technical leadership responsibilities.",
        totalYears: 7,
        positions: [
            {
                title: "Senior Cloud Platform Engineer",
                company: "Nexus Technologies",
                location: "Seattle, WA",
                period: "2022 - Present",
                summary: "Lead cloud platform engineering team building scalable infrastructure for AI/ML workloads.",
                achievements: [
                    "Led Kubernetes migration for 50+ microservices, improving deployment velocity by 300%",
                    "Built ML model deployment pipeline reducing time-to-production from weeks to hours",
                    "Reduced infrastructure costs by 40% through automated right-sizing and spot instance adoption",
                    "Architected multi-region disaster recovery solution achieving 99.99% availability",
                    "Mentored 4 engineers on cloud-native development and Kubernetes best practices"
                ],
                technologies: ["AWS", "Kubernetes", "Terraform", "Python", "PyTorch", "MLflow", "Kubeflow", "Prometheus", "GitOps"]
            },
            {
                title: "DevOps Engineer",
                company: "CloudFirst Solutions",
                location: "San Francisco, CA",
                period: "2020 - 2022",
                summary: "Implemented GitOps workflows and automated deployment pipelines for microservices architecture.",
                achievements: [
                    "Implemented GitOps workflows using ArgoCD, reducing deployment errors by 80%",
                    "Automated CI/CD pipelines for 30+ services, cutting deployment time from hours to minutes",
                    "Built observability platform processing 10M+ metrics daily with custom Grafana dashboards",
                    "Standardized Terraform modules reducing infrastructure provisioning time by 70%",
                    "Achieved SOC 2 compliance through automated security scanning and audit trails"
                ],
                technologies: ["AWS", "Azure", "Kubernetes", "Terraform", "ArgoCD", "GitLab CI", "Prometheus", "Grafana", "ELK Stack"]
            },
            {
                title: "Cloud Engineer",
                company: "DataStream Inc.",
                location: "Portland, OR",
                period: "2018 - 2020",
                summary: "Managed AWS infrastructure and developed CI/CD pipelines for data processing platform.",
                achievements: [
                    "Managed AWS infrastructure supporting 50TB+ daily data processing workloads",
                    "Developed CI/CD pipelines using Jenkins and AWS CodePipeline for 20+ applications",
                    "Implemented infrastructure monitoring reducing MTTR by 60%",
                    "Optimized cloud spend saving $200K annually through reserved instance planning",
                    "Built automated backup and disaster recovery solutions for critical data stores"
                ],
                technologies: ["AWS", "Docker", "Jenkins", "Python", "Bash", "CloudFormation", "PostgreSQL", "Redis"]
            }
        ]
    },
    projects: {
        summary: "Portfolio of high-impact infrastructure and AI projects demonstrating technical depth.",
        items: [
            {
                name: "ML Platform - ModelForge",
                summary: "Self-service ML model deployment platform enabling data scientists to deploy models to production.",
                impact: "Reduced model deployment time from 3 weeks to 2 hours, enabling 50+ models in production serving 10M+ predictions daily.",
                technologies: ["Kubernetes", "Kubeflow", "MLflow", "Python", "FastAPI", "Istio", "AWS EKS", "Prometheus"],
                metrics: ["50+ ML models deployed", "10M+ daily predictions", "99.9% availability", "Self-service for 30+ data scientists"]
            },
            {
                name: "Multi-Cloud Infrastructure",
                summary: "Terraform module library and deployment framework for consistent multi-cloud infrastructure.",
                impact: "Enabled rapid cloud adoption with standardized, secure infrastructure provisioning.",
                technologies: ["Terraform", "AWS", "Azure", "GCP", "OPA", "Vault", "Terragrunt", "GitHub Actions"],
                metrics: ["200+ infrastructure modules", "3 cloud providers", "100% compliance", "90% reduction in provisioning time"]
            },
            {
                name: "AI Chatbot - IntelliAssist",
                summary: "RAG-based enterprise chatbot using vector databases and LLMs for internal knowledge management.",
                impact: "Reduced internal support ticket volume by 45% and improved employee productivity.",
                technologies: ["Python", "LangChain", "Pinecone", "OpenAI", "FastAPI", "React", "Redis", "PostgreSQL"],
                metrics: ["10K+ daily queries", "45% ticket reduction", "95% satisfaction", "Sub-2 second response"]
            },
            {
                name: "Cost Optimization Engine",
                summary: "Automated cloud resource right-sizing and optimization tool.",
                impact: "Delivered $500K annual savings across multi-cloud environment.",
                technologies: ["Python", "Go", "AWS SDK", "Azure SDK", "GCP SDK", "PostgreSQL", "Grafana", "Kubernetes"],
                metrics: ["$500K annual savings", "40% cost reduction", "500+ optimizations automated", "Real-time anomaly detection"]
            },
            {
                name: "Observability Stack - InsightHub",
                summary: "Custom monitoring solution for microservices with distributed tracing.",
                impact: "Reduced MTTR by 70% and improved system reliability.",
                technologies: ["Prometheus", "Grafana", "Jaeger", "Loki", "OpenTelemetry", "Kubernetes", "Go", "React"],
                metrics: ["70% MTTR reduction", "100+ microservices monitored", "1M+ metrics/minute", "50+ SLO dashboards"]
            }
        ]
    },
    education: {
        summary: "Strong academic foundation in Computer Engineering with ongoing PhD research in Machine Learning Systems.",
        items: [
            {
                degree: "PhD in Machine Learning Systems (In Progress)",
                institution: "University of Washington",
                period: "2023 - Present",
                gpa: "3.9/4.0",
                honors: ["NSF Graduate Research Fellowship", "Research focus: Efficient model serving and distributed training", "Published 3 papers at top-tier ML systems conferences"]
            },
            {
                degree: "B.Eng in Computer Engineering",
                institution: "University of Toronto",
                period: "2014 - 2018",
                gpa: "3.8/4.0",
                honors: ["Dean's List (All semesters)", "Focus: Distributed systems and cloud computing", "Undergraduate research in parallel computing"]
            }
        ],
        certifications: [
            "AWS Certified Solutions Architect - Professional",
            "AWS Certified DevOps Engineer - Professional",
            "Certified Kubernetes Administrator (CKA)",
            "Certified Kubernetes Security Specialist (CKS)",
            "Google Cloud Professional Cloud Architect",
            "TensorFlow Developer Certificate"
        ]
    }
};

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const generateTimestamp = () => new Date().toISOString().replace('T', ' ').substring(0, 19);

class IntelligenceResumeSystem {
    constructor() {
        this.data = EMBEDDED_DATA;
        this.currentMode = 'overview';
        this.typingInProgress = false;
        this.skipTypingFlag = false;
        this.commandHistory = [];
        this.historyIndex = -1;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateTimestamp();
        this.generateTerminalId();
        this.renderOverview();
        setInterval(() => this.updateTimestamp(), 1000);
        this.createSkipIndicator();
    }

    setupEventListeners() {
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchMode(e.currentTarget.dataset.mode));
        });

        const queryInput = document.getElementById('query-input');
        queryInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                if (this.typingInProgress) {
                    this.skipTyping();
                } else {
                    this.handleQuery(e.target.value);
                    if (e.target.value.trim()) {
                        this.commandHistory.push(e.target.value.trim());
                        this.historyIndex = this.commandHistory.length;
                    }
                    e.target.value = '';
                }
            }
        });

        queryInput.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (this.historyIndex > 0) {
                    this.historyIndex--;
                    queryInput.value = this.commandHistory[this.historyIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (this.historyIndex < this.commandHistory.length - 1) {
                    this.historyIndex++;
                    queryInput.value = this.commandHistory[this.historyIndex];
                } else {
                    this.historyIndex = this.commandHistory.length;
                    queryInput.value = '';
                }
            }
        });

        document.querySelectorAll('.command').forEach(cmd => {
            cmd.addEventListener('click', () => {
                queryInput.value = cmd.textContent;
                queryInput.focus();
            });
        });

        const pdfLink = document.getElementById('pdf-link');
        if (this.data.config?.pdfUrl) pdfLink.href = this.data.config.pdfUrl;

        document.addEventListener('click', (e) => {
            if (this.typingInProgress && !e.target.closest('.query-input-container')) this.skipTyping();
        });

        document.addEventListener('keydown', (e) => {
            if (this.typingInProgress && e.key === 'Escape') this.skipTyping();
        });
    }

    createSkipIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'skip-indicator';
        indicator.id = 'skip-indicator';
        indicator.textContent = '[ CLICK OR PRESS ESC TO SKIP ]';
        indicator.addEventListener('click', () => this.skipTyping());
        document.body.appendChild(indicator);
    }

    showSkipIndicator() {
        const indicator = document.getElementById('skip-indicator');
        if (indicator) indicator.classList.add('visible');
    }

    hideSkipIndicator() {
        const indicator = document.getElementById('skip-indicator');
        if (indicator) indicator.classList.remove('visible');
    }

    async streamLines(container, lines, speed = 60) {
        this.typingInProgress = true;
        this.skipTypingFlag = false;
        this.showSkipIndicator();
        container.innerHTML = '';

        for (let line of lines) {
            if (this.skipTypingFlag) {
                const remainingLines = lines.slice(lines.indexOf(line));
                remainingLines.forEach(l => {
                    const lineEl = document.createElement('div');
                    lineEl.className = 'report-line';
                    lineEl.innerHTML = l;
                    container.appendChild(lineEl);
                });
                break;
            }

            const lineEl = document.createElement('div');
            lineEl.className = 'report-line';
            const cursor = document.createElement('span');
            cursor.className = 'typewriter-cursor';
            cursor.textContent = '█';

            container.appendChild(lineEl);
            lineEl.appendChild(cursor);

            const text = line.replace(/<[^>]*>/g, '');
            for (let char of line) {
                if (this.skipTypingFlag) break;
                cursor.before(char);
                await sleep(5);
            }
            cursor.remove();
            lineEl.innerHTML = line;
            await sleep(speed);
        }

        this.typingInProgress = false;
        this.hideSkipIndicator();
    }

    skipTyping() {
        this.skipTypingFlag = true;
    }

    switchMode(mode) {
        this.currentMode = mode;
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });
        document.querySelectorAll('.mode-content').forEach(content => {
            content.classList.toggle('active', content.id === `${mode}-mode`);
        });

        if (mode === 'overview') this.renderOverview();
        else if (mode === 'deep-dive') this.renderDeepDive();
        else if (mode === 'query') document.getElementById('query-input').focus();
    }

    updateTimestamp() {
        document.getElementById('timestamp').textContent = generateTimestamp();
    }

    generateTerminalId() {
        const id = `PAS-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
        document.getElementById('terminal-id').textContent = id;
    }

    async renderOverview() {
        const container = document.getElementById('overview-content');
        if (!this.data.config) {
            container.innerHTML = '<div class="loading-line">[ SYSTEM ERROR: DATA UNAVAILABLE ]</div>';
            return;
        }
        const lines = this.generateOverviewLines();
        await this.streamLines(container, lines, 50);
    }

    generateOverviewLines() {
        const lines = [];
        const config = this.data.config;
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        lines.push(`<span style="${cyan}">================================================================</span>`);
        lines.push(`<span style="${amber}">[ SYSTEM INITIALIZING... ]</span>`);
        lines.push(`<span style="${cyan}">================================================================</span>`);
        lines.push('');
        lines.push(`<span style="${green}">PROFESSIONAL ANALYSIS SYSTEM v2.4.1</span>`);
        lines.push(`<span style="${gray}">CANDIDATE EVALUATION TERMINAL</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">================================================================</span>`);
        lines.push('');
        lines.push(`<span style="${amber}">SUBJECT_PROFILE_LOADED:</span> <span style="${green}">${config.subjectId}</span>`);
        lines.push(`<span style="${gray}">STATUS:</span> <span style="${green}">ACTIVE</span>`);
        lines.push(`<span style="${gray}">CLEARANCE:</span> <span style="${green}">PUBLIC_EVALUATION</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${amber}">[ SUBJECT IDENTITY ]</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">NAME .....................</span> <span style="${green}">${config.name.toUpperCase()}</span>`);
        lines.push(`<span style="${gray}">DESIGNATION ..............</span> <span style="${green}">${config.title}</span>`);
        lines.push(`<span style="${gray}">LOCATION .................</span> <span style="${green}">${config.location}</span>`);
        lines.push(`<span style="${gray}">EXPERIENCE ...............</span> <span style="${amber}">7+ YEARS</span>`);
        lines.push('');

        if (this.data.skills) {
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            lines.push(`<span style="${amber}">[ CORE COMPETENCIES ]</span>`);
            lines.push('');
            this.data.skills.categories.slice(0, 3).forEach(cat => {
                const topSkills = cat.items.slice(0, 3).map(s => s.name).join(', ');
                lines.push(`<span style="${cyan}">►</span> <span style="${green}">${cat.name}: ${topSkills}</span>`);
            });
            lines.push('');
        }

        if (this.data.experience) {
            const current = this.data.experience.positions[0];
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            lines.push(`<span style="${amber}">[ CURRENT ASSIGNMENT ]</span>`);
            lines.push('');
            lines.push(`<span style="${green}">${current.title}</span>`);
            lines.push(`<span style="${gray}">${current.company} | ${current.period}</span>`);
            lines.push('');
        }

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${amber}">[ EXTERNAL REFERENCES ]</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">→</span> <span style="${green}">Resume: ${config.pdfUrl}</span>`);
        lines.push(`<span style="${cyan}">→</span> <span style="${green}">LinkedIn: ${config.linkedin}</span>`);
        lines.push(`<span style="${cyan}">→</span> <span style="${green}">GitHub: ${config.github}</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">================================================================</span>`);
        lines.push('');
        lines.push(`<span style="${amber}">TYPE QUERY TO BEGIN ANALYSIS</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">Available: skills | cloud | ai | devops | experience | projects | education | contact</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">================================================================</span>`);

        return lines;
    }

    async handleQuery(query) {
        const output = document.getElementById('query-output');
        const normalizedQuery = query.toLowerCase().trim();
        if (!normalizedQuery) return;

        output.innerHTML = `<div class="processing-indicator">[ PROCESSING QUERY: "${query.toUpperCase()}" ]</div>`;
        await sleep(300);

        let lines = [];
        if (normalizedQuery.includes('help')) lines = this.generateHelpResponse();
        else if (normalizedQuery.includes('skill')) lines = this.generateSkillsAnalysis();
        else if (normalizedQuery.includes('cloud')) lines = this.generateCloudAnalysis();
        else if (normalizedQuery.includes('ai') || normalizedQuery.includes('ml')) lines = this.generateAIAnalysis();
        else if (normalizedQuery.includes('devops') || normalizedQuery.includes('platform')) lines = this.generateDevOpsAnalysis();
        else if (normalizedQuery.includes('experience') || normalizedQuery.includes('work')) lines = this.generateExperienceAnalysis();
        else if (normalizedQuery.includes('project')) lines = this.generateProjectsAnalysis();
        else if (normalizedQuery.includes('education') || normalizedQuery.includes('school') || normalizedQuery.includes('degree')) lines = this.generateEducationAnalysis();
        else if (normalizedQuery.includes('phd') || normalizedQuery.includes('doctorate') || normalizedQuery.includes('research')) lines = this.generatePhDAnalysis();
        else if (normalizedQuery.includes('contact')) lines = this.generateContactInfo();
        else if (normalizedQuery.includes('summary')) lines = this.generateSummaryAnalysis();
        else lines = this.generateUnknownQuery(query);

        await this.streamLines(output, lines, 40);
    }

    generateReportHeader(queryFocus) {
        const lines = [];
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const gray = 'color: var(--terminal-gray)';
        const green = 'color: var(--terminal-green)';
        const timestamp = generateTimestamp();

        lines.push(`<span style="${cyan}">================================================================</span>`);
        lines.push(`<span style="${amber}">[ ANALYSIS REPORT ]</span> <span style="${gray}">- GENERATED: ${timestamp}</span>`);
        lines.push(`<span style="${cyan}">================================================================</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">SUBJECT:</span> <span style="${green}">${this.data.config.name.toUpperCase().replace(' ', ', ')}</span>`);
        lines.push(`<span style="${gray}">QUERY FOCUS:</span> <span style="${green}">${queryFocus}</span>`);
        lines.push(`<span style="${gray}">CLASSIFICATION:</span> <span style="${green}">PROFESSIONAL EVALUATION</span>`);
        lines.push('');
        return lines;
    }

    generateReportFooter() {
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        return [
            '',
            `<span style="${cyan}">================================================================</span>`,
            `<span style="${amber}">[ END REPORT ]</span>`,
            `<span style="${cyan}">================================================================</span>`
        ];
    }

    generateHelpResponse() {
        const lines = this.generateReportHeader('SYSTEM HELP - COMMAND REFERENCE');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ AVAILABLE COMMANDS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');

        const commands = [
            ['skills', 'Analyze technical capabilities'],
            ['cloud', 'Review cloud platform expertise'],
            ['ai', 'Examine AI/ML skills'],
            ['devops', 'Display DevOps expertise'],
            ['experience', 'Review work history'],
            ['projects', 'Examine key projects'],
            ['education', 'Display academic background'],
            ['phd', 'Show PhD research focus'],
            ['contact', 'Show contact information'],
            ['summary', 'Generate professional summary'],
            ['help', 'Display this help message']
        ];

        commands.forEach(([cmd, desc]) => {
            lines.push(`<span style="${cyan}">►</span> <span style="${green}">${cmd.padEnd(15)}</span> <span style="${gray}">- ${desc}</span>`);
        });

        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ USAGE NOTES ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">• Natural language variations supported</span>`);
        lines.push(`<span style="${gray}">• Type command and press Enter</span>`);
        lines.push(`<span style="${gray}">• Use UP/DOWN for command history</span>`);
        lines.push('');
        lines.push(...this.generateReportFooter());
        return lines;
    }

    generateSkillsAnalysis() {
        if (!this.data.skills) return ['<div class="error">Skills data not available.</div>'];
        const lines = this.generateReportHeader('TECHNICAL CAPABILITIES - FULL SPECTRUM');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        const totalSkills = this.data.skills.categories.reduce((sum, cat) => sum + cat.items.length, 0);
        const avgLevel = this.data.skills.categories.flatMap(cat => cat.items).reduce((sum, skill) => sum + skill.level, 0) / totalSkills;

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ EXECUTIVE SUMMARY ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">${this.data.skills.summary}</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ KEY METRICS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">TOTAL_SKILLS ..............</span> <span style="${amber}">${totalSkills}</span>`);
        lines.push(`<span style="${gray}">AVG_PROFICIENCY ...........</span> <span style="${amber}">${avgLevel.toFixed(1)}/10</span>`);
        lines.push(`<span style="${gray}">CATEGORIES ................</span> <span style="${amber}">${this.data.skills.categories.length}</span>`);
        lines.push('');

        this.data.skills.categories.forEach(category => {
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push(`<span style="${amber}">[ ${category.name.toUpperCase()} ]</span>`);
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            category.items.forEach(skill => {
                const dots = '.'.repeat(Math.max(0, 25 - skill.name.length));
                lines.push(`<span style="${green}">${skill.name} ${dots}</span> <span style="${amber}">${skill.level}/10</span> <span style="${gray}">(${skill.years}y)</span>`);
            });
            lines.push('');
        });

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ ASSESSMENT ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">Exceptional technical foundation across cloud platforms,</span>`);
        lines.push(`<span style="${green}">DevOps practices, and AI/ML systems with sustained</span>`);
        lines.push(`<span style="${green}">professional development in platform engineering.</span>`);
        lines.push('');
        lines.push(...this.generateReportFooter());
        return lines;
    }

    generateCloudAnalysis() {
        if (!this.data.skills) return ['<div class="error">Cloud skills data not available.</div>'];
        const lines = this.generateReportHeader('CLOUD INFRASTRUCTURE CAPABILITIES');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';
        const cloudCategory = this.data.skills.categories.find(cat => cat.name === "Cloud Platforms");

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ EXECUTIVE SUMMARY ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">Senior-level cloud platform engineer with extensive multi-cloud</span>`);
        lines.push(`<span style="${green}">experience across AWS, Azure, and GCP ecosystems.</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ KEY FINDINGS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">AWS Solutions Architect Professional certified</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Led migration of 50+ microservices to Kubernetes</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Reduced infrastructure costs by 40% through optimization</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">6+ years hands-on cloud platform engineering</span>`);
        lines.push('');

        if (cloudCategory) {
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push(`<span style="${amber}">[ TECHNICAL EVIDENCE ]</span>`);
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            cloudCategory.items.forEach(skill => {
                const dots = '.'.repeat(Math.max(0, 25 - skill.name.length));
                lines.push(`<span style="${gray}">${skill.name} ${dots}</span> <span style="${amber}">${skill.level}/10</span> <span style="${gray}">(${skill.years} years)</span>`);
            });
            lines.push('');
        }

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ CERTIFICATIONS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">AWS Solutions Architect - Professional</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">AWS DevOps Engineer - Professional</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Google Cloud Professional Cloud Architect</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ ASSESSMENT ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">Subject demonstrates deep technical expertise in cloud-native</span>`);
        lines.push(`<span style="${green}">architectures with proven ability to deliver enterprise-scale</span>`);
        lines.push(`<span style="${green}">infrastructure solutions across multiple cloud providers.</span>`);
        lines.push('');
        lines.push(...this.generateReportFooter());
        return lines;
    }

    generateAIAnalysis() {
        if (!this.data.skills) return ['<div class="error">AI/ML skills data not available.</div>'];
        const lines = this.generateReportHeader('AI/ML SYSTEMS CAPABILITIES');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';
        const aiCategory = this.data.skills.categories.find(cat => cat.name === "AI / ML");

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ EXECUTIVE SUMMARY ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">Comprehensive AI/ML expertise spanning model development,</span>`);
        lines.push(`<span style="${green}">deployment, and production operations at enterprise scale.</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ KEY FINDINGS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">MLOps Proficiency: 9/10</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Model Deployment Expertise: 9/10</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">LLM Fine-tuning Capability: 8/10</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">PhD Research: ML Systems Efficiency</span>`);
        lines.push('');

        if (aiCategory) {
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push(`<span style="${amber}">[ AI/ML CAPABILITIES ]</span>`);
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            aiCategory.items.forEach(skill => {
                const dots = '.'.repeat(Math.max(0, 25 - skill.name.length));
                lines.push(`<span style="${gray}">${skill.name} ${dots}</span> <span style="${amber}">${skill.level}/10</span> <span style="${gray}">(${skill.years} years)</span>`);
            });
            lines.push('');
        }

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ EVIDENCE ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">ModelForge platform: 50+ models, 10M+ daily predictions</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">RAG chatbot: 45% support ticket reduction</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Published 3 papers at top-tier ML systems conferences</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Reduced deployment time: weeks → hours</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ ASSESSMENT ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">Rare combination of research depth and production MLOps</span>`);
        lines.push(`<span style="${green}">expertise. Capable of bridging gap between data science</span>`);
        lines.push(`<span style="${green}">research and scalable production systems.</span>`);
        lines.push('');
        lines.push(...this.generateReportFooter());
        return lines;
    }

    generateDevOpsAnalysis() {
        if (!this.data.skills) return ['<div class="error">DevOps skills data not available.</div>'];
        const lines = this.generateReportHeader('DEVOPS & PLATFORM ENGINEERING');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ EXECUTIVE SUMMARY ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">Expert-level DevOps capabilities with deep expertise in</span>`);
        lines.push(`<span style="${green}">Kubernetes, infrastructure automation, and observability.</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ KEY FINDINGS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Kubernetes Expertise: 9/10 (6 years)</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Infrastructure as Code: 9/10 (6 years)</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">CI/CD Mastery: 9/10 (7 years)</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">CKA & CKS Certified</span>`);
        lines.push('');

        const devopsCategory = this.data.skills.categories.find(cat => cat.name === "DevOps & Platform");
        const obsCategory = this.data.skills.categories.find(cat => cat.name === "Observability");

        if (devopsCategory) {
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push(`<span style="${amber}">[ DEVOPS & PLATFORM ]</span>`);
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            devopsCategory.items.forEach(skill => {
                const dots = '.'.repeat(Math.max(0, 25 - skill.name.length));
                lines.push(`<span style="${gray}">${skill.name} ${dots}</span> <span style="${amber}">${skill.level}/10</span>`);
            });
            lines.push('');
        }

        if (obsCategory) {
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push(`<span style="${amber}">[ OBSERVABILITY ]</span>`);
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            obsCategory.items.forEach(skill => {
                const dots = '.'.repeat(Math.max(0, 25 - skill.name.length));
                lines.push(`<span style="${gray}">${skill.name} ${dots}</span> <span style="${amber}">${skill.level}/10</span>`);
            });
            lines.push('');
        }

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ QUANTIFIABLE IMPACT ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">K8s migration: 50+ microservices, +300% deployment velocity</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">GitOps: -80% deployment errors</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Observability: 10M+ metrics daily</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">MTTR reduction: 70% improvement</span>`);
        lines.push('');
        lines.push(...this.generateReportFooter());
        return lines;
    }

    generateExperienceAnalysis() {
        if (!this.data.experience) return ['<div class="error">Experience data not available.</div>'];
        const lines = this.generateReportHeader('PROFESSIONAL EXPERIENCE ANALYSIS');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ EXECUTIVE SUMMARY ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">${this.data.experience.summary}</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ CAREER METRICS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">TOTAL_YEARS ...............</span> <span style="${amber}">${this.data.experience.totalYears}</span>`);
        lines.push(`<span style="${gray}">POSITIONS .................</span> <span style="${amber}">${this.data.experience.positions.length}</span>`);
        lines.push(`<span style="${gray}">CURRENT_ROLE ..............</span> <span style="${green}">${this.data.experience.positions[0].title}</span>`);
        lines.push('');

        this.data.experience.positions.forEach((position, index) => {
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push(`<span style="${amber}">[ POSITION ${index + 1} ]</span>`);
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            lines.push(`<span style="${green}">${position.title}</span>`);
            lines.push(`<span style="${gray}">ORG: ${position.company} | LOC: ${position.location}</span>`);
            lines.push(`<span style="${gray}">PERIOD: ${position.period}</span>`);
            lines.push('');
            lines.push(`<span style="${green}">${position.summary}</span>`);
            lines.push('');
            lines.push(`<span style="${amber}">KEY ACHIEVEMENTS:</span>`);
            position.achievements.forEach(achievement => {
                lines.push(`<span style="${cyan}">►</span> <span style="${green}">${achievement}</span>`);
            });
            lines.push('');
        });

        lines.push(...this.generateReportFooter());
        return lines;
    }

    generateProjectsAnalysis() {
        if (!this.data.projects) return ['<div class="error">Projects data not available.</div>'];
        const lines = this.generateReportHeader('PROJECT PORTFOLIO ANALYSIS');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ EXECUTIVE SUMMARY ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">${this.data.projects.summary}</span>`);
        lines.push('');

        this.data.projects.items.forEach((project, index) => {
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push(`<span style="${amber}">[ PROJECT ${index + 1}: ${project.name.toUpperCase()} ]</span>`);
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            lines.push(`<span style="${green}">${project.summary}</span>`);
            lines.push('');
            lines.push(`<span style="${amber}">IMPACT:</span> <span style="${green}">${project.impact}</span>`);
            lines.push('');
            if (project.metrics?.length > 0) {
                lines.push(`<span style="${amber}">METRICS:</span>`);
                project.metrics.forEach(metric => {
                    lines.push(`<span style="${cyan}">►</span> <span style="${green}">${metric}</span>`);
                });
                lines.push('');
            }
            lines.push(`<span style="${gray}">TECH: ${project.technologies.join(', ')}</span>`);
            lines.push('');
        });

        lines.push(...this.generateReportFooter());
        return lines;
    }

    generateEducationAnalysis() {
        if (!this.data.education) return ['<div class="error">Education data not available.</div>'];
        const lines = this.generateReportHeader('ACADEMIC CREDENTIALS & CERTIFICATIONS');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ EXECUTIVE SUMMARY ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">${this.data.education.summary}</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ ACADEMIC CREDENTIALS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');

        this.data.education.items.forEach(edu => {
            lines.push(`<span style="${green}">${edu.degree}</span>`);
            lines.push(`<span style="${gray}">INST: ${edu.institution}</span>`);
            lines.push(`<span style="${gray}">PERIOD: ${edu.period}</span>`);
            if (edu.gpa) lines.push(`<span style="${gray}">GPA: <span style="${amber}">${edu.gpa}</span></span>`);
            if (edu.honors?.length > 0) {
                lines.push(`<span style="${amber}">HONORS:</span>`);
                edu.honors.forEach(honor => {
                    lines.push(`<span style="${cyan}">►</span> <span style="${green}">${honor}</span>`);
                });
            }
            lines.push('');
        });

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ PROFESSIONAL CERTIFICATIONS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        this.data.education.certifications.forEach(cert => {
            lines.push(`<span style="${cyan}">►</span> <span style="${green}">${cert}</span>`);
        });
        lines.push('');
        lines.push(...this.generateReportFooter());
        return lines;
    }

    generatePhDAnalysis() {
        if (!this.data.education) return ['<div class="error">Education data not available.</div>'];
        const phd = this.data.education.items.find(edu => edu.degree.toLowerCase().includes('phd'));
        if (!phd) return ['<div class="error">PhD information not available.</div>'];

        const lines = this.generateReportHeader('PHD RESEARCH ANALYSIS');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ RESEARCH OVERVIEW ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">Pursuing doctoral research in Machine Learning Systems,</span>`);
        lines.push(`<span style="${green}">combining academic rigor with practical industry experience.</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ PROGRAM DETAILS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">INSTITUTION ..............</span> <span style="${green}">${phd.institution}</span>`);
        lines.push(`<span style="${gray}">PROGRAM ..................</span> <span style="${green}">${phd.degree}</span>`);
        lines.push(`<span style="${gray}">PERIOD ...................</span> <span style="${green}">${phd.period}</span>`);
        lines.push(`<span style="${gray}">GPA ......................</span> <span style="${amber}">${phd.gpa}</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ RESEARCH FOCUS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">Efficient model serving and distributed training</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">Investigating techniques for efficient deployment of large-scale</span>`);
        lines.push(`<span style="${gray}">machine learning models, including model compression, distributed</span>`);
        lines.push(`<span style="${gray}">inference, and hardware-aware optimization.</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ HONORS & ACHIEVEMENTS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        phd.honors.forEach(honor => {
            lines.push(`<span style="${cyan}">►</span> <span style="${green}">${honor}</span>`);
        });
        lines.push('');
        lines.push(...this.generateReportFooter());
        return lines;
    }

    generateContactInfo() {
        if (!this.data.config) return ['<div class="error">Contact data not available.</div>'];
        const lines = this.generateReportHeader('CONTACT INFORMATION & AVAILABILITY');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ PRIMARY CHANNELS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">EMAIL ....................</span> <span style="${green}">${this.data.config.email}</span>`);
        lines.push(`<span style="${gray}">LINKEDIN .................</span> <span style="${green}">${this.data.config.linkedin}</span>`);
        lines.push(`<span style="${gray}">GITHUB ...................</span> <span style="${green}">${this.data.config.github}</span>`);
        lines.push(`<span style="${gray}">LOCATION .................</span> <span style="${green}">${this.data.config.location}</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ AVAILABILITY STATUS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">Available for professional inquiries, consulting opportunities,</span>`);
        lines.push(`<span style="${green}">and research collaborations.</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">Expected response time: 24-48 hours</span>`);
        lines.push('');
        lines.push(...this.generateReportFooter());
        return lines;
    }

    generateSummaryAnalysis() {
        if (!this.data.config) return ['<div class="error">Summary data not available.</div>'];
        const lines = this.generateReportHeader('COMPREHENSIVE PROFESSIONAL SUMMARY');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ PROFESSIONAL PROFILE ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${green}">${this.data.config.name}</span>`);
        lines.push(`<span style="${gray}">${this.data.config.title}</span>`);
        lines.push('');
        lines.push(`<span style="${green}">${this.data.config.summary}</span>`);
        lines.push('');

        if (this.data.experience) {
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push(`<span style="${amber}">[ EXPERIENCE OVERVIEW ]</span>`);
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            lines.push(`<span style="${gray}">TOTAL_YEARS ..............</span> <span style="${amber}">${this.data.experience.totalYears}</span>`);
            lines.push(`<span style="${gray}">CURRENT_ROLE .............</span> <span style="${green}">${this.data.experience.positions[0].title}</span>`);
            lines.push(`<span style="${gray}">ORGANIZATION .............</span> <span style="${green}">${this.data.experience.positions[0].company}</span>`);
            lines.push('');
        }

        if (this.data.skills) {
            const topSkills = this.data.skills.categories
                .flatMap(cat => cat.items)
                .sort((a, b) => b.level - a.level)
                .slice(0, 5)
                .map(skill => skill.name)
                .join(', ');
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push(`<span style="${amber}">[ CORE COMPETENCIES ]</span>`);
            lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
            lines.push('');
            lines.push(`<span style="${green}">${topSkills}</span>`);
            lines.push('');
        }

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ KEY DIFFERENTIATORS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Cloud platform expertise + AI/ML systems knowledge</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">40%+ cost reduction track record via optimization</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">PhD research in ML Systems + production MLOps</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Built platforms serving 10M+ daily predictions</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Multi-cloud certified architect with K8s specialization</span>`);
        lines.push('');
        lines.push(...this.generateReportFooter());
        return lines;
    }

    generateUnknownQuery(query) {
        const lines = this.generateReportHeader('QUERY ERROR - UNKNOWN COMMAND');
        const cyan = 'color: var(--terminal-cyan)';
        const amber = 'color: var(--terminal-amber)';
        const green = 'color: var(--terminal-green)';
        const gray = 'color: var(--terminal-gray)';

        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ ERROR DETAILS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="color: #ff4444">QUERY NOT RECOGNIZED: "${query}"</span>`);
        lines.push('');
        lines.push(`<span style="${gray}">The submitted query could not be mapped to a known command.</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push(`<span style="${amber}">[ SUGGESTIONS ]</span>`);
        lines.push(`<span style="${cyan}">----------------------------------------------------------------</span>`);
        lines.push('');
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Type "help" to see available commands</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Try: skills | cloud | ai | devops | experience</span>`);
        lines.push(`<span style="${cyan}">►</span> <span style="${green}">Natural language variations supported</span>`);
        lines.push('');
        lines.push(...this.generateReportFooter());
        return lines;
    }

    async renderDeepDive() {
        const container = document.getElementById('deep-dive-content');
        if (!this.data.config) {
            container.innerHTML = '<div class="loading-line">[ LOADING COMPREHENSIVE DATA... ]</div>';
            return;
        }

        const sections = [];
        if (this.data.skills) sections.push(this.createDeepDiveSection('skills', 'TECHNICAL SKILLS', this.renderSkillsDeepDive()));
        if (this.data.experience) sections.push(this.createDeepDiveSection('experience', 'PROFESSIONAL EXPERIENCE', this.renderExperienceDeepDive()));
        if (this.data.projects) sections.push(this.createDeepDiveSection('projects', 'KEY PROJECTS', this.renderProjectsDeepDive()));
        if (this.data.education) sections.push(this.createDeepDiveSection('education', 'EDUCATION & CERTIFICATIONS', this.renderEducationDeepDive()));

        container.innerHTML = sections.join('');

        document.querySelectorAll('.deep-dive-section-header').forEach(header => {
            header.addEventListener('click', (e) => {
                e.currentTarget.closest('.deep-dive-section').classList.toggle('expanded');
            });
        });

        const firstSection = container.querySelector('.deep-dive-section');
        if (firstSection) firstSection.classList.add('expanded');
    }

    createDeepDiveSection(id, title, content) {
        return `
            <div class="deep-dive-section" id="section-${id}">
                <div class="deep-dive-section-header">
                    <span class="section-title">[ ${title} ]</span>
                    <span class="expand-icon">►</span>
                </div>
                <div class="deep-dive-section-content">
                    <div class="deep-dive-section-body">${content}</div>
                </div>
            </div>
        `;
    }

    renderSkillsDeepDive() {
        return this.data.skills.categories.map(category => `
            <div class="detail-item">
                <div class="detail-title">[ ${category.name.toUpperCase()} ]</div>
                <ul class="detail-list">
                    ${category.items.map(skill => `<li>${skill.name} - ${skill.level}/10 (${skill.years} years)</li>`).join('')}
                </ul>
            </div>
        `).join('');
    }

    renderExperienceDeepDive() {
        return this.data.experience.positions.map(position => `
            <div class="detail-item">
                <div class="detail-title">${position.title}</div>
                <div class="detail-meta">${position.company} | ${position.period} | ${position.location}</div>
                <div class="detail-description">${position.summary}</div>
                <div style="color: var(--terminal-amber); margin: 0.5rem 0;">KEY ACHIEVEMENTS:</div>
                <ul class="detail-list">
                    ${position.achievements.map(a => `<li>${a}</li>`).join('')}
                </ul>
                <div class="tags">${position.technologies.map(t => `<span class="tag">${t}</span>`).join('')}</div>
            </div>
        `).join('');
    }

    renderProjectsDeepDive() {
        return this.data.projects.items.map(project => `
            <div class="detail-item">
                <div class="detail-title">${project.name}</div>
                <div class="detail-description">${project.summary}</div>
                <div style="margin: 0.5rem 0;">
                    <span style="color: var(--terminal-amber);">IMPACT:</span> 
                    <span style="color: var(--terminal-green);">${project.impact}</span>
                </div>
                ${project.metrics?.length ? `<ul class="detail-list">${project.metrics.map(m => `<li>${m}</li>`).join('')}</ul>` : ''}
                <div class="tags">${project.technologies.map(t => `<span class="tag">${t}</span>`).join('')}</div>
            </div>
        `).join('');
    }

    renderEducationDeepDive() {
        let html = this.data.education.items.map(edu => `
            <div class="detail-item">
                <div class="detail-title">${edu.degree}</div>
                <div class="detail-meta">${edu.institution} | ${edu.period}</div>
                ${edu.gpa ? `<div style="color: var(--terminal-gray);">GPA: <span style="color: var(--terminal-amber);">${edu.gpa}</span></div>` : ''}
                ${edu.honors?.length ? `
                    <div style="color: var(--terminal-amber); margin: 0.5rem 0;">HONORS:</div>
                    <ul class="detail-list">${edu.honors.map(h => `<li>${h}</li>`).join('')}</ul>
                ` : ''}
            </div>
        `).join('');

        if (this.data.education.certifications?.length) {
            html += `
                <div class="detail-item">
                    <div class="detail-title">[ PROFESSIONAL CERTIFICATIONS ]</div>
                    <ul class="detail-list">
                        ${this.data.education.certifications.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        return html;
    }
}

document.addEventListener('DOMContentLoaded', () => new IntelligenceResumeSystem());
