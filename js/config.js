/**
 * ICE CUT PRO — Sales Website Configuration
 * แก้ไขราคา, ข้อมูลบัญชีธนาคาร, PromptPay, และช่องทางติดต่อได้ที่ไฟล์นี้ไฟล์เดียว
 */
window.ICE_SITE_CONFIG = {
  brandName: "ICE CUT PRO",
  version: "v1.0.3",
  releaseDate: "2027-01-01",

  // ช่องทางติดต่อ / ส่งแจ้งโอน (LINE OA จริงของ ICE CUT PRO)
  contact: {
    lineId: "@480ocnlh",
    lineUrl: "https://line.me/R/ti/p/@480ocnlh?ts=12310021&oat_content=url",
    facebookUrl: "https://facebook.com/icecutpro",
    email: "thebegitice@gmail.com",
    // URL ระบบรับคำสั่งซื้อและออก License Key (Cloudflare Workers)
    orderWebhookUrl: "https://ice-cut-pro-license-api.thebegitice.workers.dev/api/orders/webhook",
    // URL ระบบรีวิวผู้ใช้งานจริง (GET / POST)
    reviewsApiUrl: "https://ice-cut-pro-license-api.thebegitice.workers.dev/api/reviews"
  },

  // ลิงก์ดาวน์โหลดปลั๊กอิน (เว้นว่างไว้ก่อน — สามารถใส่ภายหลังได้ที่นี่หรือในหน้า /admin ของระบบ License Server)
  pluginDownloadUrl: "",

  // ข้อมูลรับชำระเงิน (PromptPay + โอนผ่านธนาคาร)
  payment: {
    // ใส่เบอร์มือถือ 10 หลัก (เช่น "0812345678") หรือเลขบัตรประชาชน 13 หลัก สำหรับสร้าง QR PromptPay อัตโนมัติตามยอดเงิน
    promptPayId: "",
    // หากต้องการใช้รูป QR Code ของตัวเองแทนระบบสร้างอัตโนมัติ ให้ใส่ path รูป เช่น "assets/promptpay-qr.jpg"
    customQrImage: "assets/promptpay-qr.jpg",
    bankName: "ธนาคารกสิกรไทย (KBANK)",
    accountNumber: "229-1-99122-2",
    accountName: "นาย วิศรุต สุขกิจ"
  },

  // แพ็กเกจราคา (ทดลองฟรี 3 วัน / รายเดือน 149 บาท / รายปี 1,290 บาท / ซื้อขาด 2,990 บาท)
  plans: {
    trial: {
      id: "trial",
      isTrial: true,
      nameTh: "ทดลองใช้งานฟรี 3 วัน",
      nameEn: "3-Day Free Trial",
      tagTh: "ทดลองฟรี • ไม่ต้องผูกบัตร",
      tagEn: "Free • No card required",
      price: 0,
      originalPrice: null,
      periodTh: "/ 3 วัน",
      periodEn: "/ 3 days",
      billingNoteTh: "ทดลองครบทั้ง 14 เครื่องมือฟรี 3 วันเต็ม ไม่มีค่าใช้จ่าย",
      billingNoteEn: "Try all 14 tools free for 3 full days with zero commitment",
      devices: "1 เครื่อง (Windows)"
    },
    monthly: {
      id: "monthly",
      nameTh: "รายเดือน (Monthly)",
      nameEn: "Pro Monthly",
      tagTh: "เริ่มต้นใช้งาน",
      tagEn: "Starter",
      price: 149,
      originalPrice: null,
      periodTh: "/ เดือน",
      periodEn: "/ month",
      billingNoteTh: "จ่ายรายเดือน • ปลดล็อกครบทั้ง 14 เครื่องมือ",
      billingNoteEn: "Flexible monthly billing • All 14 tools unlocked",
      devices: "1 เครื่อง (Windows)"
    },
    yearly: {
      id: "yearly",
      nameTh: "รายปี (Yearly)",
      nameEn: "Pro Yearly",
      tagTh: "แนะนำ • ประหยัด ฿498",
      tagEn: "Best value • Save 28%",
      price: 1290,
      originalPrice: 1788,
      periodTh: "/ ปี",
      periodEn: "/ year",
      billingNoteTh: "เฉลี่ยเพียง ฿107.50 / เดือน • อัปเดตฟรีตลอด 12 เดือน",
      billingNoteEn: "Only ฿107.50 / mo • Free updates all year",
      devices: "1 เครื่อง (ย้ายเครื่องได้)"
    },
    lifetime: {
      id: "lifetime",
      nameTh: "ซื้อขาด Early Pig (Lifetime)",
      nameEn: "Early Pig Lifetime",
      tagTh: "Early Pig • จำกัด 50 สิทธิ์",
      tagEn: "Early Pig • Limited 50 seats",
      price: 2990,
      originalPrice: 4990,
      periodTh: "ตลอดชีพ",
      periodEn: "Lifetime",
      billingNoteTh: "ราคาพิเศษ Early Pig จำกัด 50 สิทธิ์แรก • ใช้ได้พร้อมกัน 2 เครื่อง",
      billingNoteEn: "Early Pig Deal (50 seats only) • 2 PC activations",
      devices: "2 เครื่อง (Windows)"
    }
  }
};
