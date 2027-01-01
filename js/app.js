/**
 * ICE CUT PRO — 14-Function Studio Sales Website Logic
 */
(function () {
  const cfg = window.ICE_SITE_CONFIG;
  let currentLang = "th";
  let activePlanId = "trial";
  let activeCategory = "all";
  let activeToolId = "silence";
  let lastOrderSummary = "";
  let heroTrimmed = false;

  // ---------------- Minimal Geometric Phosphor-Style SVG Icons ----------------
  const ICONS = {
    scissors: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    mic: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
    captions: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="18" y2="11"/><line x1="6" y1="15" x2="14" y2="15"/></svg>',
    textT: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="9" y1="20" x2="15" y2="20"/></svg>',
    layers: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>',
    story: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><polygon points="10 9 15 11 10 13 10 9"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',
    kinetic: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4"/><path d="M5 10h14l-1.5 9h-11Z"/><circle cx="12" cy="14" r="2"/></svg>',
    focus: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 0 1 1-1h3"/><path d="M20 8V5a1 1 0 0 0-1-1h-3"/><path d="M4 16v3a1 1 0 0 0 1 1h3"/><path d="M20 16v3a1 1 0 0 1-1 1h-3"/><circle cx="12" cy="12" r="3"/></svg>',
    wand: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="m15 4-1 2 2 1-2 1 1 2-2-1-1 2-1-2-2 1 1-2-2-1 2-1-1-2 2 1 1-2 1 2Z"/><line x1="4" y1="20" x2="12" y2="12"/></svg>',
    curve: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4"/><path d="M4 20h16"/><path d="M5 19c4 0 5-13 14-13"/></svg>',
    phone: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/></svg>',
    waveform: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="10" x2="4" y2="14"/><line x1="8" y1="6" x2="8" y2="18"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="16" y1="8" x2="16" y2="16"/><line x1="20" y1="11" x2="20" y2="13"/></svg>',
    roto: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/></svg>',
    spark: '<svg class="icon-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z"/></svg>'
  };

  // ---------------- Bilingual Copy Dictionary ----------------
  const I18N = {
    th: {
      nav_features: "14 เครื่องมือ",
      nav_compare: "เทียบเวลา",
      nav_install: "วิธีติดตั้ง",
      nav_pricing: "ราคา",
      nav_faq: "FAQ",
      nav_cta: "ทดลองฟรี 3 วัน",
      hero_slogan: '<strong class="slogan-accent">ICE CUT PRO : ตัดต่อง่ายๆสไตล์หมูๆ</strong><span>ปลั๊กอินสำหรับ Adobe Premiere Pro 2020 ถึงเวอร์ชันปัจจุบัน</span>',
      hero_title: 'ปลั๊กอินตัดต่อ<br>ครบ <span class="hl-cyan">14 เครื่องมือ</span><br>จบงานใน <span class="hl-pink">15 นาที</span>',
      hero_subtitle:
        'รวม <strong class="hl-white">Cut ชน</strong>, <strong class="hl-white">ตัดคำเออ อ่า</strong>, <strong class="hl-cyan">ซับคาราโอเกะ</strong>, <strong class="hl-cyan">กราฟิก 180 แบบ</strong>, <strong class="hl-pink">54 Video FX</strong>, <strong class="hl-white">กราฟคีย์เฟรม</strong>, <strong class="hl-cyan">จัดเฟรม 9:16</strong> และ <strong class="hl-pink">AI ตัดต่อ</strong> ไว้ตรงบนไทม์ไลน์ของคุณ',
      hero_cta_primary: "ทดลองใช้ฟรี 3 วัน",
      hero_proof_title: "เริ่มต้นเพียง ฿149/เดือน",
      hero_proof_sub: "ดูแพ็กเกจทั้งหมด • ไม่ผูกบัตร",
      stat_1: "กราฟิกและ 54 Video FX",
      stat_2: "ตัดต่อไวขึ้นบน Timeline",
      works_with: "รองรับการทำงานร่วมกับ",
      features_title: 'ครบทั้ง <span class="hl-cyan">14 เครื่องมือจริง</span> ในแผงเดียวของ Premiere Pro',
      features_desc: "เลือกหมวดหมู่หรือคลิกที่แต่ละฟังก์ชันด้านซ้าย เพื่อดูจุดขาย วิธีทำงานจริง และรูปแบบไฟล์ที่ส่งลงไทม์ไลน์ได้ทันที",
      compare_title: 'เทียบเวลาตัดต่อจริง <span class="hl-pink">สำหรับคลิปความยาว 10 นาที</span>',
      compare_desc: "ลดเวลาขั้นตอนซ้ำซากลงกว่า 85% เพื่อนำเวลาไปดูแลคุณภาพงานและรับงานลูกค้าได้มากขึ้น",
      pricing_title: 'ปลดล็อกครบทั้ง <span class="hl-cyan">14 เครื่องมือ</span> ทุกแพ็กเกจ',
      pricing_desc: "ไม่กั๊กฟีเจอร์ในแพ็กเกจเริ่มต้น ลองใช้งานฟรีได้ 3 วันเต็มก่อนตัดสินใจเลือกแพ็กเกจที่เหมาะกับงานของคุณ"
    },
    en: {
      nav_features: "14 Tools",
      nav_compare: "Benchmark",
      nav_install: "Setup",
      nav_pricing: "Pricing",
      nav_faq: "FAQ",
      nav_cta: "Get Started",
      hero_slogan: '<strong class="slogan-accent">ICE CUT PRO : Easy Editing, Pig-Simple Workflow</strong><span>Plugin for Adobe Premiere Pro 2020 to Latest</span>',
      hero_title: 'Editing<br>Crafted for <span class="hl-cyan">Speed</span><br>Not <span class="hl-pink">Manual</span>',
      hero_subtitle:
        'Automate <strong class="hl-white">Silence Cuts</strong>, <strong class="hl-cyan">Karaoke Subtitles</strong>, <strong class="hl-cyan">180 Motion Graphics</strong>, <strong class="hl-pink">54 Video FX</strong>, <strong class="hl-white">Curve Lab</strong>, <strong class="hl-cyan">9:16 Reframe</strong>, and <strong class="hl-pink">AI Smart Director</strong> directly in Premiere Pro.',
      hero_cta_primary: "Start 3-Day Free Trial",
      hero_proof_title: "From ฿149 / month",
      hero_proof_sub: "View all plans • No card required",
      stat_1: "Graphics & 54 Video FX",
      stat_2: "Faster timeline workflow",
      works_with: "Works with",
      features_title: 'All <span class="hl-cyan">14 Real Functions</span> Inside One Premiere Pro Panel',
      features_desc: "Filter by category or select any tool on the left to inspect its real selling points and Premiere Pro timeline output.",
      compare_title: 'Real Editing Benchmark <span class="hl-pink">for a 10 Minute Video</span>',
      compare_desc: "Cut repetitive timeline labor by over 85% so your hours go into pacing and creative direction.",
      pricing_title: 'Every Plan Unlocks All <span class="hl-cyan">14 Functions</span>',
      pricing_desc: "Zero feature gating across plans. Test all 14 tools free for 3 full days before choosing monthly, yearly, or lifetime."
    }
  };

  // ---------------- Hero Interactive Waveform ----------------
  const WAVE = [18, 66, 86, 54, 12, 10, 14, 76, 94, 66, 42, 10, 11, 82, 92, 58, 12, 10, 74, 88, 52, 34];
  const SILENT = new Set([0, 4, 5, 6, 11, 12, 16, 17]);

  function renderHeroWave() {
    const wrap = document.getElementById("hero-wave");
    const badge = document.getElementById("hero-wave-badge");
    const btn = document.getElementById("hero-cut-toggle");
    if (!wrap) return;

    wrap.innerHTML = WAVE.map((h, i) => {
      const isSilent = SILENT.has(i);
      const style = heroTrimmed && isSilent
        ? `height:${h}%;opacity:0.12;transform:scaleY(0.18);`
        : `height:${h}%;`;
      return `<div class="hw-bar ${isSilent ? "silent" : ""}" style="${style}"></div>`;
    }).join("");

    if (badge) badge.textContent = heroTrimmed ? "ตัดชนแล้ว • ประหยัดเวลา 42%" : "พบช่วงเงียบ 8 จุด";
    if (btn) btn.textContent = heroTrimmed ? "คืนค่าคลื่นเสียง" : "ลองกด Cut ชน";
  }

  // ---------------- All 14 Real ICE CUT PRO Functions ----------------
  const FUNCTIONS = [
    {
      id: "silence",
      num: "01",
      cat: "cut",
      icon: "scissors",
      title: "Cut ชน",
      sub: "Auto Silence Cut",
      badge: "FFmpeg Engine",
      summary: "ตัดช่วงเงียบทั้งคลิปอัตโนมัติพร้อมสร้าง Sequence ใหม่เก็บต้นฉบับ",
      points: [
        "วิเคราะห์คลื่นเสียงแม่นยำด้วย FFmpeg พร้อมพรีวิวกราฟ Waveform ก่อนสั่งตัด",
        "มี 4 โปรไฟล์สำเร็จรูปสำหรับ Short-Form เร็วสุด, Creator Fast, Talking Head และ Podcast",
        "ปรับ Threshold (dB), ความเงียบขั้นต่ำ และระยะเผื่อคำพูด (Padding) ได้ละเอียด"
      ],
      tags: ["4 โปรไฟล์จังหวะ", "ปรับ dB และ Padding", "Safe Sequence 100%"],
      output: "Sequence ใหม่บน Premiere Pro",
      visual: `
        <div class="wave-track" id="stage-wave"></div>
        <div class="wave-bar-foot">
          <span id="stage-wave-status">พบช่วงเงียบ 8 จุด • กดปุ่มเพื่อลองตัดชน</span>
          <button type="button" class="wave-mini-btn" id="stage-wave-btn">ลองกด Cut ชน</button>
        </div>
      `
    },
    {
      id: "speech",
      num: "02",
      cat: "cut",
      icon: "mic",
      title: "เออ อ่า",
      sub: "Filler Remover",
      badge: "Word Level AI",
      summary: "ถอดเสียงรายคำ ไฮไลต์คำฟุ่มเฟือยและเทคพูดผิดเพื่อคลิกตัดลงไทม์ไลน์",
      points: [
        "แยกสีชัดเจนระหว่างคำฟุ่มเฟือย (เออ อ่า อืม) กับเทคที่พูดซ้ำหรือพูดผิด",
        "คลิกเลือกหรือยกเลิกได้ทีละคำก่อนสั่งตัดชนลงไทม์ไลน์ในปุ่มเดียว",
        "ส่งข้อความที่คัดแล้วไปสร้างซับไตเติลต่อได้ทันทีโดยไม่ต้องถอดเสียงใหม่"
      ],
      tags: ["Gemini API", "OpenAI Whisper", "Local Whisper ออฟไลน์"],
      output: "Ripple Cut ลง Timeline โดยตรง",
      visual: `
        <div class="mock-words caption-1">
          <span class="mw">สวัสดีครับ</span>
          <span class="mw mw-warn">เอ่อ...</span>
          <span class="mw">วันนี้เราจะมา</span>
          <span class="mw mw-cut">สอนทำ เอ้ย ไม่ใช่</span>
          <span class="mw">รีวิว ICE CUT PRO</span>
          <span class="mw mw-warn">อ่า...</span>
          <span class="mw">ครบทั้ง 14 เครื่องมือ</span>
        </div>
        <div class="wave-legend caption-5">
          <span>สีเหลือง: คำฟุ่มเฟือย 2 คำ</span>
          <span>สีชมพู: เทคพูดผิด 1 ช่วง</span>
        </div>
      `
    },
    {
      id: "subtitles",
      num: "03",
      cat: "cut",
      icon: "captions",
      title: "Subtitle",
      sub: "Auto Captions",
      badge: "8+ Styles • Alpha .MOV",
      summary: "สร้างซับไตเติลอัตโนมัติและซับคาราโอเกะไฮไลต์ทีละคำ รองรับฟอนต์ไทย",
      points: [
        "มีสไตล์ซับยอดนิยมกว่า 12 แบบ ทั้ง ICE Punch Pop, Karaoke Cyan, Focus Dim และ Thai Variety",
        "นำเข้าไฟล์ .SRT ที่มีอยู่แล้วหรือให้ AI ถอดเสียงใหม่ พร้อมเพิ่มฟอนต์ .TTF และ .OTF เองได้",
        "ส่งออกได้ทั้ง Caption Track (.SRT) และวิดีโอซับขยับพื้นใส Alpha (.MOV)"
      ],
      tags: ["ซับคาราโอเกะรายคำ", "นำเข้า .SRT", "เพิ่มฟอนต์เองได้"],
      output: "Caption .SRT หรือ Alpha .MOV",
      visual: `
        <div class="mock-center">
          <div class="caption-5 muted" style="margin-bottom:8px;">LIVE KARAOKE PREVIEW (16:9 / 9:16)</div>
          <div class="mock-karaoke">ตัดต่อไวขึ้น <span>10 เท่า</span> ในแผงเดียว</div>
        </div>
      `
    },
    {
      id: "motion",
      num: "04",
      cat: "motion",
      icon: "textT",
      title: "Motion",
      sub: "Text Animation",
      badge: "118+ Presets • 60fps",
      summary: "คลังแอนิเมชันข้อความ 118+ แบบ ลากตำแหน่ง X/Y อิสระพร้อมเส้นไกด์แม่เหล็ก",
      points: [
        "ปรับแต่งครบทั้ง Gradient, Outline, Drop Shadow, Glow และฟอนต์ Windows ทุกตัวในเครื่อง",
        "ลากจัดวางตำแหน่งบนพรีวิวพร้อมเส้นไกด์แม่เหล็ก รองรับสัดส่วน 16:9, 9:16 และ 1:1",
        "บันทึกการตั้งค่าเป็น Preset ส่วนตัวไว้ใช้ซ้ำกับงานลูกค้าได้ไม่จำกัด"
      ],
      tags: ["118+ Presets 60fps", "Drag X/Y อิสระ", "บันทึก Preset ส่วนตัว"],
      output: "Alpha .MOV วางลง Playhead",
      visual: `
        <div class="mock-center">
          <div class="caption-4 cyan mono" style="margin-bottom:4px;">MODERN VIRAL • SNAP GUIDE</div>
          <div class="heading-5">ICE CUT PRO STUDIO</div>
          <div class="caption-5 muted" style="margin-top:8px;">Gradient • Outline • Drop Shadow • Glow</div>
        </div>
      `
    },
    {
      id: "mograph",
      num: "05",
      cat: "motion",
      icon: "layers",
      title: "กราฟิก",
      sub: "180 Motion Studio",
      badge: "180 Graphics • ProRes 4444",
      summary: "สตูดิโอกราฟิกสำเร็จรูป 180 แบบ ปรับสีแยกทุกเลเยอร์ แก้ค่ากราฟและใส่สื่อเองได้",
      points: [
        "แก้ไขตัวเลขสถิติ ค่ากราฟแท่ง และข้อความแยกสีอิสระทั้ง Title, Subtitle, Stat และ Card",
        "นำเข้าภาพหรือวิดีโอ (JPG, PNG, MP4, MOV) ใส่เป็นพื้นหลังหรือวัตถุเคลื่อนไหวด้านหน้าได้",
        "จับคู่คลัง Viral SFX 12 เสียงให้อัตโนมัติ พร้อมเรนเดอร์ ProRes 4444 พื้นใสลงไทม์ไลน์"
      ],
      tags: ["180 Motion Graphics", "แก้ค่ากราฟสด", "Auto Viral SFX 12 เสียง"],
      output: "ProRes 4444 (.MOV) + SFX",
      visual: `
        <div class="mock-grid-2">
          <div class="mock-card">
            <span class="caption-4 cyan mono">STAT CALLOUT</span>
            <strong class="heading-5">+320%</strong>
            <span class="caption-5 muted">แก้ค่ากราฟและสีได้อิสระ</span>
          </div>
          <div class="mock-card">
            <span class="caption-4 pink mono">LOWER THIRD</span>
            <strong class="title-3">คุณนัท • Creator</strong>
            <span class="caption-5 muted">แนบ Viral SFX อัตโนมัติ</span>
          </div>
        </div>
      `
    },
    {
      id: "story",
      num: "06",
      cat: "motion",
      icon: "story",
      title: "สตอรี่โมชั่น",
      sub: "Story Templates",
      badge: "64 Multi-Scene Templates",
      summary: "เทมเพลตเล่าเรื่องต่อเนื่อง 64 ชุด (4 ถึง 6 ซีนต่อชุด) จบงาน Explainer ในไม่กี่นาที",
      points: [
        "ครอบคลุม 11 หมวดหมู่ ทั้งธุรกิจ การเงิน ขายออนไลน์ ครีเอเตอร์ สารคดี และเทค AI",
        "เปลี่ยนโทนสีทันทีด้วย 12 พาเลตต์สีสตูดิโอ พร้อมสติกเกอร์เวกเตอร์ในตัว 42 แบบ",
        "เลือกท่าเข้าข้อความได้ 18 แบบ และทรานซิชันเชื่อมฉาก 12 แบบ เช่น Whip Blur และ Flip 3D"
      ],
      tags: ["64 ชุดเล่าเรื่อง", "12 พาเลตต์สี", "18 ท่าเข้า • 12 ทรานซิชัน"],
      output: "Multi-Scene Render ลง Timeline",
      visual: `
        <div class="mock-tracks">
          <div class="mt-row"><span class="mt-lbl caption-4 mono">SCENE</span><div class="mt-clips"><span class="mt-clip mt-cyan caption-4">01 พาดหัวเปิด</span><span class="mt-clip caption-4">02 ตัวเลข KPI</span><span class="mt-clip mt-pink caption-4">03 เปรียบเทียบ VS</span><span class="mt-clip mt-green caption-4">04 ปิดแบรนด์</span></div></div>
          <div class="caption-5 muted">เชื่อม 4 ถึง 6 ซีนอัตโนมัติพร้อมทรานซิชันและโทนสีเดียวกันทั้งชุด</div>
        </div>
      `
    },
    {
      id: "kinetic",
      num: "07",
      cat: "fx",
      icon: "kinetic",
      title: "คิเนติกคลิป",
      sub: "Kinetic FX & Zoom",
      badge: "Stackable Keyframes",
      summary: "ใส่ท่าเข้า ท่าลูป และท่าออกให้คลิป มีม หรือ PNG พร้อมโหมด Smart Auto Zoom",
      points: [
        "ผสมการเคลื่อนไหวได้ 3 ชั้นอิสระ (Entrance + Loop Idle + Exit) พร้อม 8 คอมโบสำเร็จรูป",
        "ใช้งานได้กับทุกเลเยอร์บนไทม์ไลน์ ทั้งฟุตเทจวิดีโอ มีม โลโก้ ภาพ PNG และ B Roll",
        "มีโหมด Smart Auto Zoom สลับซูมเข้าออกตามจุดโฟกัสที่ลากเลือกได้เอง"
      ],
      tags: ["8 คอมโบสำเร็จรูป", "ผสม 3 ชั้นท่าเคลื่อนไหว", "Smart Auto Zoom"],
      output: "Motion Keyframes + Auto SFX",
      visual: `
        <div class="mock-tracks">
          <div class="mt-row"><span class="mt-lbl caption-4 mono">IN</span><div class="mt-clips"><span class="mt-clip mt-cyan caption-4">Pop Up / Slam Drop / Zoom Punch</span></div></div>
          <div class="mt-row"><span class="mt-lbl caption-4 mono">LOOP</span><div class="mt-clips"><span class="mt-clip mt-pink caption-4">Float 3D + Breathing + Handheld</span></div></div>
          <div class="mt-row"><span class="mt-lbl caption-4 mono">OUT</span><div class="mt-clips"><span class="mt-clip mt-green caption-4">Fade Out / Pop Out / Zoom Out</span></div></div>
        </div>
      `
    },
    {
      id: "camera",
      num: "08",
      cat: "fx",
      icon: "focus",
      title: "Camera Focus",
      sub: "Smooth Push & Whip",
      badge: "Commercial Reel Engine",
      summary: "คุมมุมกล้องสไตล์โฆษณา Smooth Push, Whip Pan และ 3D Tilt พร้อม Rack Focus เบลอเข้าออก",
      points: [
        "สร้างการพุ่งกล้องและปัดกล้องแบบนุ่มนวลด้วย Cubic Bezier ที่ตรงกับพรีวิว 1:1",
        "เปิด Rack Focus เบลอเข้าและเบลอออกอัตโนมัติ พร้อมปรับ Shutter Angle 180 องศา",
        "สั่งลงบน Adjustment Layer และคำนวณ Auto Clamp Edges ป้องกันขอบดำหลุดเฟรม"
      ],
      tags: ["Smooth Push & Whip Pan", "Rack Focus Blur", "Adjustment Layer + Auto Clamp"],
      output: "Keyframe บน Clip หรือ Adj Layer",
      visual: `
        <div class="mock-grid-2">
          <div class="mock-card">
            <span class="caption-4 cyan mono">CAMERA MOTION</span>
            <strong class="title-3">Smooth Push 138%</strong>
            <span class="caption-5 muted">In • Hold • Out • Shutter 180°</span>
          </div>
          <div class="mock-card">
            <span class="caption-4 pink mono">OPTICAL FOCUS</span>
            <strong class="title-3">Rack Focus Blur</strong>
            <span class="caption-5 muted">Auto Clamp ป้องกันขอบดำหลุดจอ</span>
          </div>
        </div>
      `
    },
    {
      id: "vfx",
      num: "09",
      cat: "fx",
      icon: "wand",
      title: "เอฟเฟกต์วิดีโอ",
      sub: "54 Video FX",
      badge: "3-Channel Hybrid FX",
      summary: "54 เอฟเฟกต์วิดีโอคลิกเดียวและซ้อนทับได้ ปรับสี ความฟุ้ง และลากตำแหน่ง X/Y ทุกตัว",
      points: [
        "รวม 54 เอฟเฟกต์ครบ 9 หมวด ทั้งรีแอคชัน มีม สายฮา แอคชัน ดราม่า ปาร์ตี้บีท และเปลี่ยนฉาก",
        "ทำงานแบบ 3 Channel Hybrid ผสาน Keyframes + Native Premiere FX + Alpha Overlay",
        "ปรับสีได้ 10 เฉด ปรับ Feather ความฟุ้ง และลากจุดแสดงผล X/Y ได้อิสระทุกเอฟเฟกต์"
      ],
      tags: ["54 Video FX Presets", "ปรับสีและ Feather ได้", "ลากตำแหน่ง X/Y อิสระ"],
      output: "Native FX + Alpha Overlay + SFX",
      visual: `
        <div class="mock-grid-2">
          <div class="mock-card"><span class="caption-4 cyan">ACTION & IMPACT</span><span class="body-4">ซูมกระแทก • สั่นจอ • กลิตช์ RGB</span></div>
          <div class="mock-card"><span class="caption-4 pink">COMEDY & MEME</span><span class="body-4">ซูมจี้หน้า • ปิดทีวีเก่า • แฟลชชัตเตอร์</span></div>
          <div class="mock-card"><span class="caption-4 green">PARTY & BEAT</span><span class="body-4">เขย่าตามบีท • แสงเลเซอร์ • ไฟดิสโก้</span></div>
          <div class="mock-card"><span class="caption-4 muted">DRAMA & TRANSITION</span><span class="body-4">แถบหนังโรง • ม่านวงกลม • กะพริบตา</span></div>
        </div>
      `
    },
    {
      id: "curve",
      num: "10",
      cat: "fx",
      icon: "curve",
      title: "กราฟคีย์เฟรม",
      sub: "Curve Lab",
      badge: "16 Easing Curves",
      summary: "ห้องแล็บปรับความลื่นคีย์เฟรม 16 กราฟคณิตศาสตร์ พร้อมลากแขน Cubic Bezier เอง",
      points: [
        "มี 16 กราฟยอดฮิต เช่น Expo Out, Speed Ramp, Overshoot, Anticipate, Spring และ Bounce",
        "ใช้ปรับความลื่นให้คีย์เฟรมที่มีอยู่แล้วบนคลิปได้ครบทั้ง Position, Scale, Rotation และ Opacity",
        "หรือเลือก 6 ท่า Quick Motion เพื่อสร้างคีย์เฟรม 2 จุดพร้อมกราฟจาก Playhead ในคลิกเดียว"
      ],
      tags: ["16 Easing Curves", "ลาก Custom Bezier", "6 Quick Motions"],
      output: "Eased Keyframes บน Premiere Pro",
      visual: `
        <div class="mock-center" style="padding:16px;">
          <svg class="mock-curve-svg" viewBox="0 0 320 112" fill="none" aria-hidden="true">
            <line x1="20" y1="92" x2="300" y2="92" stroke="rgba(148,200,240,0.2)" stroke-width="1"/>
            <line x1="20" y1="20" x2="20" y2="92" stroke="rgba(148,200,240,0.2)" stroke-width="1"/>
            <line x1="20" y1="92" x2="115" y2="12" stroke="rgba(244,114,182,0.55)" stroke-width="1.2" stroke-dasharray="4 4"/>
            <line x1="300" y1="24" x2="205" y2="24" stroke="rgba(92,225,230,0.55)" stroke-width="1.2" stroke-dasharray="4 4"/>
            <path d="M20 92 C115 12, 205 24, 300 24" stroke="#5CE1E6" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="115" cy="12" r="5" fill="#F472B6"/>
            <circle cx="205" cy="24" r="5" fill="#5CE1E6"/>
          </svg>
          <div class="caption-5 muted mono">Overshoot • cubic-bezier(0.34, 1.56, 0.64, 1.00)</div>
        </div>
      `
    },
    {
      id: "reframe",
      num: "11",
      cat: "media",
      icon: "phone",
      title: "จัดเฟรม 9:16",
      sub: "Smart Reframe",
      badge: "4 Pro Vertical Modes",
      summary: "แปลงฟุตเทจแนวนอน 16:9 เป็นแนวตั้ง 9:16 แม่นยำระดับพิกเซลทั้ง 1080p และ 4K",
      points: [
        "รองรับ 4 โหมดโปร: Fill เต็มจอ, พื้นหลังเบลอ, แบ่ง 2 จอ (เกมและพอดแคสต์) และ Auto Pan",
        "ลากจุดโฟกัสบนพรีวิวพร้อม Safe Zone สำหรับ TikTok, Reels และ Shorts ตรงพิกเซล 1:1",
        "ปรับขนาดอัตโนมัติตามความละเอียดจริงของคลิป รองรับทั้ง 720p, 1080p และ 4K"
      ],
      tags: ["Fill 9:16", "Blur Background", "Split 2-Screen", "Auto Pan"],
      output: "พิกัด Motion + Keyframe 9:16",
      visual: `
        <div class="mock-grid-2">
          <div class="mock-card"><span class="caption-4 cyan mono">MODE 01 & 02</span><strong class="body-4">Fill 9:16 & Blur BG</strong><span class="caption-5 muted">ลากจุดโฟกัสพร้อม Safe Zone</span></div>
          <div class="mock-card"><span class="caption-4 pink mono">MODE 03 & 04</span><strong class="body-4">Split 2 จอ & Auto Pan</strong><span class="caption-5 muted">เหมาะกับคลิปเกมและพอดแคสต์</span></div>
        </div>
      `
    },
    {
      id: "media",
      num: "12",
      cat: "media",
      icon: "waveform",
      title: "คลังสื่อ/โหลด",
      sub: "Sound FX & Vault",
      badge: "Direct to Timeline",
      summary: "โหลดคลิป YouTube, Facebook, IG, TikTok ลงไทม์ไลน์ พร้อมคลัง SFX 12 เสียงและวางภาพไว",
      points: [
        "วางลิงก์คลิปจาก YouTube, Facebook, Instagram หรือ TikTok เพื่อโหลดไฟล์ HD พร้อมเสียงลงไทม์ไลน์",
        "รวมคลัง Sound FX ยอดฮิตในตัว 12 เสียง (Whoosh, Pop, Boom, Glitch, Riser, Shutter)",
        "ค้นหามีมและ GIF รวมถึงกดวางภาพจาก Clipboard ลง Track V2 ในคลิกเดียว"
      ],
      tags: ["YouTube / FB / IG / TikTok", "12 Built-in SFX", "Clipboard Quick Paste"],
      output: "Import วิดีโอ เสียง และภาพลง Track",
      visual: `
        <div class="mock-tracks">
          <div class="mt-row"><span class="mt-lbl caption-4 mono">URL</span><div class="mt-clips"><span class="mt-clip mt-cyan caption-4 mono">youtube.com / fb / ig / tiktok → Timeline</span></div></div>
          <div class="mt-row"><span class="mt-lbl caption-4 mono">SFX</span><div class="mt-clips"><span class="mt-clip mt-green caption-4">Whoosh Fast</span><span class="mt-clip mt-green caption-4">Viral Pop</span><span class="mt-clip mt-green caption-4">Deep Bass Boom</span></div></div>
        </div>
      `
    },
    {
      id: "roto",
      num: "13",
      cat: "media",
      icon: "roto",
      title: "Roto/Track",
      sub: "Cutout & Tracking",
      badge: "Local AI • No Green Screen",
      summary: "ลบพื้นหลังวิดีโอด้วย AI ออฟไลน์ไม่ต้องใช้ฉากเขียว พร้อมแทร็กวัตถุทำ Text Behind Subject",
      points: [
        "แยกตัวบุคคลออกจากฉากหลังอัตโนมัติบนเครื่องของคุณเอง โดยไม่ต้องอัปโหลดไฟล์ใหญ่ขึ้นคลาวด์",
        "ทำเอฟเฟกต์ Text Behind Subject วางข้อความและกราฟิกซ้อนด้านหลังคนพูดได้เนียนตา",
        "แทร็กตำแหน่งวัตถุเคลื่อนไหวเพื่อผูก Callout หรือสติกเกอร์ติดไปกับวัตถุในเฟรม"
      ],
      tags: ["AI Background Cutout", "Object Tracking", "ประมวลผลออฟไลน์"],
      output: "Alpha Matte & Track Keyframes",
      visual: `
        <div class="mock-grid-2">
          <div class="mock-card"><span class="caption-4 cyan mono">AI CUTOUT</span><strong class="body-4">Text Behind Subject</strong><span class="caption-5 muted">ตัดคนออกจากฉากหลังโดยไม่ใช้ฉากเขียว</span></div>
          <div class="mock-card"><span class="caption-4 pink mono">OBJECT TRACK</span><strong class="body-4">Callout ติดวัตถุ</strong><span class="caption-5 muted">คำนวณพิกัดแทร็กส่งตรงลงไทม์ไลน์</span></div>
        </div>
      `
    },
    {
      id: "director",
      num: "14",
      cat: "cut",
      icon: "spark",
      title: "AI ตัดต่อ",
      sub: "AI Smart Director",
      badge: "Auto B-Roll & SFX Plan",
      summary: "ผู้กำกับ AI วิเคราะห์สคริปต์แล้ววางแผนจังหวะ B Roll ข้อความ และ Sound FX ลงไทม์ไลน์",
      points: [
        "อ่านโครงสร้างบทพูดเพื่อระบุจังหวะ Hook, จุดเน้นสำคัญ และช่วงที่ควรสลับภาพ B Roll",
        "วางแผนตำแหน่งกราฟิก Callout พาดหัว และ Sound FX ประกอบให้สัมพันธ์กับอารมณ์คลิป",
        "ลดเวลางาน Rough Cut ให้เหลือเพียงขั้นตอนปรับแต่งรายละเอียดตามสไตล์ของคุณ"
      ],
      tags: ["Script Analysis", "Auto B-Roll Plan", "Auto SFX Timing"],
      output: "Multi-Track Plan บน Timeline",
      visual: `
        <div class="mock-tracks">
          <div class="mt-row"><span class="mt-lbl caption-4 mono">V3 GFX</span><div class="mt-clips"><span class="mt-clip mt-pink caption-4">Hook Title</span><span class="mt-clip caption-4">Stat Callout</span></div></div>
          <div class="mt-row"><span class="mt-lbl caption-4 mono">V2 B-R</span><div class="mt-clips"><span class="mt-clip caption-4">B-Roll: Workspace</span><span class="mt-clip caption-4">B-Roll: Timeline</span></div></div>
          <div class="mt-row"><span class="mt-lbl caption-4 mono">V1 CAM</span><div class="mt-clips"><span class="mt-clip mt-cyan caption-4">Main Footage (Auto Cut ชนแล้ว)</span></div></div>
          <div class="mt-row"><span class="mt-lbl caption-4 mono">A2 SFX</span><div class="mt-clips"><span class="mt-clip mt-green caption-4">Whoosh</span><span class="mt-clip mt-green caption-4">Pop</span><span class="mt-clip mt-green caption-4">Boom</span></div></div>
        </div>
      `
    }
  ];

  // ---------------- 14-Function Explorer Rendering ----------------
  function renderFunctionRail() {
    const rail = document.getElementById("tool-index");
    if (!rail) return;

    const visible = activeCategory === "all"
      ? FUNCTIONS
      : FUNCTIONS.filter((f) => f.cat === activeCategory);

    if (!visible.some((f) => f.id === activeToolId) && visible.length) {
      activeToolId = visible[0].id;
    }

    rail.innerHTML = visible.map((f) => {
      const isActive = f.id === activeToolId;
      return `
        <button type="button" class="fn-item ${isActive ? "active" : ""}" data-tool="${f.id}" role="tab" aria-selected="${isActive}">
          <span class="fn-icon-box" aria-hidden="true">${ICONS[f.icon] || ICONS.spark}</span>
          <span class="fn-copy">
            <span class="fn-head-row">
              <strong class="fn-title title-3">${f.title}</strong>
              <span class="fn-sub caption-4 mono">${f.num} • ${f.sub}</span>
            </span>
            <span class="fn-summary body-6">${f.summary}</span>
          </span>
        </button>
      `;
    }).join("");

    rail.querySelectorAll(".fn-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeToolId = btn.getAttribute("data-tool");
        renderFunctionRail();
        renderToolStage(activeToolId);
      });
    });
  }

  function renderStageWave() {
    const wrap = document.getElementById("stage-wave");
    const status = document.getElementById("stage-wave-status");
    const btn = document.getElementById("stage-wave-btn");
    if (!wrap) return;

    wrap.innerHTML = WAVE.map((h, i) => {
      const isSilent = SILENT.has(i);
      const style = heroTrimmed && isSilent
        ? `height:${h}%;opacity:0.12;transform:scaleY(0.18);`
        : `height:${h}%;`;
      return `<div class="hw-bar ${isSilent ? "silent" : ""}" style="${style}"></div>`;
    }).join("");

    if (status) {
      status.textContent = heroTrimmed
        ? "ตัดชนแล้ว • ประหยัดเวลาไป 42% (เก็บต้นฉบับไว้ 100%)"
        : "พบช่วงเงียบ 8 จุด • กดปุ่มเพื่อลองตัดชน";
    }
    if (btn) btn.textContent = heroTrimmed ? "คืนค่าคลื่นเสียง" : "ลองกด Cut ชน";
  }

  function renderToolStage(id) {
    const stage = document.getElementById("tool-stage");
    const fn = FUNCTIONS.find((f) => f.id === id) || FUNCTIONS[0];
    if (!stage || !fn) return;

    stage.classList.remove("stage-swap");
    void stage.offsetWidth;
    stage.innerHTML = `
      <div>
        <div class="stage-top">
          <span class="section-kicker mono cyan">FUNCTION ${fn.num} • ${fn.sub.toUpperCase()}</span>
          <span class="pill pill-pink">${fn.badge}</span>
        </div>
        <h3 class="heading-5" style="margin-top:6px;">${fn.title} — ${fn.sub}</h3>
      </div>
      <div class="stage-visual">${fn.visual}</div>
      <ul class="stage-points body-6">
        ${fn.points.map((pt) => `<li>${pt}</li>`).join("")}
      </ul>
      <div class="stage-tags">
        ${fn.tags.map((t) => `<span class="stage-tag">${t}</span>`).join("")}
      </div>
      <div class="stage-output">
        <span class="muted">ผลลัพธ์บนไทม์ไลน์</span>
        <strong class="cyan mono">${fn.output}</strong>
      </div>
    `;
    stage.classList.add("stage-swap");

    if (fn.id === "silence") {
      renderStageWave();
      const waveBtn = document.getElementById("stage-wave-btn");
      if (waveBtn) {
        waveBtn.addEventListener("click", () => {
          heroTrimmed = !heroTrimmed;
          renderStageWave();
        });
      }
    }
  }

  // ---------------- Mandatory Word-by-Word Scroll Tagline Reveal (B11) ----------------
  function initTaglineReveal() {
    const container = document.getElementById("tagline-reveal");
    if (!container) return;
    const words = Array.from(container.querySelectorAll(".reveal-word"));
    if (!words.length) return;

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.classList.add("lit"));
      return;
    }

    let ticking = false;
    function updateWords() {
      ticking = false;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.86;
      const end = vh * 0.28;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, start - end)));
      const litCount = Math.round(progress * words.length);
      words.forEach((w, idx) => {
        w.classList.toggle("lit", idx < litCount);
      });
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateWords);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateWords();
  }

  // ---------------- Scroll Reveals & Active Nav (IntersectionObserver) ----------------
  function initScrollReveal() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length || !("IntersectionObserver" in window)) return;

    targets.forEach((el, idx) => {
      el.classList.add("reveal-ready");
      el.style.transitionDelay = ((idx % 4) * 60) + "ms";
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    targets.forEach((el) => io.observe(el));
  }

  function initActiveNav() {
    const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
    if (!navLinks.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("data-section") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    navLinks.forEach((a) => {
      const sec = document.getElementById(a.getAttribute("data-section"));
      if (sec) io.observe(sec);
    });
  }

  // ---------------- Config Hydration & Language ----------------
  function formatTHB(n) {
    return Number(n || 0).toLocaleString("th-TH");
  }

  function hydrateConfig() {
    if (!cfg) return;
    document.querySelectorAll('[data-bind="brandName"]').forEach((el) => (el.textContent = cfg.brandName));

    const lineTargets = ["faq-line-link", "footer-line-link", "floating-line-btn", "send-line-order-btn", "checkout-line-btn"];
    if (cfg.contact.lineUrl) {
      lineTargets.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = cfg.contact.lineUrl;
      });
    }

    const emailLink = document.getElementById("footer-email-link");
    if (emailLink && cfg.contact.email) {
      emailLink.href = "mailto:" + cfg.contact.email;
      emailLink.textContent = cfg.contact.email;
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    Object.keys(cfg.plans).forEach((key) => {
      const p = cfg.plans[key];
      const setF = (field, val) => {
        const el = document.querySelector(`[data-plan-field="${key}.${field}"]`);
        if (el && val !== null && val !== undefined) el.textContent = val;
      };
      setF("name", currentLang === "en" ? p.nameEn : p.nameTh);
      setF("tag", currentLang === "en" ? p.tagEn : p.tagTh);
      setF("price", formatTHB(p.price));
      if (p.originalPrice) setF("originalPrice", "฿" + formatTHB(p.originalPrice));
      setF("period", currentLang === "en" ? p.periodEn : p.periodTh);
      setF("billingNote", currentLang === "en" ? p.billingNoteEn : p.billingNoteTh);
    });

    document.querySelectorAll("[data-switch-plan]").forEach((btn) => {
      const id = btn.getAttribute("data-switch-plan");
      const p = cfg.plans[id];
      if (!p) return;
      if (p.isTrial) {
        btn.textContent = "ทดลองฟรี 3 วัน";
      } else {
        const lbl = id === "monthly" ? "รายเดือน" : id === "yearly" ? "รายปี" : "ซื้อขาด";
        btn.textContent = `${lbl} ฿${formatTHB(p.price)}`;
      }
    });

    const bankName = document.getElementById("co-bank-name");
    const accNum = document.getElementById("co-acc-number");
    const accName = document.getElementById("co-acc-name");
    if (bankName) bankName.textContent = cfg.payment.bankName;
    if (accNum) accNum.textContent = cfg.payment.accountNumber;
    if (accName) accName.textContent = cfg.payment.accountName;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.th;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });
    const th = document.querySelector(".lang-th");
    const en = document.querySelector(".lang-en");
    if (th && en) {
      th.classList.toggle("active", lang === "th");
      en.classList.toggle("active", lang === "en");
    }
    hydrateConfig();
  }

  // ---------------- Toast ----------------
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // ---------------- Checkout & Free Trial Modal ----------------
  function clearFormErrors() {
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
    document.querySelectorAll(".input-invalid").forEach((el) => el.classList.remove("input-invalid"));
  }

  function setFieldError(inputId, errId, msg) {
    const inp = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (inp) inp.classList.add("input-invalid");
    if (err) err.textContent = msg;
  }

  function updateCheckoutPlan(planId) {
    activePlanId = cfg.plans[planId] ? planId : "yearly";
    const plan = cfg.plans[activePlanId];
    const isTrial = Boolean(plan.isTrial || plan.price === 0);

    clearFormErrors();

    document.querySelectorAll("[data-switch-plan]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-switch-plan") === activePlanId);
    });

    document.getElementById("co-plan-name").textContent = plan.nameTh;
    document.getElementById("co-plan-sub").textContent = plan.billingNoteTh;
    document.getElementById("co-plan-price").textContent = isTrial ? "ฟรี 3 วัน" : "฿" + formatTHB(plan.price);

    const trialPanel = document.getElementById("co-trial-panel");
    const payPanel = document.getElementById("co-payment-panel");
    const timeField = document.getElementById("transfer-time-field");
    const slipField = document.getElementById("slip-field");
    const contactGrid = document.getElementById("contact-time-grid");
    const timeInput = document.getElementById("transfer-time");
    const slipInput = document.getElementById("slip-input");
    const labelEl = document.getElementById("checkout-label");
    const titleEl = document.getElementById("checkout-title");
    const submitBtn = document.getElementById("checkout-submit-btn");
    const hintEl = document.getElementById("checkout-form-hint");

    if (trialPanel) trialPanel.classList.toggle("hidden", !isTrial);
    if (payPanel) payPanel.classList.toggle("hidden", isTrial);
    if (timeField) timeField.classList.toggle("hidden", isTrial);
    if (slipField) slipField.classList.toggle("hidden", isTrial);
    if (contactGrid) contactGrid.classList.toggle("single-col", isTrial);
    if (timeInput) timeInput.required = !isTrial;
    if (slipInput) slipInput.required = !isTrial;

    if (labelEl) labelEl.textContent = isTrial ? "3 DAY FREE TRIAL" : "PROMPTPAY CHECKOUT";
    if (titleEl) titleEl.textContent = isTrial ? "ลงทะเบียนทดลองใช้งานฟรี 3 วัน" : "ชำระเงินและแจ้งรับ License Key";
    if (submitBtn) {
      submitBtn.textContent = isTrial
        ? "ขอรับสิทธิ์ทดลองใช้งานฟรี 3 วัน"
        : "ยืนยันการชำระเงินและรับ License Key";
    }
    if (hintEl) {
      hintEl.textContent = isTrial
        ? "ไม่ต้องโอนเงิน • ระบบจะส่งลิงก์ดาวน์โหลดและ Trial Key ไปที่อีเมลจริงของคุณเท่านั้น (จำกัด 1 สิทธิ์ต่อ 1 อีเมล)"
        : "ทีมงานตรวจสอบยอดและจัดส่งไฟล์ติดตั้ง + License Key ทางอีเมล / LINE ภายใน 5 ถึง 15 นาที (09:00–23:00 น.)";
    }

    if (isTrial) return;

    document.getElementById("co-qr-amount").textContent = "฿" + formatTHB(plan.price) + ".00";

    const qrImg = document.getElementById("co-qr-img");
    const qrFallback = document.getElementById("co-qr-fallback");
    const ppNum = document.getElementById("co-pp-fallback-num");
    const ppAmt = document.getElementById("co-pp-fallback-amt");

    if (ppNum) ppNum.textContent = cfg.payment.promptPayId || cfg.payment.accountNumber;
    if (ppAmt) ppAmt.textContent = "฿" + formatTHB(plan.price);

    qrImg.classList.remove("hidden");
    qrFallback.classList.add("hidden");
    qrImg.onerror = function () {
      qrImg.classList.add("hidden");
      qrFallback.classList.remove("hidden");
    };

    if (cfg.payment.customQrImage) {
      qrImg.src = cfg.payment.customQrImage;
    } else if (window.PromptPayQR) {
      qrImg.src = window.PromptPayQR.getQrImageUrl(cfg.payment.promptPayId, plan.price, 240);
    }
  }

  function openCheckout(planId) {
    const modal = document.getElementById("checkout-modal");
    document.getElementById("checkout-form-view").classList.remove("hidden");
    document.getElementById("checkout-success-view").classList.add("hidden");

    const timeInput = document.getElementById("transfer-time");
    if (timeInput && !timeInput.value) {
      const now = new Date();
      timeInput.value = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    }

    updateCheckoutPlan(planId || "trial");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCheckout() {
    const modal = document.getElementById("checkout-modal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // ---------------- Legal Modal ----------------
  const supportEmail = (cfg && cfg.contact && cfg.contact.email) || "thebegitice@gmail.com";
  const supportLineUrl = (cfg && cfg.contact && cfg.contact.lineUrl) || "https://lin.ee/zSPt6qt";
  const contactFooterHtml = `<p><strong>ช่องทางติดต่อฝ่ายสนับสนุน:</strong> <a href="${supportLineUrl}" target="_blank" rel="noopener" style="color:var(--green);text-decoration:underline;">LINE OA (@480ocnlh)</a> หรืออีเมล <a href="mailto:${supportEmail}" style="color:var(--cyan);text-decoration:underline;">${supportEmail}</a></p>`;

  const LEGAL_DOCS = {
    privacy: {
      kicker: "PRIVACY POLICY",
      title: "นโยบายความเป็นส่วนตัว",
      body: `<p>ICE CUT PRO จัดเก็บเฉพาะข้อมูลที่จำเป็นสำหรับการจัดส่งไฟล์ติดตั้งและ License Key ได้แก่ ชื่อ อีเมล และช่องทางติดต่อทาง LINE หรือเบอร์โทรศัพท์</p><p>ข้อมูลสลิปการโอนเงินใช้เพื่อตรวจสอบความถูกต้องของคำสั่งซื้อเท่านั้น และไม่มีการนำไปเปิดเผยหรือจำหน่ายแก่บุคคลภายนอก</p><p>หากต้องการแก้ไขหรือลบข้อมูลติดต่อ สามารถแจ้งทีมงานได้ตลอดเวลา</p>${contactFooterHtml}`
    },
    terms: {
      kicker: "TERMS OF SERVICE",
      title: "เงื่อนไขการใช้งานปลั๊กอิน",
      body: `<p>สิทธิ์การใช้งาน (License Key) ครอบคลุมจำนวนเครื่องตามแพ็กเกจที่เลือกใช้งาน (1 เครื่องสำหรับทดลองฟรี รายเดือน และรายปี หรือ 2 เครื่องสำหรับซื้อขาด Early Pig Lifetime) และสามารถกดย้ายเครื่อง (Deactivate) จากในปลั๊กอินได้</p><p>แพ็กเกจทดลองใช้งานฟรี 3 วันเปิดให้ใช้งานครบทั้ง 14 เครื่องมือโดยไม่มีการต่ออายุหรือตัดเงินอัตโนมัติเมื่อครบกำหนด</p><p>รองรับระบบปฏิบัติการ Windows 10 และ Windows 11 (64-bit) ร่วมกับ Adobe Premiere Pro 2020 ขึ้นไป (macOS กำลังพัฒนา)</p><p>ผู้ใช้งานเป็นผู้รับผิดชอบสิทธิ์และลิขสิทธิ์ของไฟล์วิดีโอ ภาพ เสียง และสื่อใดๆ ที่นำเข้าใช้งานผ่านเครื่องมือคลังสื่อและ URL Importer ด้วยตนเอง</p><p>ICE CUT PRO เป็นปลั๊กอินอิสระที่พัฒนาขึ้นเพื่อทำงานร่วมกับ Adobe Premiere Pro ไม่มีส่วนเกี่ยวข้อง เป็นพันธมิตร หรือได้รับการรับรองจาก Adobe Inc.</p>${contactFooterHtml}`
    },
    refund: {
      kicker: "REFUND POLICY",
      title: "นโยบายการคืนเงิน",
      body: `<p>เนื่องจาก ICE CUT PRO เป็นสินค้าดิจิทัล (Digital Software License) และเปิดให้<strong>ทดลองใช้งานฟรีครบทั้ง 14 เครื่องมือเป็นเวลา 3 วันเต็ม</strong>ก่อนตัดสินใจซื้อ ทางเราจึงขอสงวนสิทธิ์ไม่คืนเงินหลังจากที่ได้ออกและส่งมอบ License Key ให้ผู้ซื้อแล้ว</p><p>หากพบปัญหาการติดตั้งหรือการใช้งานบนเครื่อง Windows 10/11 กับ Adobe Premiere Pro 2020 ขึ้นไป ทีมงานพร้อมรีโมตช่วยแก้ไขและดูแลจนสามารถใช้งานได้จริง หากไม่สามารถแก้ไขให้ใช้งานได้ภายใน 7 วันหลังการซื้อ ทางเรายินดีคืนเงินเต็มจำนวนครับ</p>${contactFooterHtml}`
    }
  };

  function openLegal(type) {
    const doc = LEGAL_DOCS[type];
    const modal = document.getElementById("legal-modal");
    if (!doc || !modal) return;
    document.getElementById("legal-kicker").textContent = doc.kicker;
    document.getElementById("legal-title").textContent = doc.title;
    document.getElementById("legal-body").innerHTML = doc.body;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLegal() {
    const modal = document.getElementById("legal-modal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // ---------------- Customer Reviews (Live API + XSS-Safe DOM Rendering) ----------------
  let selectedReviewRating = 5;
  let cachedReviews = [];

  const PLAN_TAG_LABELS = {
    trial: "Trial 3 วัน",
    monthly: "รายเดือน",
    yearly: "รายปี",
    lifetime: "Early Pig Lifetime"
  };

  function formatThaiDate(isoStr) {
    if (!isoStr) return "";
    try {
      const d = new Date(isoStr);
      if (Number.isNaN(d.getTime())) return "";
      return new Intl.DateTimeFormat("th-TH", {
        year: "numeric",
        month: "short",
        day: "numeric"
      }).format(d);
    } catch (_) {
      return String(isoStr).slice(0, 10);
    }
  }

  function renderStarSpans(container, rating) {
    if (!container) return;
    container.textContent = "";
    const filled = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    for (let i = 1; i <= 5; i++) {
      const sp = document.createElement("span");
      sp.textContent = "★";
      if (i > filled) sp.className = "star-dim";
      container.appendChild(sp);
    }
  }

  function renderReviewsSummary(avgRating, totalCount, distribution) {
    const avgEl = document.getElementById("reviews-avg");
    const starsEl = document.getElementById("reviews-avg-stars");
    const totalEl = document.getElementById("reviews-total");
    const barsEl = document.getElementById("reviews-bars");

    if (avgEl) avgEl.textContent = totalCount > 0 ? Number(avgRating || 0).toFixed(1) : "0.0";
    renderStarSpans(starsEl, totalCount > 0 ? avgRating : 0);
    if (totalEl) {
      totalEl.textContent = totalCount > 0 ? `จาก ${totalCount} รีวิวผู้ใช้งาน` : "ยังไม่มีรีวิว";
    }
    if (barsEl) {
      for (let star = 5; star >= 1; star--) {
        const row = barsEl.querySelector(`.rbar-row[data-star="${star}"]`);
        if (!row) continue;
        const count = Number((distribution && distribution[star]) || 0);
        const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
        const fill = row.querySelector(".rbar-fill");
        const cnt = row.querySelector(".rbar-cnt");
        if (fill) fill.style.width = pct + "%";
        if (cnt) cnt.textContent = String(count);
      }
    }
  }

  function buildReviewCardElement(rv) {
    const card = document.createElement("article");
    card.className = "review-card";

    // Top row: stars + verified/plan badges
    const top = document.createElement("div");
    top.className = "review-card__top";

    const stars = document.createElement("div");
    stars.className = "review-card__stars";
    stars.setAttribute("aria-label", `${rv.rating || 0} จาก 5 ดาว`);
    renderStarSpans(stars, rv.rating);
    top.appendChild(stars);

    const badges = document.createElement("div");
    badges.className = "review-card__badges";
    if (rv.is_verified) {
      const vb = document.createElement("span");
      vb.className = "review-verified-badge";
      vb.textContent = "✓ ยืนยันผู้ใช้งานจริง";
      badges.appendChild(vb);
    }
    if (rv.plan_tag && PLAN_TAG_LABELS[rv.plan_tag]) {
      const pb = document.createElement("span");
      pb.className = "review-plan-badge";
      pb.textContent = PLAN_TAG_LABELS[rv.plan_tag];
      badges.appendChild(pb);
    }
    top.appendChild(badges);
    card.appendChild(top);

    // Comment body (strictly textContent for XSS safety)
    const comment = document.createElement("p");
    comment.className = "review-card__comment";
    comment.textContent = rv.comment || "";
    card.appendChild(comment);

    // Footer: author + date
    const foot = document.createElement("div");
    foot.className = "review-card__foot";

    const author = document.createElement("div");
    author.className = "review-card__author";

    const name = document.createElement("strong");
    name.className = "review-card__name";
    name.textContent = rv.display_name || "ผู้ใช้งาน";
    author.appendChild(name);

    if (rv.role_or_channel) {
      const role = document.createElement("span");
      role.className = "review-card__role";
      role.textContent = rv.role_or_channel;
      author.appendChild(role);
    }

    const dateEl = document.createElement("span");
    dateEl.className = "review-card__date";
    dateEl.textContent = formatThaiDate(rv.created_at);

    foot.appendChild(author);
    foot.appendChild(dateEl);
    card.appendChild(foot);

    return card;
  }

  function renderReviewsList(list) {
    const loadingEl = document.getElementById("reviews-loading");
    const emptyEl = document.getElementById("reviews-empty");
    const gridEl = document.getElementById("reviews-grid");
    if (!gridEl) return;

    const safeList = Array.isArray(list) ? list : [];
    const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let sum = 0;
    safeList.forEach((rv) => {
      const s = Math.max(1, Math.min(5, Math.round(Number(rv.rating) || 5)));
      dist[s] = (dist[s] || 0) + 1;
      sum += s;
    });
    const total = safeList.length;
    const avg = total > 0 ? Math.round((sum / total) * 10) / 10 : 0;

    renderReviewsSummary(avg, total, dist);
    if (loadingEl) loadingEl.classList.add("hidden");

    if (total === 0) {
      gridEl.textContent = "";
      gridEl.classList.add("hidden");
      if (emptyEl) emptyEl.classList.remove("hidden");
    } else {
      if (emptyEl) emptyEl.classList.add("hidden");
      gridEl.textContent = "";
      const frag = document.createDocumentFragment();
      safeList.forEach((rv) => frag.appendChild(buildReviewCardElement(rv)));
      gridEl.appendChild(frag);
      gridEl.classList.remove("hidden");
    }
  }

  async function loadReviews() {
    const gridEl = document.getElementById("reviews-grid");
    const apiUrl = cfg && cfg.contact && cfg.contact.reviewsApiUrl;
    if (!gridEl || !apiUrl) {
      renderReviewsList([]);
      return;
    }

    try {
      const sep = apiUrl.includes("?") ? "&" : "?";
      const res = await fetch(apiUrl + sep + "t=" + Date.now(), {
        method: "GET",
        cache: "no-store",
        headers: { Accept: "application/json" }
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const serverList = Array.isArray(data.reviews) ? data.reviews : [];
      // Merge any freshly-posted local review not yet reflected by edge cache
      const seen = new Set(serverList.map((r) => r && r.id));
      const merged = [...serverList];
      cachedReviews.forEach((r) => {
        if (r && r.id && !seen.has(r.id)) merged.unshift(r);
      });
      cachedReviews = merged;
      renderReviewsList(cachedReviews);
    } catch (_) {
      renderReviewsList(cachedReviews);
    }
  }

  function updateStarPickerUI(hoverVal) {
    const picker = document.getElementById("review-star-picker");
    const label = document.getElementById("review-star-label");
    if (!picker) return;
    const displayVal = hoverVal || selectedReviewRating;
    picker.querySelectorAll(".star-btn").forEach((btn) => {
      const v = Number(btn.getAttribute("data-value"));
      btn.classList.toggle("active", !hoverVal && v <= selectedReviewRating);
      btn.classList.toggle("hover", Boolean(hoverVal) && v <= hoverVal);
    });
    if (label) label.textContent = `${displayVal} / 5 ดาว`;
  }

  function openReviewModal() {
    const modal = document.getElementById("review-modal");
    if (!modal) return;
    selectedReviewRating = 5;
    updateStarPickerUI(0);
    const form = document.getElementById("review-form");
    if (form) form.reset();
    const cnt = document.getElementById("rev-char-count");
    if (cnt) cnt.textContent = "0/500";
    ["err-rev-rating", "err-rev-name", "err-rev-comment"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    });
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeReviewModal() {
    const modal = document.getElementById("review-modal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function generateOrderId(isTrial) {
    const d = new Date();
    const ymd = d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    return `${isTrial ? "ICP-TRIAL" : "ICP"}-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  function compressSlipImage(file) {
    return new Promise((resolve) => {
      if (!file || !file.type || !file.type.startsWith("image/")) {
        resolve("");
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => resolve("");
      reader.onload = (ev) => {
        const img = new Image();
        img.onerror = () => resolve("");
        img.onload = () => {
          try {
            const maxDim = 720;
            let w = img.width;
            let h = img.height;
            if (w > maxDim || h > maxDim) {
              const ratio = Math.min(maxDim / w, maxDim / h);
              w = Math.round(w * ratio);
              h = Math.round(h * ratio);
            }
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, w, h);
            const dataUrl = canvas.toDataURL("image/jpeg", 0.72);
            resolve(dataUrl.length <= 350000 ? dataUrl : canvas.toDataURL("image/jpeg", 0.5));
          } catch (_) {
            resolve("");
          }
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function initHeroVideo() {
    const video = document.getElementById("hero-bg-video");
    if (!video) return;

    video.muted = true;
    video.loop = true;

    const markReady = () => video.classList.add("is-ready");
    video.addEventListener("canplay", markReady, { once: true });
    if (video.readyState >= 2) markReady();

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      markReady();
      return;
    }

    const safePlay = () => {
      const p = video.play();
      if (p && p.catch) p.catch(() => markReady());
    };
    safePlay();

    // iOS / iPadOS Low Power Mode fallback: start playback on first tap if paused
    document.addEventListener("touchstart", () => {
      if (video.paused) safePlay();
    }, { once: true, passive: true });

    // Failsafe: if browser ever fires ended despite loop=true, immediately rewind and play
    video.addEventListener("ended", () => {
      video.currentTime = 0;
      safePlay();
    });

    // Subtle smooth opacity breath at the loop boundary so restart feels seamless
    function smoothLoopBreath() {
      if (video.duration && Number.isFinite(video.duration) && video.duration > 1.5) {
        const nearEnd = video.duration - video.currentTime <= 0.45;
        video.classList.toggle("is-loop-dip", nearEnd);
      }
      if (video.paused && !document.hidden) {
        safePlay();
      }
      window.requestAnimationFrame(smoothLoopBreath);
    }
    window.requestAnimationFrame(smoothLoopBreath);
  }

  function initNavbarScroll() {
    const nav = document.getElementById("topbar");
    if (!nav) return;
    let ticking = false;
    function update() {
      ticking = false;
      nav.classList.toggle("is-scrolled", window.scrollY > 36);
    }
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  // ---------------- Init ----------------
  document.addEventListener("DOMContentLoaded", function () {
    hydrateConfig();
    initHeroVideo();
    initNavbarScroll();
    renderFunctionRail();
    renderToolStage(activeToolId);
    initTaglineReveal();
    initScrollReveal();
    initActiveNav();
    loadReviews();

    // Category Filter Tabs
    document.querySelectorAll("#tool-filters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = pill.getAttribute("data-cat") || "all";
        document.querySelectorAll("#tool-filters .filter-pill").forEach((p) => {
          const isAct = p === pill;
          p.classList.toggle("active", isAct);
          p.setAttribute("aria-selected", String(isAct));
        });
        renderFunctionRail();
        renderToolStage(activeToolId);
      });
    });

    // Language Switch
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => applyLanguage(currentLang === "th" ? "en" : "th"));
    }

    // Mobile Menu Sheet (Fluxora-style slide down)
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileSheet = document.getElementById("mobile-sheet");
    const openIcon = menuBtn ? menuBtn.querySelector(".burger-open") : null;
    const closeIcon = menuBtn ? menuBtn.querySelector(".burger-close") : null;
    function setMobileMenu(open) {
      if (!menuBtn || !mobileSheet) return;
      menuBtn.setAttribute("aria-expanded", String(open));
      mobileSheet.classList.toggle("hidden", !open);
      if (openIcon) openIcon.classList.toggle("hidden", open);
      if (closeIcon) closeIcon.classList.toggle("hidden", !open);
      document.body.style.overflow = open ? "hidden" : "";
    }
    if (menuBtn && mobileSheet) {
      menuBtn.addEventListener("click", () => setMobileMenu(mobileSheet.classList.contains("hidden")));
      mobileSheet.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", () => setMobileMenu(false));
      });
    }

    // Buy / Trial Triggers
    document.querySelectorAll(".buy-plan-btn").forEach((btn) => {
      btn.addEventListener("click", () => openCheckout(btn.getAttribute("data-plan-id")));
    });

    document.querySelectorAll("[data-switch-plan]").forEach((btn) => {
      btn.addEventListener("click", () => updateCheckoutPlan(btn.getAttribute("data-switch-plan")));
    });

    // Modal Closers
    const closeBtn = document.getElementById("modal-close-btn");
    const backdrop = document.getElementById("checkout-modal");
    if (closeBtn) closeBtn.addEventListener("click", closeCheckout);
    if (backdrop) backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeCheckout(); });

    const legalClose = document.getElementById("legal-close-btn");
    const legalBackdrop = document.getElementById("legal-modal");
    if (legalClose) legalClose.addEventListener("click", closeLegal);
    if (legalBackdrop) legalBackdrop.addEventListener("click", (e) => { if (e.target === legalBackdrop) closeLegal(); });

    const revClose = document.getElementById("review-close-btn");
    const revBackdrop = document.getElementById("review-modal");
    if (revClose) revClose.addEventListener("click", closeReviewModal);
    if (revBackdrop) revBackdrop.addEventListener("click", (e) => { if (e.target === revBackdrop) closeReviewModal(); });

    ["open-review-modal-btn", "empty-write-review-btn"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", openReviewModal);
    });

    const starPicker = document.getElementById("review-star-picker");
    if (starPicker) {
      starPicker.querySelectorAll(".star-btn").forEach((btn) => {
        const val = Number(btn.getAttribute("data-value"));
        btn.addEventListener("mouseenter", () => updateStarPickerUI(val));
        btn.addEventListener("click", () => {
          selectedReviewRating = val;
          updateStarPickerUI(0);
        });
      });
      starPicker.addEventListener("mouseleave", () => updateStarPickerUI(0));
    }

    const revCommentInput = document.getElementById("rev-comment");
    const revCharCount = document.getElementById("rev-char-count");
    if (revCommentInput && revCharCount) {
      revCommentInput.addEventListener("input", () => {
        revCharCount.textContent = `${revCommentInput.value.length}/500`;
        revCommentInput.classList.remove("input-invalid");
        const err = document.getElementById("err-rev-comment");
        if (err) err.textContent = "";
      });
    }

    const revNameInput = document.getElementById("rev-name");
    if (revNameInput) {
      revNameInput.addEventListener("input", () => {
        revNameInput.classList.remove("input-invalid");
        const err = document.getElementById("err-rev-name");
        if (err) err.textContent = "";
      });
    }

    const reviewForm = document.getElementById("review-form");
    if (reviewForm) {
      reviewForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        const nameVal = (document.getElementById("rev-name").value || "").trim();
        const roleVal = (document.getElementById("rev-role").value || "").trim();
        const verifyVal = (document.getElementById("rev-verify").value || "").trim();
        const commentVal = (document.getElementById("rev-comment").value || "").trim();
        const websiteVal = (document.getElementById("rev-website").value || "").trim();

        let ok = true;
        if (selectedReviewRating < 1 || selectedReviewRating > 5) {
          document.getElementById("err-rev-rating").textContent = "กรุณาเลือกคะแนน 1 ถึง 5 ดาว";
          ok = false;
        }
        if (!nameVal) {
          setFieldError("rev-name", "err-rev-name", "กรุณากรอกชื่อหรือชื่อเล่นของคุณ");
          ok = false;
        }
        if (commentVal.length < 3) {
          setFieldError("rev-comment", "err-rev-comment", "กรุณาเขียนความคิดเห็นอย่างน้อย 3 ตัวอักษร");
          ok = false;
        } else if (commentVal.length > 500) {
          setFieldError("rev-comment", "err-rev-comment", "ความคิดเห็นต้องไม่เกิน 500 ตัวอักษร");
          ok = false;
        }
        if (!ok) return;

        const apiUrl = cfg && cfg.contact && cfg.contact.reviewsApiUrl;
        if (!apiUrl) {
          showToast("ยังไม่พบการเชื่อมต่อระบบรีวิว");
          return;
        }

        const submitBtn = document.getElementById("review-submit-btn");
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "กำลังส่งรีวิว...";
        }

        try {
          const res = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              display_name: nameVal,
              role_or_channel: roleVal,
              rating: selectedReviewRating,
              comment: commentVal,
              email_or_key: verifyVal,
              website: websiteVal
            })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) {
            showToast(data.error || "ส่งรีวิวไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
            return;
          }

          closeReviewModal();
          if (data.review) {
            cachedReviews = [data.review, ...cachedReviews.filter((r) => r && r.id !== data.review.id)];
            renderReviewsList(cachedReviews);
          }
          if (data.status === "approved") {
            loadReviews();
            showToast("ขอบคุณสำหรับรีวิว ข้อความของคุณแสดงบนหน้าเว็บแล้ว");
          } else {
            showToast("ได้รับรีวิวเรียบร้อยแล้ว ระบบจะตรวจสอบและแสดงผลบนหน้าเว็บเร็วๆ นี้");
          }
        } catch (_) {
          showToast("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์รีวิวได้ กรุณาลองใหม่ภายหลัง");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "ส่งรีวิว";
          }
        }
      });
    }

    document.querySelectorAll("[data-legal]").forEach((btn) => {
      btn.addEventListener("click", () => openLegal(btn.getAttribute("data-legal")));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCheckout();
        closeLegal();
        closeReviewModal();
        setMobileMenu(false);
      }
    });

    // Copy Account Number (with reliable fallback)
    const copyAccBtn = document.getElementById("copy-acc-btn");
    if (copyAccBtn) {
      copyAccBtn.addEventListener("click", () => {
        const val = cfg.payment.accountNumber || "";
        const done = () => showToast("คัดลอกเลขที่บัญชี " + val + " แล้ว");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(done, () => {
            const ta = document.createElement("textarea");
            ta.value = val;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); done(); } catch (_) { showToast("เลขที่บัญชี " + val); }
            document.body.removeChild(ta);
          });
        } else {
          showToast("เลขที่บัญชี " + val);
        }
      });
    }

    // Slip Upload Preview + Size Check
    const slipInput = document.getElementById("slip-input");
    if (slipInput) {
      slipInput.addEventListener("change", () => {
        const file = slipInput.files && slipInput.files[0];
        if (!file) return;
        if (file.size > 10 * 1024 * 1024) {
          setFieldError("slip-input", "err-slip", "อัปโหลดไม่สำเร็จ ไฟล์สลิปมีขนาดเกิน 10 MB กรุณาเลือกไฟล์ที่เล็กลง");
          slipInput.value = "";
          return;
        }
        document.getElementById("err-slip").textContent = "";
        const reader = new FileReader();
        reader.onload = (ev) => {
          const previewImg = document.getElementById("slip-preview-img");
          if (previewImg) {
            previewImg.src = ev.target.result;
            previewImg.classList.remove("hidden");
          }
          document.getElementById("slip-file-name").textContent = file.name;
          document.getElementById("slip-placeholder").classList.add("hidden");
          document.getElementById("slip-preview-wrap").classList.remove("hidden");
        };
        reader.readAsDataURL(file);
      });
    }

    // Clear inline field error as user edits
    [
      ["buyer-name", "err-name"],
      ["buyer-email", "err-email"],
      ["transfer-time", "err-time"]
    ].forEach(([inpId, errId]) => {
      const el = document.getElementById(inpId);
      if (el) {
        el.addEventListener("input", () => {
          el.classList.remove("input-invalid");
          const err = document.getElementById(errId);
          if (err) err.textContent = "";
        });
      }
    });

    // Client-Side Validated Order / Free Trial Submission
    const orderForm = document.getElementById("order-form");
    if (orderForm) {
      orderForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        clearFormErrors();

        const plan = cfg.plans[activePlanId];
        const isTrial = Boolean(plan.isTrial || plan.price === 0);
        const buyerName = document.getElementById("buyer-name").value.trim();
        const buyerEmail = document.getElementById("buyer-email").value.trim();
        const buyerLine = "";
        const transferTime = isTrial ? "" : document.getElementById("transfer-time").value;
        const slipFile = slipInput && slipInput.files ? slipInput.files[0] : null;

        let valid = true;
        if (!buyerName) {
          setFieldError("buyer-name", "err-name", "กรุณากรอกชื่อหรือชื่อเล่นของคุณ");
          valid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail)) {
          setFieldError("buyer-email", "err-email", "รูปแบบอีเมลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง");
          valid = false;
        }
        if (!isTrial && !transferTime) {
          setFieldError("transfer-time", "err-time", "กรุณาระบุเวลาโอนตามสลิป");
          valid = false;
        }
        if (!isTrial && !slipFile) {
          setFieldError("slip-input", "err-slip", "กรุณาแนบรูปสลิปการโอนเงินก่อนยืนยัน");
          valid = false;
        }
        if (!valid) return;

        const submitBtn = document.getElementById("checkout-submit-btn");
        const prevBtnText = submitBtn ? submitBtn.textContent : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = isTrial ? "กำลังลงทะเบียนทดลองฟรี..." : "กำลังส่งข้อมูลและสลิป...";
        }

        const orderId = generateOrderId(isTrial);
        const slipDataUrl = !isTrial && slipFile ? await compressSlipImage(slipFile) : "";
        const payload = {
          orderId,
          brand: cfg.brandName,
          planId: plan.id,
          planName: plan.nameTh,
          isTrial,
          amount: plan.price,
          buyerName,
          buyerEmail,
          buyerLine,
          transferTime: transferTime || "ฟรี 3 วัน",
          slipFileName: slipFile ? slipFile.name : "",
          slipDataUrl,
          submittedAt: new Date().toISOString()
        };

        let serverData = null;
        let serverError = "";
        if (cfg.contact.orderWebhookUrl) {
          try {
            const res = await fetch(cfg.contact.orderWebhookUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
            });
            serverData = await res.json().catch(() => null);
            if (!res.ok || (serverData && serverData.ok === false)) {
              serverError = (serverData && serverData.error) || "ไม่สามารถส่งคำขอได้ กรุณาตรวจสอบข้อมูลแล้วลองใหม่อีกครั้ง";
            }
          } catch (_) {
            serverError = "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้งครับ";
          }
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = prevBtnText;
        }

        if (serverError) {
          setFieldError("buyer-email", "err-email", serverError);
          showToast(serverError);
          return;
        }

        try {
          const { slipDataUrl: _omit, ...safeCache } = payload;
          localStorage.setItem("ice_cut_last_order", JSON.stringify(safeCache));
        } catch (_) {}

        const scTitle = document.getElementById("sc-title");
        const scDesc = document.getElementById("sc-desc");
        if (scTitle) {
          scTitle.textContent = isTrial
            ? "ส่งสิทธิ์ทดลองใช้งานฟรี 3 วันไปที่อีเมลแล้ว"
            : "รับแจ้งชำระเงินเรียบร้อยแล้ว";
        }
        if (scDesc) {
          scDesc.innerHTML = isTrial
            ? `ระบบจัดส่ง <strong>ลิงก์ดาวน์โหลดปลั๊กอิน + Trial License Key</strong> ไปที่อีเมล <strong id="sc-email"></strong> เรียบร้อยแล้ว กรุณาตรวจสอบในกล่องจดหมาย (Inbox) หรือกล่องจดหมายขยะ (Spam) ครับ`
            : `ระบบได้รับข้อมูลและสลิปของคุณแล้ว พร้อมแจ้งเตือนทีมงานทันที หลังยืนยันยอดเงินเข้าจริง ระบบจะส่งลิงก์ดาวน์โหลดปลั๊กอินและ <strong>License Key</strong> ไปที่ <strong id="sc-email"></strong> ภายใน 5 ถึง 15 นาที`;
        }

        document.getElementById("sc-order-id").textContent = orderId;
        document.getElementById("sc-plan-name").textContent = plan.nameTh;
        document.getElementById("sc-amount").textContent = isTrial ? "ฟรี (ทดลอง 3 วัน)" : "฿" + formatTHB(plan.price);
        document.getElementById("sc-email").textContent = buyerEmail;
        const scEmailRow = document.getElementById("sc-email-row");
        if (scEmailRow) scEmailRow.textContent = buyerEmail;
        const scLineEl = document.getElementById("sc-line");
        if (scLineEl) scLineEl.textContent = buyerLine;

        const keyRow = document.getElementById("sc-key-row");
        if (keyRow) keyRow.classList.add("hidden");

        const noticeEl = document.getElementById("sc-delivery-notice");
        if (noticeEl) {
          if (isTrial) {
            noticeEl.innerHTML = `<strong>กรุณาเปิดอีเมลของคุณ (${buyerEmail}):</strong> เพื่อป้องกันการลงทะเบียนซ้ำหรือใช้อีเมลปลอม ระบบจัดส่ง <strong>Trial Key และลิงก์ดาวน์โหลด</strong> ทางอีเมลจริงเท่านั้น หากไม่พบใน 2 นาทีให้เช็กกล่องจดหมายขยะ (Spam) หรือทัก LINE OA ด้านล่างครับ`;
            noticeEl.classList.remove("hidden");
          } else {
            noticeEl.innerHTML = `<strong>ขั้นตอนถัดไป:</strong> ระบบส่งแจ้งเตือนให้ทีมงานแล้ว หลังตรวจสอบยอดเงินเข้าจริงจะส่ง <strong>ลิงก์ดาวน์โหลดปลั๊กอิน + License Key</strong> ให้ทางอีเมลทันที (กดปุ่มสีเขียวด้านล่างเพื่อส่งรหัสอ้างอิงเข้าแชท LINE OA ได้เลยครับ)`;
            noticeEl.classList.remove("hidden");
          }
        }

        lastOrderSummary = isTrial
          ? `ขอทดลองใช้งานฟรี 3 วัน ${cfg.brandName}\nรหัสอ้างอิง: ${orderId}\nแพ็กเกจ: ${plan.nameTh} (ฟรี ฿0)\nชื่อ: ${buyerName}\nอีเมลรับไฟล์/Trial Key: ${buyerEmail}`
          : `แจ้งโอนสั่งซื้อ ${cfg.brandName}\nรหัสคำสั่งซื้อ: ${orderId}\nแพ็กเกจ: ${plan.nameTh} (฿${formatTHB(plan.price)})\nชื่อ: ${buyerName}\nอีเมลรับไฟล์/License: ${buyerEmail}\nเวลาโอน: ${transferTime}`;

        const lineBtn = document.getElementById("send-line-order-btn");
        if (lineBtn) lineBtn.href = cfg.contact.lineUrl || "https://lin.ee/zSPt6qt";

        document.getElementById("checkout-form-view").classList.add("hidden");
        document.getElementById("checkout-success-view").classList.remove("hidden");
        showToast((isTrial ? "ลงทะเบียนทดลองฟรี 3 วันเรียบร้อย • " : "ส่งแจ้งชำระเงินเรียบร้อย • ") + orderId);
      });
    }

    const sendLineOrderBtn = document.getElementById("send-line-order-btn");
    if (sendLineOrderBtn) {
      sendLineOrderBtn.addEventListener("click", () => {
        if (lastOrderSummary && navigator.clipboard) {
          navigator.clipboard.writeText(lastOrderSummary).then(
            () => showToast("คัดลอกสรุปข้อมูลแล้ว — วางส่งในแชท LINE OA ได้เลยครับ"),
            () => {}
          );
        }
      });
    }

    const copyOrderBtn = document.getElementById("copy-order-btn");
    if (copyOrderBtn) {
      copyOrderBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(lastOrderSummary).then(
          () => showToast("คัดลอกสรุปข้อมูลเรียบร้อยแล้ว"),
          () => showToast("ไม่สามารถคัดลอกอัตโนมัติได้")
        );
      });
    }
  });
})();
