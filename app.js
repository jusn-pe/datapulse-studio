/* ==========================================================================
   DataPulse Studio — Client-Side CSV Cleaner & Sales Analytics Engine
   Zero dependencies • RFC-4180 CSV • Inline SVG Charts
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // Built-in 55-row realistic messy e-commerce dataset (matches sample-data.csv)
  // --------------------------------------------------------------------------
  const DEMO_CSV_TEXT = [
    'order_id,order_date,customer_name,category,region,product,quantity,amount',
    'ORD-1001,2026-07-03,Elena Rostova,Electronics,North America,"Studio Monitor, 27-inch",2,"$1,250.00"',
    'ORD-1002,07/08/2026,  Marcus Vance ,workspace,Europe,Ergonomic Standing Desk,1,890',
    'ORD-1003,2026-07-12,Priya Nair,Audio,Asia Pacific,Noise-Canceling Headphones,3,USD 749.50',
    'ORD-1004,2026-07-15,Lucas Meyer,Software,Europe,Analytics Pro Annual Seat,5,1450.00',
    'ORD-1004,2026-07-15,Lucas Meyer,Software,Europe,Analytics Pro Annual Seat,5,1450.00',
    'ORD-1005,2026/07/19,Sofia Castillo,Accessories,Latin America,"USB-C Thunderbolt Dock, 14-Port",2,319.80',
    'ORD-1006,2026-07-24,David Kim,Electronics,North America,Mechanical Keyboard Pro,4,720.00',
    'ORD-1007,2026-07-29,,Workspace,North America,Dual Monitor Arm,3,435.00',
    'ORD-1008,2026-08-02,Hannah Abbott,Audio,Europe,Studio Condenser Mic,2,"$540.00"',
    'ORD-1009,08/06/2026,Mateo Silva,  electronics ,Latin America,4K Webcam Ultra,3,597',
    'ORD-1010,2026-08-11,Aisha Patel,Software,Asia Pacific,Team Workspace License,10,"$2,100.00"',
    'ORD-1011,2026-08-14,Noah Lindqvist,Accessories,Europe,Braided Power Kit,6,294.00',
    'ORD-1012,2026-08-18,Chloe Bennett,Workspace,North America,Task Chair Mesh,2,1180.00',
    'ORD-1012,2026-08-18,Chloe Bennett,Workspace,North America,Task Chair Mesh,2,1180.00',
    'ORD-1013,"Aug 22, 2026",Kenji Sato,Electronics,  asia pacific,Portable SSD 2TB,4,680.00',
    'ORD-1014,2026-08-27,Rachel Green,Audio,,Wireless Earbuds Studio,2,398.00',
    'ORD-1015,2026-08-30,Omar Farooq,Software,Europe,Data Sync Connector,3,USD 960.00',
    'ORD-1016,2026-09-03,Camila Ortiz,Workspace,Latin America,Acoustic Desk Divider,4,520.00',
    'ORD-1017,09/07/2026,Liam O\'Connor,Electronics,Europe,"Ultrawide Display, 34-inch",1,"$1,490.00"',
    'ORD-1018,2026-09-11,Mei-Ling Zhou,Accessories,Asia Pacific,Laptop Cooling Riser,5,275.00',
    'ORD-1019,2026-09-15,Daniel Brooks,  AUDIO ,North America,Desktop DAC Amplifier,2,640',
    'ORD-1020,2026-09-18,Isabella Rossi,Software,Europe,Enterprise Audit Pack,4,"$1,840.00"',
    'ORD-1021,"Sep 21, 2026",Ethan Wright,Electronics,North America,Docking Hub Pro,3,510.00',
    'ORD-1022,2026-09-25,Nadia Benali,,Europe,Desk Lamp LED Architect,2,268.00',
    'ORD-1023,2026-09-28,Gabriel Souza,Workspace,Latin America,Walnut Monitor Stand,3,465.00',
    'ORD-1023,2026-09-28,Gabriel Souza,Workspace,Latin America,Walnut Monitor Stand,3,465.00',
    'ORD-1024,2026-10-02,Freya Lindholm,Audio,Europe,Reference Studio Speakers,1,"$1,120.00"',
    'ORD-1025,10/06/2026,  Trevor Hall  ,Software, north america,BI Reporting Add-on,6,1560',
    'ORD-1026,2026-10-10,Yuki Takahashi,Electronics,Asia Pacific,Stylus Pen Pro,8,792.00',
    'ORD-1027,2026-10-13,Amara Okafor,Accessories,Europe,Leather Desk Mat,5,325.00',
    'ORD-1028,2026-10-17,Victor Morales,Workspace,Latin America,Sit-Stand Converter,2,USD 690.00',
    'ORD-1029,2026/10/21,Grace Chen,Software,Asia Pacific,Cloud Backup Vault,4,1280.00',
    'ORD-1030,2026-10-25,Samuel Adams,Electronics,North America,Mini PC Workstation,1,"$1,650.00"',
    'ORD-1031,2026-10-29,Zara Al-Mansoor,Audio,,Podcast Mixer Interface,1,489.00',
    'ORD-1032,2026-11-02,Henrik Larsen,Workspace,Europe,Cable Management Tray,7,315.00',
    'ORD-1033,"Nov 05, 2026",Maya Lin,Electronics,Asia Pacific,"Mechanical Numpad, Wireless",4,380.00',
    'ORD-1034,2026-11-09,Owen Gallagher,  software ,North America,API Automation Suite,5,"$2,250.00"',
    'ORD-1035,2026-11-12,Valeria Mendoza,Accessories,Latin America,Travel Tech Organizer,6,270.00',
    'ORD-1036,2026-11-16,Julian Mercer,Audio,North America,Active Studio Subwoofer,1,875.00',
    'ORD-1036,2026-11-16,Julian Mercer,Audio,North America,Active Studio Subwoofer,1,875.00',
    'ORD-1037,11/19/2026,Ananya Rao,Workspace,Asia Pacific,Ergonomic Footrest,4,240',
    'ORD-1038,2026-11-23,Sebastian Weber,Electronics,Europe,Color Calibrator Sensor,2,530.00',
    'ORD-1039,2026-11-26,,Accessories,North America,Magnetic Phone Mount,5,215.00',
    'ORD-1040,2026-11-29,Clara Dupont,Software,Europe,Security Compliance Module,3,"$1,590.00"',
    'ORD-1041,2026-12-02,Diego Fernandez,Electronics,Latin America,USB-C 140W GaN Charger,6,594.00',
    'ORD-1042,12/05/2026,  Sienna Harper ,Workspace,North America,"Executive Desk, Oak Finish",1,"$1,920.00"',
    'ORD-1043,2026-12-08,Arjun Mehta,Audio,Asia Pacific,Bluetooth DAC Receiver,3,510.00',
    'ORD-1044,2026-12-11,Beatriz Costa,Software,Latin America,Forecast Engine Pro,4,1680.00',
    'ORD-1044,2026-12-11,Beatriz Costa,Software,Latin America,Forecast Engine Pro,4,1680.00',
    'ORD-1045,2026-12-14,Patrick Novak,Accessories,Europe,Privacy Screen Filter,4,',
    'ORD-1046,"Dec 17, 2026",Leila Haddad,Electronics,EUROPE,4K Capture Card,2,USD 498.00',
    'ORD-1047,2026-12-20,Connor Walsh,Workspace,North America,Monitor Light Bar,5,545.00',
    'ORD-1048,2026-12-22,Hana Yoshida,Software,Asia Pacific,Team Analytics Bundle,8,"$2,640.00"',
    'ORD-1049,2026-12-26,Rafael Torres,Audio,Latin America,Studio Monitor Headphones,3,675.00',
    'ORD-1050,2026-12-29,Audrey Laurent,Accessories,Europe,Aluminum Laptop Stand,4,356.00'
  ].join('\n');

  const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const CATEGORY_COLORS = ['#4F46E5', '#0EA5E9', '#10B981', '#8B5CF6', '#F59E0B', '#64748B', '#EC4899'];
  const MISSING_SENTINELS = new Set(['', 'null', 'n/a', 'na', 'none', 'undefined', '-']);

  // --------------------------------------------------------------------------
  // Application State
  // --------------------------------------------------------------------------
  const state = {
    fileName: 'sample-data.csv',
    headers: [],
    schema: {},
    rawRecords: [],        // Array of plain row objects from raw CSV
    cleanRecords: [],      // Array of cleaned row objects
    rawAnalysis: null,     // Diagnostic metadata for raw records
    cleanAnalysis: null,   // Diagnostic metadata for cleaned records
    auditReport: null,     // Before/after cleaning summary
    isCleaned: false,
    filters: {
      search: '',
      category: 'ALL',
      region: 'ALL',
      issuesOnly: false
    },
    sort: {
      key: '_rowIndex',
      dir: 'asc'
    },
    pagination: {
      page: 1,
      pageSize: 15
    }
  };

  // DOM Element References
  const el = {
    datasetName: document.getElementById('datasetName'),
    datasetDot: document.getElementById('datasetDot'),
    printMeta: document.getElementById('printMeta'),
    toast: document.getElementById('toast'),

    btnLoadDemo: document.getElementById('btnLoadDemo'),
    btnUploadTrigger: document.getElementById('btnUploadTrigger'),
    csvFileInput: document.getElementById('csvFileInput'),
    btnPrint: document.getElementById('btnPrint'),
    btnDownloadCsv: document.getElementById('btnDownloadCsv'),
    dropZone: document.getElementById('dropZone'),

    qualityBar: document.getElementById('qualityBar'),
    qualityTitle: document.getElementById('qualityTitle'),
    qualityScorePill: document.getElementById('qualityScorePill'),
    qualityMetrics: document.getElementById('qualityMetrics'),
    statDirtyRows: document.getElementById('statDirtyRows'),
    statDuplicates: document.getElementById('statDuplicates'),
    statMissing: document.getElementById('statMissing'),
    statFormatIssues: document.getElementById('statFormatIssues'),
    btnAutoClean: document.getElementById('btnAutoClean'),
    btnResetRaw: document.getElementById('btnResetRaw'),

    kpiRevenue: document.getElementById('kpiRevenue'),
    kpiRevDelta: document.getElementById('kpiRevDelta'),
    kpiRevenueSub: document.getElementById('kpiRevenueSub'),
    kpiOrders: document.getElementById('kpiOrders'),
    kpiOrdersTag: document.getElementById('kpiOrdersTag'),
    kpiOrdersSub: document.getElementById('kpiOrdersSub'),
    kpiAov: document.getElementById('kpiAov'),
    kpiAovTag: document.getElementById('kpiAovTag'),
    kpiAovSub: document.getElementById('kpiAovSub'),
    kpiHealth: document.getElementById('kpiHealth'),
    kpiHealthBadge: document.getElementById('kpiHealthBadge'),
    kpiHealthBar: document.getElementById('kpiHealthBar'),

    searchInput: document.getElementById('searchInput'),
    categoryFilter: document.getElementById('categoryFilter'),
    regionFilter: document.getElementById('regionFilter'),
    issuesOnlyToggle: document.getElementById('issuesOnlyToggle'),
    issuesToggleCount: document.getElementById('issuesToggleCount'),
    filterSummaryText: document.getElementById('filterSummaryText'),
    btnClearFilters: document.getElementById('btnClearFilters'),

    monthlyChartContainer: document.getElementById('monthlyChartContainer'),
    monthlyTooltip: document.getElementById('monthlyTooltip'),
    monthlyPeakStat: document.getElementById('monthlyPeakStat'),
    monthlyChartSub: document.getElementById('monthlyChartSub'),

    categoryChartContainer: document.getElementById('categoryChartContainer'),
    categoryTooltip: document.getElementById('categoryTooltip'),
    categoryTopStat: document.getElementById('categoryTopStat'),
    categoryChartSub: document.getElementById('categoryChartSub'),

    auditSubtitle: document.getElementById('auditSubtitle'),
    auditStatePill: document.getElementById('auditStatePill'),
    auditGrid: document.getElementById('auditGrid'),

    tableSubtitle: document.getElementById('tableSubtitle'),
    tableHead: document.getElementById('tableHead'),
    tableBody: document.getElementById('tableBody'),
    paginationInfo: document.getElementById('paginationInfo'),
    pageSizeSelect: document.getElementById('pageSizeSelect'),
    btnPrevPage: document.getElementById('btnPrevPage'),
    btnNextPage: document.getElementById('btnNextPage'),
    pageIndicator: document.getElementById('pageIndicator')
  };

  let toastTimer = null;

  // --------------------------------------------------------------------------
  // RFC-4180 Compliant CSV Parser & Serializer
  // --------------------------------------------------------------------------
  function parseCSV(text) {
    const cleanText = String(text || '').replace(/^\uFEFF/, '');
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < cleanText.length; i++) {
      const ch = cleanText[i];
      const next = cleanText[i + 1];

      if (inQuotes) {
        if (ch === '"' && next === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ',') {
          row.push(field);
          field = '';
        } else if (ch === '\r' && next === '\n') {
          row.push(field);
          rows.push(row);
          row = [];
          field = '';
          i++;
        } else if (ch === '\n' || ch === '\r') {
          row.push(field);
          rows.push(row);
          row = [];
          field = '';
        } else {
          field += ch;
        }
      }
    }

    if (field.length > 0 || row.length > 0) {
      row.push(field);
      rows.push(row);
    }

    // Strip completely blank trailing/empty rows
    const nonEmpty = rows.filter(r => r.some(cell => String(cell).trim() !== ''));
    if (nonEmpty.length < 2) {
      return { headers: [], records: [] };
    }

    const headers = nonEmpty[0].map((h, idx) => {
      const trimmed = String(h || '').trim();
      return trimmed || `column_${idx + 1}`;
    });

    const records = nonEmpty.slice(1).map((cols, idx) => {
      const obj = { _rowIndex: idx + 1 };
      headers.forEach((h, colIdx) => {
        obj[h] = cols[colIdx] !== undefined ? String(cols[colIdx]) : '';
      });
      return obj;
    });

    return { headers, records };
  }

  function escapeCsvField(value) {
    const str = value === null || value === undefined ? '' : String(value);
    if (/[",\r\n]/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  function serializeCSV(headers, records) {
    const lines = [headers.map(escapeCsvField).join(',')];
    for (const rec of records) {
      lines.push(headers.map(h => escapeCsvField(rec[h])).join(','));
    }
    return lines.join('\r\n') + '\r\n';
  }

  // --------------------------------------------------------------------------
  // Schema Auto-Detection & Value Parsers
  // --------------------------------------------------------------------------
  function detectSchema(headers) {
    const findCol = (patterns) => {
      for (const pat of patterns) {
        const match = headers.find(h => pat.test(h.toLowerCase()));
        if (match) return match;
      }
      return null;
    };

    return {
      orderId: findCol([/^order[_\s-]?id$/, /^transaction[_\s-]?id$/, /^invoice/, /^id$/]),
      date: findCol([/^order[_\s-]?date$/, /^date$/, /date/, /^timestamp$/]),
      customer: findCol([/^customer[_\s-]?name$/, /^customer$/, /^client/, /^buyer/, /^name$/]),
      category: findCol([/^category$/, /^product[_\s-]?category$/, /^department$/, /^segment$/, /^type$/]),
      region: findCol([/^region$/, /^territory$/, /^country$/, /^market$/, /^area$/]),
      product: findCol([/^product/, /^item/, /^sku/, /^description$/]),
      quantity: findCol([/^quantity$/, /^qty$/, /^units$/, /^count$/]),
      amount: findCol([/^amount$/, /^revenue$/, /^total/, /^sales$/, /^price$/, /^value$/])
    };
  }

  function isMissingValue(val) {
    const s = String(val === null || val === undefined ? '' : val).trim().toLowerCase();
    return MISSING_SENTINELS.has(s);
  }

  function hasWhitespaceIssue(val) {
    const s = String(val === null || val === undefined ? '' : val);
    return s !== s.trim() || /\s{2,}/.test(s.trim());
  }

  function toCanonicalLabel(val) {
    const cleaned = String(val || '').trim().replace(/\s+/g, ' ');
    if (!cleaned) return '';
    // Keep common short acronyms uppercase if appropriate
    const acronyms = new Set(['US', 'USA', 'UK', 'EU', 'APAC', 'EMEA', 'LATAM', 'B2B', 'B2C', 'API', 'BI', 'LED', 'SSD']);
    return cleaned
      .split(' ')
      .map(word => {
        const upper = word.toUpperCase();
        if (acronyms.has(upper) && word.length <= 4) return upper;
        // Preserve apostrophes and hyphens (e.g. O'Connor, Mei-Ling, Al-Mansoor)
        return word
          .split('-')
          .map(seg =>
            seg
              .split("'")
              .map(part => (part ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() : ''))
              .join("'")
          )
          .join('-');
      })
      .join(' ');
  }

  function parseCurrency(val) {
    if (isMissingValue(val)) return { valid: false, num: null, isCanonical: false };
    const raw = String(val);
    const trimmed = raw.trim();
    const isCanonical = /^\d+\.\d{2}$/.test(trimmed) && raw === trimmed;
    const stripped = trimmed
      .replace(/^(usd|eur|gbp|cad|aud)\s*/i, '')
      .replace(/[$€£¥,\s]/g, '');
    const num = Number(stripped);
    if (!Number.isFinite(num) || stripped === '') {
      return { valid: false, num: null, isCanonical: false };
    }
    return { valid: true, num, isCanonical };
  }

  function parseFlexibleDate(val) {
    if (isMissingValue(val)) return { valid: false, iso: null, ym: null, isCanonical: false };
    const raw = String(val);
    const trimmed = raw.trim();

    // 1. Canonical ISO YYYY-MM-DD
    let m = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) {
      const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
      if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
        return { valid: true, iso: `${m[1]}-${m[2]}-${m[3]}`, ym: `${m[1]}-${m[2]}`, isCanonical: raw === trimmed };
      }
    }

    // 2. YYYY/MM/DD
    m = trimmed.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
    if (m) {
      const mo = String(Number(m[2])).padStart(2, '0');
      const d = String(Number(m[3])).padStart(2, '0');
      return { valid: true, iso: `${m[1]}-${mo}-${d}`, ym: `${m[1]}-${mo}`, isCanonical: false };
    }

    // 3. MM/DD/YYYY or MM-DD-YYYY
    m = trimmed.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    if (m) {
      const moNum = Number(m[1]), dNum = Number(m[2]);
      if (moNum >= 1 && moNum <= 12 && dNum >= 1 && dNum <= 31) {
        const mo = String(moNum).padStart(2, '0');
        const d = String(dNum).padStart(2, '0');
        return { valid: true, iso: `${m[3]}-${mo}-${d}`, ym: `${m[3]}-${mo}`, isCanonical: false };
      }
    }

    // 4. Textual date like "Aug 22, 2026" or "Sep 21, 2026"
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      const y = parsed.getFullYear();
      const mo = String(parsed.getMonth() + 1).padStart(2, '0');
      const d = String(parsed.getDate()).padStart(2, '0');
      return { valid: true, iso: `${y}-${mo}-${d}`, ym: `${y}-${mo}`, isCanonical: false };
    }

    return { valid: false, iso: null, ym: null, isCanonical: false };
  }

  function formatMoney(num, decimals = 2) {
    if (!Number.isFinite(num)) return '$0.00';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num);
  }

  function formatCompactMoney(num) {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(num % 1000 === 0 ? 0 : 1)}k`;
    return `$${Math.round(num)}`;
  }

  function formatMonthLabel(ym) {
    const [y, m] = ym.split('-');
    const idx = Number(m) - 1;
    if (idx < 0 || idx > 11) return ym;
    return `${MONTH_NAMES[idx]} '${y.slice(2)}`;
  }

  function formatMonthLong(ym) {
    const [y, m] = ym.split('-');
    const idx = Number(m) - 1;
    if (idx < 0 || idx > 11) return ym;
    return `${MONTH_NAMES[idx]} ${y}`;
  }

  function escapeHtml(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // --------------------------------------------------------------------------
  // Diagnostics Engine — Inspects every row for Duplicates, Missing, Formatting
  // --------------------------------------------------------------------------
  function analyzeDataset(headers, records, schema) {
    const seenOrderIds = new Set();
    const seenSignatures = new Set();

    let dirtyRows = 0;
    let duplicateCount = 0;
    let missingCount = 0;
    let formatCount = 0;

    const annotated = records.map((rec) => {
      const issues = [];
      const dirtyCells = new Set();

      // 1. Duplicate check (by order_id if present, otherwise full normalized row signature)
      const orderIdVal = schema.orderId ? String(rec[schema.orderId] || '').trim().toUpperCase() : '';
      const rowSig = headers.map(h => String(rec[h] || '').trim().toLowerCase()).join('|');

      if (orderIdVal) {
        if (seenOrderIds.has(orderIdVal)) {
          issues.push({ type: 'duplicate', detail: `Duplicate Order ID (${orderIdVal})` });
          dirtyCells.add(schema.orderId);
          duplicateCount++;
        } else {
          seenOrderIds.add(orderIdVal);
        }
      } else if (seenSignatures.has(rowSig)) {
        issues.push({ type: 'duplicate', detail: 'Exact duplicate row' });
        duplicateCount++;
      } else {
        seenSignatures.add(rowSig);
      }

      // 2. Cell-level missing & formatting checks
      headers.forEach((h) => {
        const val = rec[h];
        if (isMissingValue(val)) {
          issues.push({ type: 'missing', field: h, detail: `Missing ${formatHeaderLabel(h)}` });
          dirtyCells.add(h);
          missingCount++;
          return;
        }

        // Leading/trailing/double whitespace
        if (hasWhitespaceIssue(val)) {
          issues.push({ type: 'format', field: h, detail: `Extra whitespace in ${formatHeaderLabel(h)}` });
          dirtyCells.add(h);
          formatCount++;
        }

        // Amount formatting check
        if (h === schema.amount) {
          const parsed = parseCurrency(val);
          if (!parsed.valid || !parsed.isCanonical) {
            issues.push({ type: 'format', field: h, detail: `Non-standard currency "${String(val).trim()}"` });
            dirtyCells.add(h);
            formatCount++;
          }
        }

        // Date formatting check
        if (h === schema.date) {
          const parsed = parseFlexibleDate(val);
          if (!parsed.valid || !parsed.isCanonical) {
            issues.push({ type: 'format', field: h, detail: `Non-ISO date "${String(val).trim()}"` });
            dirtyCells.add(h);
            formatCount++;
          }
        }

        // Category / Region casing consistency
        if ((h === schema.category || h === schema.region) && !hasWhitespaceIssue(val)) {
          const canonical = toCanonicalLabel(val);
          if (String(val) !== canonical) {
            issues.push({ type: 'format', field: h, detail: `Inconsistent casing in ${formatHeaderLabel(h)}` });
            dirtyCells.add(h);
            formatCount++;
          }
        }
      });

      const hasDuplicate = issues.some(i => i.type === 'duplicate');
      const hasMissing = issues.some(i => i.type === 'missing');
      const hasFormat = issues.some(i => i.type === 'format');

      let primaryStatus = 'clean';
      if (hasDuplicate) primaryStatus = 'duplicate';
      else if (hasMissing) primaryStatus = 'missing';
      else if (hasFormat) primaryStatus = 'format';

      if (primaryStatus !== 'clean') dirtyRows++;

      return {
        record: rec,
        issues,
        dirtyCells,
        primaryStatus,
        hasIssues: issues.length > 0
      };
    });

    const totalRows = records.length;
    const cleanRows = totalRows - dirtyRows;
    const healthScore = totalRows === 0 ? 100 : Math.round((cleanRows / totalRows) * 100);

    return {
      annotated,
      totalRows,
      cleanRows,
      dirtyRows,
      duplicateCount,
      missingCount,
      formatCount,
      healthScore
    };
  }

  // --------------------------------------------------------------------------
  // Auto-Clean Pipeline — Produces Clean Dataset + Detailed Before/After Audit
  // --------------------------------------------------------------------------
  function buildCleanDataset(headers, rawRecords, schema) {
    const seenOrderIds = new Set();
    const seenSignatures = new Set();

    const audit = {
      duplicatesRemoved: 0,
      duplicateExample: null,
      whitespaceFixed: 0,
      whitespaceExample: null,
      formatsNormalized: 0,
      formatExample: null,
      missingResolved: 0,
      missingExample: null,
      rawRowCount: rawRecords.length,
      cleanRowCount: 0
    };

    const cleaned = [];

    rawRecords.forEach((rec) => {
      const orderIdVal = schema.orderId ? String(rec[schema.orderId] || '').trim().toUpperCase() : '';
      const rowSig = headers.map(h => String(rec[h] || '').trim().toLowerCase()).join('|');

      if (orderIdVal) {
        if (seenOrderIds.has(orderIdVal)) {
          audit.duplicatesRemoved++;
          if (!audit.duplicateExample) audit.duplicateExample = orderIdVal;
          return;
        }
        seenOrderIds.add(orderIdVal);
      } else if (seenSignatures.has(rowSig)) {
        audit.duplicatesRemoved++;
        if (!audit.duplicateExample) audit.duplicateExample = `Row #${rec._rowIndex}`;
        return;
      } else {
        seenSignatures.add(rowSig);
      }

      const nextRec = { _rowIndex: cleaned.length + 1 };

      headers.forEach((h) => {
        const original = String(rec[h] === null || rec[h] === undefined ? '' : rec[h]);

        // Missing value handling
        if (isMissingValue(original)) {
          let fallback = 'N/A';
          if (h === schema.region) fallback = 'Unassigned';
          else if (h === schema.category) fallback = 'Uncategorized';
          else if (h === schema.customer) fallback = 'Unknown Customer';
          else if (h === schema.amount) fallback = '0.00';
          else if (h === schema.quantity) fallback = '1';
          else if (h === schema.date) fallback = '2026-01-01';

          nextRec[h] = fallback;
          audit.missingResolved++;
          if (!audit.missingExample) {
            audit.missingExample = { before: `${formatHeaderLabel(h)}: (empty)`, after: fallback };
          }
          return;
        }

        // Trim whitespace
        let value = original.trim().replace(/\s+/g, ' ');
        if (original !== value) {
          audit.whitespaceFixed++;
          if (!audit.whitespaceExample) {
            audit.whitespaceExample = { before: `"${original}"`, after: `"${value}"` };
          }
        }

        // Normalize currency
        if (h === schema.amount) {
          const parsed = parseCurrency(value);
          if (parsed.valid) {
            const normalized = parsed.num.toFixed(2);
            if (normalized !== value) {
              audit.formatsNormalized++;
              if (!audit.formatExample) {
                audit.formatExample = { before: value, after: normalized };
              }
            }
            value = normalized;
          }
        }

        // Normalize dates to ISO YYYY-MM-DD
        if (h === schema.date) {
          const parsed = parseFlexibleDate(value);
          if (parsed.valid) {
            if (parsed.iso !== value) {
              audit.formatsNormalized++;
              if (!audit.formatExample) {
                audit.formatExample = { before: value, after: parsed.iso };
              }
            }
            value = parsed.iso;
          }
        }

        // Normalize casing on Category and Region
        if (h === schema.category || h === schema.region) {
          const titled = toCanonicalLabel(value);
          if (titled !== value) {
            audit.whitespaceFixed++;
            if (!audit.whitespaceExample) {
              audit.whitespaceExample = { before: value, after: titled };
            }
            value = titled;
          }
        }

        nextRec[h] = value;
      });

      cleaned.push(nextRec);
    });

    audit.cleanRowCount = cleaned.length;
    return { cleaned, audit };
  }

  function formatHeaderLabel(key) {
    return String(key)
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase())
      .replace(/\bId\b/g, 'ID');
  }

  // --------------------------------------------------------------------------
  // Dataset Loading
  // --------------------------------------------------------------------------
  function loadCsvText(csvText, fileName, showNotification = false) {
    const { headers, records } = parseCSV(csvText);
    if (!headers.length || !records.length) {
      showToast('Could not parse CSV. Ensure it includes a header row and at least one data row.');
      return false;
    }

    const schema = detectSchema(headers);
    const rawAnalysis = analyzeDataset(headers, records, schema);
    const { cleaned, audit } = buildCleanDataset(headers, records, schema);
    const cleanAnalysis = analyzeDataset(headers, cleaned, schema);

    state.fileName = fileName;
    state.headers = headers;
    state.schema = schema;
    state.rawRecords = records;
    state.cleanRecords = cleaned;
    state.rawAnalysis = rawAnalysis;
    state.cleanAnalysis = cleanAnalysis;
    state.auditReport = audit;
    state.isCleaned = rawAnalysis.dirtyRows === 0;

    // Reset filters, sort, pagination
    state.filters = { search: '', category: 'ALL', region: 'ALL', issuesOnly: false };
    state.sort = { key: '_rowIndex', dir: 'asc' };
    state.pagination.page = 1;

    el.searchInput.value = '';
    el.issuesOnlyToggle.checked = false;

    populateFilterDropdowns();
    renderAll();

    if (showNotification) {
      showToast(`Loaded ${fileName} (${records.length} rows)`);
    }
    return true;
  }

  function getActiveAnalysis() {
    return state.isCleaned ? state.cleanAnalysis : state.rawAnalysis;
  }

  // --------------------------------------------------------------------------
  // Filtering & Sorting
  // --------------------------------------------------------------------------
  function populateFilterDropdowns() {
    const analysis = getActiveAnalysis();
    const { category, region } = state.schema;

    const fillSelect = (selectEl, colKey, allLabel, currentVal) => {
      const values = new Set();
      if (colKey) {
        analysis.annotated.forEach(({ record }) => {
          const raw = String(record[colKey] || '').trim();
          if (!isMissingValue(raw)) {
            values.add(toCanonicalLabel(raw));
          }
        });
      }
      const sorted = Array.from(values).sort((a, b) => a.localeCompare(b));
      selectEl.innerHTML = `<option value="ALL">${allLabel}</option>` +
        sorted.map(v => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join('');
      selectEl.disabled = sorted.length === 0;
      selectEl.value = sorted.includes(currentVal) ? currentVal : 'ALL';
      return selectEl.value;
    };

    state.filters.category = fillSelect(el.categoryFilter, category, 'All Categories', state.filters.category);
    state.filters.region = fillSelect(el.regionFilter, region, 'All Regions', state.filters.region);
  }

  function getFilteredRows() {
    const analysis = getActiveAnalysis();
    const { search, category, region, issuesOnly } = state.filters;
    const { category: catCol, region: regCol } = state.schema;
    const q = search.trim().toLowerCase();

    return analysis.annotated.filter((item) => {
      const rec = item.record;

      if (issuesOnly && !item.hasIssues) return false;

      if (category !== 'ALL' && catCol) {
        const val = toCanonicalLabel(rec[catCol] || '');
        if (val !== category) return false;
      }

      if (region !== 'ALL' && regCol) {
        const val = toCanonicalLabel(rec[regCol] || '');
        if (val !== region) return false;
      }

      if (q) {
        const match = state.headers.some(h => String(rec[h] || '').toLowerCase().includes(q));
        if (!match) return false;
      }

      return true;
    });
  }

  function getSortedRows(rows) {
    const { key, dir } = state.sort;
    const mult = dir === 'asc' ? 1 : -1;
    const { amount: amtCol, quantity: qtyCol, date: dateCol } = state.schema;
    const statusWeight = { duplicate: 3, missing: 2, format: 1, clean: 0 };

    return [...rows].sort((a, b) => {
      if (key === '_rowIndex') {
        return (a.record._rowIndex - b.record._rowIndex) * mult;
      }
      if (key === '_status') {
        return (statusWeight[a.primaryStatus] - statusWeight[b.primaryStatus]) * mult;
      }

      const av = a.record[key];
      const bv = b.record[key];

      if (key === amtCol) {
        const an = parseCurrency(av).num ?? -Infinity;
        const bn = parseCurrency(bv).num ?? -Infinity;
        return (an - bn) * mult;
      }
      if (key === qtyCol) {
        const an = Number(String(av || '').trim()) || 0;
        const bn = Number(String(bv || '').trim()) || 0;
        return (an - bn) * mult;
      }
      if (key === dateCol) {
        const ad = parseFlexibleDate(av).iso || '';
        const bd = parseFlexibleDate(bv).iso || '';
        return ad.localeCompare(bd) * mult;
      }

      return String(av || '').trim().localeCompare(String(bv || '').trim(), undefined, { numeric: true, sensitivity: 'base' }) * mult;
    });
  }

  // --------------------------------------------------------------------------
  // Rendering Pipeline
  // --------------------------------------------------------------------------
  function renderAll() {
    const analysis = getActiveAnalysis();
    const filtered = getFilteredRows();
    const sorted = getSortedRows(filtered);

    renderHeaderAndQualityBar(analysis);
    renderKPIs(analysis, filtered);
    renderFilterSummary(analysis, filtered);
    renderMonthlyChart(filtered);
    renderCategoryChart(filtered);
    renderAuditPanel();
    renderTable(sorted);
    renderPrintMeta(analysis, filtered);
  }

  function renderHeaderAndQualityBar(analysis) {
    el.datasetName.textContent = `${state.fileName} (${analysis.totalRows})`;
    el.datasetDot.classList.toggle('is-clean', analysis.dirtyRows === 0);

    const isClean = analysis.dirtyRows === 0;
    el.qualityBar.setAttribute('data-state', isClean ? 'clean' : 'dirty');

    el.qualityScorePill.textContent = `${analysis.healthScore}% Health`;
    el.qualityScorePill.className = `health-pill ${isClean ? 'is-clean' : 'is-dirty'}`;

    el.statDirtyRows.textContent = analysis.dirtyRows;
    el.statDuplicates.textContent = analysis.duplicateCount;
    el.statMissing.textContent = analysis.missingCount;
    el.statFormatIssues.textContent = analysis.formatCount;

    // Update chip tones dynamically
    const chips = el.qualityMetrics.querySelectorAll('.q-chip');
    const values = [analysis.dirtyRows, analysis.duplicateCount, analysis.missingCount, analysis.formatCount];
    chips.forEach((chip, i) => {
      chip.classList.remove('q-chip-danger', 'q-chip-warn', 'q-chip-ok');
      if (values[i] === 0) {
        chip.classList.add('q-chip-ok');
      } else if (i <= 1) {
        chip.classList.add('q-chip-danger');
      } else {
        chip.classList.add('q-chip-warn');
      }
    });

    const hadRawIssues = state.rawAnalysis.dirtyRows > 0;

    if (isClean) {
      el.qualityTitle.textContent = hadRawIssues
        ? 'Dataset cleaned and standardized'
        : 'Dataset is 100% clean';
      el.btnAutoClean.disabled = true;
      el.btnAutoClean.className = 'btn btn-emerald-done btn-lg';
      el.btnAutoClean.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3.25 8.5 6.5 11.75 13 4.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Cleaned</span>
      `;
      el.btnResetRaw.hidden = !hadRawIssues;
    } else {
      el.qualityTitle.textContent = 'Data quality issues detected';
      el.btnAutoClean.disabled = false;
      el.btnAutoClean.className = 'btn btn-indigo btn-lg';
      el.btnAutoClean.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 1.5 9.6 5.4l4.1.4-3.1 2.7.9 4-3.5-2.1L4.5 12.5l.9-4-3.1-2.7 4.1-.4L8 1.5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/>
        </svg>
        <span>Auto-Clean Data</span>
      `;
      el.btnResetRaw.hidden = true;
    }
  }

  function computeRevenueStats(items) {
    const amtCol = state.schema.amount;
    let totalRevenue = 0;
    let validAmountCount = 0;

    items.forEach(({ record }) => {
      if (!amtCol) return;
      const parsed = parseCurrency(record[amtCol]);
      if (parsed.valid) {
        totalRevenue += parsed.num;
        validAmountCount++;
      }
    });

    const orders = items.length;
    const aov = orders > 0 ? totalRevenue / orders : 0;
    return { totalRevenue, orders, validAmountCount, aov };
  }

  function renderKPIs(analysis, filtered) {
    const stats = computeRevenueStats(filtered);
    const rawTotal = computeRevenueStats(state.rawAnalysis.annotated);
    const isFiltered = filtered.length !== analysis.totalRows;

    // 1. Total Revenue
    el.kpiRevenue.textContent = formatMoney(stats.totalRevenue);
    if (state.isCleaned && state.rawAnalysis.duplicateCount > 0 && !isFiltered) {
      const diff = rawTotal.totalRevenue - stats.totalRevenue;
      el.kpiRevDelta.textContent = `-${formatMoney(diff, 0)} dupes`;
      el.kpiRevDelta.className = 'kpi-badge kpi-badge-success';
      el.kpiRevenueSub.textContent = 'Deduplicated net revenue';
    } else if (isFiltered) {
      el.kpiRevDelta.textContent = 'Filtered';
      el.kpiRevDelta.className = 'kpi-badge kpi-badge-indigo';
      el.kpiRevenueSub.textContent = `From ${stats.orders} matching orders`;
    } else {
      el.kpiRevDelta.textContent = state.isCleaned ? 'Verified' : 'Raw total';
      el.kpiRevDelta.className = `kpi-badge ${state.isCleaned ? 'kpi-badge-success' : 'kpi-badge-warn'}`;
      el.kpiRevenueSub.textContent = state.isCleaned
        ? 'Normalized across clean orders'
        : 'Includes duplicate & unformatted rows';
    }

    // 2. Total Orders
    el.kpiOrders.textContent = stats.orders.toLocaleString('en-US');
    if (isFiltered) {
      el.kpiOrdersTag.textContent = `of ${analysis.totalRows}`;
      el.kpiOrdersTag.className = 'kpi-badge kpi-badge-indigo';
      el.kpiOrdersSub.textContent = 'Matching active filters';
    } else if (state.isCleaned && state.auditReport.duplicatesRemoved > 0) {
      el.kpiOrdersTag.textContent = `-${state.auditReport.duplicatesRemoved} removed`;
      el.kpiOrdersTag.className = 'kpi-badge kpi-badge-success';
      el.kpiOrdersSub.textContent = 'Unique verified orders';
    } else {
      el.kpiOrdersTag.textContent = `${analysis.totalRows} rows`;
      el.kpiOrdersTag.className = 'kpi-badge kpi-badge-neutral';
      el.kpiOrdersSub.textContent = state.isCleaned ? 'Unique verified orders' : 'Raw uploaded records';
    }

    // 3. Average Order Value
    el.kpiAov.textContent = formatMoney(stats.aov);
    el.kpiAovTag.textContent = 'AOV';
    el.kpiAovSub.textContent = stats.orders > 0
      ? `Across ${stats.validAmountCount} priced orders`
      : 'No orders match filters';

    // 4. Data Health Score (computed on visible filtered rows or whole dataset)
    const filteredDirty = filtered.filter(r => r.hasIssues).length;
    const score = filtered.length === 0
      ? analysis.healthScore
      : Math.round(((filtered.length - filteredDirty) / filtered.length) * 100);

    el.kpiHealth.textContent = `${score}%`;
    el.kpiHealthBar.style.width = `${score}%`;

    if (score === 100) {
      el.kpiHealthBadge.textContent = 'Healthy';
      el.kpiHealthBadge.className = 'kpi-badge kpi-badge-success';
      el.kpiHealthBar.style.backgroundColor = 'var(--semantic-emerald)';
    } else if (score >= 75) {
      el.kpiHealthBadge.textContent = 'Minor issues';
      el.kpiHealthBadge.className = 'kpi-badge kpi-badge-warn';
      el.kpiHealthBar.style.backgroundColor = 'var(--semantic-amber)';
    } else {
      el.kpiHealthBadge.textContent = 'Needs clean';
      el.kpiHealthBadge.className = 'kpi-badge kpi-badge-danger';
      el.kpiHealthBar.style.backgroundColor = 'var(--semantic-rose)';
    }
  }

  function renderFilterSummary(analysis, filtered) {
    el.issuesToggleCount.textContent = analysis.dirtyRows;

    const hasActiveFilter =
      state.filters.search.trim() !== '' ||
      state.filters.category !== 'ALL' ||
      state.filters.region !== 'ALL' ||
      state.filters.issuesOnly;

    el.filterSummaryText.textContent = `Showing ${filtered.length} of ${analysis.totalRows} rows`;
    el.btnClearFilters.hidden = !hasActiveFilter;
  }

  // --------------------------------------------------------------------------
  // Inline SVG Chart 1: Monthly Revenue Trend Bar Chart
  // --------------------------------------------------------------------------
  function renderMonthlyChart(filtered) {
    const container = el.monthlyChartContainer;
    const tooltip = el.monthlyTooltip;
    tooltip.hidden = true;

    // Remove previous SVG/empty state while preserving tooltip element
    Array.from(container.children).forEach(child => {
      if (child !== tooltip) child.remove();
    });

    const dateCol = state.schema.date;
    const amtCol = state.schema.amount;

    if (!dateCol || !amtCol || filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'chart-empty';
      empty.textContent = 'No dated revenue records match the current filters.';
      container.prepend(empty);
      el.monthlyPeakStat.innerHTML = '';
      return;
    }

    const byMonth = new Map();
    filtered.forEach(({ record }) => {
      const d = parseFlexibleDate(record[dateCol]);
      const a = parseCurrency(record[amtCol]);
      if (!d.valid) return;
      const entry = byMonth.get(d.ym) || { ym: d.ym, revenue: 0, orders: 0 };
      entry.revenue += a.valid ? a.num : 0;
      entry.orders += 1;
      byMonth.set(d.ym, entry);
    });

    const series = Array.from(byMonth.values()).sort((a, b) => a.ym.localeCompare(b.ym));
    if (series.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'chart-empty';
      empty.textContent = 'No valid dates found to plot monthly trend.';
      container.prepend(empty);
      el.monthlyPeakStat.innerHTML = '';
      return;
    }

    const peak = series.reduce((best, cur) => (cur.revenue > best.revenue ? cur : best), series[0]);
    el.monthlyPeakStat.innerHTML = `
      <span class="chart-stat-label">Peak (${formatMonthLabel(peak.ym)})</span>
      <span class="chart-stat-val">${formatMoney(peak.revenue, 0)}</span>
    `;
    el.monthlyChartSub.textContent = state.isCleaned
      ? 'Clean monthly revenue trend (duplicates excluded)'
      : 'Monthly trend from raw dataset (includes uncleaned rows)';

    // SVG dimensions
    const W = 620;
    const H = 240;
    const pad = { top: 18, right: 16, bottom: 34, left: 54 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const maxVal = Math.max(...series.map(s => s.revenue), 100);
    const niceStep = computeNiceStep(maxVal / 4);
    const yMax = Math.ceil(maxVal / niceStep) * niceStep;
    const ticks = [];
    for (let v = 0; v <= yMax + 0.001; v += niceStep) ticks.push(v);

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('class', 'chart-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Monthly revenue trend bar chart');

    // Gridlines & Y-axis labels
    ticks.forEach((tickVal) => {
      const y = pad.top + plotH - (tickVal / yMax) * plotH;

      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', pad.left);
      line.setAttribute('x2', W - pad.right);
      line.setAttribute('y1', y);
      line.setAttribute('y2', y);
      line.setAttribute('class', tickVal === 0 ? 'chart-axis-line' : 'chart-gridline');
      svg.appendChild(line);

      const label = document.createElementNS(svgNS, 'text');
      label.setAttribute('x', pad.left - 10);
      label.setAttribute('y', y + 3.5);
      label.setAttribute('text-anchor', 'end');
      label.setAttribute('class', 'chart-axis-text');
      label.textContent = formatCompactMoney(tickVal);
      svg.appendChild(label);
    });

    // Bars
    const slotW = plotW / series.length;
    const barW = Math.min(48, Math.max(16, slotW * 0.52));

    series.forEach((d, idx) => {
      const barH = Math.max(2, (d.revenue / yMax) * plotH);
      const xCenter = pad.left + slotW * idx + slotW / 2;
      const barX = xCenter - barW / 2;
      const barY = pad.top + plotH - barH;
      const isPeak = d.ym === peak.ym;

      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'chart-bar-group');
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'graphics-symbol');
      g.setAttribute('aria-label', `${formatMonthLong(d.ym)}: ${formatMoney(d.revenue)}, ${d.orders} orders`);

      // Invisible hit target across full column height for effortless hovering
      const hit = document.createElementNS(svgNS, 'rect');
      hit.setAttribute('x', pad.left + slotW * idx);
      hit.setAttribute('y', pad.top);
      hit.setAttribute('width', slotW);
      hit.setAttribute('height', plotH);
      hit.setAttribute('class', 'chart-bar-hit');
      g.appendChild(hit);

      // Rounded-top bar path
      const r = Math.min(5, barW / 2, barH);
      const barPath = document.createElementNS(svgNS, 'path');
      const pathD = [
        `M ${barX} ${barY + barH}`,
        `L ${barX} ${barY + r}`,
        `Q ${barX} ${barY} ${barX + r} ${barY}`,
        `L ${barX + barW - r} ${barY}`,
        `Q ${barX + barW} ${barY} ${barX + barW} ${barY + r}`,
        `L ${barX + barW} ${barY + barH}`,
        'Z'
      ].join(' ');
      barPath.setAttribute('d', pathD);
      barPath.setAttribute('fill', isPeak ? '#4F46E5' : '#818CF8');
      barPath.setAttribute('class', 'chart-bar');
      g.appendChild(barPath);

      // X-axis month label
      const xLbl = document.createElementNS(svgNS, 'text');
      xLbl.setAttribute('x', xCenter);
      xLbl.setAttribute('y', H - 10);
      xLbl.setAttribute('text-anchor', 'middle');
      xLbl.setAttribute('class', 'chart-axis-text');
      xLbl.textContent = formatMonthLabel(d.ym);
      svg.appendChild(xLbl);

      const showTip = (evt) => {
        const aov = d.orders > 0 ? d.revenue / d.orders : 0;
        tooltip.innerHTML = `
          <div class="tt-title">${escapeHtml(formatMonthLong(d.ym))}</div>
          <div class="tt-row"><span>Revenue</span><strong>${formatMoney(d.revenue)}</strong></div>
          <div class="tt-row"><span>Orders</span><strong>${d.orders}</strong></div>
          <div class="tt-row"><span>Avg Order</span><strong>${formatMoney(aov)}</strong></div>
        `;
        positionTooltip(container, tooltip, evt, barX + barW / 2, barY, W, H);
      };

      const hideTip = () => {
        tooltip.hidden = true;
      };

      g.addEventListener('mouseenter', showTip);
      g.addEventListener('mousemove', showTip);
      g.addEventListener('mouseleave', hideTip);
      g.addEventListener('focus', () => showTip(null));
      g.addEventListener('blur', hideTip);

      svg.appendChild(g);
    });

    container.prepend(svg);
  }

  // --------------------------------------------------------------------------
  // Inline SVG Chart 2: Revenue Breakdown by Category Horizontal Bar Chart
  // --------------------------------------------------------------------------
  function renderCategoryChart(filtered) {
    const container = el.categoryChartContainer;
    const tooltip = el.categoryTooltip;
    tooltip.hidden = true;

    Array.from(container.children).forEach(child => {
      if (child !== tooltip) child.remove();
    });

    const catCol = state.schema.category;
    const amtCol = state.schema.amount;

    if (!catCol || !amtCol || filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'chart-empty';
      empty.textContent = 'No category revenue records match the current filters.';
      container.prepend(empty);
      el.categoryTopStat.innerHTML = '';
      return;
    }

    const byCat = new Map();
    let totalRev = 0;

    filtered.forEach(({ record }) => {
      const rawCat = String(record[catCol] || '').trim();
      const catLabel = isMissingValue(rawCat) ? 'Uncategorized' : toCanonicalLabel(rawCat);
      const a = parseCurrency(record[amtCol]);
      const amt = a.valid ? a.num : 0;
      const entry = byCat.get(catLabel) || { name: catLabel, revenue: 0, orders: 0 };
      entry.revenue += amt;
      entry.orders += 1;
      byCat.set(catLabel, entry);
      totalRev += amt;
    });

    const series = Array.from(byCat.values()).sort((a, b) => b.revenue - a.revenue);
    if (series.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'chart-empty';
      empty.textContent = 'No categories to display.';
      container.prepend(empty);
      el.categoryTopStat.innerHTML = '';
      return;
    }

    const top = series[0];
    const topPct = totalRev > 0 ? ((top.revenue / totalRev) * 100).toFixed(1) : '0.0';
    el.categoryTopStat.innerHTML = `
      <span class="chart-stat-label">Top (${escapeHtml(top.name)})</span>
      <span class="chart-stat-val">${topPct}%</span>
    `;

    const rowHeight = 42;
    const W = 460;
    const pad = { top: 8, right: 12, bottom: 8, left: 10 };
    const H = Math.max(210, pad.top + pad.bottom + series.length * rowHeight);
    const barMaxW = W - pad.left - pad.right;
    const maxVal = Math.max(...series.map(s => s.revenue), 1);

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('class', 'chart-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Revenue breakdown by category horizontal bar chart');

    series.forEach((d, idx) => {
      const yBase = pad.top + idx * rowHeight;
      const pct = totalRev > 0 ? (d.revenue / totalRev) * 100 : 0;
      const barW = Math.max(4, (d.revenue / maxVal) * barMaxW);
      const color = CATEGORY_COLORS[idx % CATEGORY_COLORS.length];

      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'chart-bar-group');
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'graphics-symbol');
      g.setAttribute('aria-label', `${d.name}: ${formatMoney(d.revenue)} (${pct.toFixed(1)}%)`);

      // Full-row hover hit target
      const hit = document.createElementNS(svgNS, 'rect');
      hit.setAttribute('x', pad.left);
      hit.setAttribute('y', yBase);
      hit.setAttribute('width', barMaxW);
      hit.setAttribute('height', rowHeight - 4);
      hit.setAttribute('class', 'chart-bar-hit');
      g.appendChild(hit);

      // Category name
      const nameTxt = document.createElementNS(svgNS, 'text');
      nameTxt.setAttribute('x', pad.left);
      nameTxt.setAttribute('y', yBase + 13);
      nameTxt.setAttribute('class', 'chart-cat-label');
      nameTxt.textContent = d.name;
      g.appendChild(nameTxt);

      // Revenue + Percentage right-aligned
      const valTxt = document.createElementNS(svgNS, 'text');
      valTxt.setAttribute('x', W - pad.right);
      valTxt.setAttribute('y', yBase + 13);
      valTxt.setAttribute('text-anchor', 'end');
      valTxt.setAttribute('class', 'chart-cat-meta');
      valTxt.textContent = `${formatMoney(d.revenue, 0)}  (${pct.toFixed(1)}%)`;
      g.appendChild(valTxt);

      // Background track
      const track = document.createElementNS(svgNS, 'rect');
      track.setAttribute('x', pad.left);
      track.setAttribute('y', yBase + 20);
      track.setAttribute('width', barMaxW);
      track.setAttribute('height', 10);
      track.setAttribute('rx', 5);
      track.setAttribute('fill', '#F1F5F9');
      g.appendChild(track);

      // Foreground bar
      const bar = document.createElementNS(svgNS, 'rect');
      bar.setAttribute('x', pad.left);
      bar.setAttribute('y', yBase + 20);
      bar.setAttribute('width', barW);
      bar.setAttribute('height', 10);
      bar.setAttribute('rx', 5);
      bar.setAttribute('fill', color);
      bar.setAttribute('class', 'chart-bar');
      g.appendChild(bar);

      const showTip = (evt) => {
        const aov = d.orders > 0 ? d.revenue / d.orders : 0;
        tooltip.innerHTML = `
          <div class="tt-title">${escapeHtml(d.name)}</div>
          <div class="tt-row"><span>Revenue</span><strong>${formatMoney(d.revenue)}</strong></div>
          <div class="tt-row"><span>Share</span><strong>${pct.toFixed(1)}%</strong></div>
          <div class="tt-row"><span>Orders</span><strong>${d.orders}</strong></div>
          <div class="tt-row"><span>Avg Order</span><strong>${formatMoney(aov)}</strong></div>
        `;
        positionTooltip(container, tooltip, evt, pad.left + Math.min(barW, barMaxW * 0.65), yBase + 18, W, H);
      };

      const hideTip = () => {
        tooltip.hidden = true;
      };

      g.addEventListener('mouseenter', showTip);
      g.addEventListener('mousemove', showTip);
      g.addEventListener('mouseleave', hideTip);
      g.addEventListener('focus', () => showTip(null));
      g.addEventListener('blur', hideTip);

      svg.appendChild(g);
    });

    container.prepend(svg);
  }

  function computeNiceStep(roughStep) {
    if (roughStep <= 0) return 100;
    const pow10 = Math.pow(10, Math.floor(Math.log10(roughStep)));
    const frac = roughStep / pow10;
    let nice = 1;
    if (frac <= 1) nice = 1;
    else if (frac <= 2) nice = 2;
    else if (frac <= 2.5) nice = 2.5;
    else if (frac <= 5) nice = 5;
    else nice = 10;
    return nice * pow10;
  }

  function positionTooltip(container, tooltip, evt, svgX, svgY, svgW, svgH) {
    tooltip.hidden = false;
    const rect = container.getBoundingClientRect();
    let x, y;

    if (evt && typeof evt.clientX === 'number') {
      x = evt.clientX - rect.left + 12;
      y = evt.clientY - rect.top - 12;
    } else {
      x = (svgX / svgW) * rect.width;
      y = (svgY / svgH) * rect.height;
    }

    const ttW = tooltip.offsetWidth || 170;
    const ttH = tooltip.offsetHeight || 86;

    // Clamp cleanly inside chart container so tooltip never causes overflow
    if (x + ttW > rect.width - 8) x = Math.max(8, x - ttW - 24);
    if (x < 8) x = 8;
    if (y + ttH > rect.height - 8) y = Math.max(8, rect.height - ttH - 8);
    if (y < 8) y = 8;

    tooltip.style.left = `${Math.round(x)}px`;
    tooltip.style.top = `${Math.round(y)}px`;
  }

  // --------------------------------------------------------------------------
  // Data Cleaning Audit Panel
  // --------------------------------------------------------------------------
  function renderAuditPanel() {
    const a = state.auditReport;
    const applied = state.isCleaned;
    const totalActions = a.duplicatesRemoved + a.whitespaceFixed + a.formatsNormalized + a.missingResolved;

    if (totalActions === 0) {
      el.auditStatePill.textContent = 'Clean on import';
      el.auditStatePill.className = 'audit-state-pill is-applied';
      el.auditSubtitle.textContent = 'No anomalies detected in this CSV file.';
    } else if (applied) {
      el.auditStatePill.textContent = 'Applied';
      el.auditStatePill.className = 'audit-state-pill is-applied';
      el.auditSubtitle.textContent = `Cleaned ${a.rawRowCount} raw rows into ${a.cleanRowCount} verified records (${totalActions} total fixes applied).`;
    } else {
      el.auditStatePill.textContent = 'Pending cleanup';
      el.auditStatePill.className = 'audit-state-pill';
      el.auditSubtitle.textContent = `${totalActions} automated fixes queued — click Auto-Clean Data to apply before/after transformations.`;
    }

    const cards = [
      {
        title: 'Duplicates Removed',
        count: a.duplicatesRemoved,
        unit: a.duplicatesRemoved === 1 ? 'row' : 'rows',
        desc: applied
          ? `Deduplicated ${a.rawRowCount} → ${a.cleanRowCount} unique orders.`
          : 'Exact and duplicate Order ID rows queued for removal.',
        diff: a.duplicateExample
          ? `<span class="diff-before">${escapeHtml(a.duplicateExample)} (2×)</span><span class="diff-arrow">→</span><span class="diff-after">Kept 1×</span>`
          : 'No duplicate rows found'
      },
      {
        title: 'Whitespace & Casing',
        count: a.whitespaceFixed,
        unit: a.whitespaceFixed === 1 ? 'cell' : 'cells',
        desc: applied
          ? 'Trimmed padding spaces and unified Title Case labels.'
          : 'Leading/trailing spaces and inconsistent label casing detected.',
        diff: a.whitespaceExample
          ? `<span class="diff-before">${escapeHtml(a.whitespaceExample.before)}</span><span class="diff-arrow">→</span><span class="diff-after">${escapeHtml(a.whitespaceExample.after)}</span>`
          : 'All text spacing normalized'
      },
      {
        title: 'Currency & Dates',
        count: a.formatsNormalized,
        unit: a.formatsNormalized === 1 ? 'cell' : 'cells',
        desc: applied
          ? 'Standardized currency values to 2-decimal floats & ISO dates.'
          : 'Mixed currency symbols ($/USD/commas) and non-ISO dates found.',
        diff: a.formatExample
          ? `<span class="diff-before">${escapeHtml(a.formatExample.before)}</span><span class="diff-arrow">→</span><span class="diff-after">${escapeHtml(a.formatExample.after)}</span>`
          : 'All currency & date fields standard'
      },
      {
        title: 'Missing Fields',
        count: a.missingResolved,
        unit: a.missingResolved === 1 ? 'cell' : 'cells',
        desc: applied
          ? 'Blank fields safely labeled (Unassigned / Unknown / 0.00).'
          : 'Empty required cells flagged for safe default labeling.',
        diff: a.missingExample
          ? `<span class="diff-before">${escapeHtml(a.missingExample.before)}</span><span class="diff-arrow">→</span><span class="diff-after">${escapeHtml(a.missingExample.after)}</span>`
          : 'Zero missing cells detected'
      }
    ];

    el.auditGrid.innerHTML = cards.map(c => {
      const badgeClass = c.count === 0 ? 'is-zero' : (applied ? 'is-resolved' : 'has-fixes');
      const countLabel = c.count === 0 ? '0' : `${applied ? '✓ ' : ''}${c.count} ${c.unit}`;
      return `
        <div class="audit-item">
          <div class="audit-item-top">
            <span class="audit-rule-name">${escapeHtml(c.title)}</span>
            <span class="audit-count ${badgeClass}">${countLabel}</span>
          </div>
          <p class="audit-desc">${escapeHtml(c.desc)}</p>
          <div class="audit-diff">${c.diff}</div>
        </div>
      `;
    }).join('');
  }

  // --------------------------------------------------------------------------
  // Interactive Data Preview Table (Sortable + Paginated)
  // --------------------------------------------------------------------------
  function renderTable(sortedRows) {
    const total = sortedRows.length;
    const pageSize = state.pagination.pageSize;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    if (state.pagination.page > totalPages) state.pagination.page = totalPages;

    const startIdx = (state.pagination.page - 1) * pageSize;
    const pageRows = sortedRows.slice(startIdx, startIdx + pageSize);

    // Table subtitle
    el.tableSubtitle.textContent = state.isCleaned
      ? 'Showing verified clean records. Click any column header to sort.'
      : 'Click any column header to sort. Highlighted rows contain unresolved data issues.';

    // Build dynamic header columns
    const numericCols = new Set([state.schema.quantity, state.schema.amount].filter(Boolean));
    const columns = [
      { key: '_rowIndex', label: '#', isRight: true },
      ...state.headers.map(h => ({
        key: h,
        label: formatHeaderLabel(h),
        isRight: numericCols.has(h)
      })),
      { key: '_status', label: 'Status', isRight: false }
    ];

    el.tableHead.innerHTML = `<tr>${columns.map(col => {
      const isSorted = state.sort.key === col.key;
      const ariaSort = isSorted ? (state.sort.dir === 'asc' ? 'ascending' : 'descending') : 'none';
      const arrow = isSorted ? (state.sort.dir === 'asc' ? '▲' : '▼') : '⇅';
      return `
        <th scope="col" aria-sort="${ariaSort}">
          <button type="button" class="sort-btn ${isSorted ? 'is-sorted' : ''} ${col.isRight ? 'is-right' : ''}" data-sort-key="${escapeHtml(col.key)}">
            <span>${escapeHtml(col.label)}</span>
            <span class="sort-indicator" aria-hidden="true">${arrow}</span>
          </button>
        </th>
      `;
    }).join('')}</tr>`;

    // Bind sort clicks
    el.tableHead.querySelectorAll('.sort-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-sort-key');
        if (state.sort.key === key) {
          state.sort.dir = state.sort.dir === 'asc' ? 'desc' : 'asc';
        } else {
          state.sort.key = key;
          state.sort.dir = key === state.schema.amount ? 'desc' : 'asc';
        }
        state.pagination.page = 1;
        renderTable(getSortedRows(getFilteredRows()));
      });
    });

    // Empty state
    if (pageRows.length === 0) {
      const msg = state.filters.issuesOnly && state.isCleaned
        ? 'No data issues found — your dataset is 100% clean.'
        : 'No rows match the current search or filters.';
      el.tableBody.innerHTML = `
        <tr>
          <td colspan="${columns.length}" class="empty-table-cell">
            ${escapeHtml(msg)}
          </td>
        </tr>
      `;
    } else {
      el.tableBody.innerHTML = pageRows.map(item => {
        const { record, primaryStatus, issues, dirtyCells } = item;
        const rowClass = primaryStatus === 'clean' ? '' : `row-${primaryStatus}`;

        const cells = state.headers.map(h => {
          const rawVal = record[h];
          const isDirty = dirtyCells.has(h);
          const isNum = numericCols.has(h);
          const isMono = h === state.schema.orderId || h === state.schema.date;

          let content;
          if (isMissingValue(rawVal)) {
            content = `<span class="cell-missing">Missing</span>`;
          } else if (h === state.schema.amount && state.isCleaned) {
            const parsed = parseCurrency(rawVal);
            content = parsed.valid ? formatMoney(parsed.num) : escapeHtml(rawVal);
          } else if (isDirty) {
            content = `<span class="cell-dirty-val" title="Flagged by quality check">${escapeHtml(rawVal)}</span>`;
          } else {
            content = escapeHtml(rawVal);
          }

          const classes = [];
          if (isNum) classes.push('cell-num');
          else if (isMono) classes.push('cell-mono');
          if (h === state.schema.product) classes.push('cell-product');

          return `<td class="${classes.join(' ')}" title="${escapeHtml(rawVal)}">${content}</td>`;
        }).join('');

        const badgeMap = {
          clean: '<span class="badge badge-clean">Clean</span>',
          duplicate: '<span class="badge badge-duplicate">Duplicate</span>',
          missing: '<span class="badge badge-missing">Missing Field</span>',
          format: '<span class="badge badge-format">Format Issue</span>'
        };

        const issueTitle = issues.length > 0
          ? issues.map(i => i.detail).join(' • ')
          : 'Verified clean row';
        const extraBadge = issues.length > 1
          ? `<span class="issue-more" title="${escapeHtml(issueTitle)}">+${issues.length - 1}</span>`
          : '';

        return `
          <tr class="${rowClass}">
            <td class="cell-num cell-muted">${record._rowIndex}</td>
            ${cells}
            <td>
              <span class="status-cell" title="${escapeHtml(issueTitle)}">
                ${badgeMap[primaryStatus]}${extraBadge}
              </span>
            </td>
          </tr>
        `;
      }).join('');
    }

    // Update pagination controls
    const startDisplay = total === 0 ? 0 : startIdx + 1;
    const endDisplay = Math.min(startIdx + pageSize, total);
    el.paginationInfo.textContent = `Rows ${startDisplay}–${endDisplay} of ${total}`;
    el.pageIndicator.textContent = `${state.pagination.page} / ${totalPages}`;
    el.btnPrevPage.disabled = state.pagination.page <= 1;
    el.btnNextPage.disabled = state.pagination.page >= totalPages;
  }

  function renderPrintMeta(analysis, filtered) {
    const now = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
    const modeLabel = state.isCleaned ? 'Cleaned' : 'Raw';
    el.printMeta.textContent = `${state.fileName} • ${modeLabel} (${filtered.length}/${analysis.totalRows} rows) • ${now}`;
  }

  // --------------------------------------------------------------------------
  // Toast & Download Helpers
  // --------------------------------------------------------------------------
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 3200);
  }

  function downloadCleanCSV() {
    const csvContent = serializeCSV(state.headers, state.cleanRecords);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const base = state.fileName.replace(/\.csv$/i, '');
    const downloadName = `${base}-cleaned.csv`;

    const a = document.createElement('a');
    a.href = url;
    a.download = downloadName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Downloaded ${downloadName} (${state.cleanRecords.length} clean rows)`);
  }

  function handleUploadedFile(file) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv') {
      showToast('Please select a valid .csv file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (evt) => {
      loadCsvText(String(evt.target.result || ''), file.name, true);
    };
    reader.onerror = () => {
      showToast('Failed to read file. Please try again.');
    };
    reader.readAsText(file);
  }

  // --------------------------------------------------------------------------
  // Event Wiring
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Load Demo Dataset
    el.btnLoadDemo.addEventListener('click', () => {
      loadCsvText(DEMO_CSV_TEXT, 'sample-data.csv', true);
    });

    // Upload CSV button & file input
    el.btnUploadTrigger.addEventListener('click', () => {
      el.csvFileInput.value = '';
      el.csvFileInput.click();
    });

    el.csvFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleUploadedFile(file);
    });

    // Drag & Drop Zone
    el.dropZone.addEventListener('click', (e) => {
      // Allow clicking the sample CSV download link without opening file picker
      if (e.target.closest('a')) return;
      el.csvFileInput.value = '';
      el.csvFileInput.click();
    });

    el.dropZone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.csvFileInput.value = '';
        el.csvFileInput.click();
      }
    });

    ['dragenter', 'dragover'].forEach(evName => {
      el.dropZone.addEventListener(evName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        el.dropZone.classList.add('is-dragover');
      });
    });

    ['dragleave', 'drop'].forEach(evName => {
      el.dropZone.addEventListener(evName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        el.dropZone.classList.remove('is-dragover');
      });
    });

    el.dropZone.addEventListener('drop', (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleUploadedFile(file);
    });

    // Auto-Clean & Reset to Raw
    el.btnAutoClean.addEventListener('click', () => {
      if (state.isCleaned) return;
      state.isCleaned = true;
      state.pagination.page = 1;
      populateFilterDropdowns();
      renderAll();
      const a = state.auditReport;
      showToast(`Cleaned dataset: removed ${a.duplicatesRemoved} duplicates & fixed ${a.whitespaceFixed + a.formatsNormalized + a.missingResolved} cells.`);
    });

    el.btnResetRaw.addEventListener('click', () => {
      if (!state.isCleaned) return;
      state.isCleaned = false;
      state.pagination.page = 1;
      populateFilterDropdowns();
      renderAll();
      showToast('Restored original raw dataset.');
    });

    // Download Clean CSV & Print Report
    el.btnDownloadCsv.addEventListener('click', downloadCleanCSV);
    el.btnPrint.addEventListener('click', () => window.print());

    // Filters
    el.searchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      state.pagination.page = 1;
      renderAll();
    });

    el.categoryFilter.addEventListener('change', (e) => {
      state.filters.category = e.target.value;
      state.pagination.page = 1;
      renderAll();
    });

    el.regionFilter.addEventListener('change', (e) => {
      state.filters.region = e.target.value;
      state.pagination.page = 1;
      renderAll();
    });

    el.issuesOnlyToggle.addEventListener('change', (e) => {
      state.filters.issuesOnly = e.target.checked;
      state.pagination.page = 1;
      renderAll();
    });

    el.btnClearFilters.addEventListener('click', () => {
      state.filters = { search: '', category: 'ALL', region: 'ALL', issuesOnly: false };
      el.searchInput.value = '';
      el.categoryFilter.value = 'ALL';
      el.regionFilter.value = 'ALL';
      el.issuesOnlyToggle.checked = false;
      state.pagination.page = 1;
      renderAll();
    });

    // Pagination
    el.pageSizeSelect.addEventListener('change', (e) => {
      state.pagination.pageSize = Number(e.target.value) || 15;
      state.pagination.page = 1;
      renderTable(getSortedRows(getFilteredRows()));
    });

    el.btnPrevPage.addEventListener('click', () => {
      if (state.pagination.page > 1) {
        state.pagination.page--;
        renderTable(getSortedRows(getFilteredRows()));
      }
    });

    el.btnNextPage.addEventListener('click', () => {
      const totalPages = Math.max(1, Math.ceil(getFilteredRows().length / state.pagination.pageSize));
      if (state.pagination.page < totalPages) {
        state.pagination.page++;
        renderTable(getSortedRows(getFilteredRows()));
      }
    });
  }

  // --------------------------------------------------------------------------
  // Initialize on Page Load
  // --------------------------------------------------------------------------
  bindEvents();
  loadCsvText(DEMO_CSV_TEXT, 'sample-data.csv', false);
})();
