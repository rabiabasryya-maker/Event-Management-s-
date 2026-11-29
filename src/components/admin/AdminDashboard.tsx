import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminLogin } from './AdminLogin';
import { 
  LayoutDashboard, 
  Calendar, 
  Layers, 
  Sliders, 
  Mail, 
  Settings, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Edit3, 
  Eye, 
  Star, 
  CheckCircle, 
  LogOut, 
  ArrowUpRight, 
  RotateCcw, 
  Download, 
  Upload, 
  X, 
  Search,
  Code2,
  FileText,
  Clock,
  Sparkles
} from 'lucide-react';
import { EventItem, ServiceItem, HomepageSlider, EventCategory, ContactMessage } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { 
    currentUser, 
    logout, 
    setActiveTab, 
    events, 
    addEvent, 
    updateEvent, 
    deleteEvent,
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    services,
    addService,
    updateService,
    deleteService,
    sliders,
    addSlider,
    updateSlider,
    deleteSlider,
    messages,
    toggleReadMessage,
    toggleStarMessage,
    updateMessageReply,
    deleteMessage,
    settings,
    updateCompanySettings,
    auditLogs,
    resetToFactoryDefaults,
    exportDatabaseJson,
    importDatabaseJson,
    setSelectedEventId
  } = useApp();

  const [adminTab, setAdminTab] = useState<
    'overview' | 'events' | 'categories' | 'services' | 'sliders' | 'messages' | 'settings' | 'audit' | 'database'
  >('overview');

  // Modal states for CRUD
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventForm, setEventForm] = useState<Partial<EventItem>>({
    title: '',
    categoryId: categories[0]?.id || 'cat-weddings',
    categoryName: categories[0]?.name || 'Weddings',
    description: '',
    fullStory: '',
    clientName: '',
    eventDate: new Date().toISOString().substring(0, 10),
    guestCount: 150,
    venue: '',
    budgetTier: '$$$',
    featured: true,
    coverImage: '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
    galleryImages: ['/src/assets/images/hero_grand_wedding_1793463494127.jpg'],
    status: 'published'
  });

  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<Partial<ServiceItem>>({
    title: '',
    summary: '',
    description: '',
    iconName: 'Crown',
    coverImage: '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
    priceRange: 'From $15,000 / event',
    inclusions: ['Concept Design', 'Vendor Management', 'On-Site Coordination'],
    timelineWeeks: '12 - 24 Weeks',
    popular: false,
    isActive: true
  });

  const [sliderModalOpen, setSliderModalOpen] = useState(false);
  const [editingSliderId, setEditingSliderId] = useState<string | null>(null);
  const [sliderForm, setSliderForm] = useState<Partial<HomepageSlider>>({
    title: '',
    subtitle: '',
    kicker: 'Bespoke Production',
    ctaPrimaryText: 'Explore Works',
    ctaPrimaryLink: '#portfolio',
    ctaSecondaryText: 'Request VIP Quote',
    ctaSecondaryLink: '#contact',
    imageUrl: '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
    order: 1,
    isActive: true
  });

  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [categoryForm, setCategoryForm] = useState<Partial<EventCategory>>({
    name: '',
    slug: '',
    description: '',
    iconName: 'Sparkles',
    badgeColor: '#D4AF37'
  });

  // Selected message in drawer
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [replyNotesInput, setReplyNotesInput] = useState('');

  // Settings form state
  const [settingsForm, setSettingsForm] = useState(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Search & Filter
  const [eventSearch, setEventSearch] = useState('');
  const [messageFilter, setMessageFilter] = useState<'all' | 'unread' | 'starred'>('all');

  if (!currentUser) {
    return <AdminLogin />;
  }

  const unreadMessagesCount = messages.filter(m => !m.isRead).length;

  // --- Handlers for Event CRUD ---
  const handleOpenAddEvent = () => {
    setEditingEventId(null);
    setEventForm({
      title: '',
      categoryId: categories[0]?.id || 'cat-weddings',
      categoryName: categories[0]?.name || 'Weddings',
      description: '',
      fullStory: '',
      clientName: '',
      eventDate: new Date().toISOString().substring(0, 10),
      guestCount: 150,
      venue: '',
      budgetTier: '$$$',
      featured: true,
      coverImage: '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
      galleryImages: ['/src/assets/images/hero_grand_wedding_1793463494127.jpg'],
      status: 'published'
    });
    setEventModalOpen(true);
  };

  const handleOpenEditEvent = (ev: EventItem) => {
    setEditingEventId(ev.id);
    setEventForm({ ...ev });
    setEventModalOpen(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const category = categories.find(c => c.id === eventForm.categoryId);
    const categoryName = category ? category.name : (eventForm.categoryName || 'General');

    if (editingEventId) {
      updateEvent(editingEventId, {
        ...eventForm,
        categoryName,
        slug: eventForm.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'event'
      });
    } else {
      addEvent({
        title: eventForm.title || 'Untitled Event',
        slug: eventForm.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'event',
        categoryId: eventForm.categoryId || 'cat-weddings',
        categoryName,
        description: eventForm.description || '',
        fullStory: eventForm.fullStory || eventForm.description || '',
        clientName: eventForm.clientName || 'Private Patron',
        eventDate: eventForm.eventDate || new Date().toISOString().substring(0, 10),
        guestCount: Number(eventForm.guestCount) || 100,
        venue: eventForm.venue || 'Private Estate',
        budgetTier: eventForm.budgetTier || '$$$',
        featured: Boolean(eventForm.featured),
        coverImage: eventForm.coverImage || '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
        galleryImages: eventForm.galleryImages || [eventForm.coverImage || ''],
        status: eventForm.status || 'published'
      });
    }
    setEventModalOpen(false);
  };

  // --- Handlers for Service CRUD ---
  const handleOpenAddService = () => {
    setEditingServiceId(null);
    setServiceForm({
      title: '',
      summary: '',
      description: '',
      iconName: 'Crown',
      coverImage: '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
      priceRange: 'From $15,000 / event',
      inclusions: ['Concept Design', 'Vendor Management', 'On-Site Coordination'],
      timelineWeeks: '12 - 24 Weeks',
      popular: false,
      isActive: true
    });
    setServiceModalOpen(true);
  };

  const handleOpenEditService = (srv: ServiceItem) => {
    setEditingServiceId(srv.id);
    setServiceForm({ ...srv });
    setServiceModalOpen(true);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingServiceId) {
      updateService(editingServiceId, serviceForm);
    } else {
      addService({
        title: serviceForm.title || 'New Service',
        slug: serviceForm.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'service',
        summary: serviceForm.summary || '',
        description: serviceForm.description || '',
        iconName: serviceForm.iconName || 'Crown',
        coverImage: serviceForm.coverImage || '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
        priceRange: serviceForm.priceRange || 'Custom Estimate',
        inclusions: serviceForm.inclusions || ['Concept Design', 'Production Supervision'],
        timelineWeeks: serviceForm.timelineWeeks || '8 - 16 Weeks',
        popular: Boolean(serviceForm.popular),
        isActive: Boolean(serviceForm.isActive)
      });
    }
    setServiceModalOpen(false);
  };

  // --- Handlers for Slider CRUD ---
  const handleOpenAddSlider = () => {
    setEditingSliderId(null);
    setSliderForm({
      title: '',
      subtitle: '',
      kicker: 'Bespoke Production',
      ctaPrimaryText: 'Explore Works',
      ctaPrimaryLink: '#portfolio',
      ctaSecondaryText: 'Request VIP Quote',
      ctaSecondaryLink: '#contact',
      imageUrl: '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
      order: sliders.length + 1,
      isActive: true
    });
    setSliderModalOpen(true);
  };

  const handleOpenEditSlider = (sl: HomepageSlider) => {
    setEditingSliderId(sl.id);
    setSliderForm({ ...sl });
    setSliderModalOpen(true);
  };

  const handleSaveSlider = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSliderId) {
      updateSlider(editingSliderId, sliderForm);
    } else {
      addSlider({
        title: sliderForm.title || 'Curating Unforgettable Celebrations',
        subtitle: sliderForm.subtitle || 'Flawless event design and production.',
        kicker: sliderForm.kicker || 'Luxury Event Atelier',
        ctaPrimaryText: sliderForm.ctaPrimaryText || 'Explore Works',
        ctaPrimaryLink: sliderForm.ctaPrimaryLink || '#portfolio',
        ctaSecondaryText: sliderForm.ctaSecondaryText || 'Request VIP Quote',
        ctaSecondaryLink: sliderForm.ctaSecondaryLink || '#contact',
        imageUrl: sliderForm.imageUrl || '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
        order: Number(sliderForm.order) || 1,
        isActive: Boolean(sliderForm.isActive)
      });
    }
    setSliderModalOpen(false);
  };

  // --- Category Handlers ---
  const handleOpenAddCategory = () => {
    setEditingCategoryId(null);
    setCategoryForm({
      name: '',
      slug: '',
      description: '',
      iconName: 'Sparkles',
      badgeColor: '#D4AF37'
    });
    setCategoryModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCategoryId) {
      updateCategory(editingCategoryId, categoryForm);
    } else {
      addCategory({
        name: categoryForm.name || 'New Category',
        slug: categoryForm.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'category',
        description: categoryForm.description || '',
        iconName: categoryForm.iconName || 'Sparkles',
        badgeColor: categoryForm.badgeColor || '#D4AF37'
      });
    }
    setCategoryModalOpen(false);
  };

  // Settings save handler
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanySettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  // Export / Backup Download
  const handleDownloadBackup = () => {
    const jsonStr = exportDatabaseJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `festive-luxe-db-backup-${new Date().toISOString().substring(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        const success = importDatabaseJson(content);
        if (success) {
          alert('Database successfully imported from JSON backup!');
        } else {
          alert('Failed to parse backup JSON. Invalid structure.');
        }
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col">
      {/* Top Admin Header Bar */}
      <header className="bg-[#0A1128] border-b border-[#1D3168] px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#937318] flex items-center justify-center text-[#0A1128] font-serif font-bold text-lg">
            F
          </div>
          <div>
            <h1 className="font-serif font-bold text-white text-base">
              Festive Luxe CMS
            </h1>
            <p className="text-[10px] text-slate-400">
              Database-Driven Event Management Administrator Portal
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('laravel-blueprint')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[#D4AF37] bg-[#0E1B38] border border-[#1D3168] rounded-lg hover:border-[#D4AF37]/50"
            title="Inspect full Laravel project code"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Laravel Blueprint</span>
          </button>

          <button
            onClick={() => setActiveTab('home')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 hover:text-white bg-[#0E1B38] border border-[#1D3168] rounded-lg cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>View Public Site</span>
          </button>

          <button
            onClick={logout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-red-300 hover:text-red-200 bg-red-950/40 border border-red-500/30 rounded-lg cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Admin Area with Sidebar */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-[#0A1128] border-r border-[#1D3168] p-4 space-y-6 shrink-0">
          <div className="p-3 rounded-xl bg-[#0E1B38] border border-[#1D3168] flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#14244B] border border-[#D4AF37]/40 flex items-center justify-center font-bold text-amber-200">
              {currentUser.name[0]}
            </div>
            <div className="truncate text-xs">
              <span className="font-semibold text-white block truncate">{currentUser.name}</span>
              <span className="text-[10px] text-amber-300 capitalize">{currentUser.role.replace('_', ' ')}</span>
            </div>
          </div>

          <nav className="space-y-1 text-xs">
            {[
              { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
              { id: 'events', label: `Events Portfolio (${events.length})`, icon: Calendar },
              { id: 'categories', label: `Event Categories (${categories.length})`, icon: Layers },
              { id: 'services', label: `Services (${services.length})`, icon: Sparkles },
              { id: 'sliders', label: `Hero Sliders (${sliders.length})`, icon: Sliders },
              { 
                id: 'messages', 
                label: 'Inquiries Inbox', 
                icon: Mail, 
                badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined 
              },
              { id: 'settings', label: 'Company Profile & Content', icon: Settings },
              { id: 'audit', label: `Audit Trail (${auditLogs.length})`, icon: Clock },
              { id: 'database', label: 'Database & Backups', icon: Download },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = adminTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setAdminTab(tab.id as any)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1D3168] text-[#D4AF37] font-semibold shadow-sm'
                      : 'text-slate-300 hover:bg-[#0E1B38] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#D4AF37] text-[#0A1128] rounded-full">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-[#1D3168]">
            <button
              onClick={() => setActiveTab('laravel-blueprint')}
              className="w-full py-2.5 px-3 rounded-xl bg-[#0E1B38] border border-[#1D3168] hover:border-[#D4AF37]/50 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-2"
            >
              <Code2 className="w-4 h-4 text-[#D4AF37]" />
              <span>Laravel Architecture</span>
            </button>
          </div>
        </aside>

        {/* Dynamic Main Workspace Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          
          {/* 1. OVERVIEW PANEL */}
          {adminTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    Administrative Overview
                  </h2>
                  <p className="text-xs text-slate-400">
                    Real-time metrics, active bookings, and inquiry status
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleOpenAddEvent}
                    className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow hover:brightness-105 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>New Event</span>
                  </button>
                  <button
                    onClick={handleOpenAddService}
                    className="px-4 py-2 text-xs font-medium text-slate-200 bg-[#0E1B38] border border-[#1D3168] rounded-lg hover:border-[#D4AF37] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>New Service</span>
                  </button>
                </div>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-1">
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">Total Events Portfolio</span>
                  <span className="font-mono text-3xl font-bold text-[#D4AF37]">{events.length}</span>
                  <p className="text-[10px] text-slate-400">{events.filter(e => e.featured).length} Featured on Homepage</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-1">
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">Active Services</span>
                  <span className="font-mono text-3xl font-bold text-[#D4AF37]">{services.length}</span>
                  <p className="text-[10px] text-slate-400">Turnkey production packages</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-1">
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">Total Inquiries Logged</span>
                  <span className="font-mono text-3xl font-bold text-[#D4AF37]">{messages.length}</span>
                  <p className="text-[10px] text-slate-400">{unreadMessagesCount} unread / pending</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-1">
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">Hero Slides Live</span>
                  <span className="font-mono text-3xl font-bold text-[#D4AF37]">{sliders.filter(s => s.isActive).length}</span>
                  <p className="text-[10px] text-slate-400">Auto-rotating showcase</p>
                </div>
              </div>

              {/* Recent Inquiries Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-white">
                    Recent Event Inquiries & Quotes
                  </h3>
                  <button
                    onClick={() => setAdminTab('messages')}
                    className="text-xs text-[#D4AF37] hover:underline"
                  >
                    View All Inquiries &rarr;
                  </button>
                </div>

                <div className="rounded-2xl overflow-hidden border border-[#1D3168] bg-[#0E1B38]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0A1128] text-slate-400 font-semibold uppercase tracking-wider border-b border-[#1D3168]">
                      <tr>
                        <th className="p-3.5">Host Name</th>
                        <th className="p-3.5">Event Type</th>
                        <th className="p-3.5">Date</th>
                        <th className="p-3.5">Guests</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1D3168] text-slate-300">
                      {messages.slice(0, 5).map((msg) => (
                        <tr key={msg.id} className="hover:bg-[#14244B]/40 transition-colors">
                          <td className="p-3.5 font-medium text-white">
                            <div className="flex items-center gap-2">
                              {!msg.isRead && (
                                <span className="w-2 h-2 rounded-full bg-[#D4AF37]" title="Unread" />
                              )}
                              <span>{msg.name}</span>
                            </div>
                            <span className="text-[10px] text-slate-500 block">{msg.email}</span>
                          </td>
                          <td className="p-3.5">{msg.eventType}</td>
                          <td className="p-3.5 font-mono">{msg.eventDate || 'TBD'}</td>
                          <td className="p-3.5 font-mono">{msg.guestCount || 100}</td>
                          <td className="p-3.5">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                              msg.replyStatus === 'replied' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' :
                              msg.replyStatus === 'in_progress' ? 'bg-amber-950 text-amber-300 border border-amber-500/30' :
                              'bg-slate-900 text-slate-400 border border-slate-700'
                            }`}>
                              {msg.replyStatus.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <button
                              onClick={() => {
                                setSelectedMessage(msg);
                                setReplyNotesInput(msg.replyNotes || '');
                                toggleReadMessage(msg.id);
                                setAdminTab('messages');
                              }}
                              className="px-2.5 py-1 text-[11px] font-medium text-[#D4AF37] hover:underline cursor-pointer"
                            >
                              Review &rarr;
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Upcoming Event Schedule Calendar Widget */}
              <div className="p-6 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-4">
                <h3 className="font-serif text-lg font-bold text-white">
                  Upcoming Production Pipeline
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {events.slice(0, 3).map((ev) => (
                    <div key={ev.id} className="p-4 rounded-xl bg-[#0A1128] border border-[#1D3168] space-y-2">
                      <div className="flex items-center justify-between text-xs text-[#D4AF37] font-mono">
                        <span>{ev.eventDate}</span>
                        <span>{ev.guestCount} Guests</span>
                      </div>
                      <h4 className="font-serif font-semibold text-white text-sm line-clamp-1">
                        {ev.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 truncate">
                        Venue: {ev.venue}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. EVENTS CRUD MANAGEMENT */}
          {adminTab === 'events' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    Event Portfolio Management
                  </h2>
                  <p className="text-xs text-slate-400">
                    Add, edit, delete, and curate event case studies with image galleries
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={eventSearch}
                      onChange={(e) => setEventSearch(e.target.value)}
                      placeholder="Search events..."
                      className="pl-8 pr-3 py-1.5 text-xs bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                    />
                  </div>

                  <button
                    onClick={handleOpenAddEvent}
                    className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow hover:brightness-105 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New Event</span>
                  </button>
                </div>
              </div>

              {/* Events Table */}
              <div className="rounded-2xl overflow-hidden border border-[#1D3168] bg-[#0E1B38]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0A1128] text-slate-400 font-semibold uppercase tracking-wider border-b border-[#1D3168]">
                    <tr>
                      <th className="p-3.5">Cover</th>
                      <th className="p-3.5">Event Title & Venue</th>
                      <th className="p-3.5">Category</th>
                      <th className="p-3.5">Date</th>
                      <th className="p-3.5">Guests</th>
                      <th className="p-3.5">Featured</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D3168] text-slate-300">
                    {events
                      .filter(e => !eventSearch || e.title.toLowerCase().includes(eventSearch.toLowerCase()))
                      .map((ev) => (
                        <tr key={ev.id} className="hover:bg-[#14244B]/40 transition-colors">
                          <td className="p-3.5 w-16">
                            <img
                              src={ev.coverImage}
                              alt={ev.title}
                              className="w-12 h-10 object-cover rounded-md border border-[#1D3168]"
                            />
                          </td>
                          <td className="p-3.5 font-medium text-white max-w-xs">
                            <div className="font-serif font-bold text-sm text-slate-100">{ev.title}</div>
                            <span className="text-[11px] text-slate-400 block truncate">{ev.venue}</span>
                          </td>
                          <td className="p-3.5 text-amber-300">{ev.categoryName}</td>
                          <td className="p-3.5 font-mono">{ev.eventDate}</td>
                          <td className="p-3.5 font-mono">{ev.guestCount}</td>
                          <td className="p-3.5">
                            <button
                              onClick={() => updateEvent(ev.id, { featured: !ev.featured })}
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                                ev.featured ? 'bg-amber-950 text-amber-300 border border-amber-500/30' : 'bg-slate-900 text-slate-500'
                              }`}
                            >
                              {ev.featured ? 'Featured' : 'Standard'}
                            </button>
                          </td>
                          <td className="p-3.5 text-right space-x-2">
                            <button
                              onClick={() => {
                                setSelectedEventId(ev.id);
                              }}
                              className="p-1.5 rounded bg-[#0A1128] text-slate-300 hover:text-white border border-[#1D3168] cursor-pointer"
                              title="Preview Event Modal"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleOpenEditEvent(ev)}
                              className="p-1.5 rounded bg-[#0A1128] text-slate-300 hover:text-[#D4AF37] border border-[#1D3168] cursor-pointer"
                              title="Edit Event"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete event "${ev.title}"?`)) {
                                  deleteEvent(ev.id);
                                }
                              }}
                              className="p-1.5 rounded bg-red-950/40 text-red-300 hover:text-red-200 border border-red-500/30 cursor-pointer"
                              title="Delete Event"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. CATEGORIES MANAGEMENT */}
          {adminTab === 'categories' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    Event Categories Management
                  </h2>
                  <p className="text-xs text-slate-400">
                    Manage event classifications, descriptions, and color accents
                  </p>
                </div>

                <button
                  onClick={handleOpenAddCategory}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Category</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((cat) => {
                  const eventCount = events.filter(e => e.categoryId === cat.id).length;
                  return (
                    <div key={cat.id} className="p-5 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-3 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-serif font-bold text-white text-base">{cat.name}</span>
                          <span className="font-mono text-xs text-[#D4AF37]">{eventCount} Events</span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">{cat.description}</p>
                      </div>

                      <div className="pt-3 border-t border-[#1D3168] flex items-center justify-between text-xs">
                        <span className="font-mono text-[10px] text-slate-500">Slug: {cat.slug}</span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setEditingCategoryId(cat.id);
                              setCategoryForm({ ...cat });
                              setCategoryModalOpen(true);
                            }}
                            className="p-1 text-slate-300 hover:text-[#D4AF37]"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          {categories.length > 1 && (
                            <button
                              onClick={() => {
                                if (confirm(`Delete category "${cat.name}"?`)) {
                                  deleteCategory(cat.id);
                                }
                              }}
                              className="p-1 text-red-400 hover:text-red-300"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. SERVICES MANAGEMENT */}
          {adminTab === 'services' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    Production Services Management (CRUD)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Add and update service packages, price ranges, and deliverables
                  </p>
                </div>

                <button
                  onClick={handleOpenAddService}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Service</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((srv) => (
                  <div key={srv.id} className="p-6 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif font-bold text-white text-lg">{srv.title}</h4>
                        <span className="font-mono text-xs text-[#D4AF37] font-semibold">{srv.priceRange}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{srv.summary}</p>
                      
                      <div className="text-[11px] text-slate-400">
                        <strong>Runway:</strong> {srv.timelineWeeks}
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold text-slate-400">Inclusions:</span>
                        {srv.inclusions.slice(0, 3).map((inc, i) => (
                          <div key={i} className="text-[11px] text-slate-300 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                            <span>{inc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#1D3168] flex items-center justify-between text-xs">
                      <button
                        onClick={() => updateService(srv.id, { isActive: !srv.isActive })}
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          srv.isActive ? 'bg-emerald-950 text-emerald-300' : 'bg-slate-900 text-slate-500'
                        }`}
                      >
                        {srv.isActive ? 'Active Service' : 'Hidden'}
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenEditService(srv)}
                          className="px-3 py-1 bg-[#0A1128] border border-[#1D3168] rounded text-[#D4AF37] hover:border-[#D4AF37] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete service "${srv.title}"?`)) {
                              deleteService(srv.id);
                            }
                          }}
                          className="px-3 py-1 bg-red-950/40 border border-red-500/30 rounded text-red-300 hover:text-red-200 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. HOMEPAGE SLIDERS */}
          {adminTab === 'sliders' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    Homepage Slider & Hero Manager
                  </h2>
                  <p className="text-xs text-slate-400">
                    Manage active carousel slides, headlines, background visuals, and call to action links
                  </p>
                </div>

                <button
                  onClick={handleOpenAddSlider}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Slide</span>
                </button>
              </div>

              <div className="space-y-4">
                {sliders.map((sl, index) => (
                  <div key={sl.id} className="p-5 rounded-2xl bg-[#0E1B38] border border-[#1D3168] flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                      <img src={sl.imageUrl} alt={sl.title} className="w-24 h-16 object-cover rounded-lg border border-[#1D3168] shrink-0" />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-[#D4AF37] font-bold">Slide {index + 1}</span>
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider">Kicker: {sl.kicker}</span>
                        </div>
                        <h4 className="font-serif font-bold text-white text-base">{sl.title}</h4>
                        <p className="text-xs text-slate-300 line-clamp-1">{sl.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        onClick={() => updateSlider(sl.id, { isActive: !sl.isActive })}
                        className={`px-2.5 py-1 text-xs rounded font-semibold ${
                          sl.isActive ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' : 'bg-slate-900 text-slate-500'
                        }`}
                      >
                        {sl.isActive ? 'Active' : 'Disabled'}
                      </button>
                      <button
                        onClick={() => handleOpenEditSlider(sl)}
                        className="px-3 py-1 text-xs bg-[#0A1128] text-[#D4AF37] border border-[#1D3168] rounded hover:border-[#D4AF37] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Delete this slider?')) {
                            deleteSlider(sl.id);
                          }
                        }}
                        className="px-3 py-1 text-xs bg-red-950/40 text-red-300 border border-red-500/30 rounded hover:text-red-200 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. INQUIRIES INBOX */}
          {adminTab === 'messages' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    Contact & Event Quote Inquiries
                  </h2>
                  <p className="text-xs text-slate-400">
                    Review host leads, set status, log reply notes, and follow up
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {(['all', 'unread', 'starred'] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setMessageFilter(filter)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg uppercase tracking-wider capitalize transition-colors ${
                        messageFilter === filter 
                          ? 'bg-[#1D3168] text-[#D4AF37] border border-[#D4AF37]' 
                          : 'bg-[#0E1B38] text-slate-300 border border-[#1D3168]'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Messages list 7 cols */}
                <div className="lg:col-span-6 space-y-3">
                  {messages
                    .filter(m => {
                      if (messageFilter === 'unread') return !m.isRead;
                      if (messageFilter === 'starred') return m.isStarred;
                      return true;
                    })
                    .map((msg) => (
                      <div
                        key={msg.id}
                        onClick={() => {
                          setSelectedMessage(msg);
                          setReplyNotesInput(msg.replyNotes || '');
                          if (!msg.isRead) toggleReadMessage(msg.id);
                        }}
                        className={`p-4 rounded-xl border transition-all cursor-pointer ${
                          selectedMessage?.id === msg.id 
                            ? 'bg-[#14244B] border-[#D4AF37]' 
                            : msg.isRead 
                              ? 'bg-[#0E1B38] border-[#1D3168] opacity-80 hover:opacity-100' 
                              : 'bg-[#0E1B38] border-amber-500/50 shadow-md ring-1 ring-[#D4AF37]/30'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-serif font-bold text-white text-sm">{msg.name}</span>
                          <span className="text-[10px] font-mono text-slate-400">{msg.createdAt}</span>
                        </div>
                        <div className="text-xs text-[#D4AF37] font-medium mb-1">
                          {msg.eventType} · {msg.budget || '$50k+'}
                        </div>
                        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                          {msg.message}
                        </p>
                      </div>
                    ))}
                </div>

                {/* Message Review Drawer 6 cols */}
                <div className="lg:col-span-6">
                  {selectedMessage ? (
                    <div className="p-6 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-5 sticky top-6">
                      <div className="flex items-center justify-between border-b border-[#1D3168] pb-4">
                        <div>
                          <h3 className="font-serif text-xl font-bold text-white">{selectedMessage.name}</h3>
                          <p className="text-xs text-slate-400">{selectedMessage.email} · {selectedMessage.phone}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleStarMessage(selectedMessage.id)}
                            className="p-1.5 rounded bg-[#0A1128] border border-[#1D3168]"
                            title="Star Inquiry"
                          >
                            <Star className={`w-4 h-4 ${selectedMessage.isStarred ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-slate-400'}`} />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm('Delete this inquiry?')) {
                                deleteMessage(selectedMessage.id);
                                setSelectedMessage(null);
                              }
                            }}
                            className="p-1.5 rounded bg-red-950/40 border border-red-500/30 text-red-300"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs p-3 rounded-xl bg-[#0A1128] border border-[#1D3168]">
                        <div>
                          <span className="text-slate-500 block text-[10px] uppercase">Event Category</span>
                          <span className="text-white font-medium">{selectedMessage.eventType}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px] uppercase">Proposed Date</span>
                          <span className="text-white font-mono">{selectedMessage.eventDate || 'Flexible'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px] uppercase">Guest Count</span>
                          <span className="text-white font-mono">{selectedMessage.guestCount || 100}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px] uppercase">Budget Target</span>
                          <span className="text-amber-300 font-mono">{selectedMessage.budget}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Host Message:</span>
                        <div className="p-3.5 rounded-xl bg-[#0A1128] border border-[#1D3168] text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
                          {selectedMessage.message}
                        </div>
                      </div>

                      {/* Reply status control */}
                      <div className="space-y-3 pt-3 border-t border-[#1D3168]">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-300">Concierge Status:</span>
                          <select
                            value={selectedMessage.replyStatus}
                            onChange={(e) => updateMessageReply(selectedMessage.id, e.target.value as any, replyNotesInput)}
                            className="px-2.5 py-1 text-xs bg-[#0A1128] border border-[#1D3168] rounded text-white"
                          >
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="replied">Proposal Sent / Replied</option>
                            <option value="closed">Closed / Booked</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs text-slate-400">Internal Coordinator Notes:</label>
                          <textarea
                            rows={2}
                            value={replyNotesInput}
                            onChange={(e) => setReplyNotesInput(e.target.value)}
                            placeholder="Add notes e.g., Sent presentation deck, client requesting phone call on Thursday..."
                            className="w-full p-2 bg-[#0A1128] border border-[#1D3168] rounded-lg text-xs text-white"
                          />
                          <button
                            onClick={() => {
                              updateMessageReply(selectedMessage.id, selectedMessage.replyStatus, replyNotesInput);
                              alert('Notes saved to inquiry file.');
                            }}
                            className="px-3 py-1 text-xs bg-[#1D3168] text-[#D4AF37] rounded hover:bg-[#14244B] cursor-pointer"
                          >
                            Save Internal Notes
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-12 text-center rounded-2xl bg-[#0E1B38] border border-[#1D3168] text-slate-400 text-xs">
                      Select an inquiry from the left to inspect brief details and update proposal status.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 7. COMPANY SETTINGS */}
          {adminTab === 'settings' && (
            <div className="space-y-6 animate-in fade-in max-w-4xl">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">
                  Company Settings & Content Management
                </h2>
                <p className="text-xs text-slate-400">
                  Update public contact credentials, addresses, mission statements, and metrics
                </p>
              </div>

              {settingsSaved && (
                <div className="p-3 rounded-lg bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 text-xs">
                  Company settings and content updated successfully!
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="space-y-6 bg-[#0E1B38] border border-[#1D3168] rounded-2xl p-6 sm:p-8 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-300 font-medium">Company Name</label>
                    <input
                      type="text"
                      value={settingsForm.companyName}
                      onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })}
                      className="w-full p-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-300 font-medium">Tagline</label>
                    <input
                      type="text"
                      value={settingsForm.tagline}
                      onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                      className="w-full p-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-300 font-medium">Primary Telephone</label>
                    <input
                      type="text"
                      value={settingsForm.phone}
                      onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      className="w-full p-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-300 font-medium">Email Address</label>
                    <input
                      type="email"
                      value={settingsForm.email}
                      onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                      className="w-full p-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-300 font-medium">Physical Atelier Address</label>
                    <input
                      type="text"
                      value={settingsForm.address}
                      onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                      className="w-full p-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-300 font-medium">City, State & Postal Code</label>
                    <input
                      type="text"
                      value={settingsForm.cityStateZip}
                      onChange={(e) => setSettingsForm({ ...settingsForm, cityStateZip: e.target.value })}
                      className="w-full p-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Mission Statement</label>
                  <textarea
                    rows={2}
                    value={settingsForm.mission}
                    onChange={(e) => setSettingsForm({ ...settingsForm, mission: e.target.value })}
                    className="w-full p-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Vision Statement</label>
                  <textarea
                    rows={2}
                    value={settingsForm.vision}
                    onChange={(e) => setSettingsForm({ ...settingsForm, vision: e.target.value })}
                    className="w-full p-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Company History & Heritage</label>
                  <textarea
                    rows={3}
                    value={settingsForm.history}
                    onChange={(e) => setSettingsForm({ ...settingsForm, history: e.target.value })}
                    className="w-full p-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow hover:brightness-105 cursor-pointer"
                  >
                    Save Changes to Database
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 8. AUDIT LOGS */}
          {adminTab === 'audit' && (
            <div className="space-y-6 animate-in fade-in">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">
                  Security & Activity Audit Logs
                </h2>
                <p className="text-xs text-slate-400">
                  Immutable record of system operations, modifications, and administrative logins
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#1D3168] bg-[#0E1B38]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0A1128] text-slate-400 font-semibold uppercase tracking-wider border-b border-[#1D3168]">
                    <tr>
                      <th className="p-3.5">Timestamp</th>
                      <th className="p-3.5">User</th>
                      <th className="p-3.5">Action</th>
                      <th className="p-3.5">Entity</th>
                      <th className="p-3.5">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D3168] text-slate-300 font-mono text-[11px]">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-[#14244B]/40">
                        <td className="p-3.5 text-slate-400 whitespace-nowrap">{log.createdAt}</td>
                        <td className="p-3.5 text-amber-300 whitespace-nowrap">{log.userEmail}</td>
                        <td className="p-3.5 font-bold">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${
                            log.action === 'CREATE' ? 'bg-emerald-950 text-emerald-300' :
                            log.action === 'UPDATE' ? 'bg-amber-950 text-amber-300' :
                            log.action === 'DELETE' ? 'bg-red-950 text-red-300' :
                            'bg-blue-950 text-blue-300'
                          }`}>
                            {log.action}
                          </span>
                        </td>
                        <td className="p-3.5 text-slate-200">{log.entity}</td>
                        <td className="p-3.5 font-sans text-xs text-slate-300">{log.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 9. DATABASE TOOLS & SEEDING */}
          {adminTab === 'database' && (
            <div className="space-y-6 animate-in fade-in max-w-3xl">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">
                  Database Management & Data Tools
                </h2>
                <p className="text-xs text-slate-400">
                  Export JSON backups, restore factory seeds, and manage storage
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-4">
                  <h3 className="font-serif font-bold text-white text-base">Export Database Backup</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Download a full snapshot of events, categories, services, sliders, inquiries, and company settings as JSON.
                  </p>
                  <button
                    onClick={handleDownloadBackup}
                    className="w-full py-2.5 text-xs font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow hover:brightness-105 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download JSON Backup</span>
                  </button>
                </div>

                <div className="p-6 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-4">
                  <h3 className="font-serif font-bold text-white text-base">Import JSON Backup</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Restore database tables from a previously exported Festive Luxe JSON file.
                  </p>
                  <label className="w-full py-2.5 text-xs font-semibold text-white bg-[#14244B] border border-[#1D3168] hover:border-[#D4AF37] rounded-lg shadow flex items-center justify-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4 text-[#D4AF37]" />
                    <span>Upload Backup File</span>
                    <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-red-950/30 border border-red-500/30 space-y-4">
                <div className="flex items-center gap-2 text-red-300 font-semibold text-sm">
                  <RotateCcw className="w-4 h-4" />
                  <span>Restore Factory Demo Seed Data</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Reset all tables back to the initial luxury event seed records (Weddings, Galas, Concerts, Services, and Sliders).
                </p>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to restore factory demo data? Any unsaved edits will be replaced.')) {
                      resetToFactoryDefaults();
                      alert('Database reset to factory demo state.');
                    }
                  }}
                  className="px-4 py-2 text-xs font-semibold text-red-200 bg-red-900/40 border border-red-500/40 rounded-lg hover:bg-red-900/60 cursor-pointer"
                >
                  Confirm Factory Reset
                </button>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* MODAL: ADD / EDIT EVENT */}
      {eventModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="relative bg-[#0A1128] border border-[#1D3168] rounded-2xl max-w-2xl w-full p-6 sm:p-8 text-slate-100 shadow-2xl my-8">
            <button
              onClick={() => setEventModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-white mb-4">
              {editingEventId ? 'Edit Event Portfolio Item' : 'Add New Event Portfolio Item'}
            </h3>

            <form onSubmit={handleSaveEvent} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Event Title *</label>
                <input
                  type="text"
                  required
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  placeholder="e.g. Royal Marquee Wedding at Highgrove Manor"
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Category</label>
                  <select
                    value={eventForm.categoryId}
                    onChange={(e) => setEventForm({ ...eventForm, categoryId: e.target.value })}
                    className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id} className="bg-[#0A1128]">
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Venue Location</label>
                  <input
                    type="text"
                    value={eventForm.venue}
                    onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })}
                    placeholder="e.g. Kensington Manor Grounds"
                    className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Event Date</label>
                  <input
                    type="date"
                    value={eventForm.eventDate}
                    onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })}
                    className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Guest Attendance</label>
                  <input
                    type="number"
                    value={eventForm.guestCount}
                    onChange={(e) => setEventForm({ ...eventForm, guestCount: Number(e.target.value) })}
                    className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Budget Tier</label>
                  <select
                    value={eventForm.budgetTier}
                    onChange={(e) => setEventForm({ ...eventForm, budgetTier: e.target.value as any })}
                    className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                  >
                    <option value="$">$ (Entry Luxury)</option>
                    <option value="$$">$$ (Premium)</option>
                    <option value="$$$">$$$ (Signature Haute)</option>
                    <option value="$$$$">$$$$ (Grand Royal)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Short Summary</label>
                <textarea
                  rows={2}
                  value={eventForm.description}
                  onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                  placeholder="Key highlight for portfolio grid cards..."
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Full Production Narrative</label>
                <textarea
                  rows={3}
                  value={eventForm.fullStory}
                  onChange={(e) => setEventForm({ ...eventForm, fullStory: e.target.value })}
                  placeholder="Detailed case study, design specifications, floral architecture..."
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              {/* Cover Image Selector */}
              <div className="space-y-2">
                <label className="text-slate-300 font-medium">Cover Visual Asset</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
                    '/src/assets/images/hero_corporate_gala_1793463367573.jpg',
                    '/src/assets/images/hero_luxury_concert_1793463368876.jpg',
                    '/src/assets/images/event_birthday_gala_1793463369462.jpg',
                    '/src/assets/images/event_private_dinner_1793463369184.jpg'
                  ].map((imgUrl, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => setEventForm({ ...eventForm, coverImage: imgUrl })}
                      className={`relative rounded-lg overflow-hidden border h-16 ${
                        eventForm.coverImage === imgUrl ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]' : 'border-transparent opacity-60'
                      }`}
                    >
                      <img src={imgUrl} alt="Preset" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={eventForm.coverImage}
                  onChange={(e) => setEventForm({ ...eventForm, coverImage: e.target.value })}
                  placeholder="Or enter custom image URL"
                  className="w-full p-2 bg-[#0E1B38] border border-[#1D3168] rounded text-slate-300 text-xs font-mono"
                />
              </div>

              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                  <input
                    type="checkbox"
                    checked={eventForm.featured}
                    onChange={(e) => setEventForm({ ...eventForm, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#D4AF37]"
                  />
                  <span>Feature on Homepage</span>
                </label>
              </div>

              <div className="pt-4 border-t border-[#1D3168] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEventModalOpen(false)}
                  className="px-4 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg"
                >
                  Save Event Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT SERVICE */}
      {serviceModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="relative bg-[#0A1128] border border-[#1D3168] rounded-2xl max-w-xl w-full p-6 sm:p-8 text-slate-100 shadow-2xl">
            <button
              onClick={() => setServiceModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-white mb-4">
              {editingServiceId ? 'Edit Service' : 'Add Production Service'}
            </h3>

            <form onSubmit={handleSaveService} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Service Title *</label>
                <input
                  type="text"
                  required
                  value={serviceForm.title}
                  onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                  placeholder="e.g. VIP Concert & Festival Production"
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Investment Pricing</label>
                  <input
                    type="text"
                    value={serviceForm.priceRange}
                    onChange={(e) => setServiceForm({ ...serviceForm, priceRange: e.target.value })}
                    placeholder="From $15,000 / event"
                    className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Planning Timeline</label>
                  <input
                    type="text"
                    value={serviceForm.timelineWeeks}
                    onChange={(e) => setServiceForm({ ...serviceForm, timelineWeeks: e.target.value })}
                    placeholder="12 - 24 Weeks"
                    className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Short Summary</label>
                <textarea
                  rows={2}
                  value={serviceForm.summary}
                  onChange={(e) => setServiceForm({ ...serviceForm, summary: e.target.value })}
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Full Description</label>
                <textarea
                  rows={3}
                  value={serviceForm.description}
                  onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              <div className="pt-4 border-t border-[#1D3168] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setServiceModalOpen(false)}
                  className="px-4 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg"
                >
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT SLIDER */}
      {sliderModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="relative bg-[#0A1128] border border-[#1D3168] rounded-2xl max-w-xl w-full p-6 sm:p-8 text-slate-100 shadow-2xl">
            <button
              onClick={() => setSliderModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-white mb-4">
              {editingSliderId ? 'Edit Hero Slide' : 'Add New Hero Slide'}
            </h3>

            <form onSubmit={handleSaveSlider} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Kicker Tag</label>
                <input
                  type="text"
                  value={sliderForm.kicker}
                  onChange={(e) => setSliderForm({ ...sliderForm, kicker: e.target.value })}
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Headline Title *</label>
                <input
                  type="text"
                  required
                  value={sliderForm.title}
                  onChange={(e) => setSliderForm({ ...sliderForm, title: e.target.value })}
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Subtitle Description</label>
                <textarea
                  rows={2}
                  value={sliderForm.subtitle}
                  onChange={(e) => setSliderForm({ ...sliderForm, subtitle: e.target.value })}
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              <div className="space-y-2">
                <label className="text-slate-300 font-medium">Select Hero Visual</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
                    '/src/assets/images/hero_corporate_gala_1793463367573.jpg',
                    '/src/assets/images/hero_luxury_concert_1793463368876.jpg'
                  ].map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSliderForm({ ...sliderForm, imageUrl: img })}
                      className={`h-16 rounded-lg overflow-hidden border ${
                        sliderForm.imageUrl === img ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]' : 'border-transparent opacity-60'
                      }`}
                    >
                      <img src={img} alt="Hero" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1D3168] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSliderModalOpen(false)}
                  className="px-4 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg"
                >
                  Save Slide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT CATEGORY */}
      {categoryModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="relative bg-[#0A1128] border border-[#1D3168] rounded-2xl max-w-md w-full p-6 text-slate-100 shadow-2xl">
            <button
              onClick={() => setCategoryModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-bold text-white mb-4">
              {editingCategoryId ? 'Edit Category' : 'Add Event Category'}
            </h3>

            <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Category Name *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  placeholder="e.g. Charity Balls"
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Description</label>
                <textarea
                  rows={2}
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  className="w-full p-2.5 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white"
                />
              </div>

              <div className="pt-4 border-t border-[#1D3168] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCategoryModalOpen(false)}
                  className="px-4 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
