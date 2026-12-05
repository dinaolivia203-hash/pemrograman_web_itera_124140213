'use strict';

/* =========================================================
   CampusFlow — Personal Dashboard
   Dina Olivia · NIM 124140213
   ========================================================= */

const STORAGE_KEY = 'campusflow:v1';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast?latitude=-5.36&longitude=105.31&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&timezone=Asia%2FJakarta';
const QUOTE_URL = 'https://dummyjson.com/quotes/random';
const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const ALL_DAYS = ['Minggu', ...DAYS];
const NOTE_COLORS = ['sage', 'butter', 'peach', 'sky'];
const SCHEDULE_TONES = ['#6eb5cf', '#ee7b5d', '#d1b24c', '#7fa88f', '#b69bc9'];

const PRIORITY_META = {
  tinggi: { label: 'Tinggi', rank: 0 },
  sedang: { label: 'Sedang', rank: 1 },
  rendah: { label: 'Rendah', rank: 2 }
};

const WEATHER_META = {
  0: { label: 'Cerah', nightLabel: 'Malam cerah', icon: '☀️', theme: 'sunny' },
  1: { label: 'Cerah berawan', nightLabel: 'Malam cerah', icon: '🌤️', theme: 'sunny' },
  2: { label: 'Berawan sebagian', nightLabel: 'Malam berawan', icon: '⛅', theme: 'sunny' },
  3: { label: 'Mendung', nightLabel: 'Malam mendung', icon: '☁️', theme: 'rain' },
  45: { label: 'Berkabut', icon: '🌫️', theme: 'rain' },
  48: { label: 'Kabut beku', icon: '🌫️', theme: 'rain' },
  51: { label: 'Gerimis ringan', icon: '🌦️', theme: 'rain' },
  53: { label: 'Gerimis', icon: '🌦️', theme: 'rain' },
  55: { label: 'Gerimis lebat', icon: '🌧️', theme: 'rain' },
  56: { label: 'Gerimis beku', icon: '🌧️', theme: 'rain' },
  57: { label: 'Gerimis beku lebat', icon: '🌧️', theme: 'rain' },
  61: { label: 'Hujan ringan', icon: '🌧️', theme: 'rain' },
  63: { label: 'Hujan', icon: '🌧️', theme: 'rain' },
  65: { label: 'Hujan lebat', icon: '🌧️', theme: 'storm' },
  66: { label: 'Hujan beku', icon: '🌧️', theme: 'storm' },
  67: { label: 'Hujan beku lebat', icon: '🌧️', theme: 'storm' },
  71: { label: 'Salju ringan', icon: '🌨️', theme: 'rain' },
  73: { label: 'Salju', icon: '🌨️', theme: 'rain' },
  75: { label: 'Salju lebat', icon: '❄️', theme: 'storm' },
  77: { label: 'Butiran salju', icon: '❄️', theme: 'rain' },
  80: { label: 'Hujan lokal', icon: '🌦️', theme: 'rain' },
  81: { label: 'Hujan lokal lebat', icon: '🌧️', theme: 'rain' },
  82: { label: 'Hujan lokal sangat lebat', icon: '⛈️', theme: 'storm' },
  85: { label: 'Hujan salju ringan', icon: '🌨️', theme: 'rain' },
  86: { label: 'Hujan salju lebat', icon: '🌨️', theme: 'storm' },
  95: { label: 'Badai petir', icon: '⛈️', theme: 'storm' },
  96: { label: 'Badai petir & hujan es', icon: '⛈️', theme: 'storm' },
  99: { label: 'Badai petir & hujan es lebat', icon: '⛈️', theme: 'storm' }
};

const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const PAUSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>';
const PENCIL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11a2.8 2.8 0 00-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>';
const TRASH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6"/><path d="M10 11v5M14 11v5"/></svg>';
const CALENDAR_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 9h18"/></svg>';

/* -------------------------
   Utility functions (arrow)
   ------------------------- */

const pad = (value) => String(value).padStart(2, '0');

const localDateISO = (date = new Date()) => {
  const copy = new Date(date);
  copy.setMinutes(copy.getMinutes() - copy.getTimezoneOffset());
  return copy.toISOString().slice(0, 10);
};

const addDays = (amount, base = new Date()) => {
  const date = new Date(base);
  date.setDate(date.getDate() + amount);
  return localDateISO(date);
};

const parseLocalDate = (isoDate) => new Date(`${isoDate}T00:00:00`);

const formatShortDate = (isoDate) => new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short'
}).format(parseLocalDate(isoDate));

const formatDueDate = (isoDate) => {
  const today = localDateISO();
  if (isoDate < today) return `Terlambat · ${formatShortDate(isoDate)}`;
  if (isoDate === today) return 'Hari ini';
  if (isoDate === addDays(1)) return 'Besok';
  if (isoDate === addDays(2)) return 'Lusa';
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  }).format(parseLocalDate(isoDate));
};

const formatClock = (date = new Date()) => new Intl.DateTimeFormat('id-ID', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false
}).format(date);

const formatLongDate = (date = new Date()) => new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
}).format(date);

const formatQuoteDate = (isoString) => {
  if (!isoString) return '';
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short'
  }).format(new Date(isoString));
};

const timeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#039;'
}[character]));

const createId = (prefix = 'item') => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

const getGreeting = (hour = new Date().getHours()) => {
  if (hour < 11) return 'Selamat pagi';
  if (hour < 15) return 'Selamat siang';
  if (hour < 19) return 'Selamat sore';
  return 'Selamat malam';
};

const getWeatherMeta = (code, isDay = 1) => {
  const meta = WEATHER_META[code] ?? WEATHER_META[2];
  if (!isDay && (code === 0 || code === 1)) {
    return { ...meta, label: meta.nightLabel ?? meta.label, icon: '☾' };
  }
  return meta;
};

/* -------------------------
   Data models (classes)
   ------------------------- */

class TaskItem {
  constructor({
    id = createId('task'),
    title = '',
    course = 'Umum',
    dueDate = localDateISO(),
    priority = 'sedang',
    completed = false,
    description = '',
    createdAt = new Date().toISOString()
  } = {}) {
    this.id = id;
    this.title = title;
    this.course = course || 'Umum';
    this.dueDate = /^\d{4}-\d{2}-\d{2}$/.test(dueDate) ? dueDate : localDateISO();
    this.priority = Object.hasOwn(PRIORITY_META, priority) ? priority : 'sedang';
    this.completed = completed === true || completed === 'true';
    this.description = description;
    this.createdAt = createdAt;
  }

  get overdue() {
    return !this.completed && this.dueDate < localDateISO();
  }

  get dueToday() {
    return !this.completed && this.dueDate === localDateISO();
  }

  get dueSoon() {
    return !this.completed && this.dueDate >= localDateISO() && this.dueDate <= addDays(3);
  }

  get priorityLabel() {
    return PRIORITY_META[this.priority]?.label ?? 'Sedang';
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      course: this.course,
      dueDate: this.dueDate,
      priority: this.priority,
      completed: this.completed,
      description: this.description,
      createdAt: this.createdAt
    };
  }

  static fromJSON(data = {}) {
    return new TaskItem(data);
  }
}

class ScheduleItem {
  constructor({
    id = createId('class'),
    course = '',
    day = 'Senin',
    start = '08:00',
    end = '10:00',
    room = ''
  } = {}) {
    this.id = id;
    this.course = course;
    this.day = DAYS.includes(day) ? day : 'Senin';
    this.start = /^\d{2}:\d{2}$/.test(start) ? start : '08:00';
    this.end = /^\d{2}:\d{2}$/.test(end) ? end : '10:00';
    this.room = room;
  }

  toJSON() {
    return {
      id: this.id,
      course: this.course,
      day: this.day,
      start: this.start,
      end: this.end,
      room: this.room
    };
  }

  static fromJSON(data = {}) {
    return new ScheduleItem(data);
  }
}

class NoteItem {
  constructor({
    id = createId('note'),
    title = '',
    content = '',
    color = 'sage',
    createdAt = new Date().toISOString()
  } = {}) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.color = NOTE_COLORS.includes(color) ? color : 'sage';
    this.createdAt = createdAt;
  }

  get dateLabel() {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short'
    }).format(new Date(this.createdAt));
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      content: this.content,
      color: this.color,
      createdAt: this.createdAt
    };
  }

  static fromJSON(data = {}) {
    return new NoteItem(data);
  }
}

/* -------------------------
   Application controller
   ------------------------- */

class DashboardApp {
  constructor() {
    this.els = {};
    this.dialogs = [];
    this.activeFilter = 'all';
    this.searchQuery = '';
    this.pendingConfirm = null;
    this.weatherLoading = false;
    this.quoteLoading = false;
    this.weatherError = false;
    this.timer = {
      total: 25 * 60,
      remaining: 25 * 60,
      running: false,
      intervalId: null
    };

    this.state = this.readStorage() ?? this.createDefaultState();
    this.cacheElements();
    this.bindEvents();
    this.renderAll();
    this.startClock();

    if (!this.hasStoredData()) {
      this.persist();
    }

    this.loadRemoteData();
  }

  createDefaultState() {
    const today = localDateISO();

    return {
      tasks: [
        new TaskItem({
          title: 'Revisi laporan praktikum Pemrograman Web',
          course: 'Pemrograman Web',
          dueDate: today,
          priority: 'tinggi',
          description: 'Rapikan bagian pembahasan, tangkapan layar, dan daftar pustaka.'
        }),
        new TaskItem({
          title: 'Kerjakan latihan graph traversal',
          course: 'Struktur Data',
          dueDate: addDays(1),
          priority: 'sedang',
          description: 'Latihan BFS dan DFS dari modul minggu ini.'
        }),
        new TaskItem({
          title: 'Baca jurnal UI/UX untuk proyek akhir',
          course: 'Interaksi Manusia & Komputer',
          dueDate: addDays(3),
          priority: 'rendah',
          description: 'Cari dua referensi tentang usability testing.'
        }),
        new TaskItem({
          title: 'Susun proposal proyek PBO',
          course: 'Pemrograman Berorientasi Objek',
          dueDate: addDays(5),
          priority: 'sedang',
          description: 'Tentukan studi kasus dan rancangan class diagram.'
        }),
        new TaskItem({
          title: 'Setor tugas kalkulus',
          course: 'Kalkulus',
          dueDate: addDays(-1),
          priority: 'tinggi',
          completed: true,
          description: 'Sudah dikumpulkan melalui LMS.'
        })
      ],
      schedules: [
        new ScheduleItem({ course: 'Pemrograman Web', day: 'Senin', start: '08:00', end: '10:30', room: 'Lab Komputer 3' }),
        new ScheduleItem({ course: 'Basis Data', day: 'Senin', start: '13:00', end: '15:30', room: 'Ruang B.201' }),
        new ScheduleItem({ course: 'Struktur Data', day: 'Selasa', start: '09:00', end: '11:30', room: 'Lab Komputer 1' }),
        new ScheduleItem({ course: 'Kalkulus', day: 'Selasa', start: '13:00', end: '14:40', room: 'Ruang GB.301' }),
        new ScheduleItem({ course: 'Interaksi Manusia & Komputer', day: 'Rabu', start: '10:00', end: '12:00', room: 'Ruang C.102' }),
        new ScheduleItem({ course: 'Praktikum PBO', day: 'Rabu', start: '14:00', end: '16:30', room: 'Lab RPL' }),
        new ScheduleItem({ course: 'Sistem Operasi', day: 'Kamis', start: '08:00', end: '10:00', room: 'Ruang A.204' }),
        new ScheduleItem({ course: 'Kecerdasan Buatan', day: 'Jumat', start: '09:00', end: '11:30', room: 'Lab AI' })
      ],
      notes: [
        new NoteItem({
          title: 'Target minggu ini',
          content: 'Selesaikan tiga tugas utama sebelum Jumat. Sisihkan 45 menit setiap malam untuk latihan struktur data.',
          color: 'sage'
        }),
        new NoteItem({
          title: 'Ide proyek akhir',
          content: 'Dashboard produktivitas yang bisa membaca jadwal, menyusun prioritas, dan menyarankan waktu fokus.',
          color: 'butter'
        }),
        new NoteItem({
          title: 'Catatan IMK',
          content: 'Visual hierarchy itu penting: satu layar cukup punya satu aksi utama yang benar-benar menonjol.',
          color: 'peach'
        }),
        new NoteItem({
          title: 'Baca nanti',
          content: 'Artikel tentang CSS container queries, View Transitions API, dan aksesibilitas komponen dialog.',
          color: 'sky'
        })
      ],
      quote: {
        text: 'Satu langkah kecil hari ini lebih baik daripada rencana besar yang tak pernah dimulai.',
        author: 'CampusFlow',
        source: 'local',
        fetchedAt: new Date().toISOString()
      },
      weather: null,
      meta: {
        createdAt: new Date().toISOString()
      }
    };
  }

  hasStoredData() {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      console.warn('localStorage tidak tersedia:', error);
      return false;
    }
  }

  readStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;

      const data = JSON.parse(raw);
      if (!data || typeof data !== 'object') return null;

      const fallback = this.createDefaultState();
      return {
        tasks: Array.isArray(data.tasks)
          ? data.tasks.map((item) => TaskItem.fromJSON(item))
          : fallback.tasks,
        schedules: Array.isArray(data.schedules)
          ? data.schedules.map((item) => ScheduleItem.fromJSON(item))
          : fallback.schedules,
        notes: Array.isArray(data.notes)
          ? data.notes.map((item) => NoteItem.fromJSON(item))
          : fallback.notes,
        quote: data.quote?.text ? data.quote : fallback.quote,
        weather: data.weather && typeof data.weather === 'object' ? data.weather : null,
        meta: { ...fallback.meta, ...(data.meta ?? {}) }
      };
    } catch (error) {
      console.warn('Data localStorage tidak dapat dibaca:', error);
      return null;
    }
  }

  persist() {
    try {
      const payload = {
        tasks: this.state.tasks.map((task) => task.toJSON()),
        schedules: this.state.schedules.map((schedule) => schedule.toJSON()),
        notes: this.state.notes.map((note) => note.toJSON()),
        quote: this.state.quote,
        weather: this.state.weather,
        meta: this.state.meta
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
      console.warn('Data gagal disimpan:', error);
      this.showToast('Data gagal disimpan. Periksa ruang penyimpanan browser.', 'error');
    }
  }

  cacheElements() {
    this.els = {
      greeting: document.querySelector('#greeting'),
      todayLabel: document.querySelector('#today-label'),
      liveClock: document.querySelector('#live-clock'),
      heroDay: document.querySelector('#hero-day'),
      heroSummary: document.querySelector('#hero-summary'),
      sidebarFocus: document.querySelector('#sidebar-focus'),
      sidebarFocusBtn: document.querySelector('#sidebar-focus-btn'),
      navTaskCount: document.querySelector('#nav-task-count'),

      quoteText: document.querySelector('#quote-text'),
      quoteAuthor: document.querySelector('#quote-author'),
      quoteRefresh: document.querySelector('#quote-refresh'),

      weatherCard: document.querySelector('#weather-card'),
      weatherIcon: document.querySelector('#weather-icon'),
      weatherTemp: document.querySelector('#weather-temp'),
      weatherDesc: document.querySelector('#weather-desc'),
      weatherFeels: document.querySelector('#weather-feels'),
      weatherHumidity: document.querySelector('#weather-humidity'),
      weatherWind: document.querySelector('#weather-wind'),
      weatherUpdated: document.querySelector('#weather-updated'),
      weatherRefresh: document.querySelector('#weather-refresh'),

      focusStatus: document.querySelector('#focus-status'),
      focusTime: document.querySelector('#focus-time'),
      focusRing: document.querySelector('#focus-ring'),
      focusToggle: document.querySelector('#focus-toggle'),
      focusReset: document.querySelector('#focus-reset'),
      focusNote: document.querySelector('#focus-note'),

      statCompleted: document.querySelector('#stat-completed'),
      statTotal: document.querySelector('#stat-total'),
      statCompletedSub: document.querySelector('#stat-completed-sub'),
      statUpcoming: document.querySelector('#stat-upcoming'),
      statUpcomingSub: document.querySelector('#stat-upcoming-sub'),
      statClasses: document.querySelector('#stat-classes'),
      statClassesSub: document.querySelector('#stat-classes-sub'),
      statNotes: document.querySelector('#stat-notes'),

      taskList: document.querySelector('#task-list'),
      taskSearch: document.querySelector('#task-search'),
      filterChips: [...document.querySelectorAll('.filter-chip')],
      taskProgressLabel: document.querySelector('#task-progress-label'),
      taskProgressBar: document.querySelector('#task-progress-bar'),
      taskProgressTrack: document.querySelector('#task-progress-track'),

      scheduleList: document.querySelector('#schedule-list'),
      nextClassText: document.querySelector('#next-class-text'),
      noteList: document.querySelector('#note-list'),

      taskDialog: document.querySelector('#task-dialog'),
      taskForm: document.querySelector('#task-form'),
      taskDialogTitle: document.querySelector('#task-dialog-title'),
      taskId: document.querySelector('#task-id'),
      taskTitle: document.querySelector('#task-title'),
      taskCourse: document.querySelector('#task-course'),
      taskDue: document.querySelector('#task-due'),
      taskPriority: document.querySelector('#task-priority'),
      taskCompleted: document.querySelector('#task-completed'),
      taskDescription: document.querySelector('#task-description'),
      taskSubmit: document.querySelector('#task-submit'),

      scheduleDialog: document.querySelector('#schedule-dialog'),
      scheduleForm: document.querySelector('#schedule-form'),
      scheduleDialogTitle: document.querySelector('#schedule-dialog-title'),
      scheduleId: document.querySelector('#schedule-id'),
      scheduleCourse: document.querySelector('#schedule-course'),
      scheduleDay: document.querySelector('#schedule-day'),
      scheduleStart: document.querySelector('#schedule-start'),
      scheduleEnd: document.querySelector('#schedule-end'),
      scheduleRoom: document.querySelector('#schedule-room'),
      scheduleHint: document.querySelector('#schedule-hint'),

      noteDialog: document.querySelector('#note-dialog'),
      noteForm: document.querySelector('#note-form'),
      noteDialogTitle: document.querySelector('#note-dialog-title'),
      noteId: document.querySelector('#note-id'),
      noteTitle: document.querySelector('#note-title'),
      noteContent: document.querySelector('#note-content'),

      confirmDialog: document.querySelector('#confirm-dialog'),
      confirmTitle: document.querySelector('#confirm-title'),
      confirmMessage: document.querySelector('#confirm-message'),
      confirmSubmit: document.querySelector('#confirm-submit'),
      confirmCancel: document.querySelector('#confirm-cancel'),

      toastContainer: document.querySelector('#toast-container')
    };

    this.dialogs = [...document.querySelectorAll('dialog')];
  }

  bindEvents() {
    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;

      if (event.target.closest('[data-open-task]')) {
        this.openTaskDialog();
        return;
      }

      if (event.target.closest('[data-open-schedule]')) {
        this.openScheduleDialog();
        return;
      }

      if (event.target.closest('[data-open-note]')) {
        this.openNoteDialog();
      }
    });

    document.querySelectorAll('[data-close-dialog]').forEach((button) => {
      button.addEventListener('click', () => this.closeDialog(button.dataset.closeDialog));
    });

    this.dialogs.forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });
    });

    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach((item) => item.classList.remove('is-active'));
        link.classList.add('is-active');
      });
    });

    document.addEventListener('input', (event) => {
      if (event.target.matches('input, select, textarea')) {
        event.target.classList.remove('is-invalid');
      }
    });

    this.els.filterChips.forEach((chip) => {
      chip.addEventListener('click', () => this.setTaskFilter(chip.dataset.filter));
    });

    this.els.taskSearch.addEventListener('input', ({ target }) => {
      this.searchQuery = target.value.trim().toLowerCase();
      this.renderTasks();
    });

    this.els.taskList.addEventListener('click', ({ target }) => {
      const trigger = target.closest('[data-action]');
      if (!trigger) return;
      const { action, id } = trigger.dataset;

      if (action === 'edit-task') this.openTaskDialog(id);
      if (action === 'delete-task') this.confirmDeleteTask(id);
    });

    this.els.taskList.addEventListener('change', ({ target }) => {
      if (target.matches('[data-action="toggle-task"]')) {
        this.toggleTask(target.dataset.id);
      }
    });

    this.els.taskForm.addEventListener('submit', (event) => this.handleTaskSubmit(event));

    this.els.scheduleList.addEventListener('click', ({ target }) => {
      const trigger = target.closest('[data-action]');
      if (!trigger) return;
      const { action, id } = trigger.dataset;

      if (action === 'edit-schedule') this.openScheduleDialog(id);
      if (action === 'delete-schedule') this.confirmDeleteSchedule(id);
    });

    this.els.scheduleForm.addEventListener('submit', (event) => this.handleScheduleSubmit(event));

    this.els.noteList.addEventListener('click', ({ target }) => {
      const trigger = target.closest('[data-action]');
      if (!trigger) return;
      const { action, id } = trigger.dataset;

      if (action === 'edit-note') this.openNoteDialog(id);
      if (action === 'delete-note') this.confirmDeleteNote(id);
    });

    this.els.noteForm.addEventListener('submit', (event) => this.handleNoteSubmit(event));

    this.els.quoteRefresh.addEventListener('click', () => this.fetchQuote(true));
    this.els.weatherRefresh.addEventListener('click', () => this.fetchWeather(true));
    this.els.focusToggle.addEventListener('click', () => this.toggleTimer());
    this.els.focusReset.addEventListener('click', () => this.resetTimer());

    this.els.sidebarFocusBtn.addEventListener('click', () => {
      document.querySelector('#focus-panel').scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (!this.timer.running) this.toggleTimer();
    });

    this.els.confirmCancel.addEventListener('click', () => {
      this.pendingConfirm = null;
      this.els.confirmDialog.close();
    });

    this.els.confirmSubmit.addEventListener('click', () => {
      const action = this.pendingConfirm;
      this.pendingConfirm = null;
      this.els.confirmDialog.close();
      if (typeof action === 'function') action();
    });

    this.els.confirmDialog.addEventListener('close', () => {
      this.pendingConfirm = null;
    });

    window.addEventListener('storage', (event) => {
      if (event.key !== STORAGE_KEY) return;
      const nextState = this.readStorage();
      if (!nextState) return;
      this.state = nextState;
      this.renderAll();
      this.showToast('Data diperbarui dari tab lain.', 'info');
    });
  }

  startClock() {
    this.updateClock();
    window.setInterval(() => this.updateClock(), 1000);
  }

  updateClock() {
    const now = new Date();
    this.els.liveClock.textContent = formatClock(now);
    this.els.todayLabel.textContent = formatLongDate(now);
    this.els.heroDay.textContent = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'short'
    }).format(now);
  }

  async loadRemoteData() {
    const eightHours = 8 * 60 * 60 * 1000;
    const quoteAge = this.state.quote.fetchedAt
      ? Date.now() - new Date(this.state.quote.fetchedAt).getTime()
      : Number.POSITIVE_INFINITY;
    const requests = [this.fetchWeather()];

    // Kutipan diperbarui otomatis bila cache sudah lebih dari 8 jam.
    if (quoteAge > eightHours) requests.push(this.fetchQuote());

    const results = await Promise.allSettled(requests);
    const failed = results.filter(({ status }) => status === 'rejected');
    if (failed.length) {
      console.warn(`${failed.length} data eksternal gagal dimuat.`);
    }
  }

  async fetchWeather(showToast = false) {
    if (this.weatherLoading) return null;
    this.weatherLoading = true;
    this.els.weatherRefresh.classList.add('is-spinning');

    try {
      const response = await fetch(WEATHER_URL, { cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      const { current } = data;
      if (!current || typeof current.temperature_2m !== 'number') {
        throw new Error('Format data cuaca tidak dikenali.');
      }

      this.state = {
        ...this.state,
        weather: {
          ...current,
          fetchedAt: new Date().toISOString()
        }
      };
      this.weatherError = false;
      this.persist();
      this.renderWeather();

      if (showToast) this.showToast('Cuaca terkini berhasil diperbarui.', 'success');
      return current;
    } catch (error) {
      console.warn('Cuaca gagal dimuat:', error);
      this.weatherError = true;
      this.renderWeather();
      if (showToast) this.showToast('Cuaca belum bisa dimuat. Periksa koneksi internetmu.', 'error');
      return null;
    } finally {
      this.weatherLoading = false;
      this.els.weatherRefresh.classList.remove('is-spinning');
    }
  }

  async fetchQuote(showToast = false) {
    if (this.quoteLoading) return null;
    this.quoteLoading = true;
    this.els.quoteRefresh.classList.add('is-spinning');

    try {
      const response = await fetch(QUOTE_URL, { cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      const { quote, author } = data;
      if (!quote) throw new Error('Kutipan tidak ditemukan.');

      this.state = {
        ...this.state,
        quote: {
          text: quote,
          author: author || 'Anonim',
          source: 'DummyJSON',
          fetchedAt: new Date().toISOString()
        }
      };
      this.persist();
      this.renderQuote();

      if (showToast) this.showToast('Kutipan baru sudah siap.', 'success');
      return quote;
    } catch (error) {
      console.warn('Kutipan gagal dimuat:', error);
      if (showToast) this.showToast('Kutipan belum bisa dimuat. Coba lagi nanti.', 'error');
      return null;
    } finally {
      this.quoteLoading = false;
      this.els.quoteRefresh.classList.remove('is-spinning');
    }
  }

  renderAll() {
    this.renderGreeting();
    this.renderQuote();
    this.renderWeather();
    this.renderStats();
    this.renderTasks();
    this.renderSchedule();
    this.renderNotes();
    this.renderFocusTimer();
    this.renderSidebarSummary();
  }

  renderGreeting() {
    this.els.greeting.innerHTML = `${getGreeting()}, <em>Dina</em>.`;
  }

  renderQuote() {
    const { text, author, source } = this.state.quote;
    this.els.quoteText.textContent = `“${text}”`;
    this.els.quoteAuthor.textContent = source === 'DummyJSON' ? `${author} · DummyJSON` : author;
    this.els.quoteRefresh.title = this.state.quote.fetchedAt
      ? `Diperbarui ${formatQuoteDate(this.state.quote.fetchedAt)}`
      : 'Ambil kutipan baru';
  }

  renderWeather() {
    const weather = this.state.weather;

    if (!weather) {
      this.els.weatherCard.dataset.theme = 'rain';
      this.els.weatherIcon.textContent = '☾';
      this.els.weatherTemp.textContent = '--';
      this.els.weatherDesc.textContent = this.weatherError
        ? 'Cuaca belum tersedia.'
        : 'Memuat cuaca terkini…';
      this.els.weatherFeels.textContent = '--°';
      this.els.weatherHumidity.textContent = '--%';
      this.els.weatherWind.textContent = '-- km/j';
      this.els.weatherUpdated.textContent = this.weatherError
        ? 'Periksa koneksi internet, lalu tekan tombol muat ulang.'
        : 'Menghubungkan ke Open-Meteo…';
      return;
    }

    const meta = getWeatherMeta(weather.weather_code, weather.is_day);
    this.els.weatherCard.dataset.theme = meta.theme;
    this.els.weatherIcon.textContent = meta.icon;
    this.els.weatherTemp.textContent = Math.round(weather.temperature_2m);
    this.els.weatherDesc.textContent = meta.label;
    this.els.weatherFeels.textContent = `${Math.round(weather.apparent_temperature)}°`;
    this.els.weatherHumidity.textContent = `${Math.round(weather.relative_humidity_2m)}%`;
    this.els.weatherWind.textContent = `${Math.round(weather.wind_speed_10m)} km/j`;
    this.els.weatherUpdated.textContent = weather.fetchedAt
      ? `Diperbarui ${new Date(weather.fetchedAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB · Open-Meteo`
      : 'Sumber: Open-Meteo';
  }

  renderStats() {
    const total = this.state.tasks.length;
    const completed = this.state.tasks.filter((task) => task.completed).length;
    const overdue = this.state.tasks.filter((task) => task.overdue).length;
    const soon = this.state.tasks.filter((task) => task.dueSoon).length;
    const attention = overdue + soon;
    const todayName = ALL_DAYS[new Date().getDay()];
    const todayClasses = this.state.schedules.filter((schedule) => schedule.day === todayName).length;

    this.els.statCompleted.textContent = pad(completed);
    this.els.statTotal.textContent = `/ ${pad(total)}`;
    this.els.statCompletedSub.textContent = total
      ? `${Math.round((completed / total) * 100)}% dari semua tugas`
      : 'Belum ada tugas';

    this.els.statUpcoming.textContent = pad(attention);
    this.els.statUpcomingSub.textContent = overdue
      ? `${overdue} terlambat · ${soon} mendatang`
      : 'Tenggat dalam 3 hari';

    this.els.statClasses.textContent = pad(this.state.schedules.length);
    this.els.statClassesSub.textContent = todayClasses
      ? `${todayClasses} kelas hari ini`
      : 'Tidak ada kelas hari ini';

    this.els.statNotes.textContent = pad(this.state.notes.length);
    this.els.navTaskCount.textContent = this.state.tasks.filter((task) => !task.completed).length;
  }

  renderSidebarSummary() {
    const pending = this.state.tasks.filter((task) => !task.completed);
    const todayTasks = pending.filter((task) => task.dueToday);
    const todayName = ALL_DAYS[new Date().getDay()];
    const todayClasses = this.state.schedules.filter((schedule) => schedule.day === todayName);
    const nextClass = this.getNextClass();

    if (todayTasks.length && todayClasses.length) {
      this.els.heroSummary.textContent = `${todayTasks.length} tugas menanti dan ${todayClasses.length} kelas hari ini. Atur ritmemu dengan tenang.`;
    } else if (todayTasks.length) {
      this.els.heroSummary.textContent = `${todayTasks.length} tugas menanti hari ini. Mulai dari yang paling kecil, lalu lanjutkan.`;
    } else if (todayClasses.length) {
      this.els.heroSummary.textContent = `${todayClasses.length} kelas hari ini. Sempatkan meninjau catatan sebelum masuk kelas.`;
    } else {
      this.els.heroSummary.textContent = 'Tidak ada kelas hari ini. Waktu yang tepat untuk mengejar satu deadline kecil.';
    }

    if (nextClass) {
      const when = nextClass.offset === 0
        ? 'Hari ini'
        : nextClass.offset === 1
          ? 'Besok'
          : nextClass.item.day;
      this.els.sidebarFocus.textContent = `${nextClass.item.course} ${when.toLowerCase()} pukul ${nextClass.item.start}. Siapkan fokusmu dari sekarang.`;
    } else if (pending.length) {
      this.els.sidebarFocus.textContent = `${pending.length} tugas belum selesai. Pilih satu dan mulai sesi fokus 25 menit.`;
    } else {
      this.els.sidebarFocus.textContent = 'Semua tugas beres. Nikmati jeda dan isi ulang energimu.';
    }
  }

  getNextClass() {
    const now = new Date();
    const currentDay = now.getDay();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    for (let offset = 0; offset < 7; offset += 1) {
      const dayName = ALL_DAYS[(currentDay + offset) % 7];
      const classes = this.state.schedules
        .filter((schedule) => schedule.day === dayName)
        .sort((first, second) => first.start.localeCompare(second.start));

      for (const item of classes) {
        if (offset === 0 && timeToMinutes(item.start) <= currentMinutes) continue;
        return { item, offset };
      }
    }

    return null;
  }

  setTaskFilter(filter) {
    this.activeFilter = filter;
    this.els.filterChips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.filter === filter);
    });
    this.renderTasks();
  }

  renderTasks() {
    const today = localDateISO();
    const filtered = this.state.tasks.filter((task) => {
      const haystack = `${task.title} ${task.course} ${task.description}`.toLowerCase();
      const matchesSearch = haystack.includes(this.searchQuery);

      if (!matchesSearch) return false;
      if (this.activeFilter === 'today') return task.dueDate === today && !task.completed;
      if (this.activeFilter === 'upcoming') return task.dueDate > today && !task.completed;
      if (this.activeFilter === 'done') return task.completed;
      return true;
    });

    const visibleTasks = [...filtered].sort((first, second) => {
      const completionOrder = Number(first.completed) - Number(second.completed);
      if (completionOrder !== 0) return completionOrder;
      if (first.dueDate !== second.dueDate) return first.dueDate.localeCompare(second.dueDate);
      return PRIORITY_META[first.priority].rank - PRIORITY_META[second.priority].rank;
    });

    this.els.taskList.innerHTML = visibleTasks.length
      ? visibleTasks.map((task) => this.taskTemplate(task)).join('')
      : this.taskEmptyTemplate();

    this.renderTaskProgress();
  }

  taskTemplate(task) {
    const { id, title, course, description, completed, priority, dueDate } = task;
    const due = this.getDueMeta(task);
    const actionLabel = completed ? 'Tandai belum selesai' : 'Tandai selesai';

    return `
      <article class="task-row ${completed ? 'is-complete' : ''}" data-id="${id}">
        <label class="task-check" title="${actionLabel}">
          <input
            type="checkbox"
            data-action="toggle-task"
            data-id="${id}"
            ${completed ? 'checked' : ''}
            aria-label="${actionLabel}: ${escapeHTML(title)}"
          >
          <span aria-hidden="true"></span>
        </label>
        <div class="task-body">
          <div class="task-title-row">
            <h3 title="${escapeHTML(title)}">${escapeHTML(title)}</h3>
            <span class="priority priority--${priority}">${task.priorityLabel}</span>
          </div>
          <div class="task-meta">
            <span class="course-tag">${escapeHTML(course)}</span>
            <span class="due ${due.className}" title="Tenggat ${formatShortDate(dueDate)}">
              ${CALENDAR_ICON}
              ${escapeHTML(due.label)}
            </span>
          </div>
          ${description ? `<p class="task-desc">${escapeHTML(description)}</p>` : ''}
        </div>
        <div class="task-actions">
          <button class="icon-btn" type="button" data-action="edit-task" data-id="${id}" aria-label="Edit ${escapeHTML(title)}" title="Edit tugas">
            ${PENCIL_ICON}
          </button>
          <button class="icon-btn" type="button" data-action="delete-task" data-id="${id}" aria-label="Hapus ${escapeHTML(title)}" title="Hapus tugas">
            ${TRASH_ICON}
          </button>
        </div>
      </article>
    `;
  }

  getDueMeta(task) {
    if (task.completed) return { label: 'Selesai', className: '' };
    if (task.overdue) return { label: formatDueDate(task.dueDate), className: 'is-overdue' };
    if (task.dueToday) return { label: 'Hari ini', className: 'is-today' };
    return { label: formatDueDate(task.dueDate), className: '' };
  }

  taskEmptyTemplate() {
    const title = this.searchQuery
      ? 'Tidak ada tugas yang cocok'
      : this.activeFilter === 'done'
        ? 'Belum ada tugas selesai'
        : 'Daftar tugasmu sedang bersih';
    const message = this.searchQuery
      ? 'Coba kata kunci lain atau hapus filter pencarian.'
      : this.activeFilter === 'done'
        ? 'Selesaikan satu tugas, lalu centang untuk melihatnya di sini.'
        : 'Tambahkan tugas baru agar semua deadline tetap terlihat rapi.';

    return `
      <div class="empty-state">
        <span class="empty-state-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M9 11l2 2 4-5"/><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4"/></svg>
        </span>
        <h3>${title}</h3>
        <p>${message}</p>
      </div>
    `;
  }

  renderTaskProgress() {
    const total = this.state.tasks.length;
    const completed = this.state.tasks.filter((task) => task.completed).length;
    const percent = total ? Math.round((completed / total) * 100) : 0;

    this.els.taskProgressLabel.textContent = `${percent}%`;
    this.els.taskProgressBar.style.width = `${percent}%`;
    this.els.taskProgressTrack.setAttribute('aria-valuenow', String(percent));
  }

  renderSchedule() {
    const todayName = ALL_DAYS[new Date().getDay()];

    this.els.scheduleList.innerHTML = DAYS.map((day) => {
      const classes = this.state.schedules
        .filter((schedule) => schedule.day === day)
        .sort((first, second) => first.start.localeCompare(second.start));
      const isToday = day === todayName;
      const entries = classes.length
        ? classes.map((item, index) => this.scheduleTemplate(item, index)).join('')
        : '<p class="schedule-empty">Tidak ada kelas</p>';

      return `
        <div class="schedule-day ${isToday ? 'is-today' : ''}">
          <div class="schedule-day-label">${day}</div>
          <div class="schedule-items">${entries}</div>
        </div>
      `;
    }).join('');

    this.renderNextClass();
  }

  scheduleTemplate(item, index) {
    const { id, course, start, end, room } = item;
    const tone = SCHEDULE_TONES[index % SCHEDULE_TONES.length];

    return `
      <div class="schedule-entry" style="--tone: ${tone}">
        <div class="schedule-entry-copy">
          <strong title="${escapeHTML(course)}">${escapeHTML(course)}</strong>
          <span>${start}–${end}${room ? ` · ${escapeHTML(room)}` : ''}</span>
        </div>
        <div class="schedule-actions">
          <button type="button" data-action="edit-schedule" data-id="${id}" aria-label="Edit ${escapeHTML(course)}" title="Edit jadwal">
            ${PENCIL_ICON}
          </button>
          <button type="button" data-action="delete-schedule" data-id="${id}" aria-label="Hapus ${escapeHTML(course)}" title="Hapus jadwal">
            ${TRASH_ICON}
          </button>
        </div>
      </div>
    `;
  }

  renderNextClass() {
    const next = this.getNextClass();
    if (!next) {
      this.els.nextClassText.textContent = 'Belum ada jadwal. Tambahkan kelas pertamamu.';
      return;
    }

    const when = next.offset === 0 ? 'Hari ini' : next.offset === 1 ? 'Besok' : next.item.day;
    this.els.nextClassText.innerHTML = `<strong>${escapeHTML(next.item.course)}</strong> · ${when}, pukul ${next.item.start}${next.item.room ? ` · ${escapeHTML(next.item.room)}` : ''}`;
  }

  renderNotes() {
    if (!this.state.notes.length) {
      this.els.noteList.innerHTML = '<div class="note-empty">Papan catatan masih kosong. Tambahkan ide atau pengingat pertamamu.</div>';
      return;
    }

    const notes = [...this.state.notes].sort((first, second) => second.createdAt.localeCompare(first.createdAt));
    this.els.noteList.innerHTML = notes.map((note) => this.noteTemplate(note)).join('');
  }

  noteTemplate(note) {
    const { id, title, content, color, dateLabel } = note;

    return `
      <article class="note-card" data-color="${color}">
        <div class="note-card-top">
          <h3>${escapeHTML(title)}</h3>
        </div>
        <p>${escapeHTML(content)}</p>
        <div class="note-card-foot">
          <span class="note-date">${dateLabel}</span>
          <div class="note-actions">
            <button type="button" data-action="edit-note" data-id="${id}" aria-label="Edit ${escapeHTML(title)}" title="Edit catatan">
              ${PENCIL_ICON}
            </button>
            <button type="button" data-action="delete-note" data-id="${id}" aria-label="Hapus ${escapeHTML(title)}" title="Hapus catatan">
              ${TRASH_ICON}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  openTaskDialog(taskId = null) {
    const task = taskId ? this.state.tasks.find((item) => item.id === taskId) : null;
    this.els.taskForm.reset();
    this.els.taskId.value = task?.id ?? '';
    this.els.taskDialogTitle.textContent = task ? 'Edit tugas' : 'Tugas baru';
    this.els.taskSubmit.textContent = task ? 'Simpan perubahan' : 'Simpan tugas';
    this.els.taskTitle.value = task?.title ?? '';
    this.els.taskCourse.value = task?.course ?? '';
    this.els.taskDue.value = task?.dueDate ?? localDateISO();
    this.els.taskPriority.value = task?.priority ?? 'sedang';
    this.els.taskCompleted.value = String(task?.completed ?? false);
    this.els.taskDescription.value = task?.description ?? '';

    this.els.taskForm.querySelectorAll('.is-invalid').forEach((input) => input.classList.remove('is-invalid'));
    this.els.taskDialog.showModal();
    window.setTimeout(() => this.els.taskTitle.focus(), 50);
  }

  handleTaskSubmit(event) {
    event.preventDefault();
    const formData = new FormData(this.els.taskForm);
    const title = String(formData.get('title') ?? '').trim();

    if (!title) {
      this.els.taskTitle.classList.add('is-invalid');
      this.els.taskTitle.focus();
      this.showToast('Judul tugas wajib diisi.', 'error');
      return;
    }

    const id = String(formData.get('id') ?? '');
    const existing = id ? this.state.tasks.find((task) => task.id === id) : null;
    const task = new TaskItem({
      id: existing?.id ?? createId('task'),
      title,
      course: String(formData.get('course') ?? '').trim(),
      dueDate: String(formData.get('dueDate') ?? localDateISO()),
      priority: String(formData.get('priority') ?? 'sedang'),
      completed: String(formData.get('completed') ?? 'false') === 'true',
      description: String(formData.get('description') ?? '').trim(),
      createdAt: existing?.createdAt ?? new Date().toISOString()
    });

    this.state = {
      ...this.state,
      tasks: existing
        ? this.state.tasks.map((item) => item.id === existing.id ? task : item)
        : [task, ...this.state.tasks]
    };

    this.persist();
    this.renderAll();
    this.closeDialog('task-dialog');
    this.showToast(existing ? 'Perubahan tugas tersimpan.' : 'Tugas baru berhasil ditambahkan.', 'success');
  }

  toggleTask(taskId) {
    const target = this.state.tasks.find((task) => task.id === taskId);
    if (!target) return;

    this.state = {
      ...this.state,
      tasks: this.state.tasks.map((task) => task.id === taskId
        ? new TaskItem({ ...task.toJSON(), completed: !task.completed })
        : task)
    };

    this.persist();
    this.renderAll();
    this.showToast(target.completed ? 'Tugas dibuka kembali.' : 'Satu tugas selesai. Kerja bagus!', 'success');
  }

  confirmDeleteTask(taskId) {
    const task = this.state.tasks.find((item) => item.id === taskId);
    if (!task) return;

    this.openConfirm({
      title: 'Hapus tugas ini?',
      message: `“${task.title}” akan dihapus permanen dari dashboard.`,
      confirmLabel: 'Hapus tugas',
      onConfirm: () => {
        this.state = {
          ...this.state,
          tasks: this.state.tasks.filter((item) => item.id !== taskId)
        };
        this.persist();
        this.renderAll();
        this.showToast('Tugas dihapus.', 'success');
      }
    });
  }

  openScheduleDialog(scheduleId = null) {
    const schedule = scheduleId
      ? this.state.schedules.find((item) => item.id === scheduleId)
      : null;
    this.els.scheduleForm.reset();
    this.els.scheduleId.value = schedule?.id ?? '';
    this.els.scheduleDialogTitle.textContent = schedule ? 'Edit jadwal' : 'Tambah jadwal';
    this.els.scheduleCourse.value = schedule?.course ?? '';
    this.els.scheduleDay.value = schedule?.day ?? 'Senin';
    this.els.scheduleStart.value = schedule?.start ?? '08:00';
    this.els.scheduleEnd.value = schedule?.end ?? '10:00';
    this.els.scheduleRoom.value = schedule?.room ?? '';
    this.els.scheduleHint.classList.remove('is-error');
    this.els.scheduleHint.textContent = 'Jam selesai harus lebih besar dari jam mulai.';

    this.els.scheduleForm.querySelectorAll('.is-invalid').forEach((input) => input.classList.remove('is-invalid'));
    this.els.scheduleDialog.showModal();
    window.setTimeout(() => this.els.scheduleCourse.focus(), 50);
  }

  handleScheduleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(this.els.scheduleForm);
    const course = String(formData.get('course') ?? '').trim();
    const start = String(formData.get('start') ?? '');
    const end = String(formData.get('end') ?? '');

    if (!course) {
      this.els.scheduleCourse.classList.add('is-invalid');
      this.els.scheduleCourse.focus();
      this.showToast('Nama mata kuliah wajib diisi.', 'error');
      return;
    }

    if (timeToMinutes(end) <= timeToMinutes(start)) {
      this.els.scheduleEnd.classList.add('is-invalid');
      this.els.scheduleHint.classList.add('is-error');
      this.els.scheduleHint.textContent = 'Jam selesai harus setelah jam mulai.';
      this.els.scheduleEnd.focus();
      this.showToast('Periksa kembali jam kuliah.', 'error');
      return;
    }

    const id = String(formData.get('id') ?? '');
    const existing = id ? this.state.schedules.find((schedule) => schedule.id === id) : null;
    const schedule = new ScheduleItem({
      id: existing?.id ?? createId('class'),
      course,
      day: String(formData.get('day') ?? 'Senin'),
      start,
      end,
      room: String(formData.get('room') ?? '').trim()
    });

    this.state = {
      ...this.state,
      schedules: existing
        ? this.state.schedules.map((item) => item.id === existing.id ? schedule : item)
        : [...this.state.schedules, schedule]
    };

    this.persist();
    this.renderAll();
    this.closeDialog('schedule-dialog');
    this.showToast(existing ? 'Jadwal berhasil diperbarui.' : 'Jadwal baru berhasil ditambahkan.', 'success');
  }

  confirmDeleteSchedule(scheduleId) {
    const schedule = this.state.schedules.find((item) => item.id === scheduleId);
    if (!schedule) return;

    this.openConfirm({
      title: 'Hapus jadwal ini?',
      message: `${schedule.course} hari ${schedule.day} pukul ${schedule.start} akan dihapus dari jadwal.`,
      confirmLabel: 'Hapus jadwal',
      onConfirm: () => {
        this.state = {
          ...this.state,
          schedules: this.state.schedules.filter((item) => item.id !== scheduleId)
        };
        this.persist();
        this.renderAll();
        this.showToast('Jadwal dihapus.', 'success');
      }
    });
  }

  openNoteDialog(noteId = null) {
    const note = noteId ? this.state.notes.find((item) => item.id === noteId) : null;
    this.els.noteForm.reset();
    this.els.noteId.value = note?.id ?? '';
    this.els.noteDialogTitle.textContent = note ? 'Edit catatan' : 'Catatan baru';
    this.els.noteTitle.value = note?.title ?? '';
    this.els.noteContent.value = note?.content ?? '';

    const selectedColor = note?.color ?? 'sage';
    const colorInput = this.els.noteForm.querySelector(`input[name="color"][value="${selectedColor}"]`);
    if (colorInput) colorInput.checked = true;

    this.els.noteForm.querySelectorAll('.is-invalid').forEach((input) => input.classList.remove('is-invalid'));
    this.els.noteDialog.showModal();
    window.setTimeout(() => this.els.noteTitle.focus(), 50);
  }

  handleNoteSubmit(event) {
    event.preventDefault();
    const formData = new FormData(this.els.noteForm);
    const title = String(formData.get('title') ?? '').trim();
    const content = String(formData.get('content') ?? '').trim();

    if (!title || !content) {
      if (!title) this.els.noteTitle.classList.add('is-invalid');
      if (!content) this.els.noteContent.classList.add('is-invalid');
      this.showToast('Judul dan isi catatan wajib diisi.', 'error');
      return;
    }

    const id = String(formData.get('id') ?? '');
    const existing = id ? this.state.notes.find((note) => note.id === id) : null;
    const note = new NoteItem({
      id: existing?.id ?? createId('note'),
      title,
      content,
      color: String(formData.get('color') ?? 'sage'),
      createdAt: existing?.createdAt ?? new Date().toISOString()
    });

    this.state = {
      ...this.state,
      notes: existing
        ? this.state.notes.map((item) => item.id === existing.id ? note : item)
        : [note, ...this.state.notes]
    };

    this.persist();
    this.renderAll();
    this.closeDialog('note-dialog');
    this.showToast(existing ? 'Catatan berhasil diperbarui.' : 'Catatan baru berhasil dibuat.', 'success');
  }

  confirmDeleteNote(noteId) {
    const note = this.state.notes.find((item) => item.id === noteId);
    if (!note) return;

    this.openConfirm({
      title: 'Hapus catatan ini?',
      message: `“${note.title}” akan dihapus dari papan catatan.`,
      confirmLabel: 'Hapus catatan',
      onConfirm: () => {
        this.state = {
          ...this.state,
          notes: this.state.notes.filter((item) => item.id !== noteId)
        };
        this.persist();
        this.renderAll();
        this.showToast('Catatan dihapus.', 'success');
      }
    });
  }

  openConfirm({ title, message, confirmLabel = 'Hapus', onConfirm }) {
    this.els.confirmTitle.textContent = title;
    this.els.confirmMessage.textContent = message;
    this.els.confirmSubmit.textContent = confirmLabel;
    this.pendingConfirm = onConfirm;
    this.els.confirmDialog.showModal();
  }

  toggleTimer() {
    if (this.timer.running) {
      window.clearInterval(this.timer.intervalId);
      this.timer.intervalId = null;
      this.timer.running = false;
      this.renderFocusTimer();
      return;
    }

    if (this.timer.remaining <= 0) {
      this.timer.remaining = this.timer.total;
    }

    this.timer.running = true;
    this.timer.intervalId = window.setInterval(() => {
      if (this.timer.remaining > 0) this.timer.remaining -= 1;

      if (this.timer.remaining <= 0) {
        window.clearInterval(this.timer.intervalId);
        this.timer.intervalId = null;
        this.timer.running = false;
        this.showToast('Sesi fokus selesai. Beri dirimu jeda 5 menit.', 'success');
      }

      this.renderFocusTimer();
    }, 1000);

    this.renderFocusTimer();
  }

  resetTimer() {
    window.clearInterval(this.timer.intervalId);
    this.timer.intervalId = null;
    this.timer.remaining = this.timer.total;
    this.timer.running = false;
    this.renderFocusTimer();
    this.showToast('Timer fokus diatur ulang ke 25 menit.', 'info');
  }

  renderFocusTimer() {
    const { total, remaining, running } = this.timer;
    const progress = ((total - remaining) / total) * 100;
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;
    const hasStarted = remaining < total && remaining > 0;

    this.els.focusTime.textContent = `${pad(minutes)}:${pad(seconds)}`;
    this.els.focusRing.style.setProperty('--progress', String(progress));
    this.els.focusStatus.textContent = running ? 'FOKUS' : remaining === 0 ? 'SELESAI' : hasStarted ? 'DIJEDA' : 'SIAP';
    this.els.focusStatus.classList.toggle('is-running', running);
    this.els.focusToggle.classList.toggle('is-paused', !running && hasStarted);
    this.els.focusToggle.innerHTML = running
      ? `${PAUSE_ICON} Jeda`
      : `${PLAY_ICON} ${hasStarted ? 'Lanjutkan' : 'Mulai fokus'}`;
    this.els.focusNote.textContent = running
      ? 'Sedang fokus. Matikan notifikasi dan biarkan dirimu tenggelam sebentar.'
      : remaining === 0
        ? 'Sesi selesai. Beri dirimu jeda 5 menit sebelum sesi berikutnya.'
        : hasStarted
          ? 'Timer dijeda. Lanjutkan saat pikiranmu sudah siap.'
          : 'Satu sesi, satu tujuan. Matikan notifikasi dan mulai.';
  }

  closeDialog(dialogId) {
    const dialog = document.getElementById(dialogId);
    if (dialog?.open) dialog.close();
  }

  showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    const icon = type === 'error' ? '!' : type === 'info' ? 'i' : '✓';
    toast.innerHTML = `
      <span class="toast-icon" aria-hidden="true">${icon}</span>
      <p>${escapeHTML(message)}</p>
    `;
    this.els.toastContainer.append(toast);

    window.setTimeout(() => {
      toast.classList.add('is-leaving');
      window.setTimeout(() => toast.remove(), 240);
    }, 3400);
  }
}

/* -------------------------
   Bootstrap
   ------------------------- */

const app = new DashboardApp();

// Ekspos instance untuk memudahkan pemeriksaan saat presentasi/praktikum.
window.campusFlow = app;
