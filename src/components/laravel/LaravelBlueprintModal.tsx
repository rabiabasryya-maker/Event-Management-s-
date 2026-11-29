import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Code2, Folder, FileCode, Copy, Check, Terminal, Database, Server, Download, ArrowLeft } from 'lucide-react';

export const LaravelBlueprintModal: React.FC = () => {
  const { setActiveTab } = useApp();
  const [selectedFile, setSelectedFile] = useState<string>('routes/web.php');
  const [copied, setCopied] = useState(false);

  const laravelFiles: Record<string, { category: string; description: string; code: string }> = {
    'routes/web.php': {
      category: 'Routing',
      description: 'Web routes for public event pages, contact inquiries, and authenticated admin CMS CRUD',
      code: `<?php

use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\FrontendController;
use App\\Http\\Controllers\\Admin\\DashboardController;
use App\\Http\\Controllers\\Admin\\EventController;
use App\\Http\\Controllers\\Admin\\ServiceController;
use App\\Http\\Controllers\\Admin\\CategoryController;
use App\\Http\\Controllers\\Admin\\SliderController;
use App\\Http\\Controllers\\Admin\\ContactMessageController;
use App\\Http\\Controllers\\Admin\\CompanySettingController;

/*
|--------------------------------------------------------------------------
| Public Frontend Routes
|--------------------------------------------------------------------------
*/
Route::get('/', [FrontendController::class, 'index'])->name('home');
Route::get('/about', [FrontendController::class, 'about'])->name('about');
Route::get('/events', [FrontendController::class, 'events'])->name('events.index');
Route::get('/events/{slug}', [FrontendController::class, 'eventDetails'])->name('events.show');
Route::get('/services', [FrontendController::class, 'services'])->name('services.index');
Route::get('/services/{slug}', [FrontendController::class, 'serviceDetails'])->name('services.show');
Route::get('/contact', [FrontendController::class, 'contact'])->name('contact');
Route::post('/contact/submit', [FrontendController::class, 'submitContact'])->name('contact.submit');
Route::post('/quote/submit', [FrontendController::class, 'submitQuote'])->name('quote.submit');

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/
require __DIR__.'/auth.php';

/*
|--------------------------------------------------------------------------
| Protected Admin Dashboard CMS Routes (Role-based auth)
|--------------------------------------------------------------------------
*/
Route::prefix('admin')->name('admin.')->middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Event Portfolio CRUD & Gallery
    Route::resource('events', EventController::class);
    Route::post('events/{event}/upload-gallery', [EventController::class, 'uploadGallery'])->name('events.gallery.upload');
    Route::delete('events/gallery/{image}', [EventController::class, 'deleteGalleryImage'])->name('events.gallery.destroy');
    
    // Categories CRUD
    Route::resource('categories', CategoryController::class)->except(['show']);
    
    // Services CRUD
    Route::resource('services', ServiceController::class);
    
    // Homepage Sliders CRUD
    Route::resource('sliders', SliderController::class)->except(['show']);
    Route::post('sliders/reorder', [SliderController::class, 'reorder'])->name('sliders.reorder');
    
    // Contact Inquiries & Quotes Inbox
    Route::get('messages', [ContactMessageController::class, 'index'])->name('messages.index');
    Route::get('messages/{message}', [ContactMessageController::class, 'show'])->name('messages.show');
    Route::patch('messages/{message}/status', [ContactMessageController::class, 'updateStatus'])->name('messages.status');
    Route::delete('messages/{message}', [ContactMessageController::class, 'destroy'])->name('messages.destroy');
    
    // Company Content & Settings Management
    Route::get('settings', [CompanySettingController::class, 'edit'])->name('settings.edit');
    Route::put('settings', [CompanySettingController::class, 'update'])->name('settings.update');
});
`
    },

    'database/migrations/2024_01_01_000001_create_events_table.php': {
      category: 'Migrations',
      description: 'Database schema migration for event portfolio, categories, and image gallery relations',
      code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Event Categories
        Schema::create('event_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('icon_name')->default('Sparkles');
            $table->string('badge_color')->default('#D4AF37');
            $table->timestamps();
        });

        // Events Portfolio Table
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('event_categories')->cascadeOnDelete();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description');
            $table->longText('full_story');
            $table->string('client_name')->default('Private Host');
            $table->date('event_date');
            $table->unsignedInteger('guest_count')->default(100);
            $table->string('venue');
            $table->enum('budget_tier', ['$', '$$', '$$$', '$$$$'])->default('$$$');
            $table->boolean('featured')->default(false);
            $table->string('cover_image');
            $table->enum('status', ['published', 'draft', 'archived'])->default('published');
            $table->timestamps();
        });

        // Event Image Gallery
        Schema::create('event_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('event_id')->constrained('events')->cascadeOnDelete();
            $table->string('image_path');
            $table->string('caption')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('event_images');
        Schema::dropIfExists('events');
        Schema::dropIfExists('event_categories');
    }
};
`
    },

    'database/migrations/2024_01_01_000002_create_services_and_sliders_table.php': {
      category: 'Migrations',
      description: 'Schema for services, homepage sliders, and contact inquiries',
      code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Production Services Table
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('summary');
            $table->longText('description');
            $table->string('icon_name')->default('Crown');
            $table->string('cover_image');
            $table->string('price_range')->default('From $15,000 / event');
            $table->json('inclusions')->nullable();
            $table->string('timeline_weeks')->default('12 - 24 Weeks');
            $table->boolean('popular')->default(false);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Homepage Hero Carousel Sliders
        Schema::create('homepage_sliders', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('subtitle');
            $table->string('kicker')->default('Luxury Event Atelier');
            $table->string('cta_primary_text')->default('Explore Works');
            $table->string('cta_primary_link')->default('/events');
            $table->string('cta_secondary_text')->default('Request VIP Quote');
            $table->string('cta_secondary_link')->default('/contact');
            $table->string('image_url');
            $table->unsignedInteger('order')->default(1);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Contact Messages & Quote Inquiries Table
        Schema::create('contact_messages', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->string('phone')->nullable();
            $table->string('event_type');
            $table->date('event_date')->nullable();
            $table->unsignedInteger('guest_count')->nullable();
            $table->string('budget')->nullable();
            $table->string('subject');
            $table->text('message');
            $table->boolean('is_read')->default(false);
            $table->boolean('is_starred')->default(false);
            $table->enum('reply_status', ['pending', 'in_progress', 'replied', 'closed'])->default('pending');
            $table->text('reply_notes')->nullable();
            $table->timestamps();
        });

        // Company Settings & CMS Metadata
        Schema::create('company_settings', function (Blueprint $table) {
            $table->id();
            $table->string('company_name')->default('Festive Luxe Events');
            $table->string('tagline')->default('Architects of Extraordinary Moments');
            $table->string('phone');
            $table->string('secondary_phone')->nullable();
            $table->string('email');
            $table->string('support_email')->nullable();
            $table->string('address');
            $table->string('city_state_zip');
            $table->text('google_maps_url')->nullable();
            $table->text('mission')->nullable();
            $table->text('vision')->nullable();
            $table->longText('history')->nullable();
            $table->json('stats')->nullable();
            $table->json('social_links')->nullable();
            $table->string('business_hours')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('company_settings');
        Schema::dropIfExists('contact_messages');
        Schema::dropIfExists('homepage_sliders');
        Schema::dropIfExists('services');
    }
};
`
    },

    'app/Models/Event.php': {
      category: 'Eloquent Models',
      description: 'Eloquent model with relationship definitions, scopes, and image accessor',
      code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Relations\\BelongsTo;
use Illuminate\\Database\\Eloquent\\Relations\\HasMany;
use Illuminate\\Support\\Str;

class Event extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'title',
        'slug',
        'description',
        'full_story',
        'client_name',
        'event_date',
        'guest_count',
        'venue',
        'budget_tier',
        'featured',
        'cover_image',
        'status',
    ];

    protected $casts = [
        'event_date' => 'date',
        'featured' => 'boolean',
        'guest_count' => 'integer',
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($event) {
            if (empty($event->slug)) {
                $event->slug = Str::slug($event->title);
            }
        });
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(EventCategory::class, 'category_id');
    }

    public function galleryImages(): HasMany
    {
        return $this->hasMany(EventImage::class, 'event_id')->orderBy('sort_order');
    }

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function scopeFeatured($query)
    {
        return $query->where('featured', true)->where('status', 'published');
    }
}
`
    },

    'app/Http/Controllers/FrontendController.php': {
      category: 'Controllers',
      description: 'Handles public website pages, search filters, and contact form handling with validation',
      code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Event;
use App\\Models\\EventCategory;
use App\\Models\\Service;
use App\\Models\\HomepageSlider;
use App\\Models\\ContactMessage;
use App\\Models\\CompanySetting;
use Illuminate\\Http\\Request;

class FrontendController extends Controller
{
    public function index()
    {
        $sliders = HomepageSlider::where('is_active', true)->orderBy('order')->get();
        $featuredEvents = Event::with('category')->featured()->latest('event_date')->take(4)->get();
        $services = Service::where('is_active', true)->take(6)->get();
        $settings = CompanySetting::first();

        return view('frontend.home', compact('sliders', 'featuredEvents', 'services', 'settings'));
    }

    public function events(Request $request)
    {
        $query = Event::with('category')->published();

        if ($request->filled('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('venue', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $events = $query->latest('event_date')->paginate(9);
        $categories = EventCategory::withCount('events')->get();

        return view('frontend.events.index', compact('events', 'categories'));
    }

    public function eventDetails($slug)
    {
        $event = Event::with(['category', 'galleryImages'])->where('slug', $slug)->firstOrFail();
        $relatedEvents = Event::where('category_id', $event->category_id)
            ->where('id', '!=', $event->id)
            ->take(3)
            ->get();

        return view('frontend.events.show', compact('event', 'relatedEvents'));
    }

    public function services()
    {
        $services = Service::where('is_active', true)->get();
        return view('frontend.services.index', compact('services'));
    }

    public function contact()
    {
        $settings = CompanySetting::first();
        $categories = EventCategory::all();
        return view('frontend.contact', compact('settings', 'categories'));
    }

    public function submitContact(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'event_type' => 'required|string|max:100',
            'event_date' => 'nullable|date',
            'guest_count' => 'nullable|integer|min:1',
            'budget' => 'nullable|string|max:100',
            'subject' => 'nullable|string|max:255',
            'message' => 'required|string',
        ]);

        if (empty($validated['subject'])) {
            $validated['subject'] = 'Inquiry for ' . $validated['event_type'];
        }

        ContactMessage::create($validated);

        return redirect()->back()->with('success', 'Your inquiry has been stored securely. Our concierge will contact you within 24 hours.');
    }
}
`
    },

    'app/Http/Controllers/Admin/EventController.php': {
      category: 'Admin Controllers',
      description: 'Event portfolio CRUD with file upload handling and gallery management',
      code: `<?php

namespace App\\Http\\Controllers\\Admin;

use App\\Http\\Controllers\\Controller;
use App\\Models\\Event;
use App\\Models\\EventCategory;
use App\\Models\\EventImage;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Storage;
use Illuminate\\Support\\Str;

class EventController extends Controller
{
    public function index(Request $request)
    {
        $query = Event::with('category');
        if ($request->filled('search')) {
            $query->where('title', 'like', "%{$request->search}%");
        }
        $events = $query->latest()->paginate(15);
        return view('admin.events.index', compact('events'));
    }

    public function create()
    {
        $categories = EventCategory::all();
        return view('admin.events.create', compact('categories'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category_id' => 'required|exists:event_categories,id',
            'description' => 'required|string',
            'full_story' => 'required|string',
            'client_name' => 'nullable|string|max:255',
            'event_date' => 'required|date',
            'guest_count' => 'required|integer|min:1',
            'venue' => 'required|string|max:255',
            'budget_tier' => 'required|in:$,$$,$$$,$$$$',
            'featured' => 'boolean',
            'cover_image' => 'required|image|mimes:jpeg,png,jpg,webp|max:8192',
        ]);

        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('events/covers', 'public');
            $validated['cover_image'] = '/storage/' . $path;
        }

        $validated['slug'] = Str::slug($validated['title']);
        $validated['featured'] = $request->has('featured');

        $event = Event::create($validated);

        return redirect()->route('admin.events.index')->with('success', 'Event successfully created.');
    }

    public function edit(Event $event)
    {
        $categories = EventCategory::all();
        $event->load('galleryImages');
        return view('admin.events.edit', compact('event', 'categories'));
    }

    public function update(Request $request, Event $event)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category_id' => 'required|exists:event_categories,id',
            'description' => 'required|string',
            'full_story' => 'required|string',
            'client_name' => 'nullable|string|max:255',
            'event_date' => 'required|date',
            'guest_count' => 'required|integer|min:1',
            'venue' => 'required|string|max:255',
            'budget_tier' => 'required|in:$,$$,$$$,$$$$',
            'cover_image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:8192',
        ]);

        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('events/covers', 'public');
            $validated['cover_image'] = '/storage/' . $path;
        }

        $validated['featured'] = $request->has('featured');
        $event->update($validated);

        return redirect()->route('admin.events.index')->with('success', 'Event updated successfully.');
    }

    public function destroy(Event $event)
    {
        $event->delete();
        return redirect()->route('admin.events.index')->with('success', 'Event removed from portfolio.');
    }
}
`
    },

    'resources/views/layouts/app.blade.php': {
      category: 'Blade Layouts',
      description: 'Master Blade layout with Festive Planner navy and gold styling, Bootstrap 5 and icons',
      code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Festive Luxe - Luxury Event Management')</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <!-- Bootstrap 5 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Custom Palette -->
    <style>
        :root {
            --bg-navy: #0A1128;
            --surface-navy: #0E1B38;
            --border-navy: #1D3168;
            --gold-primary: #D4AF37;
            --gold-light: #F6D67A;
            --champagne: #FDFBF7;
        }
        body {
            background-color: var(--bg-navy);
            color: #E2E8F0;
            font-family: 'Plus Jakarta Sans', sans-serif;
        }
        h1, h2, h3, h4, .font-serif {
            font-family: 'Playfair Display', serif;
        }
        .text-gold { color: var(--gold-primary) !important; }
        .bg-gold { background-color: var(--gold-primary) !important; color: #0A1128; }
        .border-navy { border-color: var(--border-navy) !important; }
        .card-festive {
            background-color: var(--surface-navy);
            border: 1px solid var(--border-navy);
            border-radius: 1rem;
        }
    </style>
    @stack('styles')
</head>
<body>
    @include('frontend.partials.navbar')

    <main>
        @yield('content')
    </main>

    @include('frontend.partials.footer')

    <!-- Bootstrap 5 JS Bundle -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    @stack('scripts')
</body>
</html>
`
    },

    'database/seeders/DatabaseSeeder.php': {
      category: 'Seeders',
      description: 'Comprehensive database seeder with administrative account and luxury event portfolio data',
      code: `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;
use Illuminate\\Support\\Facades\\Hash;
use App\\Models\\User;
use App\\Models\\EventCategory;
use App\\Models\\Event;
use App\\Models\\Service;
use App\\Models\\HomepageSlider;
use App\\Models\\CompanySetting;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Super Admin User
        User::create([
            'name' => 'Julian Montgomery-Hayes (Super Admin)',
            'email' => 'admin@festiveevents.com',
            'password' => Hash::make('admin123'),
            'email_verified_at' => now(),
        ]);

        // 2. Event Categories
        $weddings = EventCategory::create([
            'name' => 'Weddings',
            'slug' => 'weddings',
            'description' => 'Bespoke grand ceremonies, destination nuptials, and luxury marquee receptions.',
            'badge_color' => '#D4AF37',
        ]);

        $corporate = EventCategory::create([
            'name' => 'Corporate Events',
            'slug' => 'corporate-events',
            'description' => 'Annual shareholder galas, product reveals, high-stakes summits, and award dinners.',
            'badge_color' => '#E5B842',
        ]);

        // 3. Featured Events
        Event::create([
            'category_id' => $weddings->id,
            'title' => 'The Kensington Estate Royal Marquee Wedding',
            'slug' => 'kensington-estate-royal-marquee-wedding',
            'description' => 'A 450-guest fairytale glasshouse wedding with crystal chandeliers and floral canopies.',
            'full_story' => 'Nestled on historic manor grounds, this bespoke union integrated a clear-span glass marquee overlooking illuminated gardens.',
            'client_name' => 'Lord & Lady Harrington',
            'event_date' => '2025-06-18',
            'guest_count' => 450,
            'venue' => 'Kensington Manor Heritage Grounds',
            'budget_tier' => '$$$$',
            'featured' => true,
            'cover_image' => '/images/hero_grand_wedding.jpg',
            'status' => 'published',
        ]);

        // 4. Company Settings
        CompanySetting::create([
            'company_name' => 'Festive Luxe Events',
            'tagline' => 'Architects of Extraordinary Moments & Bespoke Celebrations',
            'phone' => '+1 (800) 845-9201',
            'email' => 'concierge@festiveluxe.com',
            'address' => '450 Park Avenue South, Suite 1800',
            'city_state_zip' => 'New York, NY 10016',
            'business_hours' => 'Mon-Fri: 9am-7pm EST',
        ]);
    }
}
`
    }
  };

  const currentFile = laravelFiles[selectedFile] || Object.values(laravelFiles)[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1D3168] pb-6">
        <div>
          <button
            onClick={() => setActiveTab('home')}
            className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:underline mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Website</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-400 font-bold">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Laravel Full-Stack Project Blueprint
              </h1>
              <p className="text-xs text-slate-400">
                Production-ready Laravel MVC architecture, migrations, models, controllers, and Blade templates
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('admin')}
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow hover:brightness-105"
          >
            Open Admin CMS
          </button>
        </div>
      </div>

      {/* Quick Setup Instructions Terminal */}
      <div className="rounded-2xl bg-[#0E1B38] border border-[#1D3168] p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37]">
          <Terminal className="w-4 h-4" />
          <span>Local Laravel Setup & Deployment Quickstart</span>
        </div>
        <div className="bg-[#060B18] p-4 rounded-xl font-mono text-xs text-slate-300 space-y-1 overflow-x-auto">
          <p className="text-slate-500"># 1. Clone repository & install composer packages</p>
          <p><span className="text-[#D4AF37]">$</span> composer install && npm install && npm run build</p>
          <p className="text-slate-500 pt-1"># 2. Configure MySQL environment and generate key</p>
          <p><span className="text-[#D4AF37]">$</span> cp .env.example .env && php artisan key:generate</p>
          <p className="text-slate-500 pt-1"># 3. Run database migrations with seed data</p>
          <p><span className="text-[#D4AF37]">$</span> php artisan migrate:fresh --seed</p>
          <p className="text-slate-500 pt-1"># 4. Link public storage for image uploads and launch server</p>
          <p><span className="text-[#D4AF37]">$</span> php artisan storage:link && php artisan serve</p>
        </div>
      </div>

      {/* Explorer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* File Tree Left 4 cols */}
        <div className="lg:col-span-4 bg-[#0E1B38] border border-[#1D3168] rounded-2xl p-4 space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block px-2">
            Laravel Project Source Files
          </span>

          <div className="space-y-1">
            {Object.keys(laravelFiles).map((filePath) => {
              const file = laravelFiles[filePath];
              const isSelected = selectedFile === filePath;
              return (
                <button
                  key={filePath}
                  onClick={() => setSelectedFile(filePath)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#1D3168] text-[#D4AF37] font-semibold border border-[#D4AF37]/50'
                      : 'text-slate-300 hover:bg-[#14244B] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <FileCode className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span className="truncate font-mono">{filePath}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-sans shrink-0">{file.category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Code Viewer Right 8 cols */}
        <div className="lg:col-span-8 bg-[#0E1B38] border border-[#1D3168] rounded-2xl overflow-hidden shadow-2xl flex flex-col">
          <div className="p-4 bg-[#0A1128] border-b border-[#1D3168] flex items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold text-white block">{selectedFile}</span>
              <span className="text-[11px] text-slate-400">{currentFile.description}</span>
            </div>

            <button
              onClick={handleCopyCode}
              className="px-3 py-1.5 text-xs bg-[#1D3168] hover:bg-[#14244B] text-slate-200 border border-[#1D3168] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          <pre className="p-5 font-mono text-xs text-slate-300 bg-[#060B18] overflow-x-auto max-h-[600px] leading-relaxed">
            <code>{currentFile.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
