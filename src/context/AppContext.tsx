import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  EventCategory,
  EventItem,
  ServiceItem,
  HomepageSlider,
  ContactMessage,
  CompanySettings,
  Testimonial,
  TeamMember,
  AuditLog
} from '../types';
import {
  initialCategories,
  initialSliders,
  initialEvents,
  initialServices,
  initialTestimonials,
  initialTeam,
  initialCompanySettings,
  initialMessages,
  initialAuditLogs,
  initialAdminUser
} from '../data/initialData';

export type NavigationTab = 
  | 'home' 
  | 'about' 
  | 'portfolio' 
  | 'services' 
  | 'contact' 
  | 'calculator' 
  | 'admin' 
  | 'laravel-blueprint';

interface AppContextType {
  // Navigation & UI state
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  selectedEventId: string | null;
  setSelectedEventId: (id: string | null) => void;
  selectedServiceId: string | null;
  setSelectedServiceId: (id: string | null) => void;
  quoteModalOpen: boolean;
  setQuoteModalOpen: (open: boolean) => void;
  prefillEventType: string;
  setPrefillEventType: (type: string) => void;

  // Authentication
  currentUser: User | null;
  login: (email: string, pass: string) => boolean;
  quickAdminLogin: () => void;
  logout: () => void;

  // Data Collections
  events: EventItem[];
  categories: EventCategory[];
  services: ServiceItem[];
  sliders: HomepageSlider[];
  messages: ContactMessage[];
  settings: CompanySettings;
  testimonials: Testimonial[];
  team: TeamMember[];
  auditLogs: AuditLog[];

  // Event CRUD
  addEvent: (item: Omit<EventItem, 'id' | 'createdAt'>) => void;
  updateEvent: (id: string, item: Partial<EventItem>) => void;
  deleteEvent: (id: string) => void;

  // Category CRUD
  addCategory: (item: Omit<EventCategory, 'id'>) => void;
  updateCategory: (id: string, item: Partial<EventCategory>) => void;
  deleteCategory: (id: string) => void;

  // Service CRUD
  addService: (item: Omit<ServiceItem, 'id'>) => void;
  updateService: (id: string, item: Partial<ServiceItem>) => void;
  deleteService: (id: string) => void;

  // Slider CRUD
  addSlider: (item: Omit<HomepageSlider, 'id'>) => void;
  updateSlider: (id: string, item: Partial<HomepageSlider>) => void;
  deleteSlider: (id: string) => void;

  // Message Actions
  submitContactForm: (item: Omit<ContactMessage, 'id' | 'isRead' | 'isStarred' | 'replyStatus' | 'createdAt'>) => string;
  toggleReadMessage: (id: string) => void;
  toggleStarMessage: (id: string) => void;
  updateMessageReply: (id: string, status: ContactMessage['replyStatus'], notes?: string) => void;
  deleteMessage: (id: string) => void;

  // Settings & System
  updateCompanySettings: (newSettings: Partial<CompanySettings>) => void;
  resetToFactoryDefaults: () => void;
  exportDatabaseJson: () => string;
  importDatabaseJson: (json: string) => boolean;
}

const STORAGE_KEY = 'festive_luxe_db_v1';
const AUTH_KEY = 'festive_luxe_auth_v1';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [prefillEventType, setPrefillEventType] = useState('Weddings');

  // Load user
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Load state from localStorage or fallback
  const [events, setEvents] = useState<EventItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_events`);
      return saved ? JSON.parse(saved) : initialEvents;
    } catch {
      return initialEvents;
    }
  });

  const [categories, setCategories] = useState<EventCategory[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_categories`);
      return saved ? JSON.parse(saved) : initialCategories;
    } catch {
      return initialCategories;
    }
  });

  const [services, setServices] = useState<ServiceItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_services`);
      return saved ? JSON.parse(saved) : initialServices;
    } catch {
      return initialServices;
    }
  });

  const [sliders, setSliders] = useState<HomepageSlider[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_sliders`);
      return saved ? JSON.parse(saved) : initialSliders;
    } catch {
      return initialSliders;
    }
  });

  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_messages`);
      return saved ? JSON.parse(saved) : initialMessages;
    } catch {
      return initialMessages;
    }
  });

  const [settings, setSettings] = useState<CompanySettings>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_settings`);
      return saved ? JSON.parse(saved) : initialCompanySettings;
    } catch {
      return initialCompanySettings;
    }
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_testimonials`);
      return saved ? JSON.parse(saved) : initialTestimonials;
    } catch {
      return initialTestimonials;
    }
  });

  const [team, setTeam] = useState<TeamMember[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_team`);
      return saved ? JSON.parse(saved) : initialTeam;
    } catch {
      return initialTeam;
    }
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_audit`);
      return saved ? JSON.parse(saved) : initialAuditLogs;
    } catch {
      return initialAuditLogs;
    }
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_events`, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_categories`, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_services`, JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_sliders`, JSON.stringify(sliders));
  }, [sliders]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_messages`, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_settings`, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_testimonials`, JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_team`, JSON.stringify(team));
  }, [team]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_audit`, JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  }, [currentUser]);

  const addAudit = (action: AuditLog['action'], entity: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      userEmail: currentUser?.email || 'admin@festiveevents.com',
      action,
      entity,
      details,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Auth methods
  const login = (email: string, pass: string): boolean => {
    if ((email === 'admin@festiveevents.com' || email === 'admin@festiveluxe.com') && pass === 'admin123') {
      const user: User = {
        ...initialAdminUser,
        email,
        lastLogin: new Date().toISOString().replace('T', ' ').substring(0, 16)
      };
      setCurrentUser(user);
      addAudit('LOGIN', 'Authentication', `Admin logged in with ${email}`);
      return true;
    }
    return false;
  };

  const quickAdminLogin = () => {
    const user: User = {
      ...initialAdminUser,
      lastLogin: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setCurrentUser(user);
    addAudit('LOGIN', 'Authentication', 'Quick demo administrator session established');
  };

  const logout = () => {
    if (currentUser) {
      addAudit('LOGIN', 'Authentication', `User ${currentUser.email} logged out`);
    }
    setCurrentUser(null);
  };

  // Event CRUD
  const addEvent = (item: Omit<EventItem, 'id' | 'createdAt'>) => {
    const newId = `evt-${Date.now()}`;
    const newEvent: EventItem = {
      ...item,
      id: newId,
      createdAt: new Date().toISOString().substring(0, 10)
    };
    setEvents(prev => [newEvent, ...prev]);
    addAudit('CREATE', 'Events', `Created new event: "${item.title}"`);
  };

  const updateEvent = (id: string, item: Partial<EventItem>) => {
    setEvents(prev => prev.map(ev => ev.id === id ? { ...ev, ...item } : ev));
    addAudit('UPDATE', 'Events', `Updated event ID: ${id}`);
  };

  const deleteEvent = (id: string) => {
    const ev = events.find(e => e.id === id);
    setEvents(prev => prev.filter(e => e.id !== id));
    addAudit('DELETE', 'Events', `Deleted event: "${ev?.title || id}"`);
  };

  // Category CRUD
  const addCategory = (item: Omit<EventCategory, 'id'>) => {
    const newId = `cat-${Date.now()}`;
    const newCat: EventCategory = { ...item, id: newId };
    setCategories(prev => [...prev, newCat]);
    addAudit('CREATE', 'Categories', `Created category: "${item.name}"`);
  };

  const updateCategory = (id: string, item: Partial<EventCategory>) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...item } : c));
    addAudit('UPDATE', 'Categories', `Updated category: ${item.name || id}`);
  };

  const deleteCategory = (id: string) => {
    const cat = categories.find(c => c.id === id);
    setCategories(prev => prev.filter(c => c.id !== id));
    addAudit('DELETE', 'Categories', `Deleted category: "${cat?.name || id}"`);
  };

  // Service CRUD
  const addService = (item: Omit<ServiceItem, 'id'>) => {
    const newId = `srv-${Date.now()}`;
    const newSrv: ServiceItem = { ...item, id: newId };
    setServices(prev => [...prev, newSrv]);
    addAudit('CREATE', 'Services', `Created service: "${item.title}"`);
  };

  const updateService = (id: string, item: Partial<ServiceItem>) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...item } : s));
    addAudit('UPDATE', 'Services', `Updated service: ${item.title || id}`);
  };

  const deleteService = (id: string) => {
    const srv = services.find(s => s.id === id);
    setServices(prev => prev.filter(s => s.id !== id));
    addAudit('DELETE', 'Services', `Deleted service: "${srv?.title || id}"`);
  };

  // Slider CRUD
  const addSlider = (item: Omit<HomepageSlider, 'id'>) => {
    const newId = `slide-${Date.now()}`;
    const newSlide: HomepageSlider = { ...item, id: newId };
    setSliders(prev => [...prev, newSlide]);
    addAudit('CREATE', 'Sliders', `Added hero slide: "${item.title}"`);
  };

  const updateSlider = (id: string, item: Partial<HomepageSlider>) => {
    setSliders(prev => prev.map(sl => sl.id === id ? { ...sl, ...item } : sl));
    addAudit('UPDATE', 'Sliders', `Updated slide: ${item.title || id}`);
  };

  const deleteSlider = (id: string) => {
    setSliders(prev => prev.filter(sl => sl.id !== id));
    addAudit('DELETE', 'Sliders', `Deleted slide ID: ${id}`);
  };

  // Message Actions
  const submitContactForm = (item: Omit<ContactMessage, 'id' | 'isRead' | 'isStarred' | 'replyStatus' | 'createdAt'>): string => {
    const newId = `msg-${Date.now()}`;
    const newMsg: ContactMessage = {
      ...item,
      id: newId,
      isRead: false,
      isStarred: false,
      replyStatus: 'pending',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setMessages(prev => [newMsg, ...prev]);
    addAudit('CREATE', 'Inquiries', `Received new inquiry from ${item.name} (${item.email})`);
    return newId;
  };

  const toggleReadMessage = (id: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, isRead: !m.isRead } : m));
  };

  const toggleStarMessage = (id: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, isStarred: !m.isStarred } : m));
  };

  const updateMessageReply = (id: string, status: ContactMessage['replyStatus'], notes?: string) => {
    setMessages(prev => prev.map(m => m.id === id ? {
      ...m,
      replyStatus: status,
      replyNotes: notes !== undefined ? notes : m.replyNotes,
      isRead: true
    } : m));
    addAudit('REPLY', 'Inquiries', `Updated inquiry ${id} status to ${status}`);
  };

  const deleteMessage = (id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
    addAudit('DELETE', 'Inquiries', `Deleted message ID: ${id}`);
  };

  // Company Settings
  const updateCompanySettings = (newSettings: Partial<CompanySettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    addAudit('UPDATE', 'Settings', 'Updated company profile & contact info');
  };

  // Factory reset
  const resetToFactoryDefaults = () => {
    setEvents(initialEvents);
    setCategories(initialCategories);
    setServices(initialServices);
    setSliders(initialSliders);
    setMessages(initialMessages);
    setSettings(initialCompanySettings);
    setTestimonials(initialTestimonials);
    setTeam(initialTeam);
    setAuditLogs(initialAuditLogs);
    localStorage.clear();
    addAudit('UPDATE', 'System', 'Reset all database collections to factory defaults');
  };

  // Export & Import
  const exportDatabaseJson = () => {
    const db = {
      events,
      categories,
      services,
      sliders,
      messages,
      settings,
      testimonials,
      team,
      auditLogs,
      exportedAt: new Date().toISOString()
    };
    return JSON.stringify(db, null, 2);
  };

  const importDatabaseJson = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed.events) setEvents(parsed.events);
      if (parsed.categories) setCategories(parsed.categories);
      if (parsed.services) setServices(parsed.services);
      if (parsed.sliders) setSliders(parsed.sliders);
      if (parsed.messages) setMessages(parsed.messages);
      if (parsed.settings) setSettings(parsed.settings);
      if (parsed.testimonials) setTestimonials(parsed.testimonials);
      if (parsed.team) setTeam(parsed.team);
      addAudit('CREATE', 'System', 'Imported database snapshot from external JSON backup');
      return true;
    } catch {
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedEventId,
        setSelectedEventId,
        selectedServiceId,
        setSelectedServiceId,
        quoteModalOpen,
        setQuoteModalOpen,
        prefillEventType,
        setPrefillEventType,

        currentUser,
        login,
        quickAdminLogin,
        logout,

        events,
        categories,
        services,
        sliders,
        messages,
        settings,
        testimonials,
        team,
        auditLogs,

        addEvent,
        updateEvent,
        deleteEvent,

        addCategory,
        updateCategory,
        deleteCategory,

        addService,
        updateService,
        deleteService,

        addSlider,
        updateSlider,
        deleteSlider,

        submitContactForm,
        toggleReadMessage,
        toggleStarMessage,
        updateMessageReply,
        deleteMessage,

        updateCompanySettings,
        resetToFactoryDefaults,
        exportDatabaseJson,
        importDatabaseJson
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
