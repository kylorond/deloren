document.addEventListener('alpine:init', () => {
            Alpine.data('app', () => ({
                sidebarOpen: window.innerWidth > 1024,
                activeView: null,
                showModal: false,
                isEditing: false,
                editingId: null,
                showDeleteConfirm: false,
                itemToDelete: null,
                toast: { show: false, message: '', type: 'success' },
                form: {},
                onlineUsers: 15,
                searchQuery: '',
                charts: {},
                currentDate: '',
                recentActivities: [],
                data: {
                    hero: [{ id: 1, title: 'Lorem Ipsum Dolor Sit Amet', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop', status: 'Published', date: '2025-09-15' }],
                    partners: [{ id: 1, title: 'Partner A', image: 'https://placehold.co/160x80/f8fafc/a8a29e?text=Partner+A', status: 'Published', date: '2025-09-15' }],
                    about: [{ id: 1, title: 'Tentang Dummy Corp', description: 'Deskripsi lengkap tentang perusahaan ada di sini.', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop', status: 'Published', date: '2025-09-15' }],
                    vision: [{ id: 1, title: 'Visi Kami', description: 'Menjadi pemimpin industri global.', status: 'Published', date: '2025-09-15' }, { id: 2, title: 'Misi Kami', description: 'Memberikan solusi inovatif dan berkualitas.', status: 'Published', date: '2025-09-15' }],
                    advantages: [{ id: 1, title: 'Inovasi Terdepan', description: 'Selalu menggunakan teknologi terbaru.', status: 'Published', date: '2025-09-15' }],
                    legality: [{ id: 1, title: 'Legalitas Perusahaan', description: 'PT. Lorem Ipsum - NPWP: 1212121212121.', status: 'Published', date: '2025-09-15' }],
                    services: [{ id: 1, title: 'Layanan 1', description: 'Deskripsi untuk layanan 1.', status: 'Published', date: '2025-09-15' }],
                    news: [{ id: 1, title: '5 Trend Teknologi 2025', description: 'AI akan mendominasi...', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop', status: 'Published', date: '2025-09-17' }],
                    testimonials: [{ id: 1, title: 'Sangat Memuaskan!', author: 'John Doe', description: 'Layanan dari Dummy Corp luar biasa!', status: 'Published', date: '2025-09-16' }],
                    portfolio: [{ id: 1, title: 'Proyek E-commerce', description: 'Platform e-commerce untuk klien fashion.', image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop', status: 'Published', date: '2025-09-10' }, { id: 2, title: 'Sistem Manajemen', description: 'Aplikasi internal untuk manajemen.', image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop', status: 'Published', date: '2025-09-12' }, { id: 3, title: 'Website Portofolio', description: 'Website untuk seniman.', image: 'https://plus.unsplash.com/premium_photo-1728412897237-be767d8f1a44?q=80&w=1191&auto=format&fit=crop', status: 'Published', date: '2025-09-14' }],
                    contact: [{ id: 1, title: 'Info Utama', description: 'Jl. Lorem Ipsum, (021) 123-4567, lorem@ipsum.com', status: 'Published', date: '2025-09-01' }]
                },
                init() {
                    AOS.init({ duration: 600, once: true, delay: 100 });
                    this.setCurrentDate();
                    this.loadInitialActivities();
                    this.updateOnlineUsers();

                    this.$watch('activeView', (value) => {
                        this.handleViewChange(value);
                    });

                    this.setView('dashboard');
                },
                get filteredData() {
                    if (!this.searchQuery) {
                        return this.getActiveData();
                    }
                    return this.getActiveData().filter(item => {
                        const searchTerm = this.searchQuery.toLowerCase();
                        const titleMatch = item.title && item.title.toLowerCase().includes(searchTerm);
                        const authorMatch = item.author && item.author.toLowerCase().includes(searchTerm);
                        const descriptionMatch = item.description && item.description.toLowerCase().includes(searchTerm);
                        return titleMatch || authorMatch || descriptionMatch;
                    });
                },
                handleViewChange(view) {
                    this.destroyCharts();
                    this.searchQuery = '';
                    this.$nextTick(() => {
                        AOS.refreshHard();
                        if (view === 'dashboard') {
                            this.renderDashboard();
                        }
                    });
                },
                renderDashboard() {
                    setTimeout(() => {
                        this.initCharts();
                    }, 50);
                },
                updateOnlineUsers() {
                    setInterval(() => {
                        const change = Math.floor(Math.random() * 3) - 1;
                        this.onlineUsers = Math.max(10, this.onlineUsers + change);
                    }, 3000);
                },
                loadInitialActivities() {
                    this.recentActivities = [
                        { id: 1, message: "Berita <strong>'Teknologi AI'</strong> baru ditambahkan.", time: '10 menit lalu', icon: 'fa-plus', color: 'bg-green-100 text-green-600' },
                        { id: 2, message: "Layanan <strong>'Konsultasi'</strong> diperbarui.", time: '1 jam lalu', icon: 'fa-pencil-alt', color: 'bg-blue-100 text-blue-600' },
                        { id: 3, message: "User baru <strong>'John Doe'</strong> terdaftar.", time: '3 jam lalu', icon: 'fa-user-plus', color: 'bg-yellow-100 text-yellow-600' },
                        { id: 4, message: "Portfolio <strong>'Proyek Lama'</strong> dihapus.", time: 'Kemarin', icon: 'fa-trash', color: 'bg-red-100 text-red-600' }
                    ];
                },
                addActivity(message, icon, color) {
                    if (this.recentActivities.length > 0 && this.recentActivities[0].message === message) {
                        return;
                    }
                    this.recentActivities.unshift({ id: Date.now(), message, time: 'Baru saja', icon, color });
                    if (this.recentActivities.length > 4) this.recentActivities.pop();
                },
                setCurrentDate() {
                    const today = new Date();
                    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                    this.currentDate = today.toLocaleDateString('id-ID', options);
                },
                setView(view) {
                    this.activeView = view;
                     if (window.innerWidth < 1024) {
                        this.sidebarOpen = false;
                    }
                },
                getActiveData() { return this.data[this.activeView] || []; },
                formatTitle(view) { const titles = { hero: 'Hero Section', partners: 'Partner', about: 'Tentang Kami', vision: 'Visi & Misi', advantages: 'Keunggulan', legality: 'Legalitas', services: 'Layanan', news: 'Berita', testimonials: 'Testimoni', portfolio: 'Portfolio', contact: 'Info Kontak' }; return titles[view] || view; },
                hasImage(view) { return ['hero', 'partners', 'news', 'portfolio', 'about', 'testimonials'].includes(view); },
                hasDescription(view) { return !['partners'].includes(view); },
                resetForm() { this.form = { id: null, title: '', description: '', author: '', image: null, imagePreview: null, status: 'Published' }; },
                openModal(item = null) {
                    this.resetForm(); if (item) { this.isEditing = true; this.editingId = item.id; this.form = { ...item, imagePreview: item.image || null }; } else { this.isEditing = false; this.editingId = null; } this.showModal = true;
                },
                saveItem() {
                    if (!this.form.title) { this.showToastMessage('Judul tidak boleh kosong.', 'error'); return; }
                    const collection = this.data[this.activeView];
                    if (this.isEditing) {
                        const index = collection.findIndex(i => i.id === this.editingId);
                        if (index !== -1) collection[index] = { ...this.form, image: this.form.imagePreview };
                        this.addActivity(`Konten <strong>'${this.form.title}'</strong> diperbarui.`, 'fa-pencil-alt', 'bg-blue-100 text-blue-600');
                    } else {
                        const newId = collection.length > 0 ? Math.max(...collection.map(i => i.id)) + 1 : 1;
                        collection.push({ ...this.form, id: newId, image: this.form.imagePreview, date: new Date().toISOString().slice(0, 10) });
                        this.addActivity(`Konten <strong>'${this.form.title}'</strong> ditambahkan.`, 'fa-plus', 'bg-green-100 text-green-600');
                    }
                    this.showModal = false; this.showToastMessage(`Data berhasil ${this.isEditing ? 'diperbarui' : 'disimpan'}!`, 'success');
                },
                confirmDelete(item) { this.itemToDelete = item; this.showDeleteConfirm = true; },
                deleteItem() {
                    const collection = this.data[this.activeView];
                    this.data[this.activeView] = collection.filter(i => i.id !== this.itemToDelete.id);
                    this.addActivity(`Konten <strong>'${this.itemToDelete.title}'</strong> dihapus.`, 'fa-trash', 'bg-red-100 text-red-600');
                    this.showDeleteConfirm = false; this.itemToDelete = null; this.showToastMessage('Item berhasil dihapus.', 'success');
                },
                handleFileUpload(event) { const file = event.target.files[0]; if (file) { this.form.image = file; this.form.imagePreview = URL.createObjectURL(file); } },
                showToastMessage(message, type = 'success') { this.toast = { show: true, message, type }; setTimeout(() => { this.toast.show = false; }, 3000); },
                destroyCharts() {
                    Object.values(this.charts).forEach(chart => { if (chart) chart.destroy(); });
                    this.charts = {};
                },
                formatRupiah(number) {
                    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
                },
                initCharts() {
                    this.destroyCharts();

                    const visitChartCtx = document.getElementById('visitChart')?.getContext('2d');
                    if (visitChartCtx) {
                        const gradient = visitChartCtx.createLinearGradient(0, 0, 0, 320);
                        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
                        gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');

                        this.charts.visits = new Chart(visitChartCtx, {
                            type: 'line',
                            data: {
                                labels: Array.from({length: 30}, (_, i) => i + 1),
                                datasets: [{
                                    label: 'Kunjungan',
                                    data: [50, 65, 60, 80, 75, 90, 110, 100, 120, 130, 125, 140, 150, 135, 160, 170, 165, 180, 200, 190, 210, 230, 220, 240, 250, 245, 260, 280, 270, 290],
                                    borderColor: 'var(--accent)',
                                    backgroundColor: gradient,
                                    borderWidth: 2,
                                    fill: true,
                                    tension: 0.4,
                                    pointBackgroundColor: 'var(--accent)',
                                    pointRadius: 0,
                                    pointHoverRadius: 6,
                                }]
                            },
                            options: {
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    y: { beginAtZero: true },
                                    x: { grid: { display: false } }
                                }
                            }
                        });
                    }

                    const trafficCtx = document.getElementById('trafficChart')?.getContext('2d');
                    if (trafficCtx) this.charts.traffic = new Chart(trafficCtx, { type: 'polarArea', data: { labels: ['Organik', 'Sosial Media', 'Iklan', 'Langsung'], datasets: [{ data: [45, 25, 15, 15], backgroundColor: ['rgba(15, 23, 42, 0.8)', 'rgba(59, 130, 246, 0.8)', 'rgba(201, 171, 99, 0.8)', 'rgba(148, 163, 184, 0.8)'], borderWidth: 0 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scale: { ticks: { display: false }, grid: { circular: true } } }});
                }
            }));
        });
