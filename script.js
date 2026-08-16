// =============================================
// 1. DATA
// =============================================
const projectsData = [{
    id: 1,
    title: 'Luxury Brand Identity',
    description: 'Complete brand identity for a premium fashion label.',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop&crop=center',
    category: 'Branding',
    client: 'Elyse Fashion'
}, {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'Full-scale e-commerce website with seamless checkout.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=center',
    category: 'Web Design',
    client: 'UrbanMarket'
}, {
    id: 3,
    title: 'Social Media Campaign',
    description: 'Viral social media strategy that increased engagement by 300%.',
    image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&h=400&fit=crop&crop=center',
    category: 'Marketing',
    client: 'FitLife Brand'
}, {
    id: 4,
    title: 'Mobile App UI/UX',
    description: 'User-centered design for a health and wellness app.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&crop=center',
    category: 'UI/UX',
    client: 'HealthTrack'
}, {
    id: 5,
    title: 'Content Strategy',
    description: 'Comprehensive content strategy for a B2B tech company.',
    image: 'https://images.unsplash.com/photo-1432889821006-c6c8d8e64b9e?w=600&h=400&fit=crop&crop=center',
    category: 'Content',
    client: 'TechNova'
}, {
    id: 6,
    title: 'Brand Campaign Launch',
    description: 'Full campaign strategy and execution for a new product launch.',
    image: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=600&h=400&fit=crop&crop=center',
    category: 'Strategy',
    client: 'Innovate Inc'
}];

const teamData = [{
    id: 1,
    name: 'Alex Rivera',
    role: 'Creative Director',
    bio: '10+ years of experience leading creative teams.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=center'
}, {
    id: 2,
    name: 'Morgan Chen',
    role: 'Lead Designer',
    bio: 'Passionate about creating beautiful, functional designs.',
    image: 'https://images.unsplash.com/photo-1494790108372-be9c29b29330?w=300&h=300&fit=crop&crop=center'
}, {
    id: 3,
    name: 'Taylor Kim',
    role: 'Senior Developer',
    bio: 'Building robust, scalable web applications with love.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=center'
}, {
    id: 4,
    name: 'Jordan Smith',
    role: 'Marketing Strategist',
    bio: 'Data-driven strategies that deliver measurable results.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=center'
}];

const testimonialsData = [{
    id: 1,
    name: 'Sarah Johnson',
    company: 'Elyse Fashion',
    text: 'NeonForge completely transformed our brand. Their creativity and attention to detail is unmatched.',
    image: 'https://images.unsplash.com/photo-1494790108372-be9c29b29330?w=100&h=100&fit=crop&crop=center',
    rating: 5
}, {
    id: 2,
    name: 'Michael Torres',
    company: 'UrbanMarket',
    text: 'Working with NeonForge was a game-changer for our business. They delivered beyond our expectations.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=center',
    rating: 5
}, {
    id: 3,
    name: 'Emily Davis',
    company: 'FitLife Brand',
    text: 'The team at NeonForge is incredibly talented. They understood our vision and brought it to life.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=center',
    rating: 5
}];

// =============================================
// 2. RENDER WORK
// =============================================
function renderWork() {
    const grid = document.getElementById('workGrid');
    grid.innerHTML = '';
    projectsData.forEach(project => {
        const div = document.createElement('div');
        div.className = 'work-card';
        div.innerHTML = `
                    <img src="${project.image}" alt="${project.title}" loading="lazy" />
                    <div class="work-info">
                        <span class="category">${project.category}</span>
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        <span class="client-tag">✦ ${project.client}</span>
                    </div>
                `;
        grid.appendChild(div);
    });
}

// =============================================
// 3. RENDER TEAM
// =============================================
function renderTeam() {
    const grid = document.getElementById('teamGrid');
    grid.innerHTML = '';
    teamData.forEach(member => {
        const div = document.createElement('div');
        div.className = 'team-card';
        div.innerHTML = `
                    <img src="${member.image}" alt="${member.name}" loading="lazy" />
                    <h3>${member.name}</h3>
                    <div class="role">${member.role}</div>
                    <p>${member.bio}</p>
                `;
        grid.appendChild(div);
    });
}

// =============================================
// 4. RENDER TESTIMONIALS
// =============================================
function renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    grid.innerHTML = '';
    testimonialsData.forEach(t => {
        const div = document.createElement('div');
        div.className = 'testimonial-card';
        div.innerHTML = `
                    <div class="stars">${'⭐'.repeat(t.rating)}</div>
                    <p>"${t.text}"</p>
                    <div class="client">
                        <img src="${t.image}" alt="${t.name}" />
                        <div>
                            <div class="name">${t.name}</div>
                            <div class="company">${t.company}</div>
                        </div>
                    </div>
                `;
        grid.appendChild(div);
    });
}

// =============================================
// 5. ANIMATED COUNTERS
// =============================================
function animateCounters() {
    const counters = [
        { element: document.getElementById('counter1'), target: 120, suffix: '+' },
        { element: document.getElementById('counter2'), target: 85, suffix: '+' },
        { element: document.getElementById('counter3'), target: 15, suffix: '+' }
    ];

    counters.forEach(counter => {
        if (!counter.element) return;
        let current = 0;
        const increment = Math.ceil(counter.target / 60);
        const interval = setInterval(() => {
            current += increment;
            if (current >= counter.target) {
                current = counter.target;
                clearInterval(interval);
            }
            counter.element.textContent = current + counter.suffix;
        }, 30);
    });
}

// =============================================
// 6. CONTACT FORM
// =============================================
function submitContact(e) {
    e.preventDefault();
    
    const form = e.target;
    const inquiry = {
        id: Date.now(),
        name: form.querySelector('input[type="text"]').value,
        email: form.querySelector('input[type="email"]').value,
        phone: form.querySelector('input[type="tel"]').value,
        service: form.querySelector('select').value,
        message: form.querySelector('textarea').value,
        status: 'new',
        date: new Date().toLocaleString()
    };

    // Save to localStorage for admin
    const inquiries = JSON.parse(localStorage.getItem('agencyInquiries') || '[]');
    inquiries.push(inquiry);
    localStorage.setItem('agencyInquiries', JSON.stringify(inquiries));

    alert('✅ Message sent!\n\nWe\'ll get back to you within 24 hours.');
    form.reset();
}

// =============================================
// 7. OPEN CONTACT (from hero button)
// =============================================
function openContact() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// =============================================
// 8. MOBILE MENU
// =============================================
function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('open');
}

// =============================================
// 9. KEYBOARD SHORTCUTS
// =============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.getElementById('navLinks').classList.remove('open');
    }
});

// =============================================
// 10. INIT
// =============================================
renderWork();
renderTeam();
renderTestimonials();

// Animate counters when they come into view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.disconnect();
        }
    });
});

const statsSection = document.querySelector('.stats');
if (statsSection) {
    observer.observe(statsSection);
}

console.log('✦ NeonForge is ready!');
console.log('📋 Admin: Open admin.html to manage projects, team, and inquiries.');