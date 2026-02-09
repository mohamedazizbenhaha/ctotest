class IntelligenceResumeSystem {
    constructor() {
        this.data = {
            config: null,
            skills: null,
            experience: null,
            projects: null,
            education: null
        };
        this.currentMode = 'overview';
        this.init();
    }

    async init() {
        await this.loadAllData();
        this.setupEventListeners();
        this.updateTimestamp();
        this.renderOverview();
        setInterval(() => this.updateTimestamp(), 1000);
    }

    async loadAllData() {
        try {
            const configResponse = await fetch('config.json');
            this.data.config = await configResponse.json();

            const skillsResponse = await fetch('data/skills/skills.json');
            this.data.skills = await skillsResponse.json();

            const experienceResponse = await fetch('data/experience/experience.json');
            this.data.experience = await experienceResponse.json();

            const projectsResponse = await fetch('data/projects/projects.json');
            this.data.projects = await projectsResponse.json();

            const educationResponse = await fetch('data/education/education.json');
            this.data.education = await educationResponse.json();

        } catch (error) {
            console.error('Error loading data:', error);
            this.showError('Failed to load system data. Please check console for details.');
        }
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
        } else if (normalizedQuery.includes('experience') || normalizedQuery.includes('work')) {
            result = this.generateExperienceAnalysis();
        } else if (normalizedQuery.includes('project')) {
            result = this.generateProjectsAnalysis();
        } else if (normalizedQuery.includes('education') || normalizedQuery.includes('school') || normalizedQuery.includes('degree')) {
            result = this.generateEducationAnalysis();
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
                    <li><strong>experience</strong> - Review professional work history and achievements</li>
                    <li><strong>projects</strong> - Examine key projects and contributions</li>
                    <li><strong>education</strong> - Display academic background and certifications</li>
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
                <p>Demonstrates strong technical foundation across multiple domains with advanced proficiency in core technologies. Experience depth indicates sustained professional development and adaptability.</p>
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
                <p>Progressive career trajectory demonstrating increasing responsibility and technical leadership. Consistent track record of delivering measurable business impact through technology solutions.</p>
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
                <p>Demonstrated ability to architect and deliver complex technical solutions with measurable business outcomes. Strong focus on scalability, performance, and user experience.</p>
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
                <p>Strong academic foundation complemented by continuous professional development. Educational background supports technical depth and analytical capabilities.</p>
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
                <p>Available for professional inquiries. Response time: 24-48 hours.</p>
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

        html += `
                <h3>KEY DIFFERENTIATORS</h3>
                <ul>
                    <li>Proven track record of delivering scalable technical solutions</li>
                    <li>Strong leadership and cross-functional collaboration skills</li>
                    <li>Continuous learning and adaptation to emerging technologies</li>
                    <li>Focus on measurable business outcomes and user impact</li>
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
                    <li>Try queries like: skills, experience, projects, education</li>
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
