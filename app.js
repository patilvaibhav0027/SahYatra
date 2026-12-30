/* SahYatra Shared Workflow Store, Validation, Confirmation Modal, History Logger & Fake Map */
(function (window, document) {
  'use strict';

  const STORAGE_KEY = 'sahyatra_state_v1';

  function nowIsoDate() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function addDaysIso(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function formatTimestamp(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) {
      return iso;
    }
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function createDefaultState() {
    const tomorrow = addDaysIso(1);
    const dayAfter = addDaysIso(2);
    const today = nowIsoDate();

    return {
      user: {
        employeeId: 'EMP-1024',
        full_name: 'Nisha Pandey',
        emp_email: 'nisha.pandey@company.com',
        phone_no: '+91 9876543210',
        department: 'Engineering',
        emp_role: 'Employee',
        active_role: 'Commuter',
        driver_verified: false,
        is_verified: true,
        total_points_balance: 120,
        member_since: 'Oct 2026',
        signed_in: true,
      },
      registered_users: [
        {
          employeeId: 'EMP-1024',
          full_name: 'Nisha Pandey',
          emp_email: 'nisha.pandey@company.com',
          phone_no: '+91 9876543210',
          department: 'Engineering',
        },
      ],
      vehicles: [
        {
          id: 'V-1',
          vehicle_type: 'Four-Wheeler',
          vehicle_model: 'Honda City ZX',
          registration_number: 'MH12AB1234',
          seating_capacity: 3,
          rc_number: 'RC Verified / PUC Valid',
          driving_license: 'MH12-20210045123',
        },
      ],
      redemptions: [],
      routes: [
        {
          id: 'RT-1',
          service_zone: 'Pune West (Kothrud / Baner / Hinjewadi)',
          start_location: 'Kothrud, Paud Road',
          start_lat: '18.5074',
          start_lng: '73.8077',
          destination_location: 'Hinjewadi Phase 2 Campus',
          preferred_time: '09:00',
          is_visible: false,
          days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
          primary: true,
        },
      ],
      rides: [
        {
          id: 'R-101',
          driverId: 'EMP-1049',
          driverName: 'Vaibhav Patil',
          vehicleType: 'Four-Wheeler',
          vehicleModel: 'Honda City ZX',
          plate: 'MH12XY4410',
          startLocation: 'Kothrud Stand',
          pickupPoints: 'Paud Phata, Chandni Chowk, Wakad',
          destination: 'Hinjewadi Phase 2 Campus',
          departureDate: tomorrow,
          departureTime: '08:50',
          availableSeats: 3,
          maxSeats: 3,
          status: 'Scheduled',
          isMine: false,
        },
        {
          id: 'R-102',
          driverId: 'EMP-1088',
          driverName: 'Rohan Kulkarni',
          vehicleType: 'Two-Wheeler',
          vehicleModel: 'Honda Activa 6G',
          plate: 'MH12PQ7721',
          startLocation: 'Karve Statue',
          pickupPoints: 'Vanaz Corner, Bavdhan',
          destination: 'Hinjewadi Phase 2 Campus',
          departureDate: tomorrow,
          departureTime: '09:05',
          availableSeats: 1,
          maxSeats: 1,
          status: 'Scheduled',
          isMine: false,
        },
        {
          id: 'R-103',
          driverId: 'EMP-1112',
          driverName: 'Sneha Joshi',
          vehicleType: 'Four-Wheeler',
          vehicleModel: 'Maruti Baleno',
          plate: 'MH12RS3309',
          startLocation: 'Bavdhan Chowk',
          pickupPoints: 'Chandni Chowk, Pashan Exit',
          destination: 'Magarpatta City',
          departureDate: dayAfter,
          departureTime: '09:15',
          availableSeats: 2,
          maxSeats: 3,
          status: 'Scheduled',
          isMine: false,
        },
        {
          id: 'R-104',
          driverId: 'EMP-1140',
          driverName: 'Ananya Deshmukh',
          vehicleType: 'Two-Wheeler',
          vehicleModel: 'TVS Jupiter',
          plate: 'MH12MN8842',
          startLocation: 'Baner Phata',
          pickupPoints: 'Balewadi Phata, Wakad Flyover',
          destination: 'Hinjewadi Phase 2 Campus',
          departureDate: tomorrow,
          departureTime: '09:10',
          availableSeats: 1,
          maxSeats: 1,
          status: 'Scheduled',
          isMine: false,
        },
        {
          id: 'R-105',
          driverId: 'EMP-1165',
          driverName: 'Amit Gokhale',
          vehicleType: 'Four-Wheeler',
          vehicleModel: 'Tata Nexon',
          plate: 'MH14KL5520',
          startLocation: 'Wakad Chowk',
          pickupPoints: 'Aundh Ravet Road, University Circle',
          destination: 'Magarpatta City',
          departureDate: today,
          departureTime: '18:15',
          availableSeats: 2,
          maxSeats: 3,
          status: 'Ongoing',
          isMine: false,
        },
        {
          id: 'R-201',
          driverId: 'EMP-1024',
          driverName: 'Nisha Pandey',
          vehicleType: 'Four-Wheeler',
          vehicleModel: 'Honda City ZX',
          plate: 'MH12AB1234',
          startLocation: 'Kothrud, Paud Road',
          pickupPoints: 'Vanaz Corner, Chandni Chowk',
          destination: 'Hinjewadi Phase 2 Campus',
          departureDate: tomorrow,
          departureTime: '09:00',
          availableSeats: 3,
          maxSeats: 3,
          status: 'Scheduled',
          isMine: true,
        },
        {
          id: 'R-202',
          driverId: 'EMP-1024',
          driverName: 'Nisha Pandey',
          vehicleType: 'Four-Wheeler',
          vehicleModel: 'Honda City ZX',
          plate: 'MH12AB1234',
          startLocation: 'Hinjewadi Phase 2 Campus',
          pickupPoints: 'Wakad Bridge, Bavdhan',
          destination: 'Kothrud, Paud Road',
          departureDate: today,
          departureTime: '18:30',
          availableSeats: 1,
          maxSeats: 3,
          status: 'Ongoing',
          isMine: true,
        },
      ],
      requests: [
        {
          id: 'REQ-101',
          rideId: 'R-101',
          commuterId: 'EMP-1024',
          commuterName: 'Nisha Pandey',
          driverName: 'Vaibhav Patil',
          vehicleType: 'Four-Wheeler',
          vehicleModel: 'Honda City ZX',
          startLocation: 'Kothrud Stand',
          pickupPoint: 'Paud Phata',
          destination: 'Hinjewadi Phase 2 Campus',
          departureDate: tomorrow,
          departureTime: '08:50',
          driverConfirmed: true,
          commuterConfirmed: false,
          status: 'Accepted',
          isMineAsCommuter: true,
          isIncomingForMe: false,
        },
        {
          id: 'REQ-102',
          rideId: 'R-102',
          commuterId: 'EMP-1024',
          commuterName: 'Nisha Pandey',
          driverName: 'Rohan Kulkarni',
          vehicleType: 'Two-Wheeler',
          vehicleModel: 'Honda Activa 6G',
          startLocation: 'Karve Statue',
          pickupPoint: 'Vanaz Corner',
          destination: 'Hinjewadi Phase 2 Campus',
          departureDate: tomorrow,
          departureTime: '09:05',
          driverConfirmed: false,
          commuterConfirmed: false,
          status: 'Pending',
          isMineAsCommuter: true,
          isIncomingForMe: false,
        },
        {
          id: 'REQ-201',
          rideId: 'R-201',
          commuterId: 'EMP-1049',
          commuterName: 'Vaibhav Patil',
          driverName: 'Nisha Pandey',
          vehicleType: 'Four-Wheeler',
          vehicleModel: 'Honda City ZX',
          startLocation: 'Kothrud, Paud Road',
          pickupPoint: 'Chandni Chowk',
          destination: 'Hinjewadi Phase 2 Campus',
          departureDate: tomorrow,
          departureTime: '09:00',
          driverConfirmed: false,
          commuterConfirmed: false,
          status: 'Pending',
          isMineAsCommuter: false,
          isIncomingForMe: true,
        },
        {
          id: 'REQ-202',
          rideId: 'R-201',
          commuterId: 'EMP-1112',
          commuterName: 'Sneha Joshi',
          driverName: 'Nisha Pandey',
          vehicleType: 'Four-Wheeler',
          vehicleModel: 'Honda City ZX',
          startLocation: 'Kothrud, Paud Road',
          pickupPoint: 'Vanaz Corner',
          destination: 'Hinjewadi Phase 2 Campus',
          departureDate: tomorrow,
          departureTime: '09:00',
          driverConfirmed: false,
          commuterConfirmed: false,
          status: 'Pending',
          isMineAsCommuter: false,
          isIncomingForMe: true,
        },
        {
          id: 'REQ-203',
          rideId: 'R-202',
          commuterId: 'EMP-1088',
          commuterName: 'Rohan Kulkarni',
          driverName: 'Nisha Pandey',
          vehicleType: 'Four-Wheeler',
          vehicleModel: 'Honda City ZX',
          startLocation: 'Hinjewadi Phase 2 Campus',
          pickupPoint: 'Wakad Bridge',
          destination: 'Kothrud, Paud Road',
          departureDate: today,
          departureTime: '18:30',
          driverConfirmed: true,
          commuterConfirmed: true,
          status: 'Confirmed',
          isMineAsCommuter: false,
          isIncomingForMe: true,
        },
      ],
      completedTrips: [
        {
          requestId: 'REQ-089',
          label: 'REQ-089 — Vaibhav Patil (Kothrud → Hinjewadi, 2026-12-01)',
          rated: false,
        },
        {
          requestId: 'REQ-084',
          label: 'REQ-084 — Sneha Joshi (Bavdhan → Hinjewadi, 2026-11-28)',
          rated: true,
        },
      ],
      feedback: [
        {
          id: 'FB-1',
          requestId: 'REQ-084',
          tripLabel: 'REQ-084 • Sneha Joshi',
          rating: 5,
          comments: 'On-time pickup at Bavdhan Chowk and comfortable ride.',
          createdAt: new Date().toISOString(),
        },
      ],
      history: [
        {
          id: 'HIS-3',
          timestamp: new Date().toISOString(),
          category: 'Booking',
          action: 'Ride Request Accepted by Driver',
          details: 'Vaibhav Patil accepted your seat request at Paud Phata (Kothrud Stand → Hinjewadi Phase 2 Campus).',
          status: 'Accepted',
        },
        {
          id: 'HIS-2',
          timestamp: new Date(Date.now() - 3600 * 1000).toISOString(),
          category: 'Scheduling',
          action: 'Hosted Ride Scheduled',
          details: 'Published Kothrud, Paud Road → Hinjewadi Phase 2 Campus with 3 seats (Honda City ZX).',
          status: 'Scheduled',
        },
        {
          id: 'HIS-1',
          timestamp: new Date(Date.now() - 7200 * 1000).toISOString(),
          category: 'Account',
          action: 'Corporate Profile Verified',
          details: 'Nisha Pandey (EMP-1024) verified corporate email and registered MH12AB1234.',
          status: 'Verified',
        },
      ],
    };
  }

  function saveLocalOnly(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore storage quota errors in private mode
    }
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const initial = createDefaultState();
        saveLocalOnly(initial);
        return initial;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.user || !Array.isArray(parsed.rides)) {
        const fallback = createDefaultState();
        saveLocalOnly(fallback);
        return fallback;
      }
      if (!parsed.schemaV2) {
        const defaults = createDefaultState();
        ['R-104', 'R-105'].forEach(function (rid) {
          if (!parsed.rides.some(function (r) { return r.id === rid; })) {
            const seedRide = defaults.rides.find(function (r) { return r.id === rid; });
            if (seedRide) {
              parsed.rides.push(seedRide);
            }
          }
        });
        parsed.schemaV2 = true;
        saveLocalOnly(parsed);
      }
      return parsed;
    } catch (err) {
      return createDefaultState();
    }
  }

  const IS_HTTP = typeof window !== 'undefined' && /^https?:/i.test(window.location.protocol);
  let _syncTimer = null;

  function syncToBackend(state) {
    if (!IS_HTTP || typeof window.fetch !== 'function') {
      return;
    }
    if (_syncTimer) {
      window.clearTimeout(_syncTimer);
    }
    _syncTimer = window.setTimeout(function () {
      window.fetch('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state),
        keepalive: true,
      }).catch(function () {});
    }, 120);
  }

  function syncFromBackend() {
    if (!IS_HTTP || typeof window.fetch !== 'function') {
      return Promise.resolve(null);
    }
    return window
      .fetch('/api/state', { cache: 'no-store' })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (remoteState) {
        if (remoteState && remoteState.user) {
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(remoteState));
          } catch (err) {}
          if (typeof SahYatraUI !== 'undefined' && SahYatraUI.syncRoleNav) {
            SahYatraUI.syncRoleNav(document);
          }
          window.dispatchEvent(new CustomEvent('sahyatra:synced', { detail: remoteState }));
        }
        return remoteState;
      })
      .catch(function () {
        return null;
      });
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore storage quota errors in private mode
    }
    syncToBackend(state);
  }

  function addHistory(category, action, details, status) {
    const state = loadState();
    state.history.unshift({
      id: 'HIS-' + Date.now(),
      timestamp: new Date().toISOString(),
      category: category || 'General',
      action: action,
      details: details,
      status: status || 'Logged',
    });
    if (state.history.length > 60) {
      state.history = state.history.slice(0, 60);
    }
    saveState(state);
    return state.history;
  }

  function renderHistoryList(container, filterCategory) {
    if (!container) {
      return;
    }
    const state = loadState();
    const items = (state.history || []).filter(function (entry) {
      return !filterCategory || filterCategory === 'All' || entry.category === filterCategory;
    });

    container.innerHTML = '';
    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-note';
      empty.textContent = 'No activity logs recorded for this category yet.';
      container.appendChild(empty);
      return;
    }

    items.forEach(function (entry) {
      const row = document.createElement('div');
      row.className = 'history-item';

      const left = document.createElement('div');
      left.className = 'history-main';

      const dot = document.createElement('span');
      dot.className = 'history-dot';

      const textBox = document.createElement('div');
      const title = document.createElement('h4');
      title.textContent = entry.action;
      const desc = document.createElement('p');
      desc.textContent = entry.details;
      textBox.appendChild(title);
      textBox.appendChild(desc);

      left.appendChild(dot);
      left.appendChild(textBox);

      const right = document.createElement('div');
      right.style.display = 'flex';
      right.style.flexDirection = 'column';
      right.style.alignItems = 'flex-end';
      right.style.gap = '0.35rem';

      const badge = document.createElement('span');
      badge.className = 'badge badge-soft';
      badge.textContent = entry.status;

      const time = document.createElement('span');
      time.className = 'history-time';
      time.textContent = formatTimestamp(entry.timestamp);

      right.appendChild(badge);
      right.appendChild(time);

      row.appendChild(left);
      row.appendChild(right);
      container.appendChild(row);
    });
  }

  /* Centralized Validators */
  const SahYatraValidate = {
    cleanText: function (value) {
      return String(value || '').replace(/\s+/g, ' ').trim();
    },
    isMeaningfulText: function (value, minLen) {
      const cleaned = this.cleanText(value);
      const min = minLen || 2;
      return cleaned.length >= min && /[A-Za-z0-9]/.test(cleaned);
    },
    isValidEmpId: function (value) {
      return /^[A-Za-z0-9-]{4,12}$/.test(this.cleanText(value));
    },
    isValidEmail: function (value) {
      const email = this.cleanText(value).toLowerCase();
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },
    isValidPhone: function (value) {
      const raw = this.cleanText(value);
      const digits = raw.replace(/\D/g, '');
      return /^[+]?[0-9\s-]{10,15}$/.test(raw) && digits.length >= 10 && digits.length <= 15;
    },
    isStrongPassword: function (value) {
      const pwd = String(value || '');
      return pwd.length >= 8 && pwd.length <= 64 && /[A-Za-z]/.test(pwd) && /[0-9]/.test(pwd);
    },
    isValidPlate: function (value) {
      const compact = this.cleanText(value).replace(/[\s-]+/g, '').toUpperCase();
      if (compact.length < 6 || compact.length > 15) {
        return false;
      }
      const standardIndian = /^[A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{1,4}$/;
      const bhSeries = /^[0-9]{2}BH[0-9]{4}[A-Z]{1,2}$/;
      return standardIndian.test(compact) || bhSeries.test(compact);
    },
    isValidLicense: function (value) {
      const lic = this.cleanText(value).toUpperCase();
      return /^[A-Z]{2}[0-9A-Z-]{6,18}$/.test(lic) && lic.length >= 8 && lic.length <= 20;
    },
    isFutureDateTime: function (dateStr, timeStr) {
      if (!dateStr || !timeStr) {
        return false;
      }
      const target = new Date(dateStr + 'T' + timeStr + ':00');
      if (Number.isNaN(target.getTime())) {
        return false;
      }
      return target.getTime() >= Date.now() - 60000;
    },
    seatLimitForType: function (vehicleType) {
      return vehicleType === 'Two-Wheeler' ? 1 : 6;
    },
    formatTime12h: function (time24) {
      if (!time24 || !time24.includes(':')) {
        return time24 || '';
      }
      const parts = time24.split(':');
      let hour = Number(parts[0]);
      const minute = parts[1];
      const suffix = hour >= 12 ? 'PM' : 'AM';
      hour = hour % 12 || 12;
      return String(hour).padStart(2, '0') + ':' + minute + ' ' + suffix;
    },
  };

  /* Accessible Confirmation Message Pop-up */
  function ensureModalDom() {
    let backdrop = document.getElementById('sy-modal-backdrop');
    if (backdrop) {
      return backdrop;
    }
    backdrop = document.createElement('div');
    backdrop.id = 'sy-modal-backdrop';
    backdrop.className = 'sy-modal-backdrop';
    backdrop.hidden = true;
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'sy-modal-title');

    backdrop.innerHTML =
      '<div class="sy-modal">' +
      '  <div class="sy-modal-head">' +
      '    <div>' +
      '      <span class="sy-modal-kicker" id="sy-modal-kicker">Confirmation</span>' +
      '      <h3 id="sy-modal-title">Confirm Action</h3>' +
      '    </div>' +
      '    <button type="button" class="sy-modal-close" id="sy-modal-close" aria-label="Close popup">&times;</button>' +
      '  </div>' +
      '  <p class="sy-modal-body" id="sy-modal-body"></p>' +
      '  <div class="sy-modal-details" id="sy-modal-details" hidden></div>' +
      '  <div class="sy-modal-actions" id="sy-modal-actions"></div>' +
      '</div>';

    document.body.appendChild(backdrop);
    return backdrop;
  }

  function showModal(options) {
    const backdrop = ensureModalDom();
    const kickerEl = document.getElementById('sy-modal-kicker');
    const titleEl = document.getElementById('sy-modal-title');
    const bodyEl = document.getElementById('sy-modal-body');
    const detailsEl = document.getElementById('sy-modal-details');
    const actionsEl = document.getElementById('sy-modal-actions');
    const closeBtn = document.getElementById('sy-modal-close');

    kickerEl.textContent = options.kicker || 'SahYatra Notification';
    titleEl.textContent = options.title || 'Confirmation';
    bodyEl.textContent = options.message || '';

    detailsEl.innerHTML = '';
    if (Array.isArray(options.details) && options.details.length > 0) {
      detailsEl.hidden = false;
      options.details.forEach(function (line) {
        const span = document.createElement('span');
        span.textContent = line;
        detailsEl.appendChild(span);
      });
    } else {
      detailsEl.hidden = true;
    }

    actionsEl.innerHTML = '';

    return new Promise(function (resolve) {
      function close(result) {
        backdrop.hidden = true;
        document.removeEventListener('keydown', onKey);
        resolve(result);
      }

      function onKey(e) {
        if (e.key === 'Escape') {
          close(false);
        }
      }

      if (options.isConfirm) {
        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'btn btn-sm btn-cyan-soft';
        cancelBtn.textContent = options.cancelText || 'Cancel';
        cancelBtn.addEventListener('click', function () {
          close(false);
        });
        actionsEl.appendChild(cancelBtn);
      }

      const confirmBtn = document.createElement('button');
      confirmBtn.type = 'button';
      confirmBtn.className = options.danger ? 'btn btn-sm btn-danger-soft' : 'btn btn-sm btn-cyan';
      confirmBtn.textContent = options.confirmText || 'OK';
      confirmBtn.addEventListener('click', function () {
        close(true);
      });
      actionsEl.appendChild(confirmBtn);

      closeBtn.onclick = function () {
        close(false);
      };
      backdrop.onclick = function (e) {
        if (e.target === backdrop) {
          close(false);
        }
      };

      document.addEventListener('keydown', onKey);
      backdrop.hidden = false;
      confirmBtn.focus();
    });
  }

  const SahYatraModal = {
    confirm: function (opts) {
      return showModal(Object.assign({ isConfirm: true, confirmText: 'Confirm', cancelText: 'Cancel' }, opts));
    },
    alert: function (opts) {
      return showModal(Object.assign({ isConfirm: false, confirmText: 'Got It' }, opts));
    },
  };

  /* Fake Route Map + Animated Car / Two-Wheeler Path Engine */
  const activeMapLoops = new WeakMap();

  function vehicleSpriteMarkup(vehicleType) {
    if (vehicleType === 'Two-Wheeler') {
      // Top-down / side-profile stylized Two-Wheeler pointing along +X axis
      return (
        '<g class="sy-bike-sprite">' +
        '  <circle cx="-11" cy="0" r="5" fill="#0a0a0a" stroke="#06b6d4" stroke-width="2" />' +
        '  <circle cx="11" cy="0" r="5" fill="#0a0a0a" stroke="#06b6d4" stroke-width="2" />' +
        '  <path d="M-11 0 L-2 -6 L7 -5 L11 0 M2 -6 L5 -11 L10 -11" fill="none" stroke="#0891b2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />' +
        '  <circle cx="0" cy="-11" r="3.5" fill="#0a0a0a" />' +
        '  <circle cx="15" cy="-4" r="2.2" fill="#facc15" />' +
        '</g>'
      );
    }
    // Stylized Four-Wheeler (Car) pointing along +X axis
    return (
      '<g class="sy-car-sprite">' +
      '  <rect x="-17" y="-9" width="34" height="18" rx="6" fill="#0a0a0a" stroke="#06b6d4" stroke-width="2" />' +
      '  <rect x="-7" y="-6.5" width="15" height="13" rx="3" fill="#e6fbff" />' +
      '  <rect x="13" y="-6.5" width="3" height="3.5" rx="1" fill="#facc15" />' +
      '  <rect x="13" y="3" width="3" height="3.5" rx="1" fill="#facc15" />' +
      '</g>'
    );
  }

  const SahYatraMap = {
    mount: function (container, options) {
      if (!container) {
        return;
      }
      const prevRaf = activeMapLoops.get(container);
      if (prevRaf) {
        window.cancelAnimationFrame(prevRaf);
      }

      const opts = options || {};
      const pickupLabel = opts.pickupLabel || 'Pickup Point';
      const dropLabel = opts.dropLabel || 'Office Campus';
      const startLabel = opts.startLabel || pickupLabel;
      const vehicleType = opts.vehicleType === 'Two-Wheeler' ? 'Two-Wheeler' : 'Four-Wheeler';
      const driverName = opts.driverName || 'Driver';
      const rideStatus = opts.rideStatus || opts.statusLabel || 'Scheduled';
      const vehicleWord = vehicleType === 'Two-Wheeler' ? 'Bike' : 'Car';

      container.innerHTML = '';

      const box = document.createElement('div');
      box.className = 'route-map-box';

      const head = document.createElement('div');
      head.className = 'route-map-head';

      const titleWrap = document.createElement('div');
      const title = document.createElement('h3');
      title.textContent = pickupLabel + ' \u2192 ' + dropLabel;
      const sub = document.createElement('p');
      sub.className = 'data-sub';
      sub.textContent =
        driverName + ' \u2022 ' + vehicleType + ' (' + vehicleWord + ') \u2022 Status: ' + rideStatus;
      titleWrap.appendChild(title);
      titleWrap.appendChild(sub);

      const badge = document.createElement('span');
      badge.className =
        rideStatus === 'Ongoing'
          ? 'badge badge-warn'
          : rideStatus === 'Completed'
            ? 'badge badge-dark'
            : rideStatus === 'Cancelled'
              ? 'badge badge-err'
              : 'badge badge-cyan';
      badge.textContent =
        rideStatus === 'Ongoing'
          ? vehicleWord + ' In Transit'
          : rideStatus === 'Completed'
            ? 'Completed'
            : rideStatus === 'Cancelled'
              ? 'Cancelled'
              : rideStatus;

      head.appendChild(titleWrap);
      head.appendChild(badge);
      box.appendChild(head);

      const svgWrap = document.createElement('div');
      svgWrap.className = 'route-map-svg-wrap';
      svgWrap.innerHTML =
        '<svg class="route-map-svg" viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Live route map from pickup to drop location">' +
        '  <defs>' +
        '    <pattern id="syGrid" width="40" height="40" patternUnits="userSpaceOnUse">' +
        '      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cffafe" stroke-width="1.2" />' +
        '    </pattern>' +
        '  </defs>' +
        '  <rect width="520" height="220" fill="#f0fdff" />' +
        '  <rect width="520" height="220" fill="url(#syGrid)" />' +
        '  <rect x="28" y="24" width="96" height="58" rx="10" fill="#dcfce7" opacity="0.75" />' +
        '  <rect x="200" y="136" width="128" height="56" rx="10" fill="#e0f2fe" opacity="0.85" />' +
        '  <rect x="372" y="114" width="112" height="72" rx="10" fill="#dcfce7" opacity="0.65" />' +
        '  <path d="M 15 170 L 505 170 M 160 15 L 160 205 M 345 15 L 345 205 M 20 65 L 500 65" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.9" />' +
        '  <path id="sy-route-bg" d="M 58 170 C 132 170, 148 92, 232 95 C 315 98, 342 145, 456 62" fill="none" stroke="#94a3b8" stroke-width="8" stroke-linecap="round" opacity="0.35" />' +
        '  <path id="sy-route-path" d="M 58 170 C 132 170, 148 92, 232 95 C 315 98, 342 145, 456 62" fill="none" stroke="#0891b2" stroke-width="4.5" stroke-dasharray="9 6" stroke-linecap="round" />' +
        '  <g transform="translate(58, 170)">' +
        '    <circle r="8" fill="#0891b2" stroke="#ffffff" stroke-width="2.5" />' +
        '    <text x="0" y="23" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Pickup</text>' +
        '  </g>' +
        '  <g transform="translate(232, 95)">' +
        '    <circle r="5.5" fill="#06b6d4" stroke="#ffffff" stroke-width="2" />' +
        '    <text x="0" y="-12" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0e7490">Midpoint</text>' +
        '  </g>' +
        '  <g transform="translate(456, 62)">' +
        '    <circle r="8.5" fill="#0a0a0a" stroke="#06b6d4" stroke-width="2.5" />' +
        '    <text x="0" y="-15" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0a0a0a">Drop</text>' +
        '  </g>' +
        '  <g id="sy-vehicle-marker" transform="translate(58, 170)">' +
        vehicleSpriteMarkup(vehicleType) +
        '  </g>' +
        '</svg>';
      box.appendChild(svgWrap);

      const progressTrack = document.createElement('div');
      progressTrack.className = 'route-progress-track';
      const progressFill = document.createElement('div');
      progressFill.className = 'route-progress-fill';
      progressTrack.appendChild(progressFill);
      box.appendChild(progressTrack);

      const controls = document.createElement('div');
      controls.className = 'route-map-controls';

      const legend = document.createElement('div');
      legend.className = 'route-map-legend';
      legend.innerHTML =
        '<span><i class="legend-dot" style="background:#0891b2"></i>Pickup: ' +
        pickupLabel.replace(/</g, '&lt;') +
        '</span>' +
        '<span><i class="legend-dot" style="background:#0a0a0a"></i>Drop: ' +
        dropLabel.replace(/</g, '&lt;') +
        '</span>' +
        '<span class="sy-eta-readout">Start: ' +
        startLabel.replace(/</g, '&lt;') +
        '</span>';

      controls.appendChild(legend);
      box.appendChild(controls);
      container.appendChild(box);

      const path = svgWrap.querySelector('#sy-route-path');
      const marker = svgWrap.querySelector('#sy-vehicle-marker');
      const readout = legend.querySelector('.sy-eta-readout');
      const totalLen = path.getTotalLength();

      const isMoving = rideStatus === 'Ongoing' || rideStatus === 'Preview';
      const isCompleted = rideStatus === 'Completed';
      const isCancelled = rideStatus === 'Cancelled';

      let progress = isCompleted ? 1 : 0;
      let lastTime = null;
      const durationMs = 7000;

      function updateVehiclePosition(t) {
        const clamped = Math.max(0, Math.min(1, t));
        const dist = clamped * totalLen;
        const pt = path.getPointAtLength(dist);
        const ahead = path.getPointAtLength(Math.min(totalLen, dist + 2));
        const behind = path.getPointAtLength(Math.max(0, dist - 2));
        const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
        marker.setAttribute(
          'transform',
          'translate(' + pt.x.toFixed(2) + ',' + pt.y.toFixed(2) + ') rotate(' + angle.toFixed(1) + ')'
        );

        const pct = Math.round(clamped * 100);
        progressFill.style.width = pct + '%';

        if (isCompleted) {
          readout.textContent = 'Ride Completed \u2022 Arrived at ' + dropLabel + ' (100%)';
        } else if (isCancelled) {
          readout.textContent = 'Ride Cancelled \u2022 Stopped at Pickup';
        } else if (rideStatus === 'Ongoing') {
          const minsLeft = Math.max(1, Math.round(18 * (1 - clamped)));
          readout.textContent =
            vehicleWord + ' en route to ' + dropLabel + ' \u2022 ' + pct + '% (' + minsLeft + ' min ETA)';
        } else if (rideStatus === 'Preview') {
          readout.textContent = 'Corridor preview \u2022 ' + pct + '%';
        } else {
          readout.textContent =
            'Waiting for ride to start at ' + pickupLabel + ' (0%)';
        }
      }

      function tick(ts) {
        if (!isMoving) {
          return;
        }
        if (lastTime === null) {
          lastTime = ts;
        }
        const delta = ts - lastTime;
        lastTime = ts;

        progress = (progress + delta / durationMs) % 1;
        updateVehiclePosition(progress);

        const id = window.requestAnimationFrame(tick);
        activeMapLoops.set(container, id);
      }

      updateVehiclePosition(progress);
      if (isMoving) {
        const id = window.requestAnimationFrame(tick);
        activeMapLoops.set(container, id);
      }
    },
  };

  function autoRejectSameRouteRequests(state, acceptedReq) {
    if (!state || !acceptedReq) {
      return [];
    }
    const targetStart = String(acceptedReq.startLocation || '').trim().toLowerCase();
    const targetDest = String(acceptedReq.destination || '').trim().toLowerCase();
    const rejected = [];

    (state.requests || []).forEach(function (req) {
      if (
        req.id === acceptedReq.id ||
        !req.isMineAsCommuter ||
        (req.status !== 'Pending' && req.status !== 'Accepted')
      ) {
        return;
      }
      const start = String(req.startLocation || '').trim().toLowerCase();
      const dest = String(req.destination || '').trim().toLowerCase();
      if (start === targetStart && dest === targetDest) {
        if (req.driverConfirmed) {
          const linkedRide = (state.rides || []).find(function (r) {
            return r.id === req.rideId;
          });
          if (linkedRide && linkedRide.availableSeats < linkedRide.maxSeats) {
            linkedRide.availableSeats += 1;
          }
        }
        req.status = 'Rejected';
        req.commuterConfirmed = false;
        req.rejectionReason = 'Auto-rejected: Another ride on the same route was accepted.';
        rejected.push(req);
      }
    });

    return rejected;
  }

  const SahYatraUI = {
    initTabs: function (root) {
      const scope = root || document;
      scope.querySelectorAll('[data-sy-tabs]').forEach(function (tabBar) {
        const groupName = tabBar.getAttribute('data-sy-tabs');
        const buttons = tabBar.querySelectorAll('[data-tab-target]');
        const panels = scope.querySelectorAll('[data-sy-tab-group="' + groupName + '"]');

        function activate(targetId) {
          buttons.forEach(function (btn) {
            const isMatch = btn.getAttribute('data-tab-target') === targetId;
            btn.classList.toggle('is-active', isMatch);
            btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
          });
          panels.forEach(function (panel) {
            const isMatch = panel.id === targetId;
            panel.hidden = !isMatch;
            panel.classList.toggle('is-active', isMatch);
          });
        }

        buttons.forEach(function (btn) {
          btn.addEventListener('click', function () {
            activate(btn.getAttribute('data-tab-target'));
          });
        });
      });
    },
    initCollapsibles: function (root) {
      const scope = root || document;
      scope.querySelectorAll('.sy-collapsible').forEach(function (card) {
        const btn = card.querySelector('.sy-collapse-toggle');
        const body = card.querySelector('.sy-collapse-body');
        if (!btn || !body) {
          return;
        }
        btn.addEventListener('click', function () {
          const willOpen = body.hidden;
          body.hidden = !willOpen;
          card.classList.toggle('is-open', willOpen);
          btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
          btn.textContent = willOpen ? 'Hide Content \u25b4' : 'Show Content \u25be';
        });
      });
    },
    syncRoleNav: function (root) {
      const scope = root || document;
      const state = loadState();
      const activeRole = (state.user && state.user.active_role) || 'Commuter';
      const isDriver = activeRole === 'Driver';

      scope.querySelectorAll('.site-nav').forEach(function (nav) {
        const ridesLink = nav.querySelector('a[href="rides.html"]');
        const offerLink = nav.querySelector('a[href="offer-ride.html"]');
        if (ridesLink) {
          ridesLink.hidden = isDriver;
          ridesLink.style.display = isDriver ? 'none' : '';
        }
        if (offerLink) {
          offerLink.hidden = !isDriver;
          offerLink.style.display = isDriver ? '' : 'none';
        }
      });
    },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      SahYatraUI.syncRoleNav(document);
      syncFromBackend();
    });
  } else {
    SahYatraUI.syncRoleNav(document);
    syncFromBackend();
  }

  function hasCompleteVehicle(state) {
    const vehicles = (state && state.vehicles) || [];
    return vehicles.some(function (v) {
      return (
        v &&
        SahYatraValidate.isMeaningfulText(v.vehicle_type, 2) &&
        SahYatraValidate.isMeaningfulText(v.vehicle_model, 2) &&
        SahYatraValidate.isValidPlate(v.registration_number) &&
        Number(v.seating_capacity) >= 1 &&
        SahYatraValidate.isMeaningfulText(v.rc_number, 2) &&
        SahYatraValidate.isValidLicense(v.driving_license)
      );
    });
  }

  window.SahYatraStore = {
    load: loadState,
    save: saveState,
    addHistory: addHistory,
    renderHistory: renderHistoryList,
    autoRejectSameRouteRequests: autoRejectSameRouteRequests,
    hasCompleteVehicle: hasCompleteVehicle,
    syncFromBackend: syncFromBackend,
    reset: function () {
      const fresh = createDefaultState();
      saveState(fresh);
      if (IS_HTTP && typeof window.fetch === 'function') {
        window.fetch('/api/state/reset', { method: 'POST' }).catch(function () {});
      }
      return fresh;
    },
  };
  window.SahYatraValidate = SahYatraValidate;
  window.SahYatraModal = SahYatraModal;
  window.SahYatraMap = SahYatraMap;
  window.SahYatraUI = SahYatraUI;
})(window, document);
