(() => {
  'use strict';

  const STORAGE_KEY = 'cics-equipment-desk-v1';
  const conditions = ['Good', 'Damaged', 'Missing', 'Maintenance'];
  const returnConditions = conditions.filter((condition) => condition !== 'Missing');
  const defaultCategories = [
    'Computer Equipment',
    'Networking Equipment',
    'Presentation Equipment',
    'Peripheral Devices',
    'Other Laboratory Equipment'
  ];
  const defaultOffices = [
    { id: 'comlab', name: 'Computer Laboratory (ComLab)' },
    { id: 'networking-lab', name: 'Networking Laboratory' },
    { id: 'cics-general', name: 'CICS General Laboratory' }
  ];
  const defaultOfficeByCategory = {
    'Computer Equipment': 'comlab',
    'Networking Equipment': 'networking-lab',
    'Presentation Equipment': 'cics-general',
    'Peripheral Devices': 'cics-general',
    'Other Laboratory Equipment': 'cics-general'
  };
  const sampleEquipment = [
    ['CICS-CE-001', 'Desktop Computer', 'Computer Equipment', 'Desktop workstation for laboratory activities.', 4, 'Good', '🖥️'],
    ['CICS-CE-002', 'Laptop Computer', 'Computer Equipment', 'Portable computer for academic presentations and activities.', 3, 'Good', '💻'],
    ['CICS-CE-003', 'Computer Monitor', 'Computer Equipment', '24-inch display for laboratory use.', 4, 'Good', '🖥️'],
    ['CICS-CE-004', 'Keyboard', 'Computer Equipment', 'USB keyboard for a desktop computer.', 6, 'Good', '⌨️'],
    ['CICS-CE-005', 'Computer Mouse', 'Computer Equipment', 'USB optical mouse.', 6, 'Good', '🖱️'],
    ['CICS-NE-001', 'Router', 'Networking Equipment', 'Wireless router for networking exercises.', 2, 'Good', '📡'],
    ['CICS-NE-002', 'Network Switch', 'Networking Equipment', '24-port network switch for laboratory activities.', 2, 'Good', '🔌'],
    ['CICS-NE-003', 'Ethernet Cable', 'Networking Equipment', 'Patch cable for network setup and testing.', 8, 'Good', '🧵'],
    ['CICS-PE-001', 'Projector', 'Presentation Equipment', 'Portable projector for classroom presentations.', 2, 'Good', '📽️'],
    ['CICS-PE-002', 'Projector Screen', 'Presentation Equipment', 'Portable pull-up projection screen.', 2, 'Good', '🎞️'],
    ['CICS-PD-001', 'Printer', 'Peripheral Devices', 'Color inkjet printer for laboratory use.', 1, 'Good', '🖨️'],
    ['CICS-PD-003', 'Webcam', 'Peripheral Devices', 'USB webcam for online activities.', 2, 'Good', '📷']
  ];

  const seedEquipmentImages = {
    'CICS-CE-001': { path: 'assets/images/cics-ce-001.jpg', credit: 'Unsplash', source: 'https://unsplash.com/license' },
    'CICS-CE-002': { path: 'assets/images/cics-ce-002.jpg', credit: 'Unsplash', source: 'https://unsplash.com/license' },
    'CICS-CE-003': { path: 'assets/images/cics-ce-003.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png' },
    'CICS-CE-004': { path: 'assets/images/cics-ce-004.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Wired_usb_Keyboard_from_backlink.jpg' },
    'CICS-CE-005': { path: 'assets/images/cics-ce-005.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Acer_USB_Wired_Optical_Scroll_Mouse.jpg' },
    'CICS-CE-006': { path: 'assets/images/cics-ce-006.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Computer_case_-_Full_Tower.jpg' },
    'CICS-NE-001': { path: 'assets/images/cics-ne-001.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_Router_(48767215803).jpg' },
    'CICS-NE-002': { path: 'assets/images/cics-ne-002.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Brocade_FES24_Front.jpg' },
    'CICS-NE-003': { path: 'assets/images/cics-ne-003.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Patch_cable_with_RJ45_connector.jpg' },
    'CICS-NE-004': { path: 'assets/images/cics-ne-004.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Cable_stripper,_cable_tester_(RJ45,_RJ11),_LSA-Tool_and_crimping_tool.jpg' },
    'CICS-NE-005': { path: 'assets/images/cics-ne-005.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Crimpzange_RJ45_-_RJ11_-_RJ12_-_IMGP1079.JPG' },
    'CICS-PE-001': { path: 'assets/images/cics-pe-001.jpg', credit: 'Dave Pape (Public domain)', source: 'https://commons.wikimedia.org/wiki/File:InFocus_IN34.jpg' },
    'CICS-PE-002': { path: 'assets/images/cics-pe-002.jpg', credit: 'AV Hire London (CC BY 2.0)', source: 'https://www.flickr.com/photos/56507339@N02/5570906972' },
    'CICS-PE-003': { path: 'assets/images/cics-pe-003.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:NEMA-1_extension_cord.jpg' },
    'CICS-PE-004': { path: 'assets/images/cics-pe-004.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:HDMI_Cable_1.JPG' },
    'CICS-PE-005': { path: 'assets/images/cics-pe-005.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:VGA_Cable_1.JPG' },
    'CICS-PD-001': { path: 'assets/images/cics-pd-001.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Canon_imagePROGRAF_PRO-300_A3%2B_Color_Photo_ink-jet_Printer.jpg' },
    'CICS-PD-002': { path: 'assets/images/cics-pd-002.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Logitech-usb-speakers.jpg' },
    'CICS-PD-003': { path: 'assets/images/cics-pd-003.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Webcam_01.jpg' },
    'CICS-PD-004': { path: 'assets/images/cics-pd-004.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:DPA_dfacto_Vocal_wired_first_edition.jpg' },
    'CICS-PD-005': { path: 'assets/images/cics-pd-005.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Xbox360_Wired_Headset.png' },
    'CICS-OL-001': { path: 'assets/images/cics-ol-001.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Faratel_6KW_voltage_stabilizer_trans_IO.jpg' },
    'CICS-OL-002': { path: 'assets/images/cics-ol-002.jpg', credit: 'Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Spike_buster-Spike_suppressor-electric-wire-_extension-cord.jpg' },
    'CICS-OL-003': { path: 'assets/images/laboratory-equipment-kit.png', credit: 'Provided project asset', source: '' }
  };

  let state;
  let notice = null;
  let lastReminderDate = '';
  let equipmentFilter = { search: '', category: 'all', availability: 'all' };
  let requestFilter = { status: 'all' };
  let transactionFilter = { search: '', status: 'all', dateField: 'submitted', date: '', sort: 'newest' };
  let selectedAccountId = '';
  let selectedEquipmentId = '';
  let pendingRequestEquipmentId = '';
  let selectedTicketId = '';
  let selectedAgreementId = '';
  let selectedLiabilityId = '';
  let selectedDamageId = '';
  let selectedNotificationId = '';
  let signOutConfirmOpen = false;

  const app = document.getElementById('app');
  const nowDate = () => {
    const date = new Date();
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  };
  const dateOffset = (value, days) => {
    const date = new Date(`${value}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  };
  const isValidDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value)
    && !Number.isNaN(new Date(`${value}T00:00:00Z`).getTime())
    && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
  const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const encode = (value) => escapeHtml(value);
  const moneyDate = (date) => date ? new Date(`${date}T00:00:00`).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—';
  const daysUntil = (date) => Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${nowDate()}T00:00:00Z`)) / 86400000);
  const returnCountdown = (date) => {
    const days = daysUntil(date);
    return days < 0 ? `Overdue by ${Math.abs(days)} day${Math.abs(days) === 1 ? '' : 's'}`
      : days === 0 ? 'Due today' : days === 1 ? 'Due tomorrow' : `${days} days remaining`;
  };
  const fullName = (userId) => state.users.find((user) => user.id === userId)?.name || 'Unknown user';
  const equipmentById = (id) => state.equipment.find((item) => item.id === id);
  const officeById = (id) => state.offices.find((office) => office.id === id);
  const currentUser = () => state.users.find((user) => user.id === state.session) || null;
  const roleLabel = (role) => ({ admin: 'System administrator', staff: 'Office administrator', borrower: 'Student / faculty borrower' })[role] || role;
  const isStaff = (user) => user && ['admin', 'staff'].includes(user.role);

  function createInitialState() {
    const categories = defaultCategories.map((name) => ({ id: uid('cat'), name, officeId: defaultOfficeByCategory[name] }));
    return {
      offices: [
        { id: 'comlab', name: 'ComLab', description: 'Computer laboratory', inChargeId: null },
        { id: 'internetlab', name: 'Internet Lab', description: 'Internet laboratory', inChargeId: null },
        { id: 'roboticslab', name: 'Robotics Lab', description: 'Robotics laboratory', inChargeId: null },
        { id: 'facultyoffice', name: 'Faculty Office', description: 'CICS faculty office', inChargeId: null },
        { id: 'netlab', name: 'NetLab', description: 'Networking laboratory', inChargeId: null }
      ],
      users: [],
      offices: defaultOffices,
      equipment: sampleEquipment.map(([code, name, category, description, quantity, condition, icon]) => ({
        id: uid('eq'), code, name, category, description, quantity, available: condition === 'Good' ? quantity : 0, borrowed: 0,
        condition, image: seedEquipmentImages[code]?.path || '', imageSource: seedEquipmentImages[code]?.source || '',
        imageCredit: seedEquipmentImages[code]?.credit || '', icon,
        officeId: category === 'Networking Equipment' ? 'netlab'
          : category === 'Presentation Equipment' ? 'facultyoffice'
            : category === 'Peripheral Devices' ? 'comlab'
              : 'comlab',
        accessibility: 'Student'
      })),
      categories,
      requests: [],
      transactions: [],
      notifications: [],
      activities: [],
      printerAppointments: [],
      damageReports: [],
      incidents: [],
      session: null,
      nextRequest: 1
    };
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return createInitialState();
      const parsed = JSON.parse(saved);
      const fresh = createInitialState();
      const usedApprovedInvoices = new Set();
      const highestRequestNumber = Array.isArray(parsed.requests)
        ? parsed.requests.reduce((highest, request) => Math.max(highest, Number(request.number) || 0), 0)
        : 0;
      const migratedRequests = Array.isArray(parsed.requests) ? parsed.requests.map((request) => {
        const migrated = { ...request };
        if (migrated.status === 'Approved') {
          migrated.approvedAt = migrated.approvedAt || migrated.createdAt;
          const existingInvoice = migrated.invoiceNumber;
          const validExistingInvoice = /^CICS-\d{4}-\d{5,}$/.test(existingInvoice || '');
          if (!validExistingInvoice || usedApprovedInvoices.has(existingInvoice)) {
            migrated.invoiceNumber = requestInvoiceNumber(
              migrated,
              [...usedApprovedInvoices].map((invoiceNumber) => ({ invoiceNumber }))
            );
          }
          usedApprovedInvoices.add(migrated.invoiceNumber);
        } else {
          delete migrated.invoiceNumber;
          delete migrated.approvedAt;
        }
        return migrated;
      }) : [];
      const savedIncidents = Array.isArray(parsed.incidents) ? parsed.incidents : [];
      const savedIncidentIds = new Set(savedIncidents.map((incident) => incident.id));
      const migratedLegacyIncidents = Array.isArray(parsed.requests) ? parsed.requests.flatMap((request) =>
        (request.damageReports || []).filter((report) => !savedIncidentIds.has(report.id)).map((report) => ({
          ...report,
          id: report.id || uid('incident'),
          requestId: request.id,
          transactionId: (Array.isArray(parsed.transactions) ? parsed.transactions : []).find((item) => item.requestId === request.id)?.id || '',
          borrowerId: request.borrowerId,
          type: 'Damaged',
          occurredAt: String(report.reportedAt || request.createdAt || nowDate()).slice(0, 10),
          status: report.status === 'Rejected' ? 'Rejected' : 'Pending Investigation'
        }))) : [];
      return {
        ...fresh,
        ...parsed,
        users: Array.isArray(parsed.users) ? parsed.users : [],
        offices: Array.isArray(parsed.offices) && parsed.offices.length ? parsed.offices : fresh.offices,
        equipment: Array.isArray(parsed.equipment) ? parsed.equipment.map((item) => {
          const seededImage = seedEquipmentImages[item.code];
          const legacySeedPath = `assets/images/${String(item.code).toLowerCase()}.jpg`;
          const savedImage = item.image === legacySeedPath
            || (item.code === 'CICS-CE-001' && item.image === 'assets/images/desktop-computer.jpg')
            ? ''
            : item.image;
          const image = savedImage || seededImage?.path || '';
          const isSeededImage = image === seededImage?.path;
          return {
            ...item,
            officeId: fresh.offices.some((office) => office.id === item.officeId) ? item.officeId
              : item.category === 'Networking Equipment' ? 'netlab'
                : item.category === 'Presentation Equipment' ? 'facultyoffice'
                  : 'comlab',
            accessibility: item.accessibility || 'Student',
            image,
            imageSource: item.imageSource || (isSeededImage ? seededImage?.source : '') || '',
            imageCredit: item.imageCredit || (isSeededImage ? seededImage?.credit : '') || '',
            borrowed: Number.isInteger(item.borrowed) ? item.borrowed : Math.max(0, item.quantity - item.available)
          };
        }) : fresh.equipment,
        categories: Array.isArray(parsed.categories)
          ? parsed.categories.map((category) => ({ ...category, officeId: category.officeId || defaultOfficeByCategory[category.name] || 'cics-general' }))
          : fresh.categories,
        requests: Array.isArray(parsed.requests) ? parsed.requests : [],
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
        notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
        activities: Array.isArray(parsed.activities) ? parsed.activities : [],
        printerAppointments: Array.isArray(parsed.printerAppointments) ? parsed.printerAppointments : [],
        damageReports: Array.isArray(parsed.damageReports) ? parsed.damageReports : [],
        incidents: [...migratedLegacyIncidents, ...savedIncidents],
        nextRequest: Math.max(Number(parsed.nextRequest) || 1, highestRequestNumber + 1)
      };
    } catch (error) {
      console.error('Unable to load CICS equipment data from LocalStorage.', error);
      throw new Error('Saved system data could not be read. Clear this site’s LocalStorage to start again.');
    }
  }

  function officeName(officeId) {
    return state.offices.find((office) => office.id === officeId)?.name || 'Unassigned office';
  }

  function categoryOfficeId(categoryName) {
    const category = state.categories.find((item) => item.name === categoryName);
    return category?.officeId || defaultOfficeByCategory[categoryName] || 'cics-general';
  }

  function equipmentOfficeId(item) {
    return item?.officeId || categoryOfficeId(item?.category || '');
  }

  function requestOfficeId(request) {
    if (request?.officeId && state.offices.some((office) => office.id === request.officeId)) return request.officeId;
    const offices = [...new Set((request?.items || []).map((entry) => equipmentOfficeId(equipmentById(entry.equipmentId))).filter(Boolean))];
    return offices.length === 1 ? offices[0] : '';
  }

  function staffOfficeId(user) {
    if (user?.officeId && state.offices.some((office) => office.id === user.officeId)) return user.officeId;
    const legacyRequest = state.requests.find((request) => request.assignedTo === user?.id);
    return requestOfficeId(legacyRequest) || 'cics-general';
  }

  function canManageRequest(user, request) {
    if (user?.role === 'admin') return true;
    if (user?.role !== 'staff' || !request) return false;
    const officeId = requestOfficeId(request);
    return officeId ? officeId === staffOfficeId(user) : request.assignedTo === user.id;
  }

  function canManageEquipment(user, item, categoryName = '') {
    if (user?.role === 'admin') return true;
    if (user?.role !== 'staff') return false;
    return (item ? equipmentOfficeId(item) : categoryOfficeId(categoryName)) === staffOfficeId(user);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Unable to save CICS equipment data to LocalStorage.', error);
      throw new Error('Your browser could not save this change. LocalStorage may be full or disabled.');
    }
  }

  function readEquipmentImage(file) {
    const supportedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!supportedTypes.includes(file.type)) {
      return Promise.reject(new Error('Choose a JPG, PNG, or WebP picture.'));
    }
    if (file.size > 10 * 1024 * 1024) {
      return Promise.reject(new Error('Choose a picture smaller than 10 MB.'));
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('The selected picture could not be read.'));
      reader.onload = () => {
        const image = new Image();
        image.onerror = () => reject(new Error('The selected file is not a readable picture.'));
        image.onload = () => {
          if (image.width * image.height > 40000000) {
            reject(new Error('Choose a picture with dimensions under 40 megapixels.'));
            return;
          }
          const scale = Math.min(1, 1000 / image.width, 1000 / image.height);
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const context = canvas.getContext('2d');
          if (!context) {
            reject(new Error('Your browser could not process this picture.'));
            return;
          }
          context.fillStyle = '#fff';
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          try {
            const imageData = canvas.toDataURL('image/jpeg', 0.78);
            if (imageData.length > 700000) {
              reject(new Error('This picture is still too large after compression. Choose a smaller picture.'));
              return;
            }
            resolve(imageData);
          } catch (error) {
            console.error('Unable to encode the selected equipment picture.', error);
            reject(new Error('The selected picture could not be processed.'));
          }
        };
        image.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  function log(action, details, actorId = currentUser()?.id || null) {
    state.activities.unshift({ id: uid('act'), actorId, action, details, at: new Date().toISOString() });
    state.activities = state.activities.slice(0, 250);
  }

  function notify(userId, message, context = {}) {
    if (!userId) return;
    if (context.sourceKey && state.notifications.some((item) => item.userId === userId && item.sourceKey === context.sourceKey)) return;
    state.notifications.unshift({
      id: uid('note'), userId, message, requestId: context.requestId || '',
      sourceKey: context.sourceKey || '', read: false, at: new Date().toISOString()
    });
  }

  function notifyRequestTeam(request, message, sourceKey = '') {
    const officeId = requestOfficeId(request);
    state.users.filter((user) => user.active
      && (user.role === 'admin' || (user.role === 'staff' && staffOfficeId(user) === officeId)))
      .forEach((user) => notify(user.id, message, { requestId: request.id, sourceKey: sourceKey ? `${sourceKey}:${user.id}` : '' }));
  }

  function ensureReturnReminders() {
    let changed = false;
    state.transactions.filter((transaction) => transaction.status === 'Borrowed').forEach((transaction) => {
      const days = daysUntil(transaction.returnDate);
      if (days > 3) return;
      const request = state.requests.find((item) => item.id === transaction.requestId);
      if (!request) return;
      const borrower = state.users.find((item) => item.id === request.borrowerId);
      const equipment = request.items.map((entry) => `${equipmentById(entry.equipmentId)?.name || 'Equipment'} × ${entry.quantity}`).join(', ');
      const returnStatus = days < 0 ? `Overdue by ${Math.abs(days)} day(s)` : days === 0 ? 'Due today' : `Due in ${days} day(s)`;
      const message = `Request #${request.number} for ${borrower?.name || 'the borrower'}: ${equipment}. ${returnStatus}; return date ${moneyDate(transaction.returnDate)}.`;
      const key = `return-reminder:${transaction.id}:${transaction.returnDate}:${nowDate()}`;
      const before = state.notifications.length;
      notify(request.borrowerId, message, { requestId: request.id, sourceKey: `${key}:${request.borrowerId}` });
      notifyRequestTeam(request, message, key);
      changed = changed || state.notifications.length !== before;
    });
    if (changed) saveState();
    return changed;
  }

  function flash(message, type = 'success') {
    notice = { message, type };
  }

  function displayNotice() {
    if (!notice) return '';
    const html = `<div class="alert ${notice.type === 'error' ? 'error' : 'success'}" role="status">${encode(notice.message)}</div>`;
    notice = null;
    return html;
  }

  async function passwordDigest(password) {
    if (!window.crypto?.subtle) {
      throw new Error('Password hashing is unavailable in this browser context. Open this app through localhost or a secure browser context.');
    }
    const bytes = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  async function createPasswordHash(password) {
    const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');
    return { salt, hash: await passwordDigest(`${salt}:${password}`) };
  }

  async function ensureDemoAccount({ email, password, name, role, institutionalId, affiliation, verified }) {
    let account = state.users.find((user) => user.email.toLowerCase() === email);
    let changed = false;
    if (!account && role === 'admin') {
      account = state.users.find((user) => user.email.toLowerCase() === 'admin@test.local' && user.role === 'admin');
      if (account) {
        account.email = email;
        changed = true;
      }
    }
    if (!account && role === 'borrower') {
      account = state.users.find((user) => user.email.toLowerCase() === 'borrower@test.local' && user.role === 'borrower');
      if (account) {
        account.email = email;
        changed = true;
      }
    }
    if (!account) {
      account = {
        id: uid('user'), email, name, institutionalId, affiliation, role, accountType: role === 'borrower' ? 'Student' : 'Administrator',
        active: true, verified, createdAt: new Date().toISOString()
      };
      state.users.push(account);
      changed = true;
    }
    const matchesPassword = account.passwordSalt
      ? await passwordDigest(`${account.passwordSalt}:${password}`) === account.passwordHash
      : false;
    if (!matchesPassword) {
      const passwordRecord = await createPasswordHash(password);
      account.passwordSalt = passwordRecord.salt;
      account.passwordHash = passwordRecord.hash;
      changed = true;
    }
    if (account.role !== role || !account.active || account.verified !== verified) changed = true;
    account.role = role;
    account.active = true;
    account.verified = verified;
    return changed;
  }

  async function ensureDemoAccounts() {
    const adminChanged = await ensureDemoAccount({
      email: 'john.fredrick.lim@gmail.com', password: 'johnfredricklim', name: 'Prof John Fredrick Lim',
      role: 'admin', institutionalId: 'DEMO-ADMIN-1', affiliation: 'CICS', verified: true
    });
    const legacyAdminChanged = await ensureDemoAccount({
      email: 'admin@test.com', password: 'admin123', name: 'CICS Administrator',
      role: 'admin', institutionalId: 'DEMO-ADMIN', affiliation: 'CICS', verified: true
    });
    const borrowerChanged = await ensureDemoAccount({
      email: 'borrower@test.com', password: 'borrower123', name: 'CICS Test Borrower',
      role: 'borrower', institutionalId: 'DEMO-BORROWER', affiliation: 'BSIT', verified: true
    });
    return adminChanged || legacyAdminChanged || borrowerChanged;
  }

  function route() {
    const value = location.hash.replace(/^#\/?/, '');
    return value || (currentUser() ? 'dashboard' : 'login');
  }

  function navigate(page) {
    if (location.hash === `#${page}`) render();
    else location.hash = page;
  }

  function badge(status) {
    const key = String(status).toLowerCase();
    const tone = ['approved', 'returned', 'good', 'available', 'active', 'completed', 'reviewed'].includes(key) ? 'green'
      : key.includes('pending') || ['borrowed', 'maintenance', 'active borrowing'].includes(key) ? 'amber'
        : ['rejected', 'cancelled', 'damaged', 'damage reported', 'missing', 'lost', 'overdue', 'unavailable', 'inactive'].includes(key) ? 'red' : 'muted';
    return `<span class="badge ${tone}">${encode(status)}</span>`;
  }

  function requestInvoiceNumber(request, requests = state?.requests || []) {
    const year = new Date(request.approvedAt || request.createdAt).getFullYear();
    const prefix = `CICS-${year}-`;
    const used = new Set(requests.map((item) => item.invoiceNumber).filter(Boolean));
    const sequences = [...used]
      .filter((invoice) => invoice.startsWith(prefix))
      .map((invoice) => Number(invoice.slice(prefix.length)))
      .filter(Number.isInteger);
    let sequence = Math.max(request.number || 0, ...sequences, 0) + 1;
    while (used.has(`${prefix}${String(sequence).padStart(5, '0')}`)) sequence += 1;
    return `${prefix}${String(sequence).padStart(5, '0')}`;
  }

  function requestClaimGuide(request, user) {
    if (request.status !== 'Approved' || user.role !== 'borrower' || request.borrowerId !== user.id) return '';
    const itemRows = request.items.map((entry) => {
      const item = equipmentById(entry.equipmentId);
      const office = officeById(item?.officeId);
      const officer = office?.inChargeId ? fullName(office.inChargeId) : 'Unassigned';
      return `<tr><td>${encode(item?.name || 'Removed equipment')}</td><td>${encode(item?.code || '-')}</td><td>${entry.quantity}</td><td>${encode(office?.name || '-')}</td><td>${encode(officer)}</td></tr>`;
    }).join('');
    return `<section class="claim-guide" aria-label="Approved request claim guide">
      <div class="claim-guide-heading"><div><b>Approved request invoice</b><strong>${encode(request.invoiceNumber)}</strong></div><span>Use this information to fill out the downloaded forms.</span></div>
      <p>Print or download both forms, fill them in by hand, and present them with your valid school ID to the officer in charge when claiming the equipment.</p>
      <div class="table-wrap"><table><thead><tr><th>Equipment</th><th>Code</th><th>Qty.</th><th>Office</th><th>Officer in charge</th></tr></thead><tbody>${itemRows}</tbody></table></div>
      <div class="claim-dates"><span>Claim date: <b>${moneyDate(request.borrowDate)}</b></span><span>Return date: <b>${moneyDate(request.returnDate)}</b></span><span>Approved by: <b>${encode(fullName(request.reviewedBy))}</b></span></div>
    </section>`;
  }

  function requestItemsMarkup(request) {
    return (request.items || []).map((entry) => {
      const item = equipmentById(entry.equipmentId);
      return `<span>${encode(item?.name || 'Removed equipment')} × ${entry.quantity}</span>`;
    }).join('');
  }

  function requestModificationForms(request, transaction, user) {
    const changes = request.modificationRequests || [];
    const pending = changes.some((change) => change.status === 'Pending');
    const history = changes.length
      ? `<div class="modification-history">${changes.map((change) => `<p><b>${encode(change.type)} ${encode(change.status.toLowerCase())}</b>${change.reason ? ` · ${encode(change.reason)}` : ''}${change.reviewReason ? ` · Review: ${encode(change.reviewReason)}` : ''}</p>`).join('')}</div>`
      : '';
    if (user.role === 'borrower') {
      if (pending) return `<section class="modification-panel">${history}<p class="request-sub">A change request is waiting for office review.</p></section>`;
      const cancelAndReschedule = request.status === 'Approved' && !transaction;
      const canExtend = transaction?.status === 'Borrowed';
      if (!cancelAndReschedule && !canExtend) return history ? `<section class="modification-panel">${history}</section>` : '';
      return `<details class="modification-panel"><summary>Manage this transaction</summary>${history}
        ${cancelAndReschedule ? `<form data-action="modify-request" class="form-stack modification-form"><input type="hidden" name="request_id" value="${encode(request.id)}"><input type="hidden" name="type" value="Cancellation">
          <label>Cancellation reason<textarea name="reason" rows="2" maxlength="500" required></textarea></label><button class="button danger-outline">Request cancellation</button></form>
          <form data-action="modify-request" class="form-stack modification-form"><input type="hidden" name="request_id" value="${encode(request.id)}"><input type="hidden" name="type" value="Rescheduling">
          <div class="form-grid"><label>New pickup date<input type="date" name="borrowDate" min="${nowDate()}" value="${request.borrowDate}" required></label><label>New expected return<input type="date" name="returnDate" min="${nowDate()}" value="${request.returnDate}" required></label></div>
          <label>Reason<textarea name="reason" rows="2" maxlength="500" required></textarea></label><button class="button secondary">Request rescheduling</button></form>` : ''}
        ${canExtend ? `<form data-action="modify-request" class="form-stack modification-form"><input type="hidden" name="request_id" value="${encode(request.id)}"><input type="hidden" name="type" value="Extension">
          <label>Proposed return date<input type="date" name="returnDate" min="${request.returnDate}" value="${dateOffset(request.returnDate, 1)}" required></label>
          <label>Reason for extension<textarea name="reason" rows="2" maxlength="500" required></textarea></label><button class="button secondary">Request extension</button></form>` : ''}
      </details>`;
    }
    if (!isStaff(user) || !canManageRequest(user, request)) return '';
    const auditHistory = request.auditHistory || [];
    const auditMarkup = auditHistory.length ? `<div class="audit-history"><b>Administrator change history</b>${auditHistory.map((entry) => `<p>${new Date(entry.at).toLocaleString()} · ${encode(fullName(entry.actorId))}: ${encode(entry.changes.join('; '))}${entry.reason ? ` · ${encode(entry.reason)}` : ''}</p>`).join('')}</div>` : '';
    if (!pending) return auditMarkup;
    return `<section class="modification-panel"><h4>Pending student changes</h4>${changes.filter((change) => change.status === 'Pending').map((change) => `<article class="modification-review"><p><b>${encode(change.type)} request</b> · Submitted ${new Date(change.requestedAt).toLocaleString()}</p>
      ${change.toBorrowDate ? `<p>Pickup: ${moneyDate(change.fromBorrowDate)} → ${moneyDate(change.toBorrowDate)}</p>` : ''}
      ${change.toReturnDate ? `<p>Return: ${moneyDate(change.fromReturnDate)} → ${moneyDate(change.toReturnDate)}</p>` : ''}
      <p>${encode(change.reason)}</p><form data-action="review-modification" class="form-stack review-form"><input type="hidden" name="request_id" value="${encode(request.id)}"><input type="hidden" name="change_id" value="${encode(change.id)}"><input name="reviewReason" placeholder="Reason if rejecting" aria-label="Reason if rejecting this change"><button class="button small primary" name="decision" value="Approved">Approve</button><button class="button small danger-outline" name="decision" value="Rejected">Reject</button></form>
    </article>`).join('')}${history}${auditMarkup}</section>`;
  }

  const incidentOpen = (incident) => !['Closed', 'Rejected'].includes(incident.status);

  function incidentCaseMarkup(incident, user) {
    const request = state.requests.find((item) => item.id === incident.requestId);
    const transaction = state.transactions.find((item) => item.id === incident.transactionId);
    const item = equipmentById(incident.equipmentId);
    const staffCanManage = isStaff(user) && request && canManageRequest(user, request);
    const borrowerCanAct = user.role === 'borrower' && incident.borrowerId === user.id;
    const incidentType = incident.type === 'Missing parts/accessories' ? 'Missing parts / accessories' : incident.type;
    return `<article class="incident-card">
      <header><div><b>REQ-${String(request?.number || '').padStart(4, '0')} · ${encode(item?.name || 'Removed equipment')} × ${incident.quantity}</b>
        <p>${encode(incidentType)} · Occurred ${moneyDate(incident.occurredAt)} · Reported ${new Date(incident.reportedAt).toLocaleString()}</p></div>${badge(incident.status)}</header>
      <p>${encode(incident.description)}</p>
      ${incident.missingComponents ? `<p><b>Missing components:</b> ${encode(incident.missingComponents)}</p>` : ''}
      ${incident.imageData ? `<img class="incident-evidence" src="${encode(incident.imageData)}" alt="Evidence attached to incident report">` : ''}
      ${incident.assessment ? `<p><b>Assessment:</b> ${encode(incident.assessment)}</p>` : ''}
      ${incident.resolutionType ? `<p><b>Resolution type:</b> ${encode(incident.resolutionType)}</p>` : ''}
      ${incident.resolution ? `<p><b>Approved resolution:</b> ${encode(incident.resolution)}</p>` : ''}
      ${incident.actionCompleted ? `<p><b>Borrower action:</b> ${encode(incident.actionCompleted)}</p>` : ''}
      ${incident.actionEvidence ? `<img class="incident-evidence" src="${encode(incident.actionEvidence)}" alt="Evidence submitted for completed action">` : ''}
      ${incident.verificationNotes ? `<p><b>Verification:</b> ${encode(incident.verificationNotes)}</p>` : ''}
      ${incident.closedAt ? `<small>Closed ${new Date(incident.closedAt).toLocaleString()} by ${encode(fullName(incident.closedBy))}</small>` : ''}
      ${borrowerCanAct && incident.status === 'Awaiting Student Action' ? `<form data-action="incident-student-action" class="form-stack incident-form">
        <input type="hidden" name="incident_id" value="${encode(incident.id)}">
        <label>Describe the approved action you completed<textarea name="actionCompleted" rows="2" maxlength="1000" required></textarea></label>
        <label>Completion evidence (optional)<input type="file" name="actionEvidence" accept="image/jpeg,image/png,image/webp"><small class="field-help">JPG, PNG, or WebP, up to 10 MB before compression.</small></label>
        <button class="button primary">Submit for administrator verification</button></form>` : ''}
      ${staffCanManage && incident.status === 'Pending Investigation' ? `<form data-action="incident-start-assessment" class="incident-actions"><input type="hidden" name="incident_id" value="${encode(incident.id)}"><button class="button small primary">Start assessment</button></form>` : ''}
      ${staffCanManage && incident.status === 'Under Assessment' ? `<form data-action="incident-assign-resolution" class="form-stack incident-form">
        <input type="hidden" name="incident_id" value="${encode(incident.id)}">
        <label>Assessment notes<textarea name="assessment" rows="2" maxlength="1000" required>${encode(incident.assessment || '')}</textarea></label>
        <label>Resolution type<select name="resolutionType" required><option value="">Select an approved action</option>${['Repair', 'Replacement', 'Recovery', 'Referral under school policy', 'Other / no student action'].map((type) => `<option ${incident.resolutionType === type ? 'selected' : ''}>${type}</option>`).join('')}</select></label>
        <label>Approved resolution<textarea name="resolution" rows="2" maxlength="1000" placeholder="Record the action approved under school policy. Do not assign an automatic fine or replacement." required>${encode(incident.resolution || '')}</textarea></label>
        <div class="incident-actions"><button class="button small primary" name="decision" value="Awaiting Student Action">Assign student action</button><button class="button small secondary" name="decision" value="Resolved">Resolve without student action</button></div></form>` : ''}
      ${staffCanManage && incident.status === 'Awaiting Verification' ? `<form data-action="incident-verify" class="form-stack incident-form">
        <input type="hidden" name="incident_id" value="${encode(incident.id)}">
        <label>Verification notes (optional)<textarea name="verificationNotes" rows="2" maxlength="1000"></textarea></label>
        <button class="button small primary">Verify completion and resolve</button></form>` : ''}
      ${staffCanManage && incident.status === 'Resolved' ? `<form data-action="incident-close" class="incident-actions"><input type="hidden" name="incident_id" value="${encode(incident.id)}"><button class="button small primary">Close incident</button></form>` : ''}
      ${transaction?.status === 'Clearance Pending' ? '<p class="incident-clearance-note">The physical return is recorded; this transaction remains pending until every incident is cleared.</p>' : ''}
    </article>`;
  }

  function damageReportWorkflow(request, transaction, user) {
    const incidents = state.incidents.filter((incident) => incident.requestId === request.id);
    const history = incidents.length
      ? `<div class="incident-list">${incidents.map((incident) => incidentCaseMarkup(incident, user)).join('')}</div>`
      : '';
    if (user.role !== 'borrower' || request.borrowerId !== user.id || transaction?.status !== 'Borrowed') {
      return history ? `<section class="modification-panel incident-panel"><h4>Incident accountability</h4>${history}</section>` : '';
    }
    const reportedQuantities = new Map();
    incidents.filter(incidentOpen).forEach((incident) => {
      reportedQuantities.set(incident.equipmentId, (reportedQuantities.get(incident.equipmentId) || 0) + incident.quantity);
    });
    const availableItems = request.items.filter((entry) => entry.quantity > (reportedQuantities.get(entry.equipmentId) || 0));
    return `<section class="modification-panel incident-panel"><h4>Incident accountability</h4>
      <p class="request-sub">Report lost, damaged, or missing equipment promptly. For damage, contact the assigned office and bring the equipment in for inspection. Reporting does not close your borrowing transaction; the administrator must assess and clear the case.</p>
      ${history}
      ${availableItems.length ? `<form data-action="incident-report" class="form-stack incident-form">
        <input type="hidden" name="request_id" value="${encode(request.id)}">
        <label>Incident type<select name="type" required><option>Lost</option><option>Damaged</option><option>Missing parts/accessories</option></select></label>
        <label>Equipment<select name="equipmentId" required>${availableItems.map((entry) => `<option value="${encode(entry.equipmentId)}">${encode(equipmentById(entry.equipmentId)?.name || 'Removed equipment')} (up to ${entry.quantity - (reportedQuantities.get(entry.equipmentId) || 0)})</option>`).join('')}</select></label>
        <label>Quantity<input type="number" name="quantity" min="1" max="${Math.max(...availableItems.map((entry) => entry.quantity - (reportedQuantities.get(entry.equipmentId) || 0)))}" value="1" required></label>
        <label>Date incident occurred<input type="date" name="occurredAt" max="${nowDate()}" value="${nowDate()}" required></label>
        <label>Explain what happened<textarea name="description" rows="3" maxlength="1000" required></textarea></label>
        <label>Missing parts / accessories (if applicable)<input name="missingComponents" maxlength="500" placeholder="Identify missing components and when last accounted for"></label>
        <label>Supporting photo (optional)<input type="file" name="imageFile" accept="image/jpeg,image/png,image/webp"><small class="field-help">For damage reports, photos are encouraged. JPG, PNG, or WebP, up to 10 MB before compression.</small></label>
        <p class="incident-policy-note">Any repair, replacement, recovery, or other action is decided by the authorized office under school policy. This report does not automatically impose a fine or replacement obligation.</p>
        <button class="button secondary">Submit incident report</button></form>` : '<p class="request-sub">All equipment quantities on this request already have an open incident case.</p>'}
    </section>`;
  }

  function requestCard(request, user) {
    const transaction = state.transactions.find((item) => item.requestId === request.id);
    const displayStatus = requestDisplayStatus(request, transaction);
    const assigned = request.assignedTo ? fullName(request.assignedTo) : 'Unassigned';
    const mayReview = isStaff(user) && request.status === 'Pending' && canManageRequest(user, request);
    const mayRelease = isStaff(user) && request.status === 'Approved' && !transaction && canManageRequest(user, request);
    const mayViewTicket = user.role === 'borrower' && request.borrowerId === user.id && ['Approved', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending'].includes(request.status);
    const maySaveAgreement = user.role === 'admin' && ['Approved', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending'].includes(request.status);
    const mayRemoveFromHistory = user.role === 'borrower' && request.borrowerId === user.id && transaction?.status === 'Returned';
    const mayRemoveFromAdminRequests = user.role === 'admin' && transaction?.status === 'Returned';
    return `<article class="request-card">
      <div>
        <div class="request-title"><div><span class="request-id">REQ-${String(request.number).padStart(4, '0')}</span><h3>${encode(fullName(request.borrowerId))}</h3></div>${badge(displayStatus)}</div>
        <p class="request-sub">${encode(state.users.find((item) => item.id === request.borrowerId)?.email || '')} · Submitted ${new Date(request.createdAt).toLocaleDateString()}</p>
        <p class="request-purpose">${encode(request.purpose)}</p>
        <div class="request-items-inline">${requestItemsMarkup(request)}</div>
        <div class="request-dates"><span>Pickup: <b>${moneyDate(request.borrowDate)}</b></span><span>Expected return: <b>${moneyDate(request.returnDate)}</b></span>${isStaff(user) ? `<span>Assigned: <b>${encode(assigned)}</b></span>` : ''}</div>
        ${request.rejectionReason ? `<p class="reject-reason">Reason: ${encode(request.rejectionReason)}</p>` : ''}
        ${transaction ? `<p class="request-sub">Released ${new Date(transaction.releasedAt).toLocaleDateString()} · ${transaction.status === 'Returned' ? `Returned ${new Date(transaction.returnedAt).toLocaleDateString()} (${encode(transaction.condition)})` : transaction.status === 'Lost' ? 'Closed · inventory loss recorded after incident clearance' : transaction.lostItems?.length ? 'Currently borrowed · inventory loss recorded for listed item(s)' : 'Currently borrowed'}</p>` : ''}
        ${requestModificationForms(request, transaction, user)}
        ${damageReportWorkflow(request, transaction, user)}
      </div>
      ${mayReview || mayRelease || mayViewTicket || maySaveAgreement || mayRemoveFromHistory || mayRemoveFromAdminRequests ? `<div class="request-actions">
        ${mayViewTicket ? `<button class="button small primary" data-action="view-ticket" data-id="${encode(request.id)}">View approval ticket</button>` : ''}
        ${mayReview ? `<form data-action="review" class="form-stack review-form"><input type="hidden" name="request_id" value="${encode(request.id)}"><input name="reason" placeholder="Reason if rejecting" aria-label="Rejection reason"><button class="button small primary" name="decision" value="Approved">Approve</button><button class="button small danger-outline" name="decision" value="Rejected">Reject</button></form>` : ''}
        ${mayRelease ? `<form data-action="release"><input type="hidden" name="request_id" value="${encode(request.id)}"><button class="button small primary">Record release</button></form>` : ''}
        ${maySaveAgreement ? `<button class="button small secondary" data-action="save-agreement-image" data-id="${encode(request.id)}">Save agreement as image</button>` : ''}
        ${mayRemoveFromHistory ? `<button class="button small secondary" data-action="remove-returned-request" data-id="${encode(request.id)}">Remove from my history</button>` : ''}
        ${mayRemoveFromAdminRequests ? `<button class="button small secondary" data-action="remove-returned-request-admin" data-id="${encode(request.id)}">Remove from all requests</button>` : ''}
      </div>` : ''}
      ${user.role === 'admin' && request.status === 'Pending' ? `<form data-action="assign" class="assign-form"><input type="hidden" name="request_id" value="${encode(request.id)}"><select name="staff_id" aria-label="Assign to office administrator"><option value="">Assign office admin…</option>${state.users.filter((item) => item.role === 'staff' && item.active && staffOfficeId(item) === requestOfficeId(request)).map((staff) => `<option value="${encode(staff.id)}" ${request.assignedTo === staff.id ? 'selected' : ''}>${encode(staff.name)}</option>`).join('')}</select><button class="button small secondary">Save assignment</button></form>` : ''}
    </article>`;
  }

  function approvalTicket(request, user) {
    if (!request || !['Approved', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending'].includes(request.status) || request.borrowerId !== user.id) return '';
    const borrower = state.users.find((item) => item.id === request.borrowerId);
    const approver = state.users.find((item) => item.id === request.reviewedBy);
    const requestCode = `REQ-${String(request.number).padStart(4, '0')}`;
    return `<div class="approval-ticket-backdrop" role="presentation"><article class="approval-ticket" role="dialog" aria-modal="true" aria-labelledby="ticket-title">
      <header class="ticket-header"><div><span>CICS EQUIPMENT DESK</span><h2 id="ticket-title">BORROWING PROOF</h2><p>Approved equipment request ticket</p><b>${requestCode}</b></div><strong class="ticket-status">APPROVED</strong></header>
      <div class="ticket-body">
        <div class="ticket-info-grid"><div><small>BORROWER</small><b>${encode(borrower?.name || 'Unknown borrower')}</b></div><div><small>STUDENT ID</small><b>${encode(borrower?.institutionalId || '—')}</b></div><div><small>COLLEGE / DEPARTMENT</small><b>${encode(borrower?.affiliation || 'CICS')}</b></div><div><small>ASSIGNED OFFICE</small><b>${encode(officeName(requestOfficeId(request)))}</b></div></div>
        <section class="ticket-equipment"><h3>EQUIPMENT</h3>${request.items.map((entry) => {
          const item = equipmentById(entry.equipmentId);
          return `<div><span>${encode(item?.name || 'Removed equipment')} · ${encode(item?.code || '')}</span><b>× ${entry.quantity}</b></div>`;
        }).join('')}</section>
        <div class="ticket-dates"><div><small>PICKUP / BORROW DATE</small><b>${moneyDate(request.borrowDate)}</b></div><div><small>EXPECTED RETURN DATE</small><b>${moneyDate(request.returnDate)}</b></div></div>
        <section class="ticket-purpose"><h3>PURPOSE OF BORROWING</h3><p>${encode(request.purpose)}</p></section>
        <section class="ticket-approval"><h3>APPROVAL</h3><p><small>APPROVED BY</small><b>${encode(approver?.name || 'CICS Administrator')}</b></p><p><small>APPROVAL DATE</small><b>${request.reviewedAt ? new Date(request.reviewedAt).toLocaleString() : '—'}</b></p></section>
        <footer class="ticket-footnote"><p>Show this approved ticket to the assigned office when collecting equipment.</p><small>Generated ${new Date().toLocaleString()} · CICS Equipment Desk</small></footer>
        <footer class="ticket-actions"><button class="button secondary" data-action="close-ticket">Close</button><button class="button primary" data-action="save-ticket-image">Save as image</button></footer>
      </div>
    </article></div>`;
  }

  function borrowingAgreement(request, user) {
    const approvedStatuses = ['Approved', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending'];
    const canView = user?.role === 'admin';
    if (!request || !approvedStatuses.includes(request.status) || !canView) return '';
    const borrower = state.users.find((item) => item.id === request.borrowerId);
    const approver = state.users.find((item) => item.id === request.reviewedBy);
    const requestCode = `CICS-REQ-${String(request.number).padStart(4, '0')}`;
    return `<div class="approval-ticket-backdrop agreement-document-backdrop" role="presentation"><article class="borrowing-agreement-document agreement-document" role="dialog" aria-modal="true" aria-labelledby="agreement-title" tabindex="-1">
      <div class="agreement-document-actions"><button class="button secondary" data-action="close-agreement">Close</button><button class="button primary" data-action="save-agreement-image">Save as image</button></div>
      <h1 id="agreement-title">CICS Equipment Borrowing Agreement</h1>
      <p class="agreement-request-id"><b>Borrowing Request ID:</b> ${requestCode}</p>
      <div class="agreement-meta">
        <p><b>Student:</b> ${encode(borrower?.name || 'Unknown borrower')}</p>
        <p><b>Student ID:</b> ${encode(borrower?.institutionalId || '—')}</p>
        <p><b>College / department:</b> ${encode(borrower?.affiliation || 'CICS')}</p>
        <p><b>Assigned office:</b> ${encode(officeName(requestOfficeId(request)))}</p>
        <p><b>Approved borrowing date:</b> ${moneyDate(request.borrowDate)}</p>
        <p><b>Expected return date:</b> ${moneyDate(request.returnDate)}</p>
      </div>
      <div class="table-wrap agreement-equipment-wrap"><table class="agreement-equipment"><thead><tr><th>Equipment</th><th>Quantity</th><th>Asset ID</th></tr></thead><tbody>${request.items.map((entry) => {
          const item = equipmentById(entry.equipmentId);
          return `<tr><td>${encode(item?.name || 'Removed equipment')}</td><td>${entry.quantity}</td><td>${encode(item?.code || '—')}</td></tr>`;
        }).join('')}</tbody></table></div>
      <h2 class="agreement-section-title">Purpose</h2><p class="agreement-purpose">${encode(request.purpose)}</p>
      <section class="agreement-terms"><h2>Borrower responsibility</h2><p>I accept responsibility for the equipment listed above from release until its return is inspected by the assigned office. I agree to return every item by the stated deadline in the condition received, except for ordinary wear. I will promptly report any loss, damage, or missing components. The authorized office will assess incidents and assign any accountability action only under applicable institutional policy.</p><p><b>Student acknowledgment:</b> I have read and agree to these terms.</p></section>
      <div class="agreement-meta agreement-approval"><p><b>Approved by:</b> ${encode(approver?.name || 'CICS Administrator')}</p><p><b>Approval date:</b> ${request.reviewedAt ? new Date(request.reviewedAt).toLocaleString() : '—'}</p></div>
      <div class="agreement-signatures"><div>Student signature / date</div><div>Office administrator signature / date</div></div>
      <p class="agreement-generated">Generated by CICS Equipment Desk · ${new Date().toLocaleString()}</p>
    </article></div>`;
  }

  function downloadPngCanvas(canvas, filename, documentName) {
    canvas.toBlob((blob) => {
      if (!blob) {
        flash(`The ${documentName.toLowerCase()} image could not be downloaded. Try saving again.`, 'error');
        render();
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      flash(`${documentName} image downloaded.`);
      render();
    }, 'image/png');
  }

  function saveApprovalTicketImage(request) {
    const width = 1200;
    const scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = 3200 * scale;
    const context = canvas.getContext('2d');
    if (!context) {
      flash('Your browser could not create the ticket image.', 'error');
      render();
      return;
    }
    context.scale(scale, scale);
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, canvas.height / scale);

    const padding = 72;
    const contentWidth = width - padding * 2;
    const wrapText = (text, font, maxWidth) => {
      context.font = font;
      const words = String(text || '—').split(/\s+/);
      const lines = [];
      let line = '';
      words.forEach((word) => {
        const candidate = line ? `${line} ${word}` : word;
        if (line && context.measureText(candidate).width > maxWidth) {
          lines.push(line);
          line = word;
        } else {
          line = candidate;
        }
      });
      if (line) lines.push(line);
      return lines;
    };
    const drawParagraph = (text, x, y, maxWidth, font, color, lineHeight) => {
      context.font = font;
      context.fillStyle = color;
      const lines = wrapText(text, font, maxWidth);
      lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight));
      return y + lines.length * lineHeight;
    };
    const drawHeading = (text, y) => {
      context.font = '700 15px Arial, sans-serif';
      context.fillStyle = '#70050f';
      context.fillText(text.toUpperCase(), padding, y);
      return y + 29;
    };
    const drawField = (label, value, x, y, fieldWidth) => {
      context.font = '700 14px Arial, sans-serif';
      context.fillStyle = '#9b8e86';
      context.fillText(label.toUpperCase(), x, y);
      return drawParagraph(value, x, y + 31, fieldWidth, '600 25px Arial, sans-serif', '#352c2d', 31);
    };

    context.fillStyle = '#70050f';
    context.fillRect(0, 0, width, 278);
    context.fillStyle = '#f0d48a';
    context.fillRect(0, 274, width, 4);
    context.font = '700 17px Arial, sans-serif';
    context.fillStyle = '#f0d48a';
    context.fillText('CICS EQUIPMENT DESK', padding, 58);
    context.font = '700 48px Arial, sans-serif';
    context.fillStyle = '#ffffff';
    context.fillText('BORROWING PROOF', padding, 118);
    context.font = '21px Arial, sans-serif';
    context.fillStyle = '#f0dadd';
    context.fillText('Approved equipment request ticket', padding, 157);
    const requestCode = `REQ-${String(request.number).padStart(4, '0')}`;
    context.font = '700 20px Arial, sans-serif';
    context.fillStyle = '#f0d48a';
    context.fillText(requestCode, padding, 218);
    context.fillStyle = '#ffffff';
    context.fillRect(width - padding - 188, 58, 188, 64);
    context.font = '700 19px Arial, sans-serif';
    context.fillStyle = '#70050f';
    context.fillText('APPROVED', width - padding - 164, 98);

    let y = 326;
    const borrower = state.users.find((item) => item.id === request.borrowerId);
    const approver = state.users.find((item) => item.id === request.reviewedBy);
    [
      ['Borrower', borrower?.name || 'Unknown borrower'],
      ['Student ID', borrower?.institutionalId || '—'],
      ['College / Department', borrower?.affiliation || 'CICS'],
      ['Assigned Office', officeName(requestOfficeId(request))]
    ].forEach(([label, value]) => {
      y = drawField(label, value, padding, y, contentWidth) + 15;
    });

    y = drawHeading('Equipment', y);
    (request.items || []).forEach((entry) => {
      const item = equipmentById(entry.equipmentId);
      const itemName = `${item?.name || 'Removed equipment'}${item?.code ? ` · ${item.code}` : ''}`;
      const lines = wrapText(itemName, '21px Arial, sans-serif', contentWidth - 160);
      context.font = '21px Arial, sans-serif';
      context.fillStyle = '#352c2d';
      lines.forEach((line, index) => context.fillText(line, padding, y + 30 + index * 28));
      context.font = '700 21px Arial, sans-serif';
      context.fillStyle = '#70050f';
      context.textAlign = 'right';
      context.fillText(`× ${entry.quantity}`, width - padding, y + 30);
      context.textAlign = 'left';
      y += Math.max(58, lines.length * 28 + 26);
      context.strokeStyle = '#f0e9ea';
      context.beginPath();
      context.moveTo(padding, y);
      context.lineTo(width - padding, y);
      context.stroke();
    });
    y += 27;

    context.fillStyle = '#fff9ee';
    context.fillRect(padding - 18, y, contentWidth + 36, 138);
    context.strokeStyle = '#f0d9b4';
    context.strokeRect(padding - 18, y, contentWidth + 36, 138);
    const columnGap = 48;
    const columnWidth = (contentWidth - columnGap) / 2;
    drawField('Pickup / Borrow date', moneyDate(request.borrowDate), padding, y + 39, columnWidth);
    drawField('Expected return date', moneyDate(request.returnDate), padding + columnWidth + columnGap, y + 39, columnWidth);
    y += 169;

    y = drawHeading('Purpose of borrowing', y);
    y = drawParagraph(request.purpose, padding, y, contentWidth, '21px Arial, sans-serif', '#554b4d', 29) + 30;
    y = drawHeading('Approval', y);
    y = drawField('Approved by', approver?.name || 'CICS Administrator', padding, y, contentWidth) + 10;
    y = drawField('Approval date', request.reviewedAt ? new Date(request.reviewedAt).toLocaleString() : '—', padding, y, contentWidth) + 28;
    context.strokeStyle = '#e7d8c8';
    context.beginPath();
    context.moveTo(padding, y);
    context.lineTo(width - padding, y);
    context.stroke();
    y += 34;
    y = drawParagraph('Show this approved ticket to the assigned office when collecting equipment.', padding, y, contentWidth, '16px Arial, sans-serif', '#756c67', 22) + 12;
    context.font = '13px Arial, sans-serif';
    context.fillStyle = '#9b8e86';
    context.fillText(`Generated ${new Date().toLocaleString()} · CICS Equipment Desk`, padding, y);
    const output = document.createElement('canvas');
    output.width = canvas.width;
    output.height = Math.ceil((y + 40) * scale);
    const outputContext = output.getContext('2d');
    if (!outputContext) {
      flash('Your browser could not finish creating the ticket image.', 'error');
      render();
      return;
    }
    outputContext.drawImage(canvas, 0, 0, canvas.width, output.height, 0, 0, output.width, output.height);
    downloadPngCanvas(output, `${requestCode}-ticket.png`, 'Ticket');
  }

  function saveBorrowingAgreementImage(request) {
    const width = 1400;
    const scale = 2;
    const margin = 90;
    const contentWidth = width - margin * 2;
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = 6000 * scale;
    const context = canvas.getContext('2d');
    if (!context) {
      flash('Your browser could not create the agreement image.', 'error');
      render();
      return;
    }
    context.scale(scale, scale);
    context.fillStyle = '#fff';
    context.fillRect(0, 0, width, canvas.height / scale);

    const wrapText = (text, font, maxWidth) => {
      context.font = font;
      const lines = [];
      let line = '';
      String(text || '—').split(/\s+/).forEach((word) => {
        const candidate = line ? `${line} ${word}` : word;
        if (line && context.measureText(candidate).width > maxWidth) {
          lines.push(line);
          line = word;
        } else {
          line = candidate;
        }
      });
      if (line) lines.push(line);
      return lines;
    };
    const drawParagraph = (text, x, y, maxWidth, font, color, lineHeight) => {
      context.font = font;
      context.fillStyle = color;
      const lines = wrapText(text, font, maxWidth);
      lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight));
      return y + lines.length * lineHeight;
    };
    const drawRule = (x, y, ruleWidth, color) => {
      context.strokeStyle = color;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + ruleWidth, y);
      context.stroke();
    };
    const borrower = state.users.find((item) => item.id === request.borrowerId);
    const approver = state.users.find((item) => item.id === request.reviewedBy);
    const requestCode = `CICS-REQ-${String(request.number).padStart(4, '0')}`;

    let y = 112;
    context.font = '700 32px Arial, sans-serif';
    context.fillStyle = '#70050f';
    context.fillText('CICS Equipment Borrowing Agreement', margin, y);
    y += 48;
    context.font = '700 18px Arial, sans-serif';
    context.fillStyle = '#211b19';
    context.fillText(`Borrowing Request ID: ${requestCode}`, margin, y);
    y += 28;

    const drawMeta = (label, value) => {
      const labelText = `${label}: `;
      context.font = '700 18px Arial, sans-serif';
      context.fillStyle = '#211b19';
      context.fillText(labelText, margin, y);
      const labelWidth = context.measureText(labelText).width;
      const valueFont = '18px Arial, sans-serif';
      const endY = drawParagraph(value, margin + labelWidth, y, contentWidth - labelWidth, valueFont, '#211b19', 27);
      y = Math.max(y + 27, endY + 5);
    };
    drawMeta('Student', borrower?.name || 'Unknown borrower');
    drawMeta('Student ID', borrower?.institutionalId || '—');
    drawMeta('College / department', borrower?.affiliation || 'CICS');
    drawMeta('Assigned office', officeName(requestOfficeId(request)));
    drawMeta('Approved borrowing date', moneyDate(request.borrowDate));
    drawMeta('Expected return date', moneyDate(request.returnDate));

    y += 14;
    const equipmentTitle = 'Equipment';
    context.font = '700 25px Arial, sans-serif';
    context.fillStyle = '#70050f';
    context.fillText(equipmentTitle, margin, y);
    y += 20;
    const columns = [contentWidth * 0.53, contentWidth * 0.19, contentWidth * 0.28];
    const tableHeaders = ['Equipment', 'Quantity', 'Asset ID'];
    const drawTableRow = (values, rowHeight, header = false) => {
      let x = margin;
      values.forEach((value, index) => {
        context.fillStyle = header ? '#f3f0ed' : '#fff';
        context.fillRect(x, y, columns[index], rowHeight);
        context.strokeStyle = '#bbb';
        context.strokeRect(x, y, columns[index], rowHeight);
        context.font = `${header ? '700' : '400'} 17px Arial, sans-serif`;
        context.fillStyle = '#211b19';
        const lines = wrapText(value, context.font, columns[index] - 22);
        lines.forEach((line, lineIndex) => context.fillText(line, x + 11, y + 29 + lineIndex * 23));
        x += columns[index];
      });
      y += rowHeight;
    };
    drawTableRow(tableHeaders, 48, true);
    request.items.forEach((entry) => {
      const item = equipmentById(entry.equipmentId);
      const values = [item?.name || 'Removed equipment', String(entry.quantity), item?.code || '—'];
      const rowLines = values.map((value, index) => wrapText(value, '17px Arial, sans-serif', columns[index] - 22).length);
      drawTableRow(values, Math.max(48, Math.max(...rowLines) * 23 + 16));
    });

    y += 25;
    context.font = '700 25px Arial, sans-serif';
    context.fillStyle = '#70050f';
    context.fillText('Purpose', margin, y);
    y += 12;
    y = drawParagraph(request.purpose, margin, y + 20, contentWidth, '18px Arial, sans-serif', '#211b19', 28) + 22;

    const agreementText = 'I accept responsibility for the equipment listed above from release until its return is inspected by the assigned office. I agree to return every item by the stated deadline in the condition received, except for ordinary wear. I will promptly report any loss, damage, or missing components. The authorized office will assess incidents and assign any accountability action only under applicable institutional policy.';
    const agreementLines = wrapText(agreementText, '18px Arial, sans-serif', contentWidth - 44);
    const acknowledgment = 'Student acknowledgment: I have read and agree to these terms.';
    const acknowledgmentLines = wrapText(acknowledgment, '18px Arial, sans-serif', contentWidth - 44);
    const agreementHeight = 96 + (agreementLines.length + acknowledgmentLines.length) * 28;
    const agreementTop = y;
    context.strokeStyle = '#aaa';
    context.strokeRect(margin, agreementTop, contentWidth, agreementHeight);
    context.font = '700 22px Arial, sans-serif';
    context.fillStyle = '#70050f';
    context.fillText('Borrower responsibility', margin + 18, agreementTop + 34);
    const termsEnd = drawParagraph(agreementText, margin + 18, agreementTop + 66, contentWidth - 36, '18px Arial, sans-serif', '#211b19', 28);
    context.font = '700 18px Arial, sans-serif';
    context.fillStyle = '#211b19';
    acknowledgmentLines.forEach((line, index) => context.fillText(line, margin + 18, termsEnd + 12 + index * 28));
    y = agreementTop + agreementHeight + 24;
    const approvalDate = request.reviewedAt ? new Date(request.reviewedAt).toLocaleString() : '—';
    y = drawParagraph(`Approved by: ${approver?.name || 'CICS Administrator'}`, margin, y, contentWidth, '18px Arial, sans-serif', '#211b19', 27) + 6;
    y = drawParagraph(`Approval date: ${approvalDate}`, margin, y, contentWidth, '18px Arial, sans-serif', '#211b19', 27) + 20;
    const signatureTop = y + 45;
    const signatureGap = 60;
    const signatureWidth = (contentWidth - signatureGap) / 2;
    drawRule(margin, signatureTop, signatureWidth, '#555');
    drawRule(margin + signatureWidth + signatureGap, signatureTop, signatureWidth, '#555');
    context.font = '16px Arial, sans-serif';
    context.fillStyle = '#211b19';
    context.fillText('Student signature / date', margin, signatureTop + 25);
    context.fillText('Office administrator signature / date', margin + signatureWidth + signatureGap, signatureTop + 25);
    y = signatureTop + 85;
    context.font = '14px Arial, sans-serif';
    context.fillStyle = '#777';
    context.fillText(`Generated by CICS Equipment Desk · ${new Date().toLocaleString()}`, margin, y);

    const output = document.createElement('canvas');
    output.width = canvas.width;
    output.height = Math.ceil((y + 55) * scale);
    const outputContext = output.getContext('2d');
    if (!outputContext) {
      flash('Your browser could not finish creating the agreement image.', 'error');
      render();
      return;
    }
    outputContext.drawImage(canvas, 0, 0, canvas.width, output.height, 0, 0, output.width, output.height);
    downloadPngCanvas(output, `cics-borrowing-agreement-${requestCode}.png`, 'Borrowing agreement');
  }

  function authPage(page) {
    const firstUser = state.users.length === 0;
    const register = page === 'register';
    const loginChoice = page === 'login';
    const portal = page === 'admin-login' ? 'admin' : page === 'borrower-login' ? 'borrower' : '';
    document.body.className = 'auth-body';
    return `<main class="auth-shell">
      <section class="auth-brand"><div class="logo-pair"><img src="assets/images/zppsu-logo.png" alt="Zamboanga Peninsula Polytechnic State University logo"><img class="logo-cics" src="assets/images/cics-logo.png" alt="College of Information and Computing Sciences logo"></div><p class="eyebrow">ZPPSU · College of Information and Computer Sciences</p><h1>Equipment,<br>checked in.</h1><p>One place to request, release, and return CICS laboratory equipment.</p><div class="auth-foot">CICS Equipment Borrowing Management System</div></section>
      <section class="auth-panel"><div class="auth-card">
        <div class="institution-logos"><img src="assets/images/cics-logo.png" alt="College of Information and Computer Sciences logo"><img src="assets/images/zppsu-logo.png" alt="Zamboanga Peninsula Polytechnic State University logo"></div>
        ${displayNotice()}
        <p class="eyebrow">${register ? (firstUser ? 'Initial setup' : 'CICS community') : portal ? (portal === 'admin' ? 'Administrator & personnel portal' : 'Borrower portal') : 'CICS equipment desk'}</p>
        <h2>${register ? (firstUser ? 'Create administrator' : 'Create your account') : loginChoice ? 'Choose your sign-in' : portal === 'admin' ? 'Administrator sign in' : portal === 'borrower' ? 'Borrower sign in' : 'Welcome back'}</h2>
        <p class="muted-text">${register ? (firstUser ? 'The first account becomes the system administrator.' : 'Register as a CICS student or faculty borrower.') : loginChoice ? 'Select the portal that matches your account.' : portal === 'admin' ? 'For administrators and authorized personnel.' : portal === 'borrower' ? 'For CICS students and faculty borrowers.' : 'Sign in to manage your equipment activity.'}</p>
        ${register ? `<form data-action="register" class="form-stack">
          <label>Full name<input name="name" autocomplete="name" required maxlength="120"></label>
          <label>Email<input type="email" name="email" autocomplete="email" required maxlength="190"></label>
          <label>Student / employee ID<input name="institutionalId" required maxlength="60"></label>
          <label>Course / CICS affiliation<input name="affiliation" placeholder="e.g. BSIT 2A or CICS faculty" required maxlength="120"></label>
          ${!firstUser ? '<label>Account type<select name="accountType"><option>Student</option><option>Faculty</option></select></label>' : ''}
          <label>Password (at least 8 characters)<div class="password-field"><input type="password" name="password" minlength="8" autocomplete="new-password" required><button type="button" class="password-toggle" data-action="toggle-password" aria-label="Show password" aria-pressed="false">Show</button></div></label>
          <button class="button primary full">${firstUser ? 'Set up system' : 'Create account'}</button>
        </form><p class="auth-switch">Already registered? <a href="#borrower-login">Borrower sign in</a></p>`
        : loginChoice ? `<div class="portal-options">
          <a class="portal-option" href="#admin-login"><span class="portal-icon">♙</span><span><b>Administrator / Staff</b><small>Inventory, requests, returns, and reports</small></span><span class="portal-arrow">→</span></a>
          <a class="portal-option" href="#borrower-login"><span class="portal-icon">♧</span><span><b>Student / Faculty Borrower</b><small>Browse equipment and manage your requests</small></span><span class="portal-arrow">→</span></a>
        </div>
        <p class="auth-switch">New CICS borrower? <a href="#register">Create an account</a></p>
        ${firstUser ? '<p class="setup-note">First time here? <a href="#register">Create the administrator account</a>.</p>' : ''}`
        : `<form data-action="login" class="form-stack">
          <input type="hidden" name="portal" value="${portal}">
          <label>Email<input type="email" name="email" autocomplete="username" required></label>
          <label>Password<div class="password-field"><input id="signin-password" type="password" name="password" autocomplete="current-password" required><button type="button" class="password-toggle" data-action="toggle-password" aria-label="Show password" aria-pressed="false">Show</button></div></label>
          <button class="button primary full">Sign in</button>
        </form>
        <p class="auth-switch"><a href="#login">← Choose a different sign-in</a></p>
        ${portal === 'borrower' ? '<p class="auth-switch">New CICS borrower? <a href="#register">Create an account</a></p>' : ''}`}
        <p class="helper-text">Demo system: account and equipment data are stored only in this browser.</p>
      </div></section>
    </main>`;
  }

  function navLink(page, label, icon, activePage, count = 0) {
    return `<a class="${activePage === page ? 'active' : ''}" href="#${page}"><span>${icon}</span>${label}${count ? `<span class="nav-count">${count}</span>` : ''}</a>`;
  }

  function shell(page, content, user) {
    document.body.className = 'app-body';
    const unread = state.notifications.filter((item) => item.userId === user.id && !item.read).length;
    return `<div class="layout">
      <aside class="sidebar" id="sidebar"><a class="brand" href="#dashboard"><span class="brand-logos"><img src="assets/images/cics-logo.png" alt=""><img src="assets/images/zppsu-logo.png" alt=""></span><span><b>CICS</b><small>Equipment Desk</small></span></a>
        <div class="nav-label">WORKSPACE</div><nav class="nav-links">
          ${navLink('dashboard', 'Dashboard', '▦', page)}
          ${navLink('equipment', 'Equipment', '▤', page)}
          ${navLink('requests', 'Borrowing requests', '↗', page, isStaff(user) ? state.requests.filter((item) => item.status === 'Pending' && canManageRequest(user, item)).length : 0)}
          ${isStaff(user) ? navLink('transactions', 'Issue & return', '⇄', page) : ''}
          ${navLink('incidents', 'Incident clearance', '⚑', page, state.incidents.filter((incident) => incidentOpen(incident) && (user.role === 'borrower' ? incident.borrowerId === user.id : canManageRequest(user, state.requests.find((item) => item.id === incident.requestId)))).length)}
          ${isStaff(user) ? navLink('reports', 'Reports', '▥', page) : ''}
          ${user.role === 'admin' ? navLink('accounts', 'Accounts', '♙', page) : ''}
          ${navLink('notifications', 'Notifications', '♧', page, unread)}
        </nav>
        <div class="sidebar-bottom"><div class="scope-note"><b>CICS inventory only</b><span>Equipment and requests are limited to the College of Information and Computer Sciences.</span></div>
          <div class="profile-mini"><span class="avatar">${encode(user.name.slice(0, 1).toUpperCase())}</span><span class="profile-copy"><b>${encode(user.name)}</b><small>${encode(roleLabel(user.role))}</small></span></div>
          <div class="profile-actions"><a class="profile-button" href="#profile">Edit profile</a><button class="logout-button" data-action="logout">↪ Sign out</button></div>
        </div>
      </aside>
      <main class="main"><header class="topbar"><button class="menu-toggle" type="button" aria-label="Toggle navigation">☰</button><div class="topbar-title">CICS Equipment Desk <span>/</span> ${encode(page[0].toUpperCase() + page.slice(1))}</div><div class="topbar-right"><span class="date-label">${new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span><a class="notification-link" href="#notifications" aria-label="Notifications">♧${unread ? `<i>${unread}</i>` : ''}</a><a class="topbar-profile" href="#profile" aria-label="Edit profile">${encode(user.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase())}</a><button class="topbar-logout" data-action="logout" type="button" aria-label="Sign out">Sign out</button></div></header>
        <div class="content">${displayNotice()}${content}<footer class="footer">CICS School Equipment Borrowing Management System <span>·</span> ZPPSU <span>·</span> Local browser storage</footer></div>
      </main>
    </div>`;
  }

  function signOutConfirmation() {
    return `<div class="signout-backdrop" role="presentation"><section class="signout-modal" role="dialog" aria-modal="true" aria-labelledby="signout-title" aria-describedby="signout-description" tabindex="-1">
      <div class="signout-icon" aria-hidden="true">↪</div><p class="eyebrow">Sign out</p><h2 id="signout-title">Are you sure?</h2>
      <p id="signout-description">You’ll need to sign in again to continue using the equipment desk.</p>
      <div class="signout-actions"><button class="button secondary" data-action="cancel-logout">Stay signed in</button><button class="button danger" data-action="confirm-logout">Sign out</button></div>
    </section></div>`;
  }

  function closeSignOutConfirmation() {
    signOutConfirmOpen = false;
    render();
    app.querySelector('[data-action="logout"]')?.focus();
  }

  function pageHeading(eyebrow, title, description, action = '') {
    return `<div class="page-heading"><div><p class="eyebrow">${encode(eyebrow)}</p><h1>${encode(title)}</h1><p class="muted-text">${encode(description)}</p></div>${action}</div>`;
  }

  function statCard(label, value, caption, color) {
    return `<article class="stat-card"><div class="stat-top"><span>${encode(label)}</span><span class="stat-icon ${color}">◈</span></div><strong>${Number(value).toLocaleString()}</strong><small>${encode(caption)}</small></article>`;
  }

  function dashboardStatCard(label, value, caption, color, page, filter = 'all') {
    return `<button type="button" class="stat-card dashboard-stat-card" data-action="dashboard-filter" data-page="${page}" data-filter="${filter}" aria-label="View ${encode(label)} records, ${Number(value)}"><span class="stat-top"><span>${encode(label)}</span><span class="stat-icon ${color}">◈</span></span><strong>${Number(value).toLocaleString()}</strong><small>${encode(caption)}</small></button>`;
  }

  function transactionDisplayStatus(transaction) {
    return transaction.status === 'Borrowed' && transaction.returnDate < nowDate() ? 'Overdue' : transaction.status;
  }

  function inventoryMetrics(equipment) {
    const availableEquipment = equipment.filter((item) => item.condition === 'Good' && item.available > 0);
    return {
      equipmentTypes: equipment.length,
      totalUnits: equipment.reduce((sum, item) => sum + Math.max(0, Number(item.quantity) || 0), 0),
      availableTypes: availableEquipment.length,
      availableUnits: availableEquipment.reduce((sum, item) => sum + Math.max(0, Number(item.available) || 0), 0)
    };
  }

  function requestDisplayStatus(request, transaction = state.transactions.find((item) => item.requestId === request.id)) {
    if (transaction?.status === 'Borrowed' && transaction.returnDate < nowDate()) return 'Overdue';
    if (request.status !== 'Approved') return request.status;
    return transaction?.status || request.status;
  }

  function dashboardPage(user) {
    const cicsInventory = inventoryMetrics(state.equipment);
    const visibleRequests = state.requests.filter((request) => user.role === 'borrower'
      ? request.borrowerId === user.id && !request.hiddenFromBorrowerHistory
      : canManageRequest(user, request) && (user.role !== 'admin' || !request.hiddenFromAdminRequests));
    const visibleRequestIds = new Set(visibleRequests.map((request) => request.id));
    const visibleTransactions = state.transactions.filter((transaction) => visibleRequestIds.has(transaction.requestId));
    const borrowed = visibleTransactions.filter((transaction) => transaction.status === 'Borrowed');
    const overdue = borrowed.filter((transaction) => transaction.returnDate < nowDate());
    const pending = visibleRequests.filter((request) => request.status === 'Pending');
    const recentRequests = visibleRequests.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
    let cards;
    if (user.role === 'borrower') {
      const approved = visibleRequests.filter((request) => ['Approved', 'Cancellation Pending', 'Rescheduling Pending'].includes(request.status)
        && !visibleTransactions.some((transaction) => transaction.requestId === request.id));
      cards = [
        ['Available equipment', cicsInventory.availableTypes, `${cicsInventory.availableUnits.toLocaleString()} units ready to request`, 'blue', 'equipment', 'all'],
        ['My pending', pending.length, 'Awaiting review', 'amber', 'requests', 'Pending'],
        ['Approved', approved.length, 'Ready for release', 'green', 'requests', 'Approved'],
        ['Currently borrowed', borrowed.length - overdue.length, 'Active, not overdue', 'violet', 'requests', 'Borrowed'],
        ['Overdue', overdue.length, 'Past return date', 'red', 'requests', 'Overdue'],
        ['All requests', visibleRequests.length, 'Your borrowing history', 'blue', 'requests', 'all']
      ];
    } else if (user.role === 'staff') {
      const officeEquipment = state.equipment.filter((item) => equipmentOfficeId(item) === staffOfficeId(user));
      const officeInventory = inventoryMetrics(officeEquipment);
      const pendingChanges = visibleRequests.flatMap((request) => request.modificationRequests || []).filter((change) => change.status === 'Pending');
      const pendingIncidents = state.incidents.filter((incident) => incidentOpen(incident)
        && visibleRequests.some((request) => request.id === incident.requestId)).length;
      const upcoming = borrowed.filter((item) => daysUntil(item.returnDate) >= 0 && daysUntil(item.returnDate) <= 7);
      cards = [
        ['Total equipment', officeInventory.equipmentTypes, `${officeInventory.totalUnits.toLocaleString()} units assigned to this office`, 'blue', 'equipment', 'all'],
        ['Available', officeInventory.availableTypes, `${officeInventory.availableUnits.toLocaleString()} units ready to request`, 'green', 'equipment', 'available'],
        ['Unavailable units', Math.max(0, officeInventory.totalUnits - officeInventory.availableUnits), 'Borrowed or out of service', 'violet', 'equipment', 'unavailable'],
        ['All requests', visibleRequests.length, 'Requests for your office', 'blue', 'requests', 'all'],
        ['Pending requests', pending.length, 'Awaiting office decision', 'amber', 'requests', 'Pending'],
        ['Active borrowing', borrowed.length, 'Including overdue loans', 'violet', 'transactions', 'Active'],
        ['Upcoming returns', upcoming.length, 'Due within 7 days', 'blue', 'transactions', 'Due soon'],
        ['Overdue', overdue.length, 'Past return date', 'red', 'transactions', 'Overdue'],
        ['Pending changes', pendingChanges.length, 'Cancellation, date, or extension requests', 'amber', 'requests', 'Pending changes'],
        ['Incident cases', pendingIncidents, 'Awaiting official clearance', 'red', 'incidents', 'all']
      ];
    } else {
      cards = [
        ['Total equipment', cicsInventory.equipmentTypes, `${cicsInventory.totalUnits.toLocaleString()} units in CICS inventory`, 'blue', 'equipment', 'all'],
        ['Available', cicsInventory.availableTypes, `${cicsInventory.availableUnits.toLocaleString()} units ready to borrow`, 'green', 'equipment', 'available'],
        ['Borrowed', borrowed.length, 'Active transactions, including overdue', 'violet', 'transactions', 'Active'],
        ['All requests', visibleRequests.length, 'All CICS requests', 'blue', 'requests', 'all'],
        ['Pending requests', pending.length, 'Awaiting decision', 'amber', 'requests', 'Pending'],
        ['Overdue', overdue.length, 'Active transactions past due', 'red', 'transactions', 'Overdue']
      ];
    }
    const cardsHtml = cards.map(([label, value, caption, color, page, filter]) => dashboardStatCard(label, value, caption, color, page, filter)).join('');
    const recentRows = recentRequests.length ? recentRequests.map((request) => {
      const transaction = visibleTransactions.find((item) => item.requestId === request.id);
      const status = requestDisplayStatus(request, transaction);
      const dueDate = transaction?.returnDate || request.returnDate;
      return `<tr><td>REQ-${String(request.number).padStart(4, '0')}<small class="table-sub">${encode(fullName(request.borrowerId))}</small></td><td>${encode(request.items.map((entry) => equipmentById(entry.equipmentId)?.name).filter(Boolean).join(', ') || '—')}</td><td>${moneyDate(dueDate)}<small class="table-sub">${transaction?.status === 'Borrowed' ? encode(returnCountdown(dueDate)) : ''}</small></td><td>${badge(status)}</td></tr>`;
    }).join('') : '<tr><td colspan="4" class="empty-state compact">No equipment has been released yet.</td></tr>';
    const overdueForUser = overdue;
    return `${pageHeading(new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }), `Good ${new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, ${user.name.split(' ')[0]}.`, user.role === 'borrower' ? 'Here is an overview of your equipment borrowing.' : user.role === 'staff' ? `Here is what is happening in ${officeName(staffOfficeId(user))} today.` : 'Here is what is happening across CICS equipment today.', user.role === 'borrower' ? '<a class="button primary" href="#equipment">Browse equipment <span>→</span></a>' : '')}
      <section class="stats-grid ${cards.length === 5 ? 'five' : ''}">${cardsHtml}</section>
      ${user.role === 'borrower' && !user.verified ? '<div class="alert error">Your account is awaiting CICS affiliation verification by an administrator. You can browse equipment, but cannot submit a request yet.</div>' : ''}
      ${overdueForUser.length ? `<section class="panel overdue-panel"><div class="panel-heading"><div><h2>Overdue attention</h2><p>Borrowed equipment past its expected return date</p></div><a href="${user.role === 'borrower' ? '#requests' : '#transactions'}" class="text-link">View ${user.role === 'borrower' ? 'requests' : 'transactions'} →</a></div><div class="overdue-list">${overdueForUser.map((transaction) => {
        const request = visibleRequests.find((item) => item.id === transaction.requestId);
        return `<div><span class="overdue-dot"></span><b>REQ-${String(request?.number || '').padStart(4, '0')}</b><span>${encode(fullName(request?.borrowerId))}</span><span class="due-date">Due ${moneyDate(transaction.returnDate)}</span></div>`;
      }).join('')}</div></section>` : ''}
      <section class="panel"><div class="panel-heading"><div><h2>${user.role === 'borrower' ? 'My recent requests' : 'Recent borrowing activity'}</h2><p>Latest requests and transaction statuses</p></div><a href="#requests" class="text-link">View all requests →</a></div><div class="table-wrap"><table><thead><tr><th>Request / borrower</th><th>Equipment</th><th>Due</th><th>Status</th></tr></thead><tbody>${recentRows}</tbody></table></div></section>
      ${user.role === 'admin' ? `<section class="panel"><div class="panel-heading"><div><h2>Recent system activity</h2><p>Latest actions by system users</p></div></div>${activityRows(state.activities.slice(0, 6))}</section>` : ''}`;
  }

  function equipmentArtwork(item) {
    const name = item.name.toLowerCase();
    let device;
    if (name.includes('desktop computer')) {
      device = '<rect x="34" y="27" width="116" height="75" rx="6" fill="#26394f"/><rect x="41" y="34" width="102" height="60" rx="3" fill="#77add6"/><path d="M92 102v14M73 119h39" stroke="#71839a" stroke-width="6" stroke-linecap="round"/><rect x="164" y="39" width="45" height="79" rx="5" fill="#34485e"/><rect x="173" y="49" width="27" height="5" rx="2" fill="#8299af"/><circle cx="187" cy="104" r="4" fill="#84c2a4"/>';
    } else if (name.includes('system unit')) {
      device = '<rect x="91" y="20" width="78" height="112" rx="8" fill="#34485e"/><rect x="102" y="32" width="56" height="5" rx="2" fill="#8299af"/><rect x="102" y="45" width="56" height="5" rx="2" fill="#8299af"/><circle cx="130" cy="112" r="5" fill="#83c2a4"/><path d="M104 62h52M104 70h52M104 78h52" stroke="#526980" stroke-width="3"/>';
    } else if (name.includes('laptop')) {
      device = '<path d="M68 28q0-7 8-7h108q8 0 8 7v68H68z" fill="#34485e"/><rect x="77" y="29" width="106" height="57" rx="3" fill="#78afd9"/><path d="M51 99h158l15 18q2 5-6 5H43q-8 0-6-5z" fill="#aebdcb"/><path d="M109 105h42" stroke="#71839a" stroke-width="3" stroke-linecap="round"/>';
    } else if (name.includes('monitor')) {
      device = '<rect x="48" y="24" width="164" height="91" rx="8" fill="#26394f"/><rect x="57" y="33" width="146" height="73" rx="4" fill="#79b4dd"/><path d="M130 115v16M101 134h58" stroke="#71839a" stroke-width="7" stroke-linecap="round"/>';
    } else if (name.includes('keyboard')) {
      device = '<path d="M43 40q0-7 8-7h158q8 0 8 7v67q0 8-8 8H51q-8 0-8-8z" fill="#34485e"/><g fill="#c8d3df"><path d="M54 46h13v9H54zm18 0h13v9H72zm18 0h13v9H90zm18 0h13v9h-13zm18 0h13v9h-13zm18 0h13v9h-13zm18 0h13v9h-13zm18 0h13v9h-13zm18 0h13v9h-13zM54 60h18v9H54zm23 0h13v9H77zm18 0h13v9H95zm18 0h13v9h-13zm18 0h13v9h-13zm18 0h13v9h-13zm18 0h29v9h-29zM54 74h13v9H54zm18 0h13v9H72zm18 0h13v9H90zm18 0h13v9h-13zm18 0h13v9h-13zm18 0h13v9h-13zm18 0h13v9h-13zm18 0h21v9h-21z"/><rect x="80" y="91" width="98" height="7" rx="3"/></g>';
    } else if (name.includes('mouse')) {
      device = '<path d="M130 22c-30 0-49 22-49 56v17c0 25 20 42 49 42s49-17 49-42V78c0-34-19-56-49-56z" fill="#34485e"/><path d="M130 24v42M82 74h96" stroke="#9bafc1" stroke-width="4"/><rect x="124" y="34" width="12" height="22" rx="6" fill="#78afd9"/>';
    } else if (name.includes('router')) {
      device = '<path d="M72 68V24m116 44V24" stroke="#526980" stroke-width="7" stroke-linecap="round"/><rect x="48" y="65" width="164" height="57" rx="16" fill="#34485e"/><path d="M67 104h14m13 0h14m13 0h14m13 0h14m13 0h14" stroke="#a9bac9" stroke-width="5" stroke-linecap="round"/><circle cx="75" cy="83" r="4" fill="#83c2a4"/>';
    } else if (name.includes('network switch')) {
      device = '<rect x="34" y="46" width="192" height="72" rx="10" fill="#34485e"/><path d="M52 67h15v23H52zm21 0h15v23H73zm21 0h15v23H94zm21 0h15v23h-15zm21 0h15v23h-15zm21 0h15v23h-15zm21 0h15v23h-15zm21 0h15v23h-15z" fill="#192d42"/><circle cx="57" cy="104" r="4" fill="#83c2a4"/><circle cx="70" cy="104" r="4" fill="#83c2a4"/>';
    } else if (name.includes('lan tester')) {
      device = '<rect x="94" y="18" width="72" height="116" rx="13" fill="#3c596f"/><rect x="106" y="31" width="48" height="27" rx="4" fill="#9dc8b2"/><path d="M111 42h37" stroke="#385d50" stroke-width="3"/><circle cx="130" cy="79" r="12" fill="#d7e0e8"/><circle cx="130" cy="79" r="5" fill="#80b69d"/><path d="M111 107h38" stroke="#a7bac9" stroke-width="5" stroke-linecap="round"/>';
    } else if (name.includes('crimping')) {
      device = '<path d="M78 32c14 4 25 17 34 31l-9 10c-15-7-29-12-43-9l-8-13q7-15 26-19zm103 0c-14 4-25 17-34 31l9 10c15-7 29-12 43-9l8-13q-7-15-26-19z" fill="#536b81"/><path d="m105 68 24 25 25-25 13 13-27 37q-11 13-22 0L91 81z" fill="#d58c64"/><circle cx="92" cy="51" r="6" fill="#dce4ec"/><circle cx="168" cy="51" r="6" fill="#dce4ec"/>';
    } else if (name.includes('projector screen')) {
      device = '<rect x="54" y="20" width="152" height="101" rx="5" fill="#f8fafc" stroke="#8297aa" stroke-width="7"/><path d="M130 121v17M92 139h76" stroke="#8297aa" stroke-width="5" stroke-linecap="round"/><rect x="68" y="34" width="124" height="73" fill="#d5e7f2"/>';
    } else if (name.includes('projector')) {
      device = '<path d="M53 51q0-13 13-13h112q14 0 14 13v59q0 12-14 12H66q-13 0-13-12z" fill="#e1e7ed"/><circle cx="173" cy="80" r="25" fill="#3b5269"/><circle cx="173" cy="80" r="16" fill="#78afd9"/><circle cx="173" cy="80" r="8" fill="#d1e4f0"/><path d="M77 58h35" stroke="#a4b2c0" stroke-width="6" stroke-linecap="round"/><path d="M80 123v8m91-8v8" stroke="#526980" stroke-width="7"/>';
    } else if (name.includes('cable') || name.includes('cord')) {
      device = '<path d="M54 100c29 31 60-37 88-5s45 27 64-8" fill="none" stroke="#34485e" stroke-width="10" stroke-linecap="round"/><path d="M51 88v22m-9-18 9 2m9-2-9-2" stroke="#71839a" stroke-width="5" stroke-linecap="round"/><rect x="199" y="78" width="18" height="18" rx="4" fill="#8297aa"/><path d="M208 78V67m7 11V67" stroke="#8297aa" stroke-width="4" stroke-linecap="round"/>';
    } else if (name.includes('tester')) {
      device = '<rect x="96" y="19" width="68" height="115" rx="15" fill="#e1a95e"/><rect x="108" y="34" width="44" height="31" rx="5" fill="#34485e"/><path d="M114 51h31" stroke="#9bd1b2" stroke-width="4"/><circle cx="130" cy="88" r="13" fill="#f2f5f8"/><path d="M115 115h30" stroke="#f2f5f8" stroke-width="5" stroke-linecap="round"/>';
    } else if (name.includes('power strip')) {
      device = '<rect x="47" y="57" width="166" height="49" rx="19" fill="#f2f4f6" stroke="#a8b7c5" stroke-width="4"/><circle cx="80" cy="81" r="9" fill="#34485e"/><circle cx="119" cy="81" r="9" fill="#34485e"/><circle cx="158" cy="81" r="9" fill="#34485e"/><circle cx="194" cy="81" r="5" fill="#83c2a4"/><path d="M48 81H28v24c0 15-12 17-16 17" fill="none" stroke="#526980" stroke-width="6" stroke-linecap="round"/>';
    } else if (name.includes('printer')) {
      device = '<path d="M74 48V24h112v24" fill="#f5f7f9" stroke="#8297aa" stroke-width="6"/><rect x="48" y="48" width="164" height="67" rx="13" fill="#d7e0e8"/><rect x="77" y="83" width="107" height="47" rx="4" fill="#fff" stroke="#9cabb9" stroke-width="4"/><rect x="169" y="60" width="22" height="8" rx="4" fill="#83c2a4"/>';
    } else if (name.includes('speaker')) {
      device = '<rect x="59" y="24" width="61" height="108" rx="12" fill="#34485e"/><rect x="140" y="24" width="61" height="108" rx="12" fill="#34485e"/><circle cx="89" cy="62" r="15" fill="#a7bac9"/><circle cx="89" cy="101" r="20" fill="#8297aa"/><circle cx="170" cy="62" r="15" fill="#a7bac9"/><circle cx="170" cy="101" r="20" fill="#8297aa"/>';
    } else if (name.includes('webcam')) {
      device = '<rect x="60" y="45" width="140" height="71" rx="28" fill="#34485e"/><circle cx="130" cy="80" r="26" fill="#8297aa"/><circle cx="130" cy="80" r="16" fill="#26394f"/><circle cx="130" cy="80" r="9" fill="#78afd9"/><path d="M103 116v19h54v-19" fill="#71839a"/><path d="M78 47l-13-16m117 16 13-16" stroke="#34485e" stroke-width="6" stroke-linecap="round"/>';
    } else if (name.includes('microphone')) {
      device = '<rect x="108" y="19" width="44" height="81" rx="22" fill="#526980"/><path d="M91 67v13a39 39 0 0 0 78 0V67" fill="none" stroke="#8297aa" stroke-width="8"/><path d="M130 119v17m-23 0h46" stroke="#526980" stroke-width="7" stroke-linecap="round"/><path d="M115 37h30m-30 11h30m-30 11h30" stroke="#aebdca" stroke-width="4"/>';
    } else if (name.includes('headset')) {
      device = '<path d="M66 82V69a64 64 0 0 1 128 0v13" fill="none" stroke="#526980" stroke-width="13"/><rect x="55" y="72" width="37" height="56" rx="15" fill="#34485e"/><rect x="168" y="72" width="37" height="56" rx="15" fill="#34485e"/><path d="M186 120q-3 19-32 19h-15" fill="none" stroke="#526980" stroke-width="6" stroke-linecap="round"/><circle cx="130" cy="139" r="5" fill="#8297aa"/>';
    } else if (name.includes('avr') || name.includes('voltage')) {
      device = '<rect x="61" y="23" width="138" height="110" rx="12" fill="#526980"/><rect x="78" y="39" width="104" height="34" rx="5" fill="#22364a"/><path d="M91 56h78" stroke="#9bd1b2" stroke-width="5"/><circle cx="94" cy="98" r="10" fill="#d9e1e8"/><circle cx="130" cy="98" r="10" fill="#d9e1e8"/><circle cx="166" cy="98" r="10" fill="#83c2a4"/>';
    } else {
      device = '<rect x="53" y="53" width="68" height="71" rx="10" fill="#34485e"/><rect x="138" y="31" width="67" height="93" rx="8" fill="#d8e1e9" stroke="#8297aa" stroke-width="5"/><path d="M67 70h40m-40 12h40m-40 12h40" stroke="#9db0c0" stroke-width="4"/><circle cx="171" cy="61" r="12" fill="#78afd9"/><path d="m152 104 13-19 10 12 9-12 14 19" fill="none" stroke="#8297aa" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    return `<svg class="equipment-art" viewBox="0 0 260 150" aria-hidden="true" focusable="false"><rect width="260" height="150" rx="12" fill="#edf3f8"/><ellipse cx="130" cy="132" rx="88" ry="8" fill="#dce6ee"/>${device}</svg>`;
  }

  function equipmentPhotoPlaceholder(name, message = 'Photo unavailable', hidden = false) {
    return `<div class="equipment-photo-placeholder"${hidden ? ' hidden' : ''} role="img" aria-label="${encode(message)}"><b>${encode(name)}</b><small>${encode(message)}</small></div>`;
  }

  function equipmentVisual(item) {
    const image = item.image || seedEquipmentImages[item.code]?.path || '';
    const placeholder = equipmentPhotoPlaceholder(item.name, 'Photo unavailable', true);
    return `<div class="equipment-photo-wrap">${image
      ? `<img class="equipment-photo" src="${encode(image)}" alt="${encode(item.name)}" onerror="this.hidden=true;this.nextElementSibling.hidden=false">${placeholder}`
      : equipmentPhotoPlaceholder(item.name)}</div>`;
  }

  function equipmentCard(item, user) {
    return `<article class="equipment-card" data-equipment-id="${encode(item.id)}"><div class="equipment-image"><div class="equipment-visual-container">${equipmentVisual(item)}</div><div class="equipment-status">${badge(item.available > 0 && item.condition === 'Good' ? 'Available' : 'Unavailable')}</div></div><div class="equipment-card-body">
      <span class="equipment-category">${encode(item.category)} · ${encode(item.code)}</span><h3>${encode(item.name)}</h3><p>${encode(item.description || 'CICS laboratory equipment.')}</p>
      <div class="equipment-meta"><span>Available <b>${item.available}</b> / ${item.quantity}</span>${badge(item.condition)}</div>
      <div class="row-actions"><button class="button small secondary" data-action="view-equipment" data-id="${encode(item.id)}">View details</button>${canManageEquipment(user, item) ? `<button class="button small secondary" data-action="edit-equipment" data-id="${encode(item.id)}">Edit</button><button class="button small danger-outline" data-action="delete-equipment" data-id="${encode(item.id)}">Delete</button>` : ''}</div>
    </div></article>`;
  }

  function equipmentDetails(item, user) {
    if (!item) return '';
    const available = item.available > 0 && item.condition === 'Good';
    const borrowed = Number(item.borrowed || 0);
    const seededImage = seedEquipmentImages[item.code];
    const photoSource = item.imageSource || (item.image === seededImage?.path ? seededImage.source : '');
    const photoCredit = photoSource
      ? `<p class="equipment-photo-credit">Photo: <a href="${encode(photoSource)}" target="_blank" rel="noopener noreferrer">${encode(item.imageCredit || seededImage?.credit || 'Image source')}</a></p>`
      : '';
    const requestButton = available
      ? `<button class="button primary" data-action="request-equipment" data-id="${encode(item.id)}">Go to borrowing request</button>`
      : '<button class="button primary" disabled>Currently unavailable</button>';
    return `<div class="equipment-modal-backdrop">
      <section class="equipment-modal" role="dialog" aria-modal="true" aria-labelledby="equipment-detail-title" tabindex="-1">
        <button class="equipment-modal-close" data-action="close-equipment" aria-label="Close equipment details">×</button>
        <div class="equipment-modal-image">${equipmentVisual(item)}</div>
        <div class="equipment-modal-content"><p class="eyebrow">${encode(item.category)} · ${encode(item.code)}</p><h2 id="equipment-detail-title">${encode(item.name)}</h2>
          <p class="equipment-description">${encode(item.description || 'CICS laboratory equipment.')}</p>
          ${photoCredit}
          <dl class="equipment-detail-list"><div><dt>Total quantity</dt><dd>${item.quantity}</dd></div><div><dt>Available</dt><dd>${item.available}</dd></div><div><dt>Currently borrowed</dt><dd>${borrowed}</dd></div><div><dt>Condition</dt><dd>${badge(item.condition)}</dd></div><div><dt>Availability status</dt><dd>${badge(available ? 'Available' : 'Unavailable')}</dd></div></dl>
          <div class="equipment-modal-actions"><button class="button secondary" data-action="close-equipment">Close</button>${user.role === 'borrower' ? requestButton : canManageEquipment(user, item) ? `<button class="button primary" data-action="edit-equipment" data-id="${encode(item.id)}">Edit equipment</button>` : ''}</div>
        </div>
      </section>
    </div>`;
  }

  function closeEquipmentDetails() {
    const closedId = selectedEquipmentId;
    selectedEquipmentId = '';
    render();
    Array.from(app.querySelectorAll('button[data-action="view-equipment"]'))
      .find((button) => button.dataset.id === closedId)
      ?.focus();
  }

  function equipmentPage(user) {
    const allCategories = state.categories.map((item) => item.name);
    const categories = user.role === 'staff'
      ? allCategories.filter((category) => categoryOfficeId(category) === staffOfficeId(user))
      : allCategories;
    const equipment = user.role === 'staff'
      ? state.equipment.filter((item) => equipmentOfficeId(item) === staffOfficeId(user))
      : state.equipment;
    const filtered = equipment.filter((item) => {
      const query = equipmentFilter.search.toLowerCase();
      const matchesSearch = !query || [item.name, item.code, item.description, item.category].some((text) => String(text || '').toLowerCase().includes(query));
      const matchesCategory = equipmentFilter.category === 'all' || equipmentFilter.category === item.category;
      const available = item.available > 0 && item.condition === 'Good';
      const matchesAvailability = equipmentFilter.availability === 'all' || (equipmentFilter.availability === 'available' ? available : !available);
      return matchesSearch && matchesCategory && matchesAvailability;
    });
    const editing = equipment.find((item) => item.id === equipmentFilter.editId);
    const equipmentForm = isStaff(user) ? `<section class="panel" id="equipment-form"><div class="panel-heading"><div><h2>${editing ? 'Edit equipment' : 'Add equipment'}</h2><p>${user.role === 'admin' ? 'Manage CICS inventory and quantities.' : `Manage inventory for ${encode(officeName(staffOfficeId(user)))}.`}</p></div>${editing ? '<button class="button small secondary" data-action="cancel-edit">Cancel</button>' : ''}</div>
      <form data-action="equipment-save" class="form-grid"><input type="hidden" name="equipmentId" value="${encode(editing?.id || '')}">
        <label>Equipment ID<input name="code" required maxlength="60" value="${encode(editing?.code || '')}"></label>
        <label>Equipment name<input name="name" required maxlength="150" value="${encode(editing?.name || '')}"></label>
        <label>Category<select name="category" required>${categories.map((category) => `<option ${editing?.category === category ? 'selected' : ''}>${encode(category)}</option>`).join('')}</select></label>
        <label>Owning office<select name="officeId" ${editing ? 'disabled' : ''}>${state.offices.map((office) => `<option value="${encode(office.id)}" ${editing?.officeId === office.id ? 'selected' : ''}>${encode(office.name)}</option>`).join('')}</select></label>
        <label>Accessibility<select name="accessibility">${['Student', 'Faculty only', 'Administrator approval', 'Not borrowable'].map((value) => `<option ${editing?.accessibility === value ? 'selected' : ''}>${encode(value)}</option>`).join('')}</select></label>
        <label>Total quantity<input type="number" name="quantity" min="${editing ? editing.borrowed + activeReservedQuantity(editing.id) : 0}" required value="${editing?.quantity ?? 1}"></label>
        <label>Condition<select name="condition">${conditions.map((condition) => `<option ${editing?.condition === condition ? 'selected' : ''}>${condition}</option>`).join('')}</select></label>
        <label>Equipment picture (optional)<input type="file" name="imageFile" accept="image/jpeg,image/png,image/webp"><small class="field-help">${editing ? 'Choose a new picture to replace the current one; leave empty to keep it.' : 'Choose a JPG, PNG, or WebP picture, up to 10 MB.'}</small></label>
        <label class="span-2">Description<textarea name="description" rows="2" maxlength="500">${encode(editing?.description || '')}</textarea></label>
        <div class="span-2 form-actions"><button class="button primary">${editing ? 'Save changes' : 'Add equipment'}</button></div>
      </form></section>
      ${user.role === 'admin' ? `<section class="panel"><div class="panel-heading"><div><h2>Equipment categories</h2><p>Add categories for CICS inventory and assign them to an office.</p></div></div><form data-action="category-add" class="inline-form"><input name="category" placeholder="New category name" maxlength="100" required><select name="officeId" aria-label="Assign category to office" required>${state.offices.map((office) => `<option value="${encode(office.id)}">${encode(office.name)}</option>`).join('')}</select><button class="button secondary">Add</button></form><div class="tag-list">${state.categories.map((category) => `<span class="category-tag">${encode(category.name)} · ${encode(officeName(categoryOfficeId(category.name)))}</span>`).join('')}</div></section>` : ''}` : '';
    return `${pageHeading('CICS inventory', 'Equipment', user.role === 'staff' ? `Equipment managed by ${officeName(staffOfficeId(user))}.` : 'Browse equipment owned by the College of Information and Computer Sciences.', isStaff(user) ? '<a class="button primary" href="#equipment-form">＋ Manage equipment</a>' : '')}
      ${equipmentForm}<div class="filter-bar"><label class="search-box"><span>⌕</span><input id="equipment-search" type="search" placeholder="Search equipment…" value="${encode(equipmentFilter.search)}"></label><select id="equipment-category" aria-label="Filter by category"><option value="all">All categories</option>${categories.map((category) => `<option ${equipmentFilter.category === category ? 'selected' : ''}>${encode(category)}</option>`).join('')}</select><select id="equipment-availability" aria-label="Filter by availability"><option value="all" ${equipmentFilter.availability === 'all' ? 'selected' : ''}>All availability</option><option value="available" ${equipmentFilter.availability === 'available' ? 'selected' : ''}>Available</option><option value="unavailable" ${equipmentFilter.availability === 'unavailable' ? 'selected' : ''}>Unavailable</option></select></div>
      <div class="equipment-grid">${filtered.length ? filtered.map((item) => equipmentCard(item, user)).join('') : '<div class="panel empty-state">No equipment matches your search.</div>'}</div>
      ${equipmentDetails(state.equipment.find((item) => item.id === selectedEquipmentId), user)}`;
  }

  function requestsPage(user) {
    const borrower = user.role === 'borrower';
    const statusPriority = { Pending: 0, Approved: 1, Rejected: 2 };
    const visibleRequests = state.requests.filter((item) => borrower
      ? item.borrowerId === user.id && !item.hiddenFromBorrowerHistory
      : user.role === 'staff' ? canManageRequest(user, item) : !item.hiddenFromAdminRequests);
    const requests = visibleRequests.filter((request) => {
      const transaction = state.transactions.find((item) => item.requestId === request.id);
      const status = requestFilter.status;
      if (status === 'all') return true;
      if (status === 'Pending') return request.status === 'Pending';
      if (status === 'Approved') return ['Approved', 'Cancellation Pending', 'Rescheduling Pending'].includes(request.status) && !transaction;
      if (status === 'Borrowed') return transaction?.status === 'Borrowed' && transaction.returnDate >= nowDate();
      if (status === 'Overdue') return transaction?.status === 'Borrowed' && transaction.returnDate < nowDate();
      if (status === 'Returned' || status === 'Lost') return transaction?.status === status;
      if (status === 'Rejected' || status === 'Cancelled') return request.status === status;
      if (status === 'Pending changes') return (request.modificationRequests || []).some((change) => change.status === 'Pending');
      if (status === 'Incident cases') return state.incidents.some((incident) => incident.requestId === request.id && incidentOpen(incident));
      return request.status === status;
    })
      .sort((a, b) => (statusPriority[a.status] ?? 9) - (statusPriority[b.status] ?? 9) || b.createdAt.localeCompare(a.createdAt));
    const form = borrower ? `<section class="panel"><div class="panel-heading"><div><h2>New borrowing request</h2><p>${pendingRequestEquipmentId ? 'The selected equipment is ready. Complete the pickup date, return date, and borrowing purpose.' : 'Select equipment, then provide pickup and return dates and the borrowing purpose. Approval is required before release.'}</p></div></div>
      ${user.verified ? `<form data-action="request-create" class="form-stack request-form">
        <div class="request-items"><div class="items-heading"><b>Requested equipment</b><button type="button" class="text-link add-item">＋ Add another item</button></div>
          ${requestItemRow(pendingRequestEquipmentId)}
        </div>
        <label>Purpose of borrowing<textarea name="purpose" rows="3" maxlength="2000" placeholder="Describe the class, laboratory, or academic activity." required></textarea></label>
        <div class="form-grid"><label>Pickup date<input type="date" name="borrowDate" min="${nowDate()}" value="${nowDate()}" required></label><label>Expected return date<input type="date" name="returnDate" min="${nowDate()}" value="${tomorrowDate()}" required></label></div>
        <button class="button primary">Submit request</button>
      </form>` : '<div class="alert error">Your CICS affiliation must be verified by an administrator before you can submit a request.</div>'}</section>` : '';
    const ticketRequest = state.requests.find((item) => item.id === selectedTicketId);
    const agreementRequest = state.requests.find((item) => item.id === selectedAgreementId);
    const liabilityTransaction = state.transactions.find((item) => item.id === selectedLiabilityId);
    const liabilityRequest = requests.find((item) => item.id === liabilityTransaction?.requestId);
    const damageTransaction = state.transactions.find((item) => item.id === selectedDamageId);
    const damageRequest = requests.find((item) => item.id === damageTransaction?.requestId);
    return `${pageHeading(borrower ? 'Your activity' : 'Review and fulfill', 'Borrowing requests', borrower ? 'Submit requests and follow their approval status.' : 'Review requests and coordinate equipment release.')}
      ${form}<section class="panel"><div class="panel-heading"><div><h2>${borrower ? 'Request history' : 'All requests'}</h2><p>${requests.length} matching request${requests.length === 1 ? '' : 's'}</p></div><select id="request-status" class="request-status-filter" aria-label="Filter borrowing requests"><option value="all" ${requestFilter.status === 'all' ? 'selected' : ''}>All requests</option>${['Pending', 'Approved', 'Borrowed', 'Overdue', 'Returned', 'Lost', 'Rejected', 'Cancelled', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending', 'Pending changes', 'Incident cases'].map((status) => `<option value="${status}" ${requestFilter.status === status ? 'selected' : ''}>${status}</option>`).join('')}</select></div><div class="request-list">${requests.length ? requests.map((request) => requestCard(request, user)).join('') : '<div class="empty-state">No borrowing requests match this filter.</div>'}</div></section>
      ${borrower ? approvalTicket(ticketRequest, user) : ''}${borrower ? borrowingAgreement(agreementRequest, user) : ''}${liabilityRequest ? liabilityDocument(liabilityTransaction, liabilityRequest) : ''}${damageRequest ? damageLiabilityDocument(damageTransaction, damageRequest) : ''}`;
  }

  function tomorrowDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return new Date(tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  function requestItemRow(selectedEquipmentId = '') {
    const selectedItem = state.equipment.find((item) => item.id === selectedEquipmentId);
    const options = state.equipment.map((item) => `<option value="${encode(item.id)}" data-available="${item.available}" ${item.available < 1 || item.condition !== 'Good' ? 'disabled' : ''} ${item.id === selectedEquipmentId ? 'selected' : ''}>${encode(item.name)} · ${encode(item.code)} (${item.available} available)</option>`).join('');
    const preview = selectedItem ? equipmentVisual(selectedItem) : equipmentPhotoPlaceholder('Select equipment', 'Equipment photo appears here');
    return `<div class="request-item-row"><div class="request-item-fields"><select name="equipmentId[]" required><option value="">Select CICS equipment</option>${options}</select><input name="quantity[]" type="number" min="1" value="1" required aria-label="Quantity"><button type="button" class="remove-item" disabled aria-label="Remove item">×</button></div><div class="request-item-preview">${preview}</div></div>`;
  }

  function lossLiabilityForm(transaction, request) {
    if (transaction.status !== 'Borrowed') return '';
    const eligible = request.items.map((entry) => {
      const alreadyReported = (transaction.lostItems || []).filter((lost) => lost.equipmentId === entry.equipmentId)
        .reduce((sum, lost) => sum + lost.quantity, 0);
      const clearedIncidentQuantity = state.incidents.filter((incident) => incident.transactionId === transaction.id
        && incident.equipmentId === entry.equipmentId && incident.type === 'Lost' && incident.status === 'Closed'
        && incident.resolutionType !== 'Recovery').reduce((sum, incident) => sum + incident.quantity, 0);
      return { entry, item: equipmentById(entry.equipmentId), remaining: Math.min(entry.quantity - alreadyReported, clearedIncidentQuantity - alreadyReported) };
    }).filter((value) => value.item && value.remaining > 0);
    if (!eligible.length) return '';
    return `<details class="loss-report-details"><summary>Record confirmed equipment loss</summary>
      <form data-action="loss-report" class="form-stack loss-report-form"><input type="hidden" name="transaction_id" value="${encode(transaction.id)}">
        <label>Lost equipment<select name="equipment_id" required>${eligible.map(({ entry, item, remaining }, index) => `<option value="${encode(entry.equipmentId)}" data-remaining="${remaining}" ${index === 0 ? 'selected' : ''}>${encode(item.name)} · ${encode(item.code)} (${remaining} outstanding)</option>`).join('')}</select></label>
        <label>Quantity lost<input type="number" name="quantity" min="1" max="${eligible[0].remaining}" value="1" required></label>
        <label>Incident details<textarea name="notes" rows="2" maxlength="1000" placeholder="Describe when and how the loss was reported." required></textarea></label>
        <p class="incident-policy-note">This records an inventory loss only. Any student accountability or replacement decision must be separately approved under school policy.</p>
        <button class="button danger">Record confirmed loss</button>
      </form>
    </details>`;
  }

  function damageLiabilityForm(transaction, request) {
    if (transaction.status !== 'Returned' || transaction.condition !== 'Damaged') return '';
    const eligible = request.items.map((entry) => {
      const alreadyReported = (transaction.damagedItems || []).filter((damage) => damage.equipmentId === entry.equipmentId)
        .reduce((sum, damage) => sum + damage.quantity, 0);
      const alreadyLost = (transaction.lostItems || []).filter((lost) => lost.equipmentId === entry.equipmentId)
        .reduce((sum, lost) => sum + lost.quantity, 0);
      return { entry, item: equipmentById(entry.equipmentId), remaining: entry.quantity - alreadyReported - alreadyLost };
    }).filter((value) => value.item && value.remaining > 0);
    if (!eligible.length) return '';
    return `<details class="loss-report-details damage-report-details"><summary>Record inspected damage</summary>
      <form data-action="damage-report" class="form-stack loss-report-form damage-report-form"><input type="hidden" name="transaction_id" value="${encode(transaction.id)}">
        <label>Damaged equipment<select name="equipment_id" required>${eligible.map(({ entry, item, remaining }, index) => `<option value="${encode(entry.equipmentId)}" data-remaining="${remaining}" ${index === 0 ? 'selected' : ''}>${encode(item.name)} · ${encode(item.code)} (${remaining} available to report)</option>`).join('')}</select></label>
        <label>Quantity damaged<input type="number" name="quantity" min="1" max="${eligible[0].remaining}" value="1" required></label>
        <label>Damage details<textarea name="notes" rows="2" maxlength="1000" placeholder="Describe the damage observed during inspection." required></textarea></label>
        <p class="incident-policy-note">This records the equipment condition only. Any student accountability decision must be separately approved under school policy.</p>
        <button class="button danger">Record inspected damage</button>
      </form>
    </details>`;
  }

  function liabilityDocument(transaction, request) {
    if (!transaction?.lostItems?.length || !request) return '';
    const borrower = state.users.find((item) => item.id === request.borrowerId);
    const reporter = state.users.find((item) => item.id === transaction.lostItems[transaction.lostItems.length - 1].reportedBy);
    const reportDate = new Date(transaction.lostItems[transaction.lostItems.length - 1].reportedAt).toLocaleString();
    const requestCode = `CICS-REQ-${String(request.number).padStart(4, '0')}`;
    return `<div class="liability-document-backdrop" role="presentation"><article class="liability-document" role="dialog" aria-modal="true" aria-labelledby="liability-title" tabindex="-1">
      <div class="liability-document-actions"><button class="button secondary" data-action="close-liability">Close</button><button class="button primary" data-action="print-liability">Print / Save PDF</button></div>
      <header class="liability-document-header"><span>CICS EQUIPMENT DESK</span><h2 id="liability-title">Equipment Loss Record</h2><p>Borrowing Request ID: <b>${requestCode}</b></p></header>
      <section class="liability-person-grid"><p><b>Borrower:</b> ${encode(borrower?.name || 'Unknown borrower')}</p><p><b>Student ID:</b> ${encode(borrower?.institutionalId || '—')}</p><p><b>College / department:</b> ${encode(borrower?.affiliation || 'CICS')}</p><p><b>Pickup date:</b> ${moneyDate(request.borrowDate)}</p><p><b>Expected return date:</b> ${moneyDate(request.returnDate)}</p><p><b>Purpose:</b> ${encode(request.purpose)}</p></section>
      <section class="liability-recorded-items"><h3>Reported lost equipment</h3><div class="table-wrap"><table><thead><tr><th>Equipment</th><th>Asset ID</th><th>Quantity</th><th>Incident details</th></tr></thead><tbody>${transaction.lostItems.map((lost) => {
        const item = equipmentById(lost.equipmentId);
        return `<tr><td>${encode(item?.name || 'Removed equipment')}</td><td>${encode(item?.code || '')}</td><td>${lost.quantity}</td><td>${encode(lost.notes)}</td></tr>`;
      }).join('')}</tbody></table></div></section>
      <section class="liability-agreement"><h3>Incident record</h3><p>The listed equipment was recorded as lost. This record does not determine borrower fault, impose a fine, or require payment or replacement. Any accountability action must be assessed and approved by the authorized office under applicable school policy.</p></section>
      <p class="liability-report-meta"><b>Recorded by:</b> ${encode(reporter?.name || 'CICS Administrator')} &nbsp; <b>Report date:</b> ${reportDate}</p>
      <div class="ticket-signatures"><div>Borrower signature / date</div><div>Administrator signature / date</div></div>
    </article></div>`;
  }

  function damageLiabilityDocument(transaction, request) {
    if (!transaction?.damagedItems?.length || !request) return '';
    const borrower = state.users.find((item) => item.id === request.borrowerId);
    const report = transaction.damagedItems[transaction.damagedItems.length - 1];
    const reporter = state.users.find((item) => item.id === report.reportedBy);
    const requestCode = `CICS-REQ-${String(request.number).padStart(4, '0')}`;
    return `<div class="liability-document-backdrop damage-document-backdrop" role="presentation"><article class="liability-document damage-liability-document" role="dialog" aria-modal="true" aria-labelledby="damage-title" tabindex="-1">
      <div class="liability-document-actions"><button class="button secondary" data-action="close-damage-liability">Close</button><button class="button primary" data-action="print-damage-liability">Print / Save PDF</button></div>
      <header class="liability-document-header"><span>CICS EQUIPMENT DESK</span><h2 id="damage-title">Equipment Damage Record</h2><p>Borrowing Request ID: <b>${requestCode}</b></p></header>
      <section class="liability-person-grid"><p><b>Borrower:</b> ${encode(borrower?.name || 'Unknown borrower')}</p><p><b>Student ID:</b> ${encode(borrower?.institutionalId || '—')}</p><p><b>College / department:</b> ${encode(borrower?.affiliation || 'CICS')}</p><p><b>Pickup date:</b> ${moneyDate(request.borrowDate)}</p><p><b>Expected return date:</b> ${moneyDate(request.returnDate)}</p><p><b>Purpose:</b> ${encode(request.purpose)}</p></section>
      <section class="liability-recorded-items"><h3>Reported damaged equipment</h3><div class="table-wrap"><table><thead><tr><th>Equipment</th><th>Asset ID</th><th>Quantity</th><th>Damage details</th></tr></thead><tbody>${transaction.damagedItems.map((damage) => {
        const item = equipmentById(damage.equipmentId);
        return `<tr><td>${encode(item?.name || 'Removed equipment')}</td><td>${encode(item?.code || '')}</td><td>${damage.quantity}</td><td>${encode(damage.notes)}</td></tr>`;
      }).join('')}</tbody></table></div></section>
      <section class="liability-agreement"><h3>Incident record</h3><p>The equipment listed above was recorded as damaged during the return inspection. This record does not determine borrower fault, impose a fine, or require payment or replacement. Any accountability action must be assessed and approved by the authorized office under applicable school policy.</p></section>
      <p class="liability-report-meta"><b>Recorded by:</b> ${encode(reporter?.name || 'CICS Administrator')} &nbsp; <b>Report date:</b> ${new Date(report.reportedAt).toLocaleString()}</p>
      <div class="ticket-signatures"><div>Borrower signature / date</div><div>Administrator signature / date</div></div>
    </article></div>`;
  }

  function transactionsPage(user) {
    const officeTransactions = state.transactions.filter((transaction) => {
      const request = state.requests.find((item) => item.id === transaction.requestId);
      return canManageRequest(user, request);
    });
    const transactions = officeTransactions.filter((transaction) => {
      const request = state.requests.find((item) => item.id === transaction.requestId);
      const borrower = state.users.find((item) => item.id === request?.borrowerId);
      const status = transactionDisplayStatus(transaction);
      const searchable = [request?.number, borrower?.name, borrower?.institutionalId, ...(request?.items || []).map((entry) => equipmentById(entry.equipmentId)?.name)].join(' ').toLowerCase();
      const dateValue = transactionFilter.dateField === 'return'
        ? transaction.returnDate
        : transactionFilter.dateField === 'pickup'
          ? request?.borrowDate
          : request?.createdAt?.slice(0, 10);
      const matchesStatus = transactionFilter.status === 'all'
        || (transactionFilter.status === 'Active' && transaction.status === 'Borrowed')
        || (transactionFilter.status === 'Due soon' && transaction.status === 'Borrowed' && daysUntil(transaction.returnDate) >= 0 && daysUntil(transaction.returnDate) <= 7)
        || status === transactionFilter.status;
      return (!transactionFilter.search || searchable.includes(transactionFilter.search.toLowerCase()))
        && matchesStatus
        && (!transactionFilter.date || dateValue === transactionFilter.date);
    }).sort((a, b) => {
      if (transactionFilter.sort === 'oldest') return a.releasedAt.localeCompare(b.releasedAt);
      if (transactionFilter.sort === 'return-asc') return a.returnDate.localeCompare(b.returnDate);
      if (transactionFilter.sort === 'return-desc') return b.returnDate.localeCompare(a.returnDate);
      return b.releasedAt.localeCompare(a.releasedAt);
    });
    const rows = transactions.map((transaction) => {
      const request = state.requests.find((item) => item.id === transaction.requestId);
      const overdue = transaction.status === 'Borrowed' && transaction.returnDate < nowDate();
      const incidentClearancePending = state.incidents.some((incident) => incident.transactionId === transaction.id && incidentOpen(incident));
      const lossHistory = transaction.lostItems?.length
        ? `<div class="loss-history"><b>${transaction.lostItems.reduce((sum, item) => sum + item.quantity, 0)} lost item(s) recorded</b><button class="button small secondary" data-action="view-liability" data-id="${encode(transaction.id)}">View / Print loss record</button></div>`
        : '';
      const damageHistory = transaction.damagedItems?.length
        ? `<div class="loss-history damage-history"><b>${transaction.damagedItems.reduce((sum, item) => sum + item.quantity, 0)} damaged item(s) recorded</b><button class="button small secondary" data-action="view-damage-liability" data-id="${encode(transaction.id)}">View / Print damage record</button></div>`
        : '';
      const damageForm = isStaff(user) && request ? damageLiabilityForm(transaction, request) : '';
      const damagedIncidentReturned = state.incidents.some((incident) => incident.transactionId === transaction.id
        && incident.type === 'Damaged' && incident.status === 'Closed');
      const returnCondition = damagedIncidentReturned ? 'Damaged' : 'Good';
      const returnAction = transaction.status === 'Borrowed' ? `<div class="transaction-actions"><form data-action="return" class="return-form"><input type="hidden" name="transaction_id" value="${encode(transaction.id)}"><select name="condition" aria-label="Condition after return">${returnConditions.map((condition) => `<option ${condition === returnCondition ? 'selected' : ''}>${condition}</option>`).join('')}</select><input name="notes" placeholder="Inspection notes (optional)" maxlength="500"><button class="button small primary" ${incidentClearancePending ? 'disabled' : ''}>Record return</button></form>${incidentClearancePending ? '<small class="incident-clearance-note">Resolve and close linked incident cases before completing this return.</small>' : ''}${isStaff(user) && request ? lossLiabilityForm(transaction, request) : ''}${lossHistory}</div>` : `<span>${encode(transaction.status === 'Lost' ? 'Loss recorded' : transaction.condition)}${transaction.notes ? `<small class="table-sub">${encode(transaction.notes)}</small>` : ''}</span>${damageForm}${lossHistory}${damageHistory}`;
      return `<tr><td><b>REQ-${String(request?.number || '').padStart(4, '0')}</b><small class="table-sub">${encode(fullName(request?.borrowerId))}</small></td><td>${(request?.items || []).map((entry) => `<span class="table-item">${encode(equipmentById(entry.equipmentId)?.name || 'Removed equipment')} × ${entry.quantity}</span>`).join('')}</td><td>${moneyDate(transaction.releasedAt.slice(0, 10))}</td><td>${moneyDate(transaction.returnDate)}</td><td>${badge(overdue ? 'Overdue' : transaction.status)}</td><td>${returnAction}</td></tr>`;
    }).join('');
    const liabilityTransaction = transactions.find((item) => item.id === selectedLiabilityId);
    const liabilityRequest = state.requests.find((item) => item.id === liabilityTransaction?.requestId);
    const damageTransaction = transactions.find((item) => item.id === selectedDamageId);
    const damageRequest = state.requests.find((item) => item.id === damageTransaction?.requestId);
    return `${pageHeading('Equipment lifecycle', 'Issue & return', 'Record physical release, return, and post-return inspection.')}    <section class="panel"><div class="panel-heading"><div><h2>Transactions</h2><p>Record physical returns only after all linked incident cases are cleared by the office administrator.</p></div></div>
      <div class="filter-bar transaction-filters"><label class="search-box"><span>⌕</span><input id="transaction-search" type="search" placeholder="Search borrower, ID, equipment, request…" value="${encode(transactionFilter.search)}"></label>
        <select id="transaction-status" aria-label="Filter by transaction status"><option value="all">All statuses</option><option value="Active" ${transactionFilter.status === 'Active' ? 'selected' : ''}>Active borrowing (including overdue)</option><option value="Due soon" ${transactionFilter.status === 'Due soon' ? 'selected' : ''}>Due within 7 days</option>${['Borrowed', 'Overdue', 'Returned', 'Lost'].map((status) => `<option value="${status}" ${transactionFilter.status === status ? 'selected' : ''}>${status}</option>`).join('')}</select>
        <select id="transaction-date-field" aria-label="Date field"><option value="submitted" ${transactionFilter.dateField === 'submitted' ? 'selected' : ''}>Submitted date</option><option value="pickup" ${transactionFilter.dateField === 'pickup' ? 'selected' : ''}>Pickup date</option><option value="return" ${transactionFilter.dateField === 'return' ? 'selected' : ''}>Return date</option></select>
        <input id="transaction-date" type="date" aria-label="Filter by date" value="${encode(transactionFilter.date)}">
        <select id="transaction-sort" aria-label="Sort transactions"><option value="newest" ${transactionFilter.sort === 'newest' ? 'selected' : ''}>Newest release</option><option value="oldest" ${transactionFilter.sort === 'oldest' ? 'selected' : ''}>Oldest release</option><option value="return-asc" ${transactionFilter.sort === 'return-asc' ? 'selected' : ''}>Return date ↑</option><option value="return-desc" ${transactionFilter.sort === 'return-desc' ? 'selected' : ''}>Return date ↓</option></select></div>
      ${transactions.length ? `<div class="table-wrap"><table><thead><tr><th>Request / borrower</th><th>Equipment</th><th>Released</th><th>Due</th><th>Status</th><th>Action / inspection</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<div class="empty-state">${officeTransactions.length ? 'No transactions match these filters.' : 'No equipment has been released yet. Approve a request and record its release first.'}</div>`}</section>${liabilityRequest ? liabilityDocument(liabilityTransaction, liabilityRequest) : ''}${damageRequest ? damageLiabilityDocument(damageTransaction, damageRequest) : ''}`;
  }

  function reportsPage(user) {
    const visibleRequests = state.requests.filter((request) => canManageRequest(user, request));
    const visibleEquipment = user.role === 'staff'
      ? state.equipment.filter((item) => equipmentOfficeId(item) === staffOfficeId(user))
      : state.equipment;
    const rows = visibleRequests.flatMap((request) => request.items.map((entry) => {
      const item = equipmentById(entry.equipmentId);
      const transaction = state.transactions.find((value) => value.requestId === request.id);
      return `<tr><td>REQ-${String(request.number).padStart(4, '0')}</td><td>${encode(fullName(request.borrowerId))}<small class="table-sub">${encode(state.users.find((value) => value.id === request.borrowerId)?.institutionalId || '')}</small></td><td>${encode(item?.name || 'Removed equipment')}<small class="table-sub">${encode(item?.code || '')}</small></td><td>${entry.quantity}</td><td>${badge(request.status)}</td><td>${transaction ? badge(transaction.status) : '—'}</td><td>${moneyDate(transaction?.returnDate || request.returnDate)}${transaction?.condition ? `<small class="table-sub">${encode(transaction.condition)}</small>` : ''}</td></tr>`;
    }));
    const visibleTransactions = state.transactions.filter((transaction) => canManageRequest(user, state.requests.find((item) => item.id === transaction.requestId)));
    const conditionSummary = conditions.filter((condition) => condition !== 'Good').map((condition) => ({ condition, count: visibleEquipment.filter((item) => item.condition === condition).length })).filter((item) => item.count);
    return `${pageHeading('Inventory & activity', 'Reports', 'Review CICS equipment, requests, returns, and overdue activity.', '<div class="heading-actions"><button class="button secondary" data-action="export">↓ Export CSV</button><button class="button primary" data-action="print">Print / Save PDF</button></div>')}
      <section class="stats-grid report-stats">${statCard('Total equipment', visibleEquipment.reduce((sum, item) => sum + item.quantity, 0), 'Inventory units', 'blue')}${statCard('Requests', visibleRequests.length, 'Visible office requests', 'amber')}${statCard('Borrowed now', visibleTransactions.filter((item) => item.status === 'Borrowed').length, 'Active transactions', 'violet')}${statCard('Overdue', visibleTransactions.filter((item) => item.status === 'Borrowed' && item.returnDate < nowDate()).length, 'Past expected return date', 'red')}${statCard('Completed returns', visibleTransactions.filter((item) => item.status === 'Returned').length, 'Inspection recorded', 'green')}</section>
      <section class="panel report-panel"><div class="panel-heading"><div><h2>Borrowing history</h2><p>One row per item in a borrowing request</p></div></div>${rows.length ? `<div class="table-wrap"><table><thead><tr><th>Request</th><th>Borrower</th><th>Equipment</th><th>Qty</th><th>Request</th><th>Transaction</th><th>Due / condition</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>` : '<div class="empty-state">No report data yet.</div>'}</section>
      <section class="panel"><div class="panel-heading"><div><h2>Damaged or unavailable inventory</h2><p>Current equipment condition requiring attention</p></div></div>${conditionSummary.length ? `<div class="condition-counts">${conditionSummary.map((item) => `<div>${badge(item.condition)}<b>${item.count} equipment record(s)</b></div>`).join('')}</div>` : '<div class="empty-state compact">No equipment is currently marked damaged, missing, or under maintenance.</div>'}</section>
      ${user.role === 'admin' ? `<section class="panel"><div class="panel-heading"><div><h2>System activity</h2><p>Most recent 250 system actions</p></div></div>${activityRows(state.activities)}</section>` : ''}`;
  }

  function activityRows(rows) {
    return rows.length ? `<div class="notification-list">${rows.map((entry) => `<div class="notification-row"><span class="notification-icon">◈</span><div><p><b>${encode(entry.action.replaceAll('_', ' '))}</b> · ${encode(entry.details)}</p><small>${encode(fullName(entry.actorId))} · ${new Date(entry.at).toLocaleString()}</small></div></div>`).join('')}</div>` : '<div class="empty-state compact">No activity recorded yet.</div>';
  }

  function accountsPage() {
    const accounts = state.users.slice().sort((a, b) => a.name.localeCompare(b.name));
    const selectedAccount = state.users.find((account) => account.id === selectedAccountId && account.role === 'borrower');
    const accountRequests = selectedAccount
      ? state.requests.filter((request) => request.borrowerId === selectedAccount.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      : [];
    const borrowingHistory = selectedAccount ? `<section class="panel" id="account-activity">
      <div class="panel-heading"><div><h2>Borrowing activity · ${encode(selectedAccount.name)}</h2><p>${encode(selectedAccount.email)} · ${encode(selectedAccount.institutionalId)} · ${encode(selectedAccount.affiliation)}</p></div><button class="button small secondary" data-action="close-account-activity">Close</button></div>
      <div class="request-list">${accountRequests.length ? accountRequests.map((request) => {
        const transaction = state.transactions.find((item) => item.requestId === request.id);
        const overdue = transaction?.status === 'Borrowed' && transaction.returnDate < nowDate();
        return `<article class="request-card"><div><div class="request-title"><div><span class="request-id">REQ-${String(request.number).padStart(4, '0')}</span><h3>${encode(request.purpose)}</h3></div>${badge(request.status)}</div>
          <div class="request-items-inline">${requestItemsMarkup(request)}</div>
          <div class="request-dates"><span>Borrow: <b>${moneyDate(request.borrowDate)}</b></span><span>Expected return: <b>${moneyDate(request.returnDate)}</b></span><span>Transaction: <b>${transaction ? (overdue ? 'Overdue' : transaction.status) : 'Not released'}</b></span></div>
          ${transaction?.releasedAt ? `<p class="request-sub">Released ${new Date(transaction.releasedAt).toLocaleString()}${transaction.returnedAt ? ` · Returned ${new Date(transaction.returnedAt).toLocaleString()}` : ''}</p>` : ''}
          ${transaction?.condition ? `<p class="request-sub">Return condition: ${encode(transaction.condition)}${transaction.notes ? ` · ${encode(transaction.notes)}` : ''}</p>` : ''}
          ${request.rejectionReason ? `<p class="reject-reason">Reason: ${encode(request.rejectionReason)}</p>` : ''}
          ${['Approved', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending'].includes(request.status) ? `<div class="account-request-actions"><button class="button small secondary" data-action="view-agreement" data-id="${encode(request.id)}">View borrowing agreement</button><button class="button small primary" data-action="save-agreement-image" data-id="${encode(request.id)}">Save agreement as image</button></div>` : ''}
        </div></article>`;
      }).join('') : '<div class="empty-state">This borrower has no borrowing requests yet.</div>'}</div>
    </section>` : '';
    const agreementRequest = state.requests.find((request) => request.id === selectedAgreementId);
    return `${pageHeading('Access management', 'Accounts', 'Create staff accounts and manage access for the CICS equipment system.')}
      <div class="two-column account-layout"><section class="panel"><div class="panel-heading"><div><h2>Create account</h2><p>Administrator-created accounts are verified immediately.</p></div></div><form data-action="account-create" class="form-stack">
        <label>Full name<input name="name" required maxlength="120"></label><label>Email<input name="email" type="email" required maxlength="190"></label><label>Student / employee ID<input name="institutionalId" required maxlength="60"></label><label>Course / department<input name="affiliation" required maxlength="120"></label>
        <label>Role<select name="role"><option value="borrower">Borrower</option><option value="staff">Office administrator</option><option value="admin">System administrator</option></select></label>
        <label>Assigned office<select name="officeId"><option value="">Select for office administrator</option>${state.offices.map((office) => `<option value="${encode(office.id)}">${encode(office.name)}</option>`).join('')}</select></label>
        <label>Initial password<input name="password" type="password" minlength="8" required></label><button class="button primary">Create account</button></form></section>
      <section class="panel"><div class="panel-heading"><div><h2>System accounts</h2><p>${accounts.length} registered user${accounts.length === 1 ? '' : 's'}</p></div></div><div class="account-list">${accounts.map((account) => `<div class="account-row"><span class="avatar">${encode(account.name.slice(0, 1).toUpperCase())}</span><div class="account-detail"><b>${encode(account.name)}</b><small>${encode(account.email)} · ${encode(account.institutionalId)}</small><span>${encode(account.affiliation)} · ${encode(roleLabel(account.role))}${account.role === 'staff' ? ` · ${encode(officeName(staffOfficeId(account)))}` : ''} · ${account.active ? 'Active' : 'Inactive'}${account.role === 'borrower' ? (account.verified ? ' · CICS verified' : ' · Verification needed') : ''}</span></div><div class="row-actions">${account.role === 'borrower' ? `<button class="button small secondary" data-action="view-account-activity" data-id="${encode(account.id)}">View borrowing</button>` : ''}${account.id !== currentUser().id ? `${account.role === 'borrower' && !account.verified && account.active ? `<button class="button small primary" data-action="verify-account" data-id="${encode(account.id)}">Verify CICS</button>` : ''}<button class="button small ${account.active ? 'danger-outline' : 'secondary'}" data-action="toggle-account" data-id="${encode(account.id)}">${account.active ? 'Deactivate' : 'Activate'}</button>` : '<span class="you-label">You</span>'}</div></div>`).join('')}</div></section></div>${borrowingHistory}${agreementRequest ? borrowingAgreement(agreementRequest, currentUser()) : ''}`;
  }

  function officesPage(user) {
    const handlers = state.users.filter((account) => ['admin', 'staff'].includes(account.role) && account.active);
    return `${pageHeading('Office-based administration', 'CICS offices', 'Assign administrators or staff to each office and monitor its permanently assigned equipment.')}
      <div class="two-column">${state.offices.map((office) => {
        const inCharge = state.users.find((account) => account.id === office.inChargeId);
        const equipment = state.equipment.filter((item) => item.officeId === office.id);
        const assignedRequests = state.requests.filter((request) => request.assignedTo && handlers.some((account) => account.id === request.assignedTo && account.officeId === office.id));
        return `<section class="panel"><div class="panel-heading"><div><h2>${encode(office.name)}</h2><p>${encode(office.description)}</p></div><span class="badge muted">${equipment.length} item record(s)</span></div>
          ${user.role === 'admin' ? `<form data-action="office-incharge" class="inline-form"><input type="hidden" name="officeId" value="${encode(office.id)}"><select name="staffId"><option value="">Unassigned</option>${handlers.map((account) => `<option value="${encode(account.id)}" ${account.id === office.inChargeId ? 'selected' : ''}>${encode(account.name)} · ${encode(roleLabel(account.role))}</option>`).join('')}</select><button class="button small secondary">Save in-charge</button></form>` : ''}
          <p class="request-sub">In-charge: <b>${encode(inCharge?.name || 'Not assigned')}</b></p>
          <div class="tag-list">${equipment.length ? equipment.map((item) => `<span class="category-tag">${encode(item.name)} · ${item.quantity}</span>`).join('') : '<span class="category-tag">No assigned equipment</span>'}</div>
        </section>`;
      }).join('')}</div>`;
  }

  function printersPage(user) {
    const printers = state.equipment.filter((item) => item.name.toLowerCase().includes('printer') && item.condition === 'Good');
    const appointments = state.printerAppointments
      .filter((appointment) => user.role === 'borrower' ? appointment.borrowerId === user.id : true)
      .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
    const form = user.role === 'borrower' ? `<section class="panel"><div class="panel-heading"><div><h2>Schedule printer use</h2><p>The system automatically assigns an available printer in the selected office.</p></div></div>
      <form data-action="printer-book" class="form-grid">
        <label>Office<select name="officeId" required>${state.offices.map((office) => `<option value="${encode(office.id)}">${encode(office.name)}</option>`).join('')}</select></label>
        <label>Date<input type="date" name="date" min="${nowDate()}" required></label>
        <label>Time<input type="time" name="time" required></label>
        <label>Purpose<textarea name="purpose" rows="2" maxlength="500" required></textarea></label>
        <div class="span-2 form-actions"><button class="button primary">Schedule automatically</button></div>
      </form></section>` : '';
    const rows = appointments.map((appointment) => {
      const printer = equipmentById(appointment.equipmentId);
      return `<tr><td><b>${encode(printer?.name || 'Printer')}</b><small class="table-sub">${encode(printer?.code || '')}</small></td><td>${encode(fullName(appointment.borrowerId))}</td><td>${encode(appointment.officeId)}</td><td>${moneyDate(appointment.date)} · ${encode(appointment.time)}</td><td>${badge(appointment.status)}</td><td>${appointment.status === 'Scheduled' && (user.role === 'admin' || appointment.borrowerId === user.id) ? `<button class="button small danger-outline" data-action="printer-cancel" data-id="${encode(appointment.id)}">Cancel</button>` : '—'}</td></tr>`;
    }).join('');
    return `${pageHeading('Dedicated service', 'Printer appointments', 'Schedule printing without using the conventional borrowing workflow.')}${form}
      <section class="panel"><div class="panel-heading"><div><h2>Appointments</h2><p>${printers.length} available printer record(s)</p></div></div>${rows ? `<div class="table-wrap"><table><thead><tr><th>Printer</th><th>Student / faculty</th><th>Office</th><th>Schedule</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div>` : '<div class="empty-state">No printer appointments yet.</div>'}</section>`;
  }

  function damagesPage(user) {
    return incidentsPage(user);
  }

  function incidentsPage(user) {
    const incidents = state.incidents
      .filter((incident) => user.role === 'borrower'
        ? incident.borrowerId === user.id
        : canManageRequest(user, state.requests.find((request) => request.id === incident.requestId)))
      .sort((a, b) => b.reportedAt.localeCompare(a.reportedAt));
    const openCount = incidents.filter(incidentOpen).length;
    return `${pageHeading('Borrower accountability', 'Incident clearance', 'Follow each lost, damaged, or missing-parts report through assessment, approved action, verification, and closure.')}
      <section class="panel incident-policy-note"><b>Important:</b> Submitting a report does not complete a borrowing transaction. Only the assigned office can assess and clear an incident. No fine, payment, or replacement is automatically imposed; decisions must follow authorized school policy.</section>
      <section class="panel"><div class="panel-heading"><div><h2>${user.role === 'borrower' ? 'My incident cases' : 'Office incident cases'}</h2><p>${openCount} open · ${incidents.length} total</p></div></div>
        <div class="incident-list">${incidents.length ? incidents.map((incident) => incidentCaseMarkup(incident, user)).join('') : '<div class="empty-state">No incident reports yet. Borrowers can submit a report from an active borrowing request.</div>'}</div>
      </section>`;
  }

  function profilePage(user) {
    const handledOffices = state.offices.filter((office) => office.inChargeId === user.id);
    return `${pageHeading('Personal settings', 'Edit profile', 'Update your account details and password.')}
      <div class="two-column"><section class="panel"><div class="panel-heading"><div><h2>Account information</h2><p>Your profile details are stored in this browser.</p></div></div>
        <form data-action="profile-update" class="form-stack">
          <label>Full name<input name="name" maxlength="120" required value="${encode(user.name)}"></label>
          <label>Email<input type="email" name="email" maxlength="190" required value="${encode(user.email)}"></label>
          <label>Student / employee ID<input name="institutionalId" maxlength="60" required value="${encode(user.institutionalId)}"></label>
          <label>Course / department<input name="affiliation" maxlength="120" required value="${encode(user.affiliation)}"></label>
          ${user.role === 'borrower' ? `<label>Account type<select name="accountType"><option ${user.accountType === 'Student' ? 'selected' : ''}>Student</option><option ${user.accountType === 'Faculty' ? 'selected' : ''}>Faculty</option></select></label>` : ''}
          <label>New password (leave blank to keep current password)<div class="password-field"><input type="password" name="password" minlength="8" autocomplete="new-password"><button type="button" class="password-toggle" data-action="toggle-password" aria-label="Show password" aria-pressed="false">Show</button></div></label>
          <button class="button primary">Save profile</button>
        </form></section>
        <section class="panel"><div class="panel-heading"><div><h2>Account summary</h2><p>Current role and responsibilities.</p></div></div>
          <div class="equipment-detail-list"><div><dt>Role</dt><dd>${encode(roleLabel(user.role))}</dd></div><div><dt>Status</dt><dd>${user.active ? 'Active' : 'Inactive'}</dd></div><div><dt>Office assignment</dt><dd>${handledOffices.length ? encode(handledOffices.map((office) => office.name).join(', ')) : 'No office assigned'}</dd></div><div><dt>CICS verification</dt><dd>${user.role === 'borrower' ? (user.verified ? 'Verified' : 'Pending') : 'Verified'}</dd></div></div>
        </section></div>`;
  }

  function notificationsPage(user) {
    const messages = state.notifications.filter((item) => item.userId === user.id);
    const selectedNotification = messages.find((item) => item.id === selectedNotificationId);
    const requestNumber = Number(selectedNotification?.message.match(/request\s*#(\d+)/i)?.[1]);
    const request = selectedNotification?.requestId
      ? state.requests.find((item) => item.id === selectedNotification.requestId)
      : state.requests.find((item) => item.number === requestNumber);
    const transaction = request && state.transactions.find((item) => item.requestId === request.id);
    const borrower = request && state.users.find((item) => item.id === request.borrowerId);
    const status = transaction?.status === 'Borrowed' && transaction.returnDate < nowDate()
      ? 'Overdue'
      : transaction?.status || request?.status || 'Information';
    return `${pageHeading('Updates', 'Notifications', 'Request status and equipment activity updates.', messages.some((item) => !item.read) ? '<button class="button secondary" data-action="read-notifications">Mark all read</button>' : '')}
      <section class="panel"><div class="notification-list">${messages.length ? messages.map((message) => `<button type="button" class="notification-row ${message.read ? '' : 'unread'}" data-action="view-notification" data-id="${encode(message.id)}" aria-pressed="${message.read}" aria-label="View notification details: ${encode(message.message)}"><span class="notification-icon">♧</span><span class="notification-copy"><p>${encode(message.message)}</p><small>${new Date(message.at).toLocaleString()}</small></span>${message.read ? '' : '<span class="unread-dot"></span>'}</button>`).join('') : '<div class="empty-state">You have no notifications.</div>'}</div></section>
      ${selectedNotification ? `<div class="notification-detail-backdrop" role="presentation"><article class="notification-detail" role="dialog" aria-modal="true" aria-labelledby="notification-detail-title" tabindex="-1">
        <header><div><p class="eyebrow">Notification details</p><h2 id="notification-detail-title">${encode(request ? `Request #${request.number}` : 'Update')}</h2></div><button class="notification-detail-close" data-action="close-notification" aria-label="Close notification details">×</button></header>
        <p class="notification-detail-message">${encode(selectedNotification.message)}</p>
        <dl class="notification-detail-grid"><div><dt>Received</dt><dd>${new Date(selectedNotification.at).toLocaleString()}</dd></div><div><dt>Status</dt><dd>${encode(status)}</dd></div>
          ${request ? `<div><dt>Borrower</dt><dd>${encode(borrower?.name || 'Unknown borrower')}</dd></div><div><dt>Student ID</dt><dd>${encode(borrower?.institutionalId || '—')}</dd></div><div><dt>Office</dt><dd>${encode(officeName(requestOfficeId(request)))}</dd></div><div><dt>Pickup date</dt><dd>${moneyDate(request.borrowDate)}</dd></div><div><dt>Expected return</dt><dd>${moneyDate(transaction?.returnDate || request.returnDate)}</dd></div><div class="notification-detail-wide"><dt>Purpose</dt><dd>${encode(request.purpose)}</dd></div><div class="notification-detail-wide"><dt>Equipment</dt><dd>${request.items.map((entry) => `${encode(equipmentById(entry.equipmentId)?.name || 'Removed equipment')} × ${entry.quantity}`).join('<br>')}</dd></div>` : ''}
        </dl><footer class="notification-detail-actions"><button class="button primary" data-action="close-notification">Close</button></footer>
      </article></div>` : ''}`;
  }

  function render() {
    const page = route();
    const user = currentUser();
    if (!user) {
      if (!['login', 'register', 'admin-login', 'borrower-login'].includes(page)) {
        location.hash = 'login';
        return;
      }
      app.innerHTML = authPage(page);
      return;
    }
    if (!user.active) {
      state.session = null;
      saveState();
      flash('Your account is inactive. Contact a system administrator.', 'error');
      location.hash = 'login';
      return;
    }
    const permitted = {
      dashboard: true, equipment: true, requests: true, incidents: true, transactions: isStaff(user),
      reports: isStaff(user), accounts: user.role === 'admin', notifications: true,
      offices: isStaff(user), printers: true, damages: true, profile: true
    };
    if (!permitted[page]) {
      flash('You do not have permission to access that page.', 'error');
      location.hash = 'dashboard';
      return;
    }
    const pages = {
      dashboard: () => dashboardPage(user),
      equipment: () => equipmentPage(user),
      requests: () => requestsPage(user),
      incidents: () => incidentsPage(user),
      transactions: () => transactionsPage(user),
      reports: () => reportsPage(user),
      accounts: accountsPage,
      notifications: () => notificationsPage(user),
      offices: () => officesPage(user),
      printers: () => printersPage(user),
      damages: () => damagesPage(user),
      profile: () => profilePage(user)
    };
    app.innerHTML = shell(page, (pages[page] || pages.dashboard)(), user)
      + (signOutConfirmOpen ? signOutConfirmation() : '');
    if (page === 'requests' && pendingRequestEquipmentId) app.querySelector('[name="purpose"]')?.focus();
  }

  function assertUnique(value, field, exceptId) {
    const normalized = value.trim().toLowerCase();
    if (state.users.some((user) => user.id !== exceptId && String(user[field]).toLowerCase() === normalized)) {
      throw new Error(`${field === 'email' ? 'Email address' : 'Institutional ID'} is already registered.`);
    }
  }

  function activeReservedQuantity(equipmentId, excludingRequestId = '') {
    const reservedStatuses = ['Approved', 'Cancellation Pending', 'Rescheduling Pending'];
    return state.requests.filter((request) => request.id !== excludingRequestId && reservedStatuses.includes(request.status) && !state.transactions.some((transaction) => transaction.requestId === request.id))
      .reduce((sum, request) => sum + request.items.filter((entry) => entry.equipmentId === equipmentId).reduce((itemSum, entry) => itemSum + entry.quantity, 0), 0);
  }

  function assertRequestItemsAvailable(items, excludingRequestId = '') {
    for (const entry of items) {
      const item = equipmentById(entry.equipmentId);
      if (!item || item.condition !== 'Good' || item.available - activeReservedQuantity(item.id, excludingRequestId) < entry.quantity) {
        throw new Error(`Not enough available ${item?.name || 'equipment'} to complete this action.`);
      }
    }
  }

  async function handleSubmit(form, event) {
    event.preventDefault();
    const action = form.dataset.action;
    const data = new FormData(form);
    const snapshot = JSON.stringify(state);
    try {
      if (action === 'login') {
        const email = String(data.get('email')).trim().toLowerCase();
        const user = state.users.find((item) => item.email.toLowerCase() === email && item.active);
        const portal = String(data.get('portal') || '');
        const allowedRoles = portal === 'admin' ? ['admin', 'staff'] : portal === 'borrower' ? ['borrower'] : ['admin', 'staff', 'borrower'];
        if (!user || !allowedRoles.includes(user.role)) {
          throw new Error(portal === 'admin'
            ? 'Use an administrator or authorized personnel account for this sign-in.'
            : 'Use a student or faculty borrower account for this sign-in.');
        }
        const digest = user ? await passwordDigest(`${user.passwordSalt}:${String(data.get('password'))}`) : '';
        if (user && digest !== user.passwordHash) throw new Error('Email or password is incorrect, or this account is inactive.');
        state.session = user.id;
        log('signed_in', user.email);
        saveState();
        flash(`Welcome back, ${user.name}.`);
        navigate('dashboard');
        return;
      }
      if (action === 'register' || action === 'account-create') {
        if (action === 'account-create' && currentUser()?.role !== 'admin') throw new Error('System administrator access only.');
        const name = String(data.get('name') || '').trim();
        const email = String(data.get('email') || '').trim().toLowerCase();
        const institutionalId = String(data.get('institutionalId') || '').trim();
        const affiliation = String(data.get('affiliation') || '').trim();
        const userPassword = String(data.get('password') || '');
        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !institutionalId || !affiliation || userPassword.length < 8) {
          throw new Error('Complete all fields using a valid email and a password of at least 8 characters.');
        }
        assertUnique(email, 'email');
        assertUnique(institutionalId, 'institutionalId');
        const firstUser = state.users.length === 0;
        const role = action === 'account-create' ? String(data.get('role')) : (firstUser ? 'admin' : 'borrower');
        const officeId = String(data.get('officeId') || '');
        if (!['admin', 'staff', 'borrower'].includes(role)) throw new Error('Select a valid account role.');
        if (role === 'staff' && !state.offices.some((office) => office.id === officeId)) throw new Error('Select an office for the office administrator.');
        const passwordRecord = await createPasswordHash(userPassword);
        const user = {
          id: uid('user'), name, email, institutionalId, affiliation, role,
          officeId: role === 'staff' ? officeId : '',
          accountType: String(data.get('accountType') || ''), passwordHash: passwordRecord.hash, passwordSalt: passwordRecord.salt,
          active: true, verified: firstUser || action === 'account-create', createdAt: new Date().toISOString()
        };
        state.users.push(user);
        if (firstUser) {
          state.session = user.id;
        }
        log('account_created', `${role}: ${email}`, user.id);
        if (firstUser) {
          saveState();
          flash('Administrator account created. You are signed in.');
          navigate('dashboard');
        } else if (action === 'account-create') {
          saveState();
          flash('Account created.');
          render();
        } else {
          saveState();
          flash('Account created. An administrator must verify your CICS affiliation before you can submit requests.');
          navigate('login');
        }
        return;
      }

      const user = currentUser();
      if (!user) throw new Error('Please sign in again.');

      if (action === 'equipment-save') {
        if (!isStaff(user)) throw new Error('Office administrator access only.');
        const id = String(data.get('equipmentId') || '');
        const existing = id ? equipmentById(id) : null;
        const code = String(data.get('code')).trim().toUpperCase();
        const name = String(data.get('name')).trim();
        const category = String(data.get('category')).trim();
        const quantity = Number(data.get('quantity'));
        const condition = String(data.get('condition'));
        if (user.role === 'staff' && ((existing && !canManageEquipment(user, existing))
          || categoryOfficeId(category) !== staffOfficeId(user))) {
          throw new Error('Office administrators can only manage equipment assigned to their office.');
        }
        if (!code || !name || !state.categories.some((item) => item.name === category) || !Number.isInteger(quantity) || quantity < 0 || !conditions.includes(condition)) {
          throw new Error('Enter valid equipment details and a non-negative whole-number quantity.');
        }
        if (state.equipment.some((item) => item.id !== id && item.code.toLowerCase() === code.toLowerCase())) throw new Error('That equipment ID is already in use.');
        const reserved = existing ? activeReservedQuantity(existing.id) : 0;
        if (existing && quantity < existing.borrowed + reserved) {
          throw new Error(`Total quantity cannot be lower than the ${existing.borrowed + reserved} borrowed or approved unit(s).`);
        }
        const borrowed = existing?.borrowed || 0;
        const imageFile = data.get('imageFile');
        const image = imageFile && imageFile.size > 0
          ? await readEquipmentImage(imageFile)
          : existing?.image || '';
        const seededImage = seedEquipmentImages[code];
        const imageSource = imageFile && imageFile.size > 0
          ? ''
          : existing?.imageSource || (image === seededImage?.path ? seededImage?.source : '') || '';
        const imageCredit = imageFile && imageFile.size > 0
          ? ''
          : existing?.imageCredit || (image === seededImage?.path ? seededImage?.credit : '') || '';
        const updated = {
          id: id || uid('eq'), code, name, category, description: String(data.get('description') || '').trim(),
          quantity, available: condition === 'Good' ? quantity - borrowed : 0, borrowed, condition, officeId, accessibility, image, imageSource, imageCredit,
          icon: existing?.icon || '▤'
        };
        if (existing) state.equipment[state.equipment.indexOf(existing)] = updated;
        else state.equipment.push(updated);
        log(existing ? 'equipment_updated' : 'equipment_added', code);
        equipmentFilter.editId = '';
        flash(existing ? 'Equipment updated.' : 'Equipment added.');
      } else if (action === 'category-add') {
        if (user.role !== 'admin') throw new Error('Administrator access only.');
        const category = String(data.get('category')).trim();
        const officeId = String(data.get('officeId') || '');
        if (!category) throw new Error('Enter a category name.');
        if (!state.offices.some((office) => office.id === officeId)) throw new Error('Select an office for the category.');
        if (state.categories.some((item) => item.name.toLowerCase() === category.toLowerCase())) throw new Error('That category already exists.');
        state.categories.push({ id: uid('cat'), name: category, officeId });
        log('category_added', category);
        flash('Category added.');
      } else if (action === 'request-create') {
        if (user.role !== 'borrower' || !user.verified) throw new Error('A verified CICS borrower account is required to submit a request.');
        const purpose = String(data.get('purpose')).trim();
        const borrowDate = String(data.get('borrowDate'));
        const returnDate = String(data.get('returnDate'));
        const equipmentIds = data.getAll('equipmentId[]').map(String);
        const quantities = data.getAll('quantity[]').map(Number);
        if (!purpose || purpose.length > 2000 || !isValidDate(borrowDate) || !isValidDate(returnDate)
          || borrowDate < nowDate() || returnDate <= borrowDate) {
          throw new Error('Provide a purpose and valid pickup and return dates.');
        }
        const borrowingDays = Math.round((new Date(`${returnDate}T00:00:00Z`) - new Date(`${borrowDate}T00:00:00Z`)) / 86400000);
        if (borrowingDays > 7) throw new Error('Standard borrowing requests cannot exceed 7 days. Request an extension after approval.');
        const items = equipmentIds.map((equipmentId, index) => ({ equipmentId, quantity: quantities[index] }));
        if (!items.length || items.some((item) => !item.equipmentId || !Number.isInteger(item.quantity) || item.quantity < 1) || new Set(equipmentIds).size !== equipmentIds.length) {
          throw new Error('Select unique equipment items and a quantity of at least one.');
        }
        for (const entry of items) {
          const item = equipmentById(entry.equipmentId);
          if (!item || item.condition !== 'Good' || item.available < entry.quantity) throw new Error(`Requested quantity is unavailable for ${item?.name || 'an item'}.`);
          if (item.accessibility === 'Not borrowable') throw new Error(`${item.name} is not borrowable.`);
          if (item.accessibility === 'Faculty only' && user.accountType !== 'Faculty') throw new Error(`${item.name} is restricted to faculty borrowers.`);
        }
        const officeIds = [...new Set(items.map((entry) => equipmentOfficeId(equipmentById(entry.equipmentId))))];
        if (officeIds.length !== 1) throw new Error('Submit separate requests for equipment managed by different offices.');
        const request = { id: uid('req'), number: state.nextRequest++, borrowerId: user.id, purpose, borrowDate, returnDate, officeId: officeIds[0], items, status: 'Pending', assignedTo: null, rejectionReason: '', createdAt: new Date().toISOString() };
        state.requests.unshift(request);
        pendingRequestEquipmentId = '';
        notifyRequestTeam(request, `New borrowing request #${request.number} from ${user.name} is pending review.`);
        log('request_submitted', `Request #${request.number}`);
        flash('Borrowing request submitted for approval.');
      } else if (action === 'modify-request') {
        if (user.role !== 'borrower') throw new Error('Only the borrower can request transaction changes.');
        const request = state.requests.find((item) => item.id === data.get('request_id') && item.borrowerId === user.id);
        const type = String(data.get('type') || '');
        const reason = String(data.get('reason') || '').trim();
        const transaction = request && state.transactions.find((item) => item.requestId === request.id);
        if (!request || !['Approved', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending'].includes(request.status)
          || (request.modificationRequests || []).some((change) => change.status === 'Pending')) {
          throw new Error('This request cannot be changed while another change is pending.');
        }
        if (!reason || reason.length > 500) throw new Error('Provide a reason of 500 characters or fewer.');
        const change = { id: uid('change'), type, status: 'Pending', reason, requestedAt: new Date().toISOString() };
        if (type === 'Cancellation') {
          if (request.status !== 'Approved' || transaction) throw new Error('Only an unreleased approved request can be cancelled this way.');
        } else if (type === 'Rescheduling') {
          const borrowDate = String(data.get('borrowDate') || '');
          const returnDate = String(data.get('returnDate') || '');
          if (request.status !== 'Approved' || transaction || !isValidDate(borrowDate) || !isValidDate(returnDate)
            || borrowDate < nowDate() || returnDate <= borrowDate) {
            throw new Error('Choose valid future pickup and return dates for this rescheduling request.');
          }
          change.fromBorrowDate = request.borrowDate;
          change.fromReturnDate = request.returnDate;
          change.toBorrowDate = borrowDate;
          change.toReturnDate = returnDate;
        } else if (type === 'Extension') {
          const returnDate = String(data.get('returnDate') || '');
          if (!transaction || transaction.status !== 'Borrowed' || !isValidDate(returnDate) || returnDate <= transaction.returnDate) {
            throw new Error('An extension needs an active borrowing and a later valid return date.');
          }
          change.fromReturnDate = transaction.returnDate;
          change.toReturnDate = returnDate;
        } else {
          throw new Error('Choose cancellation, rescheduling, or extension.');
        }
        request.modificationRequests = request.modificationRequests || [];
        request.modificationRequests.push(change);
        request.status = `${type} Pending`;
        notifyRequestTeam(request, `${type} request for borrowing request #${request.number} from ${user.name} is pending review.`, `modification:${change.id}`);
        log(`${type.toLowerCase()}_requested`, `Request #${request.number}: ${reason}`);
        flash(`${type} request sent to the office administrator.`);
      } else if (action === 'review') {
        if (!isStaff(user)) throw new Error('Staff access only.');
        const request = state.requests.find((item) => item.id === data.get('request_id'));
        const decision = String(event.submitter?.value || data.get('decision'));
        const reason = String(data.get('reason') || '').trim();
        if (!request || request.status !== 'Pending' || !canManageRequest(user, request)) throw new Error('This request is no longer pending or belongs to another office.');
        if (!['Approved', 'Rejected'].includes(decision) || (decision === 'Rejected' && !reason)) throw new Error('Choose approve or reject. A reason is required when rejecting.');
        if (decision === 'Approved') assertRequestItemsAvailable(request.items);
        request.status = decision;
        request.reviewedBy = user.id;
        request.reviewedAt = new Date().toISOString();
        request.rejectionReason = decision === 'Rejected' ? reason : '';
        notify(request.borrowerId, decision === 'Approved'
          ? `Your request #${request.number} was approved. Your approval ticket is available in Borrowing requests.`
          : `Your request #${request.number} was rejected: ${reason}`);
        log(`request_${decision.toLowerCase()}`, `Request #${request.number}${decision === 'Rejected' ? `: ${reason}` : ''}`);
        flash(`Request ${decision.toLowerCase()}.`);
      } else if (action === 'review-modification') {
        if (!isStaff(user)) throw new Error('Office administrator access only.');
        const request = state.requests.find((item) => item.id === data.get('request_id'));
        const change = request?.modificationRequests?.find((item) => item.id === data.get('change_id') && item.status === 'Pending');
        const decision = String(event.submitter?.value || data.get('decision') || '');
        const reviewReason = String(data.get('reviewReason') || '').trim();
        if (!request || !change || !canManageRequest(user, request) || !['Approved', 'Rejected'].includes(decision)
          || (decision === 'Rejected' && !reviewReason)) {
          throw new Error('Choose a pending change request in your office. A rejection reason is required.');
        }
        const transaction = state.transactions.find((item) => item.requestId === request.id);
        if (decision === 'Approved') {
          if (change.type === 'Cancellation') {
            if (request.status !== 'Cancellation Pending' || transaction) throw new Error('This request can no longer be cancelled.');
            request.status = 'Cancelled';
          } else if (change.type === 'Rescheduling') {
            if (request.status !== 'Rescheduling Pending' || transaction) throw new Error('This request can no longer be rescheduled.');
            assertRequestItemsAvailable(request.items, request.id);
            request.borrowDate = change.toBorrowDate;
            request.returnDate = change.toReturnDate;
            request.status = 'Approved';
          } else if (change.type === 'Extension') {
            if (request.status !== 'Extension Pending' || !transaction || transaction.status !== 'Borrowed') throw new Error('This transaction can no longer be extended.');
            request.returnDate = change.toReturnDate;
            transaction.returnDate = change.toReturnDate;
            request.status = 'Approved';
          }
        } else {
          request.status = 'Approved';
        }
        change.status = decision;
        change.reviewedBy = user.id;
        change.reviewedAt = new Date().toISOString();
        change.reviewReason = reviewReason;
        const outcome = decision === 'Approved' ? 'approved' : `rejected: ${reviewReason}`;
        notify(request.borrowerId, `Your ${change.type.toLowerCase()} request for borrowing request #${request.number} was ${outcome}.`, { requestId: request.id, sourceKey: `modification-review:${change.id}` });
        log(`${change.type.toLowerCase()}_${decision.toLowerCase()}`, `Request #${request.number}${reviewReason ? `: ${reviewReason}` : ''}`);
        flash(`${change.type} request ${decision.toLowerCase()}.`);
      } else if (action === 'incident-report') {
        if (user.role !== 'borrower') throw new Error('Only the borrower can submit an incident report.');
        const request = state.requests.find((item) => item.id === data.get('request_id') && item.borrowerId === user.id);
        const transaction = request && state.transactions.find((item) => item.requestId === request.id && item.status === 'Borrowed');
        const type = String(data.get('type') || '');
        const equipmentId = String(data.get('equipmentId') || '');
        const quantity = Number(data.get('quantity'));
        const occurredAt = String(data.get('occurredAt') || '');
        const description = String(data.get('description') || '').trim();
        const missingComponents = String(data.get('missingComponents') || '').trim();
        const requestedItem = request?.items.find((entry) => entry.equipmentId === equipmentId);
        const incidentsForItem = state.incidents.filter((incident) => incident.requestId === request?.id
          && incident.equipmentId === equipmentId && incidentOpen(incident));
        const alreadyReported = incidentsForItem.reduce((sum, incident) => sum + incident.quantity, 0);
        const imageFile = data.get('imageFile');
        if (!request || !transaction || !['Lost', 'Damaged', 'Missing parts/accessories'].includes(type)
          || !requestedItem || !Number.isInteger(quantity) || quantity < 1
          || quantity > requestedItem.quantity - alreadyReported || !isValidDate(occurredAt)
          || occurredAt > nowDate() || !description || description.length > 1000
          || missingComponents.length > 500
          || (type === 'Missing parts/accessories' && !missingComponents)) {
          throw new Error('Choose a borrowed item and incident type, provide the incident date and details, and identify any missing components.');
        }
        const imageData = imageFile instanceof File && imageFile.size > 0 ? await readEquipmentImage(imageFile) : '';
        const incident = {
          id: uid('incident'), requestId: request.id, transactionId: transaction.id, borrowerId: user.id,
          equipmentId, quantity, type, occurredAt, description, missingComponents, imageData,
          status: 'Pending Investigation', reportedAt: new Date().toISOString()
        };
        state.incidents.unshift(incident);
        notifyRequestTeam(request, `A ${type.toLowerCase()} incident for request #${request.number} from ${user.name} needs investigation.`, `incident:${incident.id}`);
        log('incident_reported', `Request #${request.number}: ${type}, ${quantity} × ${equipmentById(equipmentId)?.code || equipmentId}`);
        flash('Incident report submitted. The borrowing transaction remains open pending administrator resolution.');
      } else if (action === 'incident-start-assessment') {
        if (!isStaff(user)) throw new Error('Office administrator access only.');
        const incident = state.incidents.find((item) => item.id === data.get('incident_id') && item.status === 'Pending Investigation');
        const request = incident && state.requests.find((item) => item.id === incident.requestId);
        if (!incident || !request || !canManageRequest(user, request)) throw new Error('Select an incident awaiting investigation in your office.');
        incident.status = 'Under Assessment';
        incident.assessedBy = user.id;
        incident.assessedAt = new Date().toISOString();
        notify(request.borrowerId, `Incident report for request #${request.number} is under assessment by the office administrator.`, { requestId: request.id, sourceKey: `incident-assessment:${incident.id}` });
        log('incident_assessment_started', `Request #${request.number}, incident ${incident.id}`);
        flash('Incident moved to assessment.');
      } else if (action === 'incident-assign-resolution') {
        if (!isStaff(user)) throw new Error('Office administrator access only.');
        const incident = state.incidents.find((item) => item.id === data.get('incident_id') && item.status === 'Under Assessment');
        const request = incident && state.requests.find((item) => item.id === incident.requestId);
        const decision = String(event.submitter?.value || data.get('decision') || '');
        const assessment = String(data.get('assessment') || '').trim();
        const resolutionType = String(data.get('resolutionType') || '');
        const resolution = String(data.get('resolution') || '').trim();
        if (!incident || !request || !canManageRequest(user, request)
          || !['Awaiting Student Action', 'Resolved'].includes(decision)
          || !assessment || assessment.length > 1000
          || !['Repair', 'Replacement', 'Recovery', 'Referral under school policy', 'Other / no student action'].includes(resolutionType)
          || !resolution || resolution.length > 1000) {
          throw new Error('Provide assessment notes and an approved resolution before assigning an action or resolving the incident.');
        }
        incident.assessment = assessment;
        incident.resolutionType = resolutionType;
        incident.resolution = resolution;
        incident.status = decision;
        incident.resolvedBy = decision === 'Resolved' ? user.id : '';
        incident.resolvedAt = decision === 'Resolved' ? new Date().toISOString() : '';
        incident.resolutionAssignedBy = user.id;
        incident.resolutionAssignedAt = new Date().toISOString();
        notify(request.borrowerId, decision === 'Resolved'
          ? `The office resolved the incident for request #${request.number}. No student action was assigned.`
          : `The office assigned an action for the incident in request #${request.number}. Review the approved resolution in Incident clearance.`,
        { requestId: request.id, sourceKey: `incident-resolution:${incident.id}` });
        log('incident_resolution_assigned', `Request #${request.number}: ${resolution}`);
        flash(decision === 'Resolved' ? 'Incident resolved without student action.' : 'Approved action assigned to the borrower.');
      } else if (action === 'incident-student-action') {
        if (user.role !== 'borrower') throw new Error('Only the borrower can submit completion evidence.');
        const incident = state.incidents.find((item) => item.id === data.get('incident_id')
          && item.borrowerId === user.id && item.status === 'Awaiting Student Action');
        const request = incident && state.requests.find((item) => item.id === incident.requestId);
        const actionCompleted = String(data.get('actionCompleted') || '').trim();
        const evidenceFile = data.get('actionEvidence');
        if (!incident || !request || !actionCompleted || actionCompleted.length > 1000) {
          throw new Error('Describe how you completed the approved student action.');
        }
        incident.actionCompleted = actionCompleted;
        incident.actionEvidence = evidenceFile instanceof File && evidenceFile.size > 0 ? await readEquipmentImage(evidenceFile) : '';
        incident.actionSubmittedAt = new Date().toISOString();
        incident.status = 'Awaiting Verification';
        notifyRequestTeam(request, `The borrower submitted completion evidence for the incident in request #${request.number}.`, `incident-verification:${incident.id}`);
        log('incident_action_submitted', `Request #${request.number}: ${incident.id}`);
        flash('Completion submitted. The incident is awaiting administrator verification.');
      } else if (action === 'incident-verify') {
        if (!isStaff(user)) throw new Error('Office administrator access only.');
        const incident = state.incidents.find((item) => item.id === data.get('incident_id') && item.status === 'Awaiting Verification');
        const request = incident && state.requests.find((item) => item.id === incident.requestId);
        const verificationNotes = String(data.get('verificationNotes') || '').trim();
        if (!incident || !request || !canManageRequest(user, request) || verificationNotes.length > 1000) {
          throw new Error('Select an incident awaiting verification in your office and provide valid notes.');
        }
        incident.status = 'Resolved';
        incident.verificationNotes = verificationNotes;
        incident.verifiedBy = user.id;
        incident.verifiedAt = new Date().toISOString();
        incident.resolvedBy = user.id;
        incident.resolvedAt = incident.verifiedAt;
        notify(request.borrowerId, `The office verified completion and resolved the incident for request #${request.number}.`, { requestId: request.id, sourceKey: `incident-verified:${incident.id}` });
        log('incident_verified', `Request #${request.number}: ${incident.id}`);
        flash('Completion verified. The incident is resolved and ready to close.');
      } else if (action === 'incident-close') {
        if (!isStaff(user)) throw new Error('Office administrator access only.');
        const incident = state.incidents.find((item) => item.id === data.get('incident_id') && item.status === 'Resolved');
        const request = incident && state.requests.find((item) => item.id === incident.requestId);
        if (!incident || !request || !canManageRequest(user, request)) throw new Error('Only a resolved incident in your office can be closed.');
        incident.status = 'Closed';
        incident.closedBy = user.id;
        incident.closedAt = new Date().toISOString();
        notify(request.borrowerId, `The incident for request #${request.number} is officially closed.`, { requestId: request.id, sourceKey: `incident-closed:${incident.id}` });
        log('incident_closed', `Request #${request.number}: ${incident.id} · ${incident.resolution}`);
        flash('Incident officially closed. The final resolution is retained in the borrowing history.');
      } else if (action === 'assign') {
        if (user.role !== 'admin') throw new Error('Administrator access only.');
        const request = state.requests.find((item) => item.id === data.get('request_id'));
        const staffId = String(data.get('staff_id') || '');
        const staff = state.users.find((item) => item.id === staffId && item.role === 'staff' && item.active);
        if (!request || request.status !== 'Pending' || !staff || staffOfficeId(staff) !== requestOfficeId(request)) throw new Error('Select an active office administrator for this request.');
        request.assignedTo = staff.id;
        notify(staff.id, `Borrowing request #${request.number} was assigned to you.`);
        log('request_assigned', `Request #${request.number} assigned to ${staff.name}`);
        flash('Request assigned to staff.');
      } else if (action === 'release') {
        const request = state.requests.find((item) => item.id === data.get('request_id'));
        if (!isStaff(user) || !request || request.status !== 'Approved' || !canManageRequest(user, request) || state.transactions.some((item) => item.requestId === request.id)) {
          throw new Error('Only an approved, assigned request without a previous release can be recorded.');
        }
        assertRequestItemsAvailable(request.items, request.id);
        request.items.forEach((entry) => {
          const item = equipmentById(entry.equipmentId);
          item.available -= entry.quantity;
          item.borrowed += entry.quantity;
        });
        state.transactions.push({ id: uid('txn'), requestId: request.id, releasedBy: user.id, releasedAt: new Date().toISOString(), returnDate: request.returnDate, returnedAt: '', status: 'Borrowed', condition: '', notes: '' });
        notify(request.borrowerId, `Equipment for request #${request.number} has been released.`);
        log('equipment_released', `Request #${request.number}`);
        flash('Equipment release recorded.');
      } else if (action === 'return') {
        if (!isStaff(user)) throw new Error('Staff access only.');
        const transaction = state.transactions.find((item) => item.id === data.get('transaction_id') && item.status === 'Borrowed');
        const request = transaction && state.requests.find((item) => item.id === transaction.requestId);
        const condition = String(data.get('condition'));
        const notes = String(data.get('notes') || '').trim();
        if (!transaction || !request || !canManageRequest(user, request) || !returnConditions.includes(condition)) {
          throw new Error('Transaction not found, already returned, or belongs to another office.');
        }
        if (state.incidents.some((incident) => incident.transactionId === transaction.id && incidentOpen(incident))) {
          throw new Error('Resolve or reject every incident linked to this borrowing before recording the transaction as returned.');
        }
        const returnItems = request.items.map((entry) => {
          const lost = (transaction.lostItems || []).filter((item) => item.equipmentId === entry.equipmentId)
            .reduce((sum, item) => sum + item.quantity, 0);
          return { entry: { ...entry, quantity: entry.quantity - lost }, item: equipmentById(entry.equipmentId) };
        }).filter(({ entry }) => entry.quantity > 0);
        if (returnItems.some(({ item }) => !item)) throw new Error('An equipment record for this transaction is missing.');
        returnItems.forEach(({ entry, item }) => {
          item.borrowed = Math.max(0, item.borrowed - entry.quantity);
          if (condition === 'Good') item.available = Math.max(item.available, item.quantity - item.borrowed);
          else item.available = 0;
          item.condition = condition;
        });
        transaction.status = 'Returned';
        transaction.returnedAt = new Date().toISOString();
        transaction.condition = condition;
        transaction.notes = notes;
        notify(request.borrowerId, `Return for request #${request.number} was recorded (${condition.toLowerCase()}).`);
        log('equipment_returned', `Request #${request.number}, condition: ${condition}`);
        flash(condition === 'Good' ? 'Return recorded. Equipment is back in available stock.' : `Return recorded. Equipment marked ${condition.toLowerCase()} and is unavailable.`);
      } else if (action === 'loss-report') {
        if (!isStaff(user)) throw new Error('Office administrator access only.');
        const transaction = state.transactions.find((item) => item.id === data.get('transaction_id') && item.status === 'Borrowed');
        const request = transaction && state.requests.find((item) => item.id === transaction.requestId);
        const equipmentId = String(data.get('equipment_id') || '');
        const quantity = Number(data.get('quantity'));
        const notes = String(data.get('notes') || '').trim();
        const requestedItem = request?.items.find((entry) => entry.equipmentId === equipmentId);
        const previouslyLost = transaction?.lostItems?.filter((item) => item.equipmentId === equipmentId)
          .reduce((sum, item) => sum + item.quantity, 0) || 0;
        const clearedLostQuantity = state.incidents.filter((incident) => incident.transactionId === transaction?.id
          && incident.equipmentId === equipmentId && incident.type === 'Lost' && incident.status === 'Closed'
          && incident.resolutionType !== 'Recovery').reduce((sum, incident) => sum + incident.quantity, 0);
        const item = equipmentById(equipmentId);
        if (!transaction || !request || !canManageRequest(user, request) || !requestedItem || !item || !Number.isInteger(quantity) || quantity < 1
          || quantity > requestedItem.quantity - previouslyLost || quantity > clearedLostQuantity - previouslyLost || quantity > item.borrowed
          || !notes || notes.length > 1000
          || state.incidents.some((incident) => incident.transactionId === transaction.id && incidentOpen(incident))) {
          throw new Error('Select a valid lost item and quantity, provide incident notes, and clear all linked incident cases first.');
        }
        const reportedAt = new Date().toISOString();
        item.quantity -= quantity;
        item.borrowed -= quantity;
        if (item.quantity === 0) {
          item.available = 0;
          item.condition = 'Missing';
        }
        transaction.lostItems = transaction.lostItems || [];
        transaction.lostItems.push({ equipmentId, quantity, notes, reportedBy: user.id, reportedAt });
        if (request.items.every((entry) => entry.quantity <= (transaction.lostItems || [])
          .filter((lost) => lost.equipmentId === entry.equipmentId)
          .reduce((sum, lost) => sum + lost.quantity, 0))) {
          transaction.status = 'Lost';
          transaction.closedAt = reportedAt;
        }
        selectedLiabilityId = transaction.id;
        notify(request.borrowerId, `${quantity} ${item.name} item(s) from request #${request.number} were recorded as lost after incident clearance.`);
        log('equipment_loss_reported', `Request #${request.number}: ${quantity} × ${item.code}`);
        flash('Inventory loss recorded. No payment or replacement obligation has been assigned.');
      } else if (action === 'damage-report') {
        if (!isStaff(user)) throw new Error('Office administrator access only.');
        const transaction = state.transactions.find((item) => item.id === data.get('transaction_id')
          && item.status === 'Returned' && item.condition === 'Damaged');
        const request = transaction && state.requests.find((item) => item.id === transaction.requestId);
        const equipmentId = String(data.get('equipment_id') || '');
        const quantity = Number(data.get('quantity'));
        const notes = String(data.get('notes') || '').trim();
        const requestedItem = request?.items.find((entry) => entry.equipmentId === equipmentId);
        const previouslyLost = transaction?.lostItems?.filter((item) => item.equipmentId === equipmentId)
          .reduce((sum, item) => sum + item.quantity, 0) || 0;
        const previouslyDamaged = transaction?.damagedItems?.filter((item) => item.equipmentId === equipmentId)
          .reduce((sum, item) => sum + item.quantity, 0) || 0;
        const item = equipmentById(equipmentId);
        if (!transaction || !request || !canManageRequest(user, request) || !requestedItem || !item || !Number.isInteger(quantity) || quantity < 1
          || quantity > requestedItem.quantity - previouslyLost - previouslyDamaged
          || !notes || notes.length > 1000) {
          throw new Error('Select a valid damaged item and quantity and provide inspection details.');
        }
        const reportedAt = new Date().toISOString();
        transaction.damagedItems = transaction.damagedItems || [];
        transaction.damagedItems.push({ equipmentId, quantity, notes, reportedBy: user.id, reportedAt });
        selectedDamageId = transaction.id;
        notify(request.borrowerId, `${quantity} ${item.name} item(s) from request #${request.number} were recorded as damaged.`);
        log('equipment_damage_reported', `Request #${request.number}: ${quantity} × ${item.code}`);
        flash('Equipment damage recorded. No payment or replacement obligation has been assigned.');
      } else {
        throw new Error('Unknown action.');
      }
      saveState();
      ensureReturnReminders();
      render();
    } catch (error) {
      console.error(`Action "${action}" failed.`, error);
      state = JSON.parse(snapshot);
      flash(error.message || 'The action could not be completed. Check the submitted information and try again.', 'error');
      render();
    }
  }

  function csvCell(value) {
    const text = String(value ?? '');
    const safeText = /^[\s]*[=+\-@]/.test(text) ? `'${text}` : text;
    return `"${safeText.replace(/"/g, '""')}"`;
  }

  function exportReport() {
    const rows = [['Request ID', 'Borrower', 'Institutional ID', 'Affiliation', 'Equipment ID', 'Equipment', 'Quantity', 'Purpose', 'Request status', 'Transaction status', 'Released', 'Expected return', 'Returned', 'Return condition', 'Notes']];
    const user = currentUser();
    state.requests.filter((request) => canManageRequest(user, request)).forEach((request) => {
      const transaction = state.transactions.find((item) => item.requestId === request.id);
      const borrower = state.users.find((item) => item.id === request.borrowerId);
      request.items.forEach((entry) => {
        const item = equipmentById(entry.equipmentId);
        rows.push([
          request.number, borrower?.name, borrower?.institutionalId, borrower?.affiliation, item?.code, item?.name, entry.quantity,
          request.purpose, request.status, transaction?.status, transaction?.releasedAt, request.returnDate, transaction?.returnedAt,
          transaction?.condition, transaction?.notes
        ]);
      });
    });
    const blob = new Blob([rows.map((row) => row.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cics-borrowing-report-${nowDate()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function pdfEscape(value) {
    return String(value ?? '')
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—]/g, '-')
      .replace(/[^\x20-\x7E]/g, '?')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  function pdfTextCommand(text, x, y, size = 10, bold = false) {
    return `BT /${bold ? 'F2' : 'F1'} ${size} Tf 1 0 0 1 ${x} ${y} Tm (${pdfEscape(text)}) Tj ET`;
  }

  function createPdf(lines) {
    const commands = ['0.2 0.2 0.2 rg'];
    lines.forEach((line) => {
      if (line.rule) commands.push(`${line.x1} ${line.y1} m ${line.x2} ${line.y2} l S`);
      else commands.push(pdfTextCommand(line.text || '', line.x || 50, line.y || 790, line.size || 10, line.bold));
    });
    const stream = commands.join('\n');
    const objects = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 6 0 R >> >> /Contents 5 0 R >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'
    ];
    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach((object, index) => {
      offsets.push(pdf.length);
      pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
    });
    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    offsets.slice(1).forEach((offset) => {
      pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
    });
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
    return pdf;
  }

  function pdfRule(x1, y1, x2, y2) {
    return { rule: true, x1, y1, x2, y2 };
  }

  function requestDocumentLines(documentType) {
    const receipt = documentType === 'receipt';
    const lines = [
      { text: 'ZAMBOANGA PENINSULA POLYTECHNIC STATE UNIVERSITY', x: 72, y: 795, size: 13, bold: true },
      { text: 'R.T. Lim Boulevard, Baliwasan, Zamboanga City, 7000, Philippines', x: 128, y: 779, size: 8 },
      { text: 'College of Information and Computer Sciences', x: 150, y: 764, size: 11, bold: true },
      pdfRule(50, 744, 545, 744),
      { text: receipt ? 'EQUIPMENT BORROW REQUEST RECEIPT' : 'EQUIPMENT BORROWER RESPONSIBILITY AGREEMENT', x: 132, y: 715, size: 15, bold: true },
      { text: receipt ? 'Proof of Borrow Request - Present this slip when claiming the equipment' : 'Request Invoice No.: ______________________', x: receipt ? 115 : 300, y: 698, size: 9 },
      { text: receipt ? 'Request Invoice No.: ______________________' : '', x: 50, y: 670, size: 10 }
    ];
    if (receipt) {
      lines.push(
        { text: 'BORROWER', x: 50, y: 640, size: 11, bold: true },
        pdfRule(50, 612, 545, 612),
        { text: 'Full Name of Borrower', x: 245, y: 598, size: 9 },
        { text: 'EQUIPMENT REQUESTED', x: 50, y: 570, size: 11, bold: true },
        pdfRule(50, 542, 545, 542), pdfRule(50, 492, 545, 492),
        pdfRule(50, 442, 545, 442), pdfRule(50, 392, 545, 392),
        pdfRule(50, 542, 50, 392), pdfRule(545, 542, 545, 392),
        { text: 'Equipment', x: 65, y: 525, size: 9, bold: true },
        { text: 'Code', x: 245, y: 525, size: 9, bold: true },
        { text: 'Qty.', x: 315, y: 525, size: 9, bold: true },
        { text: 'Office', x: 370, y: 525, size: 9, bold: true },
        { text: 'Officer in Charge', x: 440, y: 525, size: 9, bold: true },
        { text: 'SCHEDULE', x: 50, y: 360, size: 11, bold: true },
        pdfRule(50, 329, 265, 329), pdfRule(330, 329, 545, 329),
        { text: 'Date of Claim', x: 116, y: 314, size: 9 },
        { text: 'Date of Return', x: 395, y: 314, size: 9 },
        { text: 'APPROVAL', x: 50, y: 286, size: 11, bold: true },
        pdfRule(50, 255, 265, 255), pdfRule(330, 255, 545, 255),
        { text: 'Borrower Signature', x: 105, y: 240, size: 9 },
        { text: 'Officer in Charge', x: 380, y: 240, size: 9 },
        { text: 'NOTES', x: 50, y: 210, size: 11, bold: true },
        { text: '1. Write the Request Invoice No. on both forms.', x: 50, y: 192, size: 8 },
        { text: '2. Present this receipt and a valid school ID when claiming the equipment.', x: 50, y: 178, size: 8 },
        { text: '3. Sign the Liability Agreement before the equipment is released.', x: 50, y: 164, size: 8 },
        { text: '4. Return the equipment on or before the stated date.', x: 50, y: 150, size: 8 }
      );
    } else {
      lines.push(
        { text: 'EQUIPMENT BORROWED', x: 50, y: 640, size: 11, bold: true },
        pdfRule(50, 612, 545, 612), pdfRule(50, 562, 545, 562),
        pdfRule(50, 612, 50, 562), pdfRule(545, 612, 545, 562),
        { text: 'Equipment', x: 65, y: 595, size: 9, bold: true },
        { text: 'Code', x: 245, y: 595, size: 9, bold: true },
        { text: 'Qty.', x: 315, y: 595, size: 9, bold: true },
        { text: 'Office', x: 370, y: 595, size: 9, bold: true },
        { text: 'Officer', x: 450, y: 595, size: 9, bold: true },
        { text: 'TERMS AND CONDITIONS', x: 50, y: 535, size: 11, bold: true },
        { text: 'By signing below, the Borrower agrees to the following:', x: 50, y: 518, size: 9 },
        { text: '1. Use the equipment only for official or academic purposes.', x: 50, y: 498, size: 8 },
        { text: '2. Take full responsibility from claim until accepted on return.', x: 50, y: 484, size: 8 },
        { text: '3. Follow the approved policy for lost, damaged, or misused equipment.', x: 50, y: 470, size: 8 },
        { text: '4. Report loss, damage, or defects within 24 hours.', x: 50, y: 456, size: 8 },
        { text: '5. Do not lend or transfer equipment without permission.', x: 50, y: 442, size: 8 },
        { text: '6. Return all equipment and accessories by the stated date.', x: 50, y: 428, size: 8 },
        { text: '7. Do not alter or modify equipment without approval.', x: 50, y: 414, size: 8 },
        { text: '8. Hold the University and College free from claims arising from use.', x: 50, y: 400, size: 8 },
        { text: 'BORROWER', x: 50, y: 365, size: 11, bold: true },
        pdfRule(50, 337, 545, 337), pdfRule(50, 305, 545, 305),
        { text: 'Full Name of Borrower', x: 245, y: 322, size: 9 },
        { text: 'Signature', x: 275, y: 290, size: 9 },
        pdfRule(50, 270, 265, 270), pdfRule(330, 270, 545, 270),
        { text: 'Date of Claim', x: 116, y: 255, size: 9 },
        { text: 'Date of Return', x: 395, y: 255, size: 9 }
      );
    }
    return lines;
  }

  function downloadRequestDocument(requestId, documentType) {
    const request = state.requests.find((item) => item.id === requestId);
    if (!request || request.status !== 'Approved') throw new Error('Documents are available only for approved requests.');
    const isReceipt = documentType === 'receipt';
    const pdf = createPdf(requestDocumentLines(documentType));
    const blob = new Blob([pdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CICS_${isReceipt ? 'Borrow_Request_Receipt' : 'Borrower_Responsibility_Agreement'}_${request.invoiceNumber}.pdf`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  app.addEventListener('submit', (event) => {
    const form = event.target.closest('form[data-action]');
    if (form) handleSubmit(form, event);
  });

  app.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action], .add-item, .remove-item, .equipment-card, .equipment-modal-backdrop, .approval-ticket-backdrop, .liability-document-backdrop, .damage-document-backdrop, .notification-detail-backdrop, .signout-backdrop');
    if (!target) return;
    const user = currentUser();
    const action = target.dataset.action;
    if (action === 'dashboard-filter') {
      const page = target.dataset.page;
      const filter = target.dataset.filter || 'all';
      if (page === 'requests') {
        requestFilter.status = filter;
      } else if (page === 'transactions') {
        transactionFilter = { ...transactionFilter, search: '', status: filter, dateField: 'submitted', date: '' };
      } else if (page === 'equipment') {
        equipmentFilter = { ...equipmentFilter, search: '', category: 'all', availability: filter };
      } else if (page === 'incidents') {
        navigate(page);
        return;
      } else {
        return;
      }
      navigate(page);
    } else if (target.classList.contains('menu-toggle')) {
      document.getElementById('sidebar')?.classList.toggle('open');
    } else if (action === 'toggle-password') {
      const input = target.closest('.password-field')?.querySelector('input');
      if (!input) return;
      const showPassword = input.type === 'password';
      input.type = showPassword ? 'text' : 'password';
      target.textContent = showPassword ? 'Hide' : 'Show';
      target.setAttribute('aria-label', `${showPassword ? 'Hide' : 'Show'} password`);
      target.setAttribute('aria-pressed', String(showPassword));
    } else if (action === 'logout') {
      signOutConfirmOpen = true;
      render();
      app.querySelector('[data-action="cancel-logout"]')?.focus();
    } else if (action === 'cancel-logout' || (target.classList.contains('signout-backdrop') && event.target === target)) {
      closeSignOutConfirmation();
    } else if (action === 'confirm-logout') {
      signOutConfirmOpen = false;
      selectedTicketId = '';
      selectedLiabilityId = '';
      selectedDamageId = '';
      selectedAgreementId = '';
      selectedNotificationId = '';
      pendingRequestEquipmentId = '';
      state.session = null;
      saveState();
      flash('You have been signed out.');
      navigate('login');
    } else if (action === 'request-equipment') {
      if (user?.role !== 'borrower') return;
      const item = equipmentById(target.dataset.id);
      if (!item || item.available < 1 || item.condition !== 'Good') {
        flash('This equipment is no longer available.', 'error');
        return;
      }
      pendingRequestEquipmentId = item.id;
      selectedEquipmentId = '';
      navigate('requests');
    } else if (action === 'view-equipment' || target.classList.contains('equipment-card')) {
      selectedEquipmentId = target.dataset.id || target.dataset.equipmentId;
      render();
      document.querySelector('.equipment-modal')?.focus();
    } else if (action === 'close-equipment' || (target.classList.contains('equipment-modal-backdrop') && event.target === target)) {
      closeEquipmentDetails();
    } else if (action === 'view-ticket') {
      const request = state.requests.find((item) => item.id === target.dataset.id && item.borrowerId === user?.id && ['Approved', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending'].includes(item.status));
      if (!request) return;
      selectedTicketId = request.id;
      render();
      app.querySelector('.approval-ticket')?.focus();
    } else if (action === 'remove-returned-request') {
      const request = state.requests.find((item) => item.id === target.dataset.id && item.borrowerId === user?.id);
      const transaction = request && state.transactions.find((item) => item.requestId === request.id);
      if (user?.role !== 'borrower' || !request || transaction?.status !== 'Returned') return;
      request.hiddenFromBorrowerHistory = true;
      log('borrower_request_hidden', `Request #${request.number} removed from the borrower's history.`);
      saveState();
      flash('Returned request removed from your history. Administrative records are retained.');
      render();
    } else if (action === 'remove-returned-request-admin') {
      const request = state.requests.find((item) => item.id === target.dataset.id);
      const transaction = request && state.transactions.find((item) => item.requestId === request.id);
      if (user?.role !== 'admin' || !request || transaction?.status !== 'Returned') return;
      request.hiddenFromAdminRequests = true;
      log('admin_returned_request_hidden', `Request #${request.number} removed from the admin request list.`);
      saveState();
      flash('Returned request removed from all requests. Transaction and report records are retained.');
      render();
    } else if (action === 'view-agreement') {
      const request = state.requests.find((item) => item.id === target.dataset.id && ['Approved', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending'].includes(item.status));
      if (!request || user?.role !== 'admin') return;
      selectedAgreementId = request.id;
      render();
      app.querySelector('.agreement-document')?.focus();
    } else if (action === 'close-agreement' || (target.classList.contains('agreement-document-backdrop') && event.target === target)) {
      selectedAgreementId = '';
      render();
      app.querySelector('[data-action="view-agreement"]')?.focus();
    } else if (action === 'save-agreement-image') {
      const request = state.requests.find((item) => item.id === (target.dataset.id || selectedAgreementId)
        && ['Approved', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending'].includes(item.status));
      if (request && user?.role === 'admin') saveBorrowingAgreementImage(request);
    } else if (action === 'close-ticket' || (target.classList.contains('approval-ticket-backdrop')
      && !target.classList.contains('agreement-document-backdrop') && event.target === target)) {
      selectedTicketId = '';
      render();
      app.querySelector('[data-action="view-ticket"]')?.focus();
    } else if (action === 'save-ticket-image') {
      const request = state.requests.find((item) => item.id === selectedTicketId && item.borrowerId === user?.id && ['Approved', 'Cancellation Pending', 'Rescheduling Pending', 'Extension Pending'].includes(item.status));
      if (request && user?.role === 'borrower') saveApprovalTicketImage(request);
    } else if (action === 'view-liability') {
      const transaction = state.transactions.find((item) => item.id === target.dataset.id && item.lostItems?.length);
      if (!transaction) return;
      const request = state.requests.find((item) => item.id === transaction.requestId);
      if (!request || (user?.role === 'borrower' && request.borrowerId !== user.id)
        || (user?.role === 'staff' && !canManageRequest(user, request))) return;
      selectedLiabilityId = transaction.id;
      render();
      app.querySelector('.liability-document')?.focus();
    } else if (action === 'close-liability' || (target.classList.contains('liability-document-backdrop')
      && !target.classList.contains('damage-document-backdrop') && event.target === target)) {
      selectedLiabilityId = '';
      render();
      app.querySelector('[data-action="view-liability"]')?.focus();
    } else if (action === 'print-liability') {
      window.print();
    } else if (action === 'view-damage-liability') {
      const transaction = state.transactions.find((item) => item.id === target.dataset.id && item.damagedItems?.length);
      if (!transaction) return;
      const request = state.requests.find((item) => item.id === transaction.requestId);
      if (!request || (user?.role === 'borrower' && request.borrowerId !== user.id)
        || (user?.role === 'staff' && !canManageRequest(user, request))) return;
      selectedDamageId = transaction.id;
      render();
      app.querySelector('.damage-liability-document')?.focus();
    } else if (action === 'close-damage-liability' || (target.classList.contains('damage-document-backdrop') && event.target === target)) {
      selectedDamageId = '';
      render();
      app.querySelector('[data-action="view-damage-liability"]')?.focus();
    } else if (action === 'print-damage-liability') {
      window.print();
    } else if (action === 'edit-equipment') {
      const item = equipmentById(target.dataset.id);
      if (!item || !canManageEquipment(user, item)) return;
      equipmentFilter.editId = target.dataset.id;
      selectedEquipmentId = '';
      render();
      document.getElementById('equipment-form')?.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'cancel-edit') {
      equipmentFilter.editId = '';
      render();
    } else if (action === 'delete-equipment') {
      if (!isStaff(user)) return;
      const item = equipmentById(target.dataset.id);
      if (!item || !canManageEquipment(user, item)) return;
      if (state.requests.some((request) => request.items.some((entry) => entry.equipmentId === item.id))) {
        flash('Equipment with borrowing history cannot be deleted. Set its quantity to zero instead.', 'error');
      } else if (window.confirm(`Delete ${item.name} (${item.code})?`)) {
        state.equipment = state.equipment.filter((entry) => entry.id !== item.id);
        log('equipment_deleted', item.code);
        flash('Equipment deleted.');
        saveState();
      }
      render();
    } else if (action === 'verify-account' || action === 'toggle-account') {
      if (user?.role !== 'admin') return;
      const targetUser = state.users.find((item) => item.id === target.dataset.id);
      if (!targetUser || targetUser.id === user.id) return;
      if (action === 'verify-account') {
        targetUser.verified = true;
        notify(targetUser.id, 'Your CICS affiliation has been verified. You can now submit borrowing requests.');
        log('borrower_verified', targetUser.email);
        flash('Borrower affiliation verified.');
      } else {
        if (!window.confirm(`Change access for ${targetUser.name}?`)) return;
        targetUser.active = !targetUser.active;
        log('account_status_changed', `${targetUser.email}: ${targetUser.active ? 'active' : 'inactive'}`);
        flash('Account status updated.');
      }
      saveState();
      render();
    } else if (action === 'view-account-activity') {
      if (user?.role !== 'admin') return;
      selectedAccountId = target.dataset.id;
      render();
      document.getElementById('account-activity')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (action === 'close-account-activity') {
      selectedAccountId = '';
      render();
    } else if (action === 'read-notifications') {
      state.notifications.filter((item) => item.userId === user?.id).forEach((item) => { item.read = true; });
      log('notifications_read', 'Marked all notifications as read');
      saveState();
      flash('Notifications marked as read.');
      render();
    } else if (action === 'view-notification') {
      const notification = state.notifications.find((item) => item.id === target.dataset.id && item.userId === user?.id);
      if (!notification) return;
      if (!notification.read) {
        notification.read = true;
        log('notification_read', notification.message);
        saveState();
      }
      selectedNotificationId = notification.id;
      render();
      app.querySelector('.notification-detail')?.focus();
    } else if (action === 'close-notification' || (target.classList.contains('notification-detail-backdrop') && event.target === target)) {
      selectedNotificationId = '';
      render();
      app.querySelector('[data-action="view-notification"]')?.focus();
    } else if (action === 'export') {
      exportReport();
    } else if (action === 'print') {
      window.print();
    } else if (target.classList.contains('add-item')) {
      const container = app.querySelector('.request-items');
      const firstRow = container?.querySelector('.request-item-row');
      if (firstRow) {
        const clone = firstRow.cloneNode(true);
        clone.querySelector('select').selectedIndex = 0;
        clone.querySelector('input').value = '1';
        clone.querySelector('.remove-item').disabled = false;
        clone.querySelector('.request-item-preview').innerHTML = equipmentPhotoPlaceholder('Select equipment', 'Equipment photo appears here');
        container.appendChild(clone);
      }
    } else if (target.classList.contains('remove-item')) {
      const container = target.closest('.request-items');
      const rows = container?.querySelectorAll('.request-item-row') || [];
      if (rows.length > 1) target.closest('.request-item-row').remove();
    }
  });

  app.addEventListener('input', (event) => {
    if (event.target.id === 'equipment-search') {
      const position = event.target.selectionStart;
      equipmentFilter.search = event.target.value;
      render();
      const input = document.getElementById('equipment-search');
      input?.focus();
      input?.setSelectionRange(position, position);
    } else if (event.target.id === 'transaction-search') {
      const position = event.target.selectionStart;
      transactionFilter.search = event.target.value;
      render();
      const input = document.getElementById('transaction-search');
      input?.focus();
      input?.setSelectionRange(position, position);
    }
  });

  app.addEventListener('change', (event) => {
    const target = event.target;
    if (target.matches('select[name="equipment_id"]')) {
      const quantity = target.closest('form')?.querySelector('input[name="quantity"]');
      const maximum = Number(target.selectedOptions[0]?.dataset.remaining || 1);
      if (quantity) {
        quantity.max = String(maximum);
        if (Number(quantity.value) > maximum) quantity.value = String(maximum);
      }
    } else if (target.id === 'equipment-category') {
      equipmentFilter.category = target.value;
      render();
    } else if (target.id === 'equipment-availability') {
      equipmentFilter.availability = target.value;
      render();
    } else if (target.id === 'request-status') {
      requestFilter.status = target.value;
      render();
    } else if (target.id === 'transaction-status') {
      transactionFilter.status = target.value;
      render();
    } else if (target.id === 'transaction-date-field') {
      transactionFilter.dateField = target.value;
      render();
    } else if (target.id === 'transaction-date') {
      transactionFilter.date = target.value;
      render();
    } else if (target.id === 'transaction-sort') {
      transactionFilter.sort = target.value;
      render();
    } else if (target.matches('select[name="equipmentId[]"]')) {
      const selects = [...app.querySelectorAll('select[name="equipmentId[]"]')];
      const selected = selects.map((item) => item.value).filter(Boolean);
      if (new Set(selected).size !== selected.length) {
        target.value = '';
        flash('Select each equipment item only once.', 'error');
        render();
      } else {
        const item = state.equipment.find((equipment) => equipment.id === target.value);
        const preview = target.closest('.request-item-row')?.querySelector('.request-item-preview');
        if (preview) {
          preview.innerHTML = item
            ? equipmentVisual(item)
            : equipmentPhotoPlaceholder('Select equipment', 'Equipment photo appears here');
        }
      }
    } else if (target.matches('input[name="quantity[]"]')) {
      const select = target.closest('.request-item-row')?.querySelector('select');
      const max = Number(select?.selectedOptions[0]?.dataset.available || 0);
      if (max && Number(target.value) > max) {
        target.value = String(max);
        flash(`Only ${max} unit(s) are currently available.`, 'error');
        render();
      }
    }
  });

  document.addEventListener('click', (event) => {
    const sidebar = document.getElementById('sidebar');
    const toggle = event.target.closest('.menu-toggle');
    if (toggle && sidebar) sidebar.classList.toggle('open');
    else if (window.innerWidth <= 760 && sidebar?.classList.contains('open') && !sidebar.contains(event.target)) sidebar.classList.remove('open');
  });
  document.addEventListener('keydown', (event) => {
    if (signOutConfirmOpen && event.key === 'Escape') {
      event.preventDefault();
      closeSignOutConfirmation();
      return;
    }
    if (signOutConfirmOpen && event.key === 'Tab') {
      const buttons = app.querySelectorAll('.signout-modal button:not(:disabled)');
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    if (event.key === 'Escape' && selectedTicketId) {
      selectedTicketId = '';
      render();
      app.querySelector('[data-action="view-ticket"]')?.focus();
      return;
    }
    if (event.key === 'Escape' && selectedAgreementId) {
      selectedAgreementId = '';
      render();
      app.querySelector('[data-action="view-agreement"]')?.focus();
      return;
    }
    if (event.key === 'Escape' && selectedLiabilityId) {
      selectedLiabilityId = '';
      render();
      app.querySelector('[data-action="view-liability"]')?.focus();
      return;
    }
    if (event.key === 'Escape' && selectedDamageId) {
      selectedDamageId = '';
      render();
      app.querySelector('[data-action="view-damage-liability"]')?.focus();
      return;
    }
    if (event.key === 'Escape' && selectedNotificationId) {
      selectedNotificationId = '';
      render();
      app.querySelector('[data-action="view-notification"]')?.focus();
      return;
    }
    if (event.key === 'Escape' && selectedEquipmentId) {
      closeEquipmentDetails();
    }
  });
  window.addEventListener('hashchange', render);
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      state = loadState();
      ensureReturnReminders();
      render();
    }
  });
  const refreshDateDependentState = () => {
    if (!state || nowDate() === lastReminderDate) return;
    lastReminderDate = nowDate();
    ensureReturnReminders();
    render();
  };
  window.addEventListener('focus', refreshDateDependentState);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshDateDependentState();
  });
  window.setInterval(refreshDateDependentState, 60000);

  async function initialize() {
    state = loadState();
    if (await ensureDemoAccounts()) saveState();
    ensureReturnReminders();
    lastReminderDate = nowDate();
    render();
  }

  initialize().catch((error) => {
    console.error('Unable to initialize CICS Equipment Desk.', error);
    app.innerHTML = `<main class="auth-panel"><section class="auth-card"><div class="alert error">${encode(error.message)}</div></section></main>`;
  });
})();
