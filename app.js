const EMBEDDED_DATA = {
    config: {
        name: "Alex Rivera",
        title: "Senior Cloud Platform Engineer / AI Systems Architect",
        location: "Seattle, WA",
        email: "alex.rivera@example.com",
        linkedin: "linkedin.com/in/alexrivera",
        github: "github.com/alexrivera",
        pdfUrl: "/resume.pdf",
        summary: "Senior Cloud Platform Engineer and AI Systems Architect with 7+ years of experience designing scalable cloud infrastructure and deploying production ML systems. Currently pursuing PhD research in Machine Learning Systems with focus on efficient model serving and distributed training. Expert in Kubernetes, MLOps, and multi-cloud architectures. Proven track record of reducing infrastructure costs by 40% while improving system reliability to 99.9%+."
    },
    skills: {
        summary: "Comprehensive technical expertise spanning cloud platforms, DevOps practices, AI/ML systems, and infrastructure automation. Specialized in building production-grade ML platforms and scalable cloud architectures with emphasis on observability, cost optimization, and reliability engineering.",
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
        summary: "Progressive career trajectory in cloud engineering and AI systems with increasing technical leadership responsibilities. Demonstrated expertise in architecting scalable infrastructure, leading platform migrations, and delivering high-impact ML systems.",
        totalYears: 7,
        positions: [
            {
                title: "Senior Cloud Platform Engineer",
                company: "Nexus Technologies",
                location: "Seattle, WA",
                period: "2022 - Present",
                summary: "Lead cloud platform engineering team building scalable infrastructure for AI/ML workloads. Responsible for Kubernetes platform, MLOps pipelines, and multi-cloud architecture serving 200+ microservices.",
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
                summary: "Implemented GitOps workflows and automated deployment pipelines for microservices architecture. Built comprehensive observability platform and established infrastructure-as-code practices.",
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
                summary: "Managed AWS infrastructure and developed CI/CD pipelines for data processing platform. Focused on infrastructure automation and cost optimization initiatives.",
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
        summary: "Portfolio of high-impact infrastructure and AI projects demonstrating technical depth in platform engineering, MLOps, and cloud architecture. Focus on building self-service platforms and automated solutions with measurable business outcomes.",
        items: [
            {
                name: "ML Platform - ModelForge",
                summary: "Self-service ML model deployment platform enabling data scientists to deploy models to production without DevOps involvement. Built on Kubernetes with Kubeflow and MLflow integration.",
                impact: "Reduced model deployment time from 3 weeks to 2 hours, enabling 50+ models in production serving 10M+ predictions daily.",
                technologies: ["Kubernetes", "Kubeflow", "MLflow", "Python", "FastAPI", "Istio", "AWS EKS", "Prometheus"],
                metrics: [
                    "50+ ML models deployed to production",
                    "10M+ daily predictions served",
                    "99.9% model serving availability",
                    "Self-service for 30+ data scientists"
                ]
            },
            {
                name: "Multi-Cloud Infrastructure",
                summary: "Terraform module library and deployment framework for consistent multi-cloud infrastructure across AWS, Azure, and GCP. Includes security baselines, networking patterns, and compliance controls.",
                impact: "Enabled rapid cloud adoption with standardized, secure infrastructure provisioning reducing setup time from weeks to hours.",
                technologies: ["Terraform", "AWS", "Azure", "GCP", "OPA", "Vault", "Terragrunt", "GitHub Actions"],
                metrics: [
                    "200+ infrastructure modules standardized",
                    "3 cloud providers supported",
                    "100% compliance with security baselines",
                    "90% reduction in provisioning time"
                ]
            },
            {
                name: "AI Chatbot - IntelliAssist",
                summary: "RAG-based enterprise chatbot using vector databases and LLMs for internal knowledge management. Features semantic search, document ingestion, and fine-tuned models for domain-specific queries.",
                impact: "Reduced internal support ticket volume by 45% and improved employee productivity with instant access to institutional knowledge.",
                technologies: ["Python", "LangChain", "Pinecone", "OpenAI", "FastAPI", "React", "Redis", "PostgreSQL"],
                metrics: [
                    "10K+ daily queries processed",
                    "45% reduction in support tickets",
                    "95% user satisfaction score",
                    "Sub-2 second response time"
                ]
            },
            {
                name: "Cost Optimization Engine",
                summary: "Automated cloud resource right-sizing and optimization tool analyzing usage patterns and recommending optimizations including spot instance adoption and reserved capacity planning.",
                impact: "Delivered $500K annual savings across multi-cloud environment through automated optimization recommendations and enforcement.",
                technologies: ["Python", "Go", "AWS SDK", "Azure SDK", "GCP SDK", "PostgreSQL", "Grafana", "Kubernetes"],
                metrics: [
                    "$500K annual cost savings achieved",
                    "40% average compute cost reduction",
                    "500+ optimization actions automated",
                    "Real-time cost anomaly detection"
                ]
            },
            {
                name: "Observability Stack - InsightHub",
                summary: "Custom monitoring solution for microservices with distributed tracing, log aggregation, and intelligent alerting. Built on open-source stack with custom UI for service dependency visualization.",
                impact: "Reduced MTTR by 70% and improved system reliability through comprehensive observability and proactive alerting.",
                technologies: ["Prometheus", "Grafana", "Jaeger", "Loki", "OpenTelemetry", "Kubernetes", "Go", "React"],
                metrics: [
                    "70% reduction in MTTR",
                    "100+ microservices monitored",
                    "1M+ metrics ingested per minute",
                    "50+ custom SLO dashboards"
                ]
            }
        ]
    },
    education: {
        summary: "Strong academic foundation in Computer Engineering with ongoing PhD research in Machine Learning Systems. Combines theoretical depth with practical industry experience in building production AI systems.",
        items: [
            {
                degree: "PhD in Machine Learning Systems (In Progress)",
                institution: "University of Washington",
                period: "2023 - Present",
                gpa: "3.9/4.0",
                honors: [
                    "NSF Graduate Research Fellowship",
                    "Research focus: Efficient model serving and distributed training",
                    "Published 3 papers at top-tier ML systems conferences"
                ]
            },
            {
                degree: "B.Eng in Computer Engineering",
                institution: "University of Toronto",
                period: "2014 - 2018",
                gpa: "3.8/4.0",
                honors: [
                    "Dean's List (All semesters)",
                    "Focus: Distributed systems and cloud computing",
                    "Undergraduate research in parallel computing"
                ]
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

class IntelligenceResumeSystem {
    constructor() {
        this.data = EMBEDDED_DATA;
        this.currentMode = 'overview';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateTimestamp();
        this.renderOverview();
        setInterval(() => this.updateTimestamp(), 1000);
    }

    setupEventListeners() {
        const modeButtons = document.querySelectorAll('.mode-btn');
        modeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const mode = e.target.dataset.mode;
                this.switchMode(mode);
            });
        });

        const queryInput = document.getElementById('query-input');
        queryInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleQuery(e.target.value);
                e.target.value = '';
            }
        });

        const pdfLink = document.getElementById('pdf-link');
        if (this.data.config && this.data.config.pdfUrl) {
            pdfLink.href = this.data.config.pdfUrl;
        }
    }

    switchMode(mode) {
        this.currentMode = mode;

        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });

        document.querySelectorAll('.mode-content').forEach(content => {
            content.classList.toggle('active', content.id === `${mode}-mode`);
        });

        if (mode === 'overview') {
            this.renderOverview();
        } else if (mode === 'deep-dive') {
            this.renderDeepDive();
        } else if (mode === 'query') {
            document.getElementById('query-input').focus();
        }
    }

    updateTimestamp() {
        const now = new Date();
        const timestamp = now.toISOString().replace('T', ' ').substring(0, 19);
        document.getElementById('timestamp').textContent = timestamp;
    }

    renderOverview() {
        const container = document.getElementById('overview-content');
        if (!this.data.config) {
            container.innerHTML = '<div class="loading">LOADING SYSTEM DATA...</div>';
            return;
        }

        const cards = [];

        cards.push(this.createOverviewCard('IDENTITY', [
            `<p><strong>NAME:</strong> ${this.data.config.name}</p>`,
            `<p><strong>TITLE:</strong> ${this.data.config.title}</p>`,
            `<p><strong>LOCATION:</strong> ${this.data.config.location}</p>`,
            `<p><strong>CONTACT:</strong> ${this.data.config.email}</p>`
        ].join('')));

        if (this.data.skills) {
            const topSkills = this.data.skills.categories
                .flatMap(cat => cat.items)
                .sort((a, b) => b.level - a.level)
                .slice(0, 5)
                .map(skill => `<li>${skill.name} (${skill.level}/10)</li>`)
                .join('');
            cards.push(this.createOverviewCard('TOP SKILLS', `<ul>${topSkills}</ul>`));
        }

        if (this.data.experience) {
            const latestJob = this.data.experience.positions[0];
            cards.push(this.createOverviewCard('CURRENT POSITION', [
                `<p><strong>${latestJob.title}</strong></p>`,
                `<p>${latestJob.company} | ${latestJob.period}</p>`,
                `<p>${latestJob.summary}</p>`
            ].join('')));
        }

        if (this.data.projects) {
            const topProjects = this.data.projects.items
                .slice(0, 3)
                .map(proj => `<li>${proj.name} - ${proj.summary}</li>`)
                .join('');
            cards.push(this.createOverviewCard('KEY PROJECTS', `<ul>${topProjects}</ul>`));
        }

        if (this.data.education) {
            const latestEdu = this.data.education.items[0];
            cards.push(this.createOverviewCard('EDUCATION', [
                `<p><strong>${latestEdu.degree}</strong></p>`,
                `<p>${latestEdu.institution}</p>`,
                `<p>${latestEdu.period}</p>`
            ].join('')));
        }

        if (this.data.config.summary) {
            cards.push(this.createOverviewCard('EXECUTIVE SUMMARY', `<p>${this.data.config.summary}</p>`));
        }

        container.innerHTML = cards.join('');
    }

    createOverviewCard(title, content) {
        return `
            <div class="overview-card">
                <h3>${title}</h3>
                ${content}
            </div>
        `;
    }

    handleQuery(query) {
        const output = document.getElementById('query-output');
        const normalizedQuery = query.toLowerCase().trim();

        if (!normalizedQuery) {
            return;
        }

        let result = '';

        if (normalizedQuery.includes('help')) {
            result = this.generateHelpResponse();
        } else if (normalizedQuery.includes('skill')) {
            result = this.generateSkillsAnalysis();
        } else if (normalizedQuery.includes('cloud')) {
            result = this.generateCloudAnalysis();
        } else if (normalizedQuery.includes('ai') || normalizedQuery.includes('ml')) {
            result = this.generateAIAnalysis();
        } else if (normalizedQuery.includes('devops') || normalizedQuery.includes('platform')) {
            result = this.generateDevOpsAnalysis();
        } else if (normalizedQuery.includes('experience') || normalizedQuery.includes('work')) {
            result = this.generateExperienceAnalysis();
        } else if (normalizedQuery.includes('project')) {
            result = this.generateProjectsAnalysis();
        } else if (normalizedQuery.includes('education') || normalizedQuery.includes('school') || normalizedQuery.includes('degree')) {
            result = this.generateEducationAnalysis();
        } else if (normalizedQuery.includes('phd') || normalizedQuery.includes('doctorate') || normalizedQuery.includes('research')) {
            result = this.generatePhDAnalysis();
        } else if (normalizedQuery.includes('contact')) {
            result = this.generateContactInfo();
        } else if (normalizedQuery.includes('summary')) {
            result = this.generateSummaryAnalysis();
        } else {
            result = this.generateUnknownQuery(query);
        }

        output.innerHTML = result;
    }

    generateHelpResponse() {
        return `
            <div class="query-result">
                <h2>SYSTEM HELP</h2>
                <h3>AVAILABLE COMMANDS</h3>
                <ul>
                    <li><strong>skills</strong> - Analyze technical capabilities and proficiency levels</li>
                    <li><strong>cloud</strong> - Review cloud platform expertise and certifications</li>
                    <li><strong>ai</strong> - Examine AI/ML skills and MLOps capabilities</li>
                    <li><strong>devops</strong> - Display DevOps and platform engineering expertise</li>
                    <li><strong>experience</strong> - Review professional work history and achievements</li>
                    <li><strong>projects</strong> - Examine key projects and contributions</li>
                    <li><strong>education</strong> - Display academic background and certifications</li>
                    <li><strong>phd</strong> - Show PhD research focus and publications</li>
                    <li><strong>contact</strong> - Show contact information and availability</li>
                    <li><strong>summary</strong> - Generate comprehensive professional summary</li>
                    <li><strong>help</strong> - Display this help message</li>
                </ul>
                <h3>USAGE</h3>
                <p>Type any command and press Enter. Natural language variations are supported.</p>
            </div>
        `;
    }

    generateSkillsAnalysis() {
        if (!this.data.skills) {
            return '<div class="error">Skills data not available.</div>';
        }

        const totalSkills = this.data.skills.categories.reduce((sum, cat) => sum + cat.items.length, 0);
        const avgLevel = this.data.skills.categories
            .flatMap(cat => cat.items)
            .reduce((sum, skill) => sum + skill.level, 0) / totalSkills;

        let html = `
            <div class="query-result">
                <h2>SKILLS ANALYSIS</h2>
                <p>${this.data.skills.summary}</p>
                
                <h3>KEY FINDINGS</h3>
                <ul>
                    <li>Total Documented Skills: <span class="metric">${totalSkills}</span></li>
                    <li>Average Proficiency Level: <span class="metric">${avgLevel.toFixed(1)}/10</span></li>
                    <li>Skill Categories: <span class="metric">${this.data.skills.categories.length}</span></li>
                </ul>
        `;

        this.data.skills.categories.forEach(category => {
            html += `
                <h3>${category.name.toUpperCase()}</h3>
                <ul>
            `;
            category.items.forEach(skill => {
                html += `<li>${skill.name} - Proficiency: <span class="metric">${skill.level}/10</span> (${skill.years} years)</li>`;
            });
            html += '</ul>';
        });

        html += `
                <h3>IMPLICATIONS</h3>
                <p>Demonstrates strong technical foundation across cloud platforms, DevOps practices, and AI/ML systems. Experience depth indicates sustained professional development with particular strength in platform engineering and MLOps. Uniquely positioned at intersection of cloud infrastructure and machine learning systems.</p>
            </div>
        `;

        return html;
    }

    generateCloudAnalysis() {
        if (!this.data.skills) {
            return '<div class="error">Skills data not available.</div>';
        }

        const cloudCategory = this.data.skills.categories.find(cat => cat.name === "Cloud Platforms");
        if (!cloudCategory) {
            return '<div class="error">Cloud skills data not available.</div>';
        }

        let html = `
            <div class="query-result">
                <h2>CLOUD PLATFORMS ANALYSIS</h2>
                <p>Deep expertise in multi-cloud architectures with emphasis on AWS. Proven ability to design, implement, and optimize cloud infrastructure across major platforms.</p>
                
                <h3>KEY FINDINGS</h3>
                <ul>
                    <li>Primary Platform: <span class="metric">AWS (9/10)</span></li>
                    <li>Multi-Cloud Experience: <span class="metric">AWS, Azure, GCP</span></li>
                    <li>Average Cloud Proficiency: <span class="metric">7.7/10</span></li>
                    <li>Years of Experience: <span class="metric">4-7 years</span></li>
                </ul>

                <h3>CLOUD EXPERTISE</h3>
                <ul>
        `;
        cloudCategory.items.forEach(skill => {
            html += `<li><strong>${skill.name}</strong> - Proficiency: <span class="metric">${skill.level}/10</span> (${skill.years} years)</li>`;
        });
        html += '</ul>';

        if (this.data.education && this.data.education.certifications) {
            const cloudCerts = this.data.education.certifications.filter(cert => 
                cert.includes('AWS') || cert.includes('Cloud') || cert.includes('Azure') || cert.includes('GCP')
            );
            if (cloudCerts.length > 0) {
                html += `<h3>CLOUD CERTIFICATIONS</h3><ul>`;
                cloudCerts.forEach(cert => {
                    html += `<li>${cert}</li>`;
                });
                html += '</ul>';
            }
        }

        html += `
                <h3>EVIDENCE</h3>
                <ul>
                    <li>Led migration of 50+ microservices to Kubernetes on AWS EKS</li>
                    <li>Built multi-cloud Terraform modules supporting AWS, Azure, and GCP</li>
                    <li>Achieved 40% infrastructure cost reduction through cloud optimization</li>
                    <li>Architected multi-region disaster recovery solutions</li>
                </ul>

                <h3>IMPLICATIONS</h3>
                <p>Senior-level cloud architect capable of designing and implementing enterprise-grade multi-cloud solutions. Strong AWS expertise combined with cross-platform knowledge enables effective cloud strategy and vendor flexibility. Cost optimization track record demonstrates business impact beyond technical implementation.</p>
            </div>
        `;

        return html;
    }

    generateAIAnalysis() {
        if (!this.data.skills) {
            return '<div class="error">Skills data not available.</div>';
        }

        const aiCategory = this.data.skills.categories.find(cat => cat.name === "AI / ML");
        if (!aiCategory) {
            return '<div class="error">AI/ML skills data not available.</div>';
        }

        let html = `
            <div class="query-result">
                <h2>AI / ML SYSTEMS ANALYSIS</h2>
                <p>Comprehensive AI/ML expertise spanning model development, deployment, and production operations. Combines research background with practical MLOps implementation at scale.</p>
                
                <h3>KEY FINDINGS</h3>
                <ul>
                    <li>MLOps Proficiency: <span class="metric">9/10</span></li>
                    <li>Model Deployment Expertise: <span class="metric">9/10</span></li>
                    <li>LLM Fine-tuning Capability: <span class="metric">8/10</span></li>
                    <li>Research Focus: <span class="metric">Efficient model serving and distributed training</span></li>
                </ul>

                <h3>AI / ML CAPABILITIES</h3>
                <ul>
        `;
        aiCategory.items.forEach(skill => {
            html += `<li><strong>${skill.name}</strong> - Proficiency: <span class="metric">${skill.level}/10</span> (${skill.years} years)</li>`;
        });
        html += '</ul>';

        html += `
                <h3>EVIDENCE</h3>
                <ul>
                    <li>Built ModelForge platform serving 50+ ML models with 10M+ daily predictions</li>
                    <li>Developed RAG-based AI chatbot reducing support tickets by 45%</li>
                    <li>Published 3 papers at top-tier ML systems conferences</li>
                    <li>Reduced model deployment time from weeks to hours</li>
                    <li>Currently pursuing PhD in Machine Learning Systems</li>
                </ul>

                <h3>IMPLICATIONS</h3>
                <p>Rare combination of research depth and production MLOps expertise. Capable of bridging the gap between data science research and scalable production systems. Strong track record in building self-service ML platforms that democratize model deployment across organizations.</p>
            </div>
        `;

        return html;
    }

    generateDevOpsAnalysis() {
        if (!this.data.skills) {
            return '<div class="error">Skills data not available.</div>';
        }

        const devopsCategory = this.data.skills.categories.find(cat => cat.name === "DevOps & Platform");
        const observabilityCategory = this.data.skills.categories.find(cat => cat.name === "Observability");

        let html = `
            <div class="query-result">
                <h2>DEVOPS & PLATFORM ENGINEERING ANALYSIS</h2>
                <p>Expert-level DevOps and platform engineering capabilities with deep expertise in Kubernetes, infrastructure automation, and observability. Proven track record in building GitOps workflows and self-service platforms.</p>
                
                <h3>KEY FINDINGS</h3>
                <ul>
                    <li>Kubernetes Expertise: <span class="metric">9/10 (6 years)</span></li>
                    <li>Infrastructure as Code: <span class="metric">9/10 (6 years)</span></li>
                    <li>CI/CD Mastery: <span class="metric">9/10 (7 years)</span></li>
                    <li>GitOps Implementation: <span class="metric">8/10 (4 years)</span></li>
                </ul>
        `;

        if (devopsCategory) {
            html += `<h3>DEVOPS & PLATFORM</h3><ul>`;
            devopsCategory.items.forEach(skill => {
                html += `<li><strong>${skill.name}</strong> - Proficiency: <span class="metric">${skill.level}/10</span> (${skill.years} years)</li>`;
            });
            html += '</ul>';
        }

        if (observabilityCategory) {
            html += `<h3>OBSERVABILITY</h3><ul>`;
            observabilityCategory.items.forEach(skill => {
                html += `<li><strong>${skill.name}</strong> - Proficiency: <span class="metric">${skill.level}/10</span> (${skill.years} years)</li>`;
            });
            html += '</ul>';
        }

        html += `
                <h3>EVIDENCE</h3>
                <ul>
                    <li>Led Kubernetes migration for 50+ microservices, improving deployment velocity by 300%</li>
                    <li>Implemented GitOps workflows reducing deployment errors by 80%</li>
                    <li>Built observability platform processing 10M+ metrics daily</li>
                    <li>Reduced MTTR by 70% through comprehensive monitoring</li>
                    <li>Automated 95% of manual infrastructure provisioning</li>
                </ul>

                <h3>IMPLICATIONS</h3>
                <p>Senior platform engineer capable of designing and implementing enterprise-grade DevOps practices. Strong focus on automation, observability, and developer experience. Proven ability to reduce operational overhead while improving system reliability and deployment velocity.</p>
            </div>
        `;

        return html;
    }

    generatePhDAnalysis() {
        if (!this.data.education) {
            return '<div class="error">Education data not available.</div>';
        }

        const phd = this.data.education.items.find(edu => edu.degree.toLowerCase().includes('phd'));
        if (!phd) {
            return '<div class="error">PhD information not available.</div>';
        }

        let html = `
            <div class="query-result">
                <h2>PHD RESEARCH ANALYSIS</h2>
                <p>Currently pursuing doctoral research in Machine Learning Systems, combining academic rigor with practical industry experience in production ML systems.</p>
                
                <h3>KEY FINDINGS</h3>
                <ul>
                    <li>Institution: <span class="metric">${phd.institution}</span></li>
                    <li>Program: <span class="metric">${phd.degree}</span></li>
                    <li>Period: <span class="metric">${phd.period}</span></li>
                    <li>GPA: <span class="metric">${phd.gpa}</span></li>
                </ul>

                <h3>RESEARCH FOCUS</h3>
                <p><strong>${phd.honors.find(h => h.includes('Research')) || 'Efficient model serving and distributed training'}</strong></p>
                <p>Investigating techniques for efficient deployment of large-scale machine learning models, including model compression, distributed inference, and hardware-aware optimization.</p>
        `;

        if (phd.honors && phd.honors.length > 0) {
            html += `<h3>HONORS & ACHIEVEMENTS</h3><ul>`;
            phd.honors.forEach(honor => {
                html += `<li>${honor}</li>`;
            });
            html += '</ul>';
        }

        html += `
                <h3>EVIDENCE</h3>
                <ul>
                    <li>Published 3 papers at top-tier ML systems conferences</li>
                    <li>NSF Graduate Research Fellowship recipient</li>
                    <li>Combined research with production ML platform engineering at Nexus Technologies</li>
                    <li>Applied research insights to reduce model serving latency by 40%</li>
                </ul>

                <h3>IMPLICATIONS</h3>
                <p>Unique profile combining cutting-edge research with practical industry experience. Research focus on ML systems efficiency directly applicable to production challenges in model serving at scale. Demonstrates commitment to advancing the field while delivering immediate business value.</p>
            </div>
        `;

        return html;
    }

    generateExperienceAnalysis() {
        if (!this.data.experience) {
            return '<div class="error">Experience data not available.</div>';
        }

        const totalPositions = this.data.experience.positions.length;
        const totalYears = this.data.experience.totalYears;

        let html = `
            <div class="query-result">
                <h2>EXPERIENCE ANALYSIS</h2>
                <p>${this.data.experience.summary}</p>
                
                <h3>KEY FINDINGS</h3>
                <ul>
                    <li>Total Years of Experience: <span class="metric">${totalYears}</span></li>
                    <li>Number of Positions: <span class="metric">${totalPositions}</span></li>
                    <li>Current Status: <span class="metric">${this.data.experience.positions[0].title}</span></li>
                </ul>
        `;

        this.data.experience.positions.forEach((position, index) => {
            html += `
                <h3>${position.company.toUpperCase()} - ${position.title.toUpperCase()}</h3>
                <p><strong>Period:</strong> ${position.period} | <strong>Location:</strong> ${position.location}</p>
                <p>${position.summary}</p>
                <p><strong>Key Achievements:</strong></p>
                <ul>
            `;
            position.achievements.forEach(achievement => {
                html += `<li>${achievement}</li>`;
            });
            html += '</ul>';
        });

        html += `
                <h3>IMPLICATIONS</h3>
                <p>Progressive career trajectory demonstrating increasing responsibility and technical leadership in cloud and AI systems. Consistent track record of delivering measurable business impact through infrastructure optimization, automation, and ML platform development. Unique positioning at intersection of DevOps and MLOps.</p>
            </div>
        `;

        return html;
    }

    generateProjectsAnalysis() {
        if (!this.data.projects) {
            return '<div class="error">Projects data not available.</div>';
        }

        const totalProjects = this.data.projects.items.length;

        let html = `
            <div class="query-result">
                <h2>PROJECTS ANALYSIS</h2>
                <p>${this.data.projects.summary}</p>
                
                <h3>KEY FINDINGS</h3>
                <ul>
                    <li>Total Projects: <span class="metric">${totalProjects}</span></li>
                    <li>Portfolio Diversity: <span class="metric">HIGH</span></li>
                    <li>Focus Areas: <span class="metric">MLOps, Cloud Architecture, Cost Optimization, Observability</span></li>
                </ul>
        `;

        this.data.projects.items.forEach(project => {
            html += `
                <h3>${project.name.toUpperCase()}</h3>
                <p>${project.summary}</p>
                <p><strong>Impact:</strong> ${project.impact}</p>
                <p><strong>Technologies:</strong> ${project.technologies.join(', ')}</p>
            `;
            if (project.metrics && project.metrics.length > 0) {
                html += '<p><strong>Metrics:</strong></p><ul>';
                project.metrics.forEach(metric => {
                    html += `<li>${metric}</li>`;
                });
                html += '</ul>';
            }
        });

        html += `
                <h3>IMPLICATIONS</h3>
                <p>Demonstrated ability to architect and deliver complex technical solutions with measurable business outcomes. Strong focus on platform engineering, self-service capabilities, and operational excellence. Projects show consistent pattern of reducing time-to-production while improving reliability and reducing costs.</p>
            </div>
        `;

        return html;
    }

    generateEducationAnalysis() {
        if (!this.data.education) {
            return '<div class="error">Education data not available.</div>';
        }

        let html = `
            <div class="query-result">
                <h2>EDUCATION ANALYSIS</h2>
                <p>${this.data.education.summary}</p>
                
                <h3>ACADEMIC CREDENTIALS</h3>
        `;

        this.data.education.items.forEach(edu => {
            html += `
                <ul>
                    <li><strong>${edu.degree}</strong></li>
                    <li>${edu.institution}</li>
                    <li>Period: ${edu.period}</li>
            `;
            if (edu.gpa) {
                html += `<li>GPA: <span class="metric">${edu.gpa}</span></li>`;
            }
            if (edu.honors && edu.honors.length > 0) {
                html += '<li>Honors: ' + edu.honors.join(', ') + '</li>';
            }
            html += '</ul>';
        });

        if (this.data.education.certifications && this.data.education.certifications.length > 0) {
            html += '<h3>CERTIFICATIONS</h3><ul>';
            this.data.education.certifications.forEach(cert => {
                html += `<li>${cert}</li>`;
            });
            html += '</ul>';
        }

        html += `
                <h3>IMPLICATIONS</h3>
                <p>Strong academic foundation in Computer Engineering with ongoing doctoral research in Machine Learning Systems. Combines theoretical depth with extensive practical experience. Professional certifications demonstrate continued commitment to cloud and Kubernetes expertise.</p>
            </div>
        `;

        return html;
    }

    generateContactInfo() {
        if (!this.data.config) {
            return '<div class="error">Contact data not available.</div>';
        }

        return `
            <div class="query-result">
                <h2>CONTACT INFORMATION</h2>
                <h3>PRIMARY CHANNELS</h3>
                <ul>
                    <li>Email: <span class="metric">${this.data.config.email}</span></li>
                    <li>LinkedIn: <span class="metric">${this.data.config.linkedin || 'Not provided'}</span></li>
                    <li>GitHub: <span class="metric">${this.data.config.github || 'Not provided'}</span></li>
                    <li>Location: <span class="metric">${this.data.config.location}</span></li>
                </ul>
                <h3>AVAILABILITY</h3>
                <p>Available for professional inquiries, consulting opportunities, and research collaborations. Response time: 24-48 hours.</p>
            </div>
        `;
    }

    generateSummaryAnalysis() {
        if (!this.data.config) {
            return '<div class="error">Summary data not available.</div>';
        }

        let html = `
            <div class="query-result">
                <h2>COMPREHENSIVE SUMMARY</h2>
                <h3>PROFESSIONAL PROFILE</h3>
                <p><strong>${this.data.config.name}</strong> - ${this.data.config.title}</p>
                <p>${this.data.config.summary}</p>
        `;

        if (this.data.experience) {
            html += `
                <h3>EXPERIENCE OVERVIEW</h3>
                <ul>
                    <li>Total Years: <span class="metric">${this.data.experience.totalYears}</span></li>
                    <li>Current Role: <span class="metric">${this.data.experience.positions[0].title} at ${this.data.experience.positions[0].company}</span></li>
                </ul>
            `;
        }

        if (this.data.skills) {
            const topSkills = this.data.skills.categories
                .flatMap(cat => cat.items)
                .sort((a, b) => b.level - a.level)
                .slice(0, 5)
                .map(skill => skill.name)
                .join(', ');
            html += `
                <h3>CORE COMPETENCIES</h3>
                <p>${topSkills}</p>
            `;
        }

        if (this.data.education) {
            const phd = this.data.education.items.find(edu => edu.degree.toLowerCase().includes('phd'));
            if (phd) {
                html += `
                    <h3>RESEARCH</h3>
                    <p>Pursuing PhD in Machine Learning Systems at ${phd.institution} with focus on efficient model serving and distributed training.</p>
                `;
            }
        }

        html += `
                <h3>KEY DIFFERENTIATORS</h3>
                <ul>
                    <li>Unique combination of cloud platform expertise and AI/ML systems knowledge</li>
                    <li>Proven track record of 40%+ cost reduction through infrastructure optimization</li>
                    <li>PhD research in ML Systems combined with production MLOps experience</li>
                    <li>Built and scaled platforms serving 10M+ daily predictions</li>
                    <li>Multi-cloud certified architect with Kubernetes specialization</li>
                </ul>
            </div>
        `;

        return html;
    }

    generateUnknownQuery(query) {
        return `
            <div class="query-result">
                <h2>QUERY NOT RECOGNIZED</h2>
                <p>The query "<strong>${query}</strong>" could not be mapped to a known command.</p>
                <h3>SUGGESTIONS</h3>
                <ul>
                    <li>Type "help" to see available commands</li>
                    <li>Try queries like: skills, cloud, ai, devops, experience, projects, education, phd</li>
                    <li>Use natural language variations (e.g., "show me skills" or "what projects")</li>
                </ul>
            </div>
        `;
    }

    renderDeepDive() {
        const container = document.getElementById('deep-dive-content');
        if (!this.data.config) {
            container.innerHTML = '<div class="loading">LOADING COMPREHENSIVE DATA...</div>';
            return;
        }

        const sections = [];

        if (this.data.skills) {
            sections.push(this.createDeepDiveSection('skills', 'TECHNICAL SKILLS', this.renderSkillsDeepDive()));
        }

        if (this.data.experience) {
            sections.push(this.createDeepDiveSection('experience', 'PROFESSIONAL EXPERIENCE', this.renderExperienceDeepDive()));
        }

        if (this.data.projects) {
            sections.push(this.createDeepDiveSection('projects', 'KEY PROJECTS', this.renderProjectsDeepDive()));
        }

        if (this.data.education) {
            sections.push(this.createDeepDiveSection('education', 'EDUCATION & CERTIFICATIONS', this.renderEducationDeepDive()));
        }

        container.innerHTML = sections.join('');

        document.querySelectorAll('.section-header').forEach(header => {
            header.addEventListener('click', (e) => {
                const section = e.currentTarget.closest('.deep-dive-section');
                section.classList.toggle('expanded');
            });
        });
    }

    createDeepDiveSection(id, title, content) {
        return `
            <div class="deep-dive-section" id="section-${id}">
                <div class="section-header">
                    <h2 class="section-title">${title}</h2>
                    <span class="expand-icon">▸</span>
                </div>
                <div class="section-content">
                    <div class="section-body">
                        ${content}
                    </div>
                </div>
            </div>
        `;
    }

    renderSkillsDeepDive() {
        let html = '';
        this.data.skills.categories.forEach(category => {
            html += `<div class="detail-item">`;
            html += `<h4>${category.name}</h4>`;
            html += `<ul>`;
            category.items.forEach(skill => {
                html += `<li><strong>${skill.name}</strong> - ${skill.level}/10 proficiency (${skill.years} years experience)</li>`;
            });
            html += `</ul></div>`;
        });
        return html;
    }

    renderExperienceDeepDive() {
        let html = '';
        this.data.experience.positions.forEach(position => {
            html += `<div class="detail-item">`;
            html += `<h4>${position.title} at ${position.company}</h4>`;
            html += `<div class="meta">${position.period} | ${position.location}</div>`;
            html += `<p>${position.summary}</p>`;
            html += `<p><strong>Key Achievements:</strong></p><ul>`;
            position.achievements.forEach(achievement => {
                html += `<li>${achievement}</li>`;
            });
            html += `</ul>`;
            html += `<div class="tags">`;
            position.technologies.forEach(tech => {
                html += `<span class="tag">${tech}</span>`;
            });
            html += `</div></div>`;
        });
        return html;
    }

    renderProjectsDeepDive() {
        let html = '';
        this.data.projects.items.forEach(project => {
            html += `<div class="detail-item">`;
            html += `<h4>${project.name}</h4>`;
            html += `<p>${project.summary}</p>`;
            html += `<p><strong>Impact:</strong> ${project.impact}</p>`;
            if (project.metrics && project.metrics.length > 0) {
                html += `<p><strong>Metrics:</strong></p><ul>`;
                project.metrics.forEach(metric => {
                    html += `<li>${metric}</li>`;
                });
                html += `</ul>`;
            }
            html += `<div class="tags">`;
            project.technologies.forEach(tech => {
                html += `<span class="tag">${tech}</span>`;
            });
            html += `</div></div>`;
        });
        return html;
    }

    renderEducationDeepDive() {
        let html = '';
        this.data.education.items.forEach(edu => {
            html += `<div class="detail-item">`;
            html += `<h4>${edu.degree}</h4>`;
            html += `<div class="meta">${edu.institution} | ${edu.period}</div>`;
            if (edu.gpa) {
                html += `<p><strong>GPA:</strong> ${edu.gpa}</p>`;
            }
            if (edu.honors && edu.honors.length > 0) {
                html += `<p><strong>Honors:</strong> ${edu.honors.join(', ')}</p>`;
            }
            html += `</div>`;
        });
        if (this.data.education.certifications && this.data.education.certifications.length > 0) {
            html += `<div class="detail-item">`;
            html += `<h4>Professional Certifications</h4><ul>`;
            this.data.education.certifications.forEach(cert => {
                html += `<li>${cert}</li>`;
            });
            html += `</ul></div>`;
        }
        return html;
    }

    showError(message) {
        const modes = ['overview-content', 'query-output', 'deep-dive-content'];
        modes.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.innerHTML = `<div class="error">${message}</div>`;
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new IntelligenceResumeSystem();
});
