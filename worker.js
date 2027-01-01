import { DurableObject } from "cloudflare:workers";
// ================== CONFIG ==================
const BOT_TOKEN = '136040184:C9fpTFM_-7U86oVtzdVtAkMDsHq_NUX7Noc';
const DEFAULT_VIDEO_ID = "2065233217:-3073941890575163648:1:ce0416637be3d079d78a0c4662b122844c174c1f29cc90d5";

const CHAT_ID_NEW_CHANNEL = "4504156170";
const CHAT_ID_SAMBAH_B = "4884670320";
const CHAT_ID_ETTELA_B = "5900955714";
const CHAT_ID_SAMBAH_A = "4652272518";
const CHAT_ID_ETTELA_A = "4491248758";
const CHAT_ID_HAMALAT = "5681028578";
const CHAT_ID_DOORHAMI = "6023524639";

const BLOCKED_ROBOTS = ["940993529"];
const BOT_ADMINS = ["724704269", "522059458", "203766224", "1456541502", "1353856174", "1304636836"];

const CHATS_INFO = {
  [CHAT_ID_NEW_CHANNEL]: "𓄂𝐒𝐚𝐦𝐛𝐚𝐡 𝐂𝐥𝐚𝐧 𝐍𝐞𝐰𝐬𓆃",
  [CHAT_ID_SAMBAH_B]: "𓄂𝐒𝐚𝐦𝐛𝐚𝐡 𝐆𝐓 (𝐁)",
  [CHAT_ID_ETTELA_B]: "𓄂𝐒𝐚𝐦𝐛𝐚𝐡 𝐍𝐞𝐰𝐬🔔 (𝐁)",
  [CHAT_ID_SAMBAH_A]: "𓄂𝐒𝐚𝐦𝐛𝐚𝐡 𝐆𝐓 (𝐀)",
  [CHAT_ID_ETTELA_A]: "𓄂𝐒𝐚𝐦𝐛𝐚𝐡 𝐍𝐞𝐰𝐬🔔 (𝐀)",
  [CHAT_ID_HAMALAT]: "⚔️𝐒𝐚𝐦𝐛𝐚𝐡 𝐀𝐭𝐭𝐚𝐜𝐤𝐬⚔️",
  [CHAT_ID_DOORHAMI]: "𓄂𝐆𝐑𝐎𝐔𝐏 𝐌𝐀𝐅𝐈𝐀 𝐒𝐀𝐌𝐁𝐀𝐇𓆃",
};
const ALLOWED_CHATS = Object.keys(CHATS_INFO);

const FALLBACK_LINKS = {
  [CHAT_ID_NEW_CHANNEL]: "https://ble.ir/SambahClanNews",
  [CHAT_ID_SAMBAH_B]: "https://ble.ir/join/Bnx2pznhmn",
  [CHAT_ID_ETTELA_B]: "https://ble.ir/join/rTeyNHWLyv",
  [CHAT_ID_SAMBAH_A]: "https://ble.ir/join/tyVXNUt4XH",
  [CHAT_ID_ETTELA_A]: "https://ble.ir/join/B8uevmTQKm",
  [CHAT_ID_HAMALAT]: "https://ble.ir/join/AdxNvDCS8b",
  [CHAT_ID_DOORHAMI]: "https://ble.ir/join/BLpdsfohEX",
};

const PV_WELCOME_TEXT = `درود ✨
𓄂SAMBAH𓆃عضو گیری میکند کلن بزرگ
مهم نیست امروز شروع کرده باشی در هر سطحی هر لولی حتی تازه کارترین هارو قوی میکنیم 🚀

💸آموزش برداشت خودکار معدن
💹قوی کردن اکانت 
🔮رسیدن به کریستال 
✨برای عضویت و سوالات درباره کلن به دکمه‌های زیر مراجعه کنید:`;

const CAPTION_TEMPLATE = `درود {name} ✨
اگه تو واحد B هستی حتما یکی از سلاطینی🙌

*قوانین کلن بزرگ سمباح واحد B*

*1_* تگ سمباح رو حتما روی اسمتون بزارید به این صورت  𓄂Name𓆃 
(ترجیحا اسم انگلیسی باشه)

*2_* از فحاشی کردن به همدیگه یا به افراد دیگه در کلن های دیگه به خصوص *فحش ناموسی* خودداری کنید

*3_* هیچ کس حق درخواست ادمینی نداره هرکس صلاح باشه خودمون ادمین میکنیم 

*4_* هیچ گپی بدون اجازه ادمین ها نمیرید که ازتون پیام بگیرن چ همچنان در دیدگاه کانالی هم که نمیشناسید پیام نمیدید 

*5_* حق بی احترامی به ادمین هارو ندارید 

*6_* برداشت خودکار معدن که اموزشش گذاشته شده اجباریه و همه باید تنظیم کنن کار سختی هم نیست اگر نشد بله خودتونو بروز کنید  

*7_* به هیچ وجه نبینم کسی برای سکه یا رنک هم کلنی _بدون اجازه _ بزنه اگه اینکارو کرد بهتره قبل از اینکه کیک شه بره

*8_* اگه تو گپی از دشمنی پیام گرفتید باید کیکش کنید مالکیت گپ رو به لیدرا بدید 

*9_* گروهایی که شما باید عضو باشید یکی اطلاع رسانی و یکی گپ سمباح هستش و دورهمی سمباح که اجباری نیستش و همه باید تو ورودی پیام گذاشته باشن 

*10_* هیچکس حق دادن هیچ‌گونه اطلاعاتی از کلن نداره بخصوص لینک دادن و هیچ عضوی بدون اجازه نمیارید هرکس مدنظر بود به ادمینا اطلاع بدید

اگه خوندید و قبول دارید بنویسید قبول دارم ✅
خوش بگذرونید🚀`;

const API = `https://tapi.bale.ai/bot${BOT_TOKEN}`;

// ================== HELPERS ==================
async function sendRequest(method, params = {}) {
  try {
    const res = await fetch(`${API}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params)
    });

    const data = await res.json();

    if (!res.ok || data.ok === false) {
      console.error("BALE API ERROR:", {
        method,
        status: res.status,
        response: data
      });
    }

    return data;
  } catch (e) {
    console.error("BALE REQUEST FAILED:", method, String(e));
    return { ok: false, error: String(e) };
  }
}

async function getKV(env, key, def = {}) {
  try {
    const val = await env.BALE_KV.get(key);
    return val ? JSON.parse(val) : def;
  } catch {
    return def;
  }
}
async function setKV(env, key, val) {
  try {
    await env.BALE_KV.put(key, JSON.stringify(val));
    return true;
  } catch (e) {
    console.error("BALE KV WRITE FAILED:", key, String(e));
    return false;
  }
}

async function getAdminData(env, key, fallback) {
  try {
    const store = env.SAMBAH_STATS.getByName("sambah-b");
    const result = await store.getAdminData(key, fallback);
    return result && result.ok === false ? fallback : result;
  } catch (error) {
    console.error("ADMIN DATA READ FAILED:", key, String(error));
    return fallback;
  }
}

async function setAdminData(env, key, value) {
  try {
    const store = env.SAMBAH_STATS.getByName("sambah-b");
    return await store.setAdminData(key, value);
  } catch (error) {
    console.error("ADMIN DATA WRITE FAILED:", key, String(error));
    return false;
  }
}

async function setAdminState(env, userId, state) {
  try {
    const statsObject = env.SAMBAH_STATS.getByName("sambah-b");
    return await statsObject.setAdminState(String(userId), state);
  } catch (error) {
    console.error("ADMIN STATE DO WRITE FAILED:", String(userId), String(error));
    return false;
  }
}

async function deleteAdminState(env, userId) {
  try {
    const statsObject = env.SAMBAH_STATS.getByName("sambah-b");
    return await statsObject.deleteAdminState(String(userId));
  } catch (error) {
    console.error("ADMIN STATE DO DELETE FAILED:", String(userId), String(error));
    return false;
  }
}

async function recordSambahActivity(env, msg, kind = "message") {
  try {
    const statsObject = env.SAMBAH_STATS.getByName("sambah-b");
    return await statsObject.recordActivity(msg, kind);
  } catch (error) {
    console.error("SAMBAH ACTIVITY WRITE FAILED:", kind, String(error));
    return null;
  }
}

async function getSambahStats(env) {
  try {
    const statsObject = env.SAMBAH_STATS.getByName("sambah-b");
    return await statsObject.getStats();
  } catch (error) {
    console.error("SAMBAH STATS READ FAILED:", String(error));
    return null;
  }
}

function isLinkTimeBlocked() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Tehran" }));
  const hour = now.getHours();
  return hour >= 23 || hour < 9;
}

function messageHasLink(msg) {
  const entities = [
    ...(msg.entities || []),
    ...(msg.caption_entities || [])
  ];

  if (entities.some(e =>
    e && (e.type === "url" || e.type === "text_link")
  )) return true;

  const content = [msg.text, msg.caption]
    .filter(Boolean)
    .join(" ");

  return /(?:https?:\/\/|www\.)[^\s]+|\b(?:ble\.ir|t\.me|telegram\.me)\/[^\s]+|\b[a-z0-9][a-z0-9.-]*\.(?:com|net|org|ir|io|me|app|co)(?:\/[^\s]*)?/i.test(content);
}

function isLikelyAdvertisement(msg) {
  const content = String(msg.text || msg.caption || "").toLowerCase();
  if (!content || content.length < 12) return false;

  const offer = /فروش|خرید|قیمت|تخفیف|حراج|سفارش|تبلیغ|درآمد تضمینی|کسب درآمد|شارژ ارزان|فالوور|بازدید رایگان|ثبت.?نام/.test(content);
  const contact = /دایرکت|پیام بده|پیام دهید|ارتباط با|آیدی|ایدی|تماس بگیر|جهت سفارش|برای خرید|واتساپ|تلگرام/.test(content);
  const promotion = /رایگان|ویژه|فقط امروز|ظرفیت محدود|بدون هزینه|تضمینی|ارزانترین|ارزان‌ترین/.test(content);
  return (offer && contact) || (offer && promotion);
}

async function getLink(env, chatId) {
  const res = await sendRequest("exportChatInviteLink", { chat_id: chatId });
  if (res.ok) {
    const current = await getAdminData(env, "current_links", FALLBACK_LINKS);
    current[chatId] = res.result;
    await setAdminData(env, "current_links", current);
    return res.result;
  }
  const current = await getAdminData(env, "current_links", FALLBACK_LINKS);
  return current[chatId] || FALLBACK_LINKS[chatId] || "https://ble.ir/";
}

async function getWelcomeKeyboard(env, linksLocked) {
  if (linksLocked || isLinkTimeBlocked()) return JSON.stringify({ inline_keyboard: [] });
  const l1 = await getLink(env, CHAT_ID_SAMBAH_B);
  const l2 = await getLink(env, CHAT_ID_ETTELA_B);
  const l3 = await getLink(env, CHAT_ID_HAMALAT);
  const l4 = "https://ble.ir/GROUPMAFIASAMBAH";
  return JSON.stringify({
    inline_keyboard: [
      [{ text: "🔔 𝐒𝐚𝐦𝐛𝐚𝐡 𝐍𝐞𝐰𝐬 (𝐁)", url: l2 }],
      [{ text: "💬 𝐒𝐚𝐦𝐛𝐚𝐡 𝐆𝐓 (𝐁)", url: l1 }],
      [{ text: "⚔️ 𝐒𝐚𝐦𝐛𝐚𝐡 𝐀𝐭𝐭𝐚𝐜𝐤𝐬", url: l3 }],
      [{ text: "🎭𝗚𝗥𝗢𝗨𝗣𝗠𝗔𝗙𝗜𝗔𝗦𝗔𝗠𝗕𝗔𝗛🎭", url: "https://ble.ir/GROUPMAFIASAMBAH" }]
    ]
  });
}

async function getLinksKeyboard(env) {
  const c = CHAT_ID_NEW_CHANNEL, b = CHAT_ID_SAMBAH_B, eb = CHAT_ID_ETTELA_B, h = CHAT_ID_HAMALAT;
  return JSON.stringify({
    inline_keyboard: [
      [{ text: "𓄂𝐒𝐚𝐦𝐛𝐚𝐡 𝐂𝐥𝐚𝐧 𝐍𝐞𝐰𝐬𓆃", url: await getLink(env, c) }],
      [{ text: "𓄂𝐒𝐚𝐦𝐛𝐚𝐡 𝐆𝐓 (𝐁)", url: await getLink(env, b) }],
      [{ text: "𓄂𝐒𝐚𝐦𝐛𝐚𝐡 𝐍𝐞𝐰𝐬🔔 (𝐁)", url: await getLink(env, eb) }],
      [{ text: "⚔️𝐒𝐚𝐦𝐛𝐚𝐡 𝐀𝐭𝐭𝐚𝐜𝐤𝐬⚔️", url: await getLink(env, h) }],
      [{ text: "𓄂𝐆𝐑𝐎𝐔𝐏 𝐌𝐀𝐅𝐈𝐀 𝐒𝐀𝐌𝐁𝐀𝐇𓆃", url: "https://ble.ir/GROUPMAFIASAMBAH" }],
      [{ text: "𓄂𝐒𝐀𝐌𝐁𝐀𝐇𝐁𝐨𝐭𓆃", url: "https://ble.ir/SAMBAHBot" }],
      [{ text: "𝐌𝐀𝐅𝐈𝐀𝐒𝐀𝐌𝐁𝐀𝐇𝐁𝐎𝐓", url: "https://ble.ir/MAFIASAMBAHBOT" }]
    ]
  });
}

function getPvKeyboard() {
  return JSON.stringify({
    inline_keyboard: [
      [{ text: "🎮 ربات بازی (🌟StarWar🌟)", url: "https://ble.ir/StarWarFrg_RoBot" }],
      [{ text: "📩 جهت عضویت در کلن پیام دهید (1)", url: "https://ble.ir/SAMBAHY" }],
      [{ text: "📩 جهت عضویت در کلن پیام دهید (2)", url: "https://ble.ir/MRN168" }],
      [{ text: "📩 جهت عضویت در کلن پیام دهید (3)", url: "https://ble.ir/Erfan_Xeno" }],
      [{ text: "📩 جهت عضویت در کلن پیام دهید (4)", url: "https://ble.ir/JAFARYID2" }],
      [{ text: "📝 ارسال گزارش/مشخصات", callback_data: "start_report" }]
    ]
  });
}

function getAdminReplyKeyboard(reportId) {
  return JSON.stringify({ inline_keyboard: [[{ text: "↩️ پاسخ به این گزارش", callback_data: `reply_report_${reportId}` }]] });
}
function getUserReplyKeyboard(reportId) {
  return JSON.stringify({ inline_keyboard: [[{ text: "↩️ پاسخ به ادمین", callback_data: `reply_admin_${reportId}` }]] });
}

function getBoardKeyboard(board) {
  const kb = [];
  for (let i = 0; i < 16; i += 4) {
    const row = [];
    for (let j = 0; j < 4; j++) {
      const idx = i + j;
      row.push({ text: board[idx] !== "" ? board[idx] : "⬜", callback_data: `doz_${idx}` });
    }
    kb.push(row);
  }
  return JSON.stringify({ inline_keyboard: kb });
}

function checkWinner(board, player) {
  for (let i = 0; i < 4; i++) {
    let row = true, col = true;
    for (let j = 0; j < 4; j++) {
      if (board[i * 4 + j] !== player) row = false;
      if (board[j * 4 + i] !== player) col = false;
    }
    if (row || col) return true;
  }
  let d1 = true, d2 = true;
  for (let i = 0; i < 4; i++) {
    if (board[i * 4 + i] !== player) d1 = false;
    if (board[i * 4 + (3 - i)] !== player) d2 = false;
  }
  return d1 || d2;
}

async function sendVideoToTarget(env, videoFileId, userName = "دوست عزیز", linksLocked) {
  const caption = CAPTION_TEMPLATE.replace("{name}", userName);
  const replyMarkup = await getWelcomeKeyboard(env, linksLocked);
  return sendRequest("sendVideo", {
    chat_id: CHAT_ID_SAMBAH_B,
    video: videoFileId,
    caption: caption,
    parse_mode: "Markdown",
    reply_markup: replyMarkup
  });
}

// Durable storage for Sambah B activity counters (separate from daily KV write quota).
export class SambahStats extends DurableObject {
  async readLegacyStats() {
    const defaults = {
      started_at: new Date().toISOString(),
      total_messages: 0,
      text: 0, photo: 0, video: 0, gif: 0, sticker: 0,
      voice: 0, audio: 0, document: 0, video_note: 0,
      contact: 0, location: 0, links: 0,
      members_joined: 0, members_left: 0
    };
    try {
      const raw = await this.env.BALE_KV.get("sambah_b_activity_v1");
      if (!raw) return defaults;
      const legacy = JSON.parse(raw);
      return { ...defaults, ...legacy };
    } catch (error) {
      console.error("SAMBAH LEGACY STATS READ FAILED:", String(error));
      return defaults;
    }
  }

  async migrateLegacyAdminStates() {
    const migrated = await this.ctx.storage.get("admin_states_migrated");
    if (migrated) return true;

    let legacy = {};
    try {
      const raw = await this.env.BALE_KV.get("admin_states");
      legacy = raw ? JSON.parse(raw) : {};
      if (!legacy || typeof legacy !== "object" || Array.isArray(legacy)) legacy = {};
    } catch (error) {
      console.error("LEGACY ADMIN STATES READ FAILED:", String(error));
      return false;
    }

    return await this.ctx.storage.transaction(async (txn) => {
      if (await txn.get("admin_states_migrated")) return true;
      for (const [userId, state] of Object.entries(legacy)) {
        if (state && typeof state === "object") {
          const key = `admin_state:${String(userId)}`;
          if (!(await txn.get(key))) await txn.put(key, state);
        }
      }
      await txn.put("admin_states_migrated", true);
      return true;
    });
  }

  async migrateLegacyAdminData() {
    const migrated = await this.ctx.storage.get("admin_data_migrated");
    if (migrated) return true;

    const keys = [
      "banned", "muted_users", "users", "reports", "report_counter",
      "links_locked", "current_links", "video_id"
    ];

    const legacyData = {};
    for (const key of keys) {
      try {
        const raw = await this.env.BALE_KV.get(key);
        if (raw !== null && raw !== undefined) {
          try { legacyData[key] = JSON.parse(raw); }
          catch { legacyData[key] = raw; }
        }
      } catch (error) {
        console.error("LEGACY ADMIN DATA READ FAILED:", key, String(error));
        return false;
      }
    }

    return await this.ctx.storage.transaction(async (txn) => {
      if (await txn.get("admin_data_migrated")) return true;
      for (const [key, value] of Object.entries(legacyData)) {
        const storageKey = `admin_data:${key}`;
        if ((await txn.get(storageKey)) === undefined) {
          await txn.put(storageKey, value);
        }
      }
      await txn.put("admin_data_migrated", true);
      return true;
    });
  }

  async getAdminData(key, fallback) {
    const migrated = await this.migrateLegacyAdminData();
    if (!migrated) return { ok: false, reason: "legacy_migration_failed" };
    const value = await this.ctx.storage.get(`admin_data:${String(key)}`);
    return value === undefined ? fallback : value;
  }

  async setAdminData(key, value) {
    const migrated = await this.migrateLegacyAdminData();
    if (!migrated) return false;
    return await this.ctx.storage.transaction(async (txn) => {
      await txn.put(`admin_data:${String(key)}`, value);
      return true;
    });
  }

  async getAdminState(userId) {
    await this.migrateLegacyAdminStates();
    return await this.ctx.storage.get(`admin_state:${String(userId)}`) || null;
  }

  async setAdminState(userId, state) {
    const key = `admin_state:${String(userId)}`;
    return await this.ctx.storage.transaction(async (txn) => {
      await txn.put(key, state);
      return true;
    });
  }

  async deleteAdminState(userId) {
    const key = `admin_state:${String(userId)}`;
    return await this.ctx.storage.transaction(async (txn) => {
      await txn.delete(key);
      return true;
    });
  }

  getTehranDayKey() {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Tehran",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(new Date());
  }

  createDailyStats(dayKey) {
    return {
      day_key: dayKey,
      started_at: new Date().toISOString(),
      total_messages: 0,
      text: 0, photo: 0, video: 0, gif: 0, sticker: 0,
      voice: 0, audio: 0, document: 0, video_note: 0,
      contact: 0, location: 0, links: 0,
      members_joined: 0, members_left: 0
    };
  }

  async getStats() {
    const dayKey = this.getTehranDayKey();
    return await this.ctx.storage.transaction(async (txn) => {
      const current = await txn.get("stats");
      if (current && current.day_key === dayKey) return current;
      const daily = this.createDailyStats(dayKey);
      await txn.put("stats", daily);
      return daily;
    });
  }

  async checkDuplicateMessage(userId, messageText, now = Date.now()) {
    const normalized = String(messageText || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
    if (normalized.length < 5) return false;

    return await this.ctx.storage.transaction(async (txn) => {
      const key = `moderation:last_message:${String(userId)}`;
      const previous = await txn.get(key);
      const duplicate = !!(
        previous &&
        previous.text === normalized &&
        now - Number(previous.at || 0) <= 45000
      );
      if (!duplicate) {
        await txn.put(key, { text: normalized, at: now });
      }
      return duplicate;
    });
  }

  async recordActivity(msg, kind = "message") {
    const dayKey = this.getTehranDayKey();
    return await this.ctx.storage.transaction(async (txn) => {
      let stats = await txn.get("stats");
      if (!stats || stats.day_key !== dayKey) {
        stats = this.createDailyStats(dayKey);
      }
      if (kind === "joined") {
        stats.members_joined = Number(stats.members_joined || 0) + 1;
      } else if (kind === "left") {
        stats.members_left = Number(stats.members_left || 0) + 1;
      } else {
        stats.total_messages = Number(stats.total_messages || 0) + 1;
        if (msg.text) stats.text = Number(stats.text || 0) + 1;
        if (msg.photo) stats.photo = Number(stats.photo || 0) + 1;
        if (msg.video) stats.video = Number(stats.video || 0) + 1;
        if (msg.animation) stats.gif = Number(stats.gif || 0) + 1;
        if (msg.sticker) stats.sticker = Number(stats.sticker || 0) + 1;
        if (msg.voice) stats.voice = Number(stats.voice || 0) + 1;
        if (msg.audio) stats.audio = Number(stats.audio || 0) + 1;
        if (msg.document) stats.document = Number(stats.document || 0) + 1;
        if (msg.video_note) stats.video_note = Number(stats.video_note || 0) + 1;
        if (msg.contact) stats.contact = Number(stats.contact || 0) + 1;
        if (msg.location || msg.venue) stats.location = Number(stats.location || 0) + 1;
        if (messageHasLink(msg)) stats.links = Number(stats.links || 0) + 1;
      }
      await txn.put("stats", stats);
      return stats;
    });
  }
}

// ================== MAIN HANDLER ==================
export default {
  async fetch(request, env, ctx) {
    try {
      // ۱. فعال‌سازی Webhook با GET
      if (request.method === "GET") {
        const url = new URL(request.url);
        url.pathname = "";
        const res = await fetch(`${API}/setWebhook?url=${encodeURIComponent(url.toString())}`);
        return new Response(await res.text(), { status: 200 });
      }

      if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405 });

      // ۲. خواندن بدنه درخواست فقط یک بار (حیاتی!)
      const rawBody = await request.text();
      let update;
      try {
        update = JSON.parse(rawBody);
      } catch {
        return new Response("Invalid JSON", { status: 400 });
      }

      // ۳. بارگذاری هم‌زمان وضعیت‌ها برای کاهش زمان پاسخ‌گویی
      const adminStateCandidate = String(update.message?.from?.id ?? update.callback_query?.from?.id ?? "");
      const adminStateUserId = BOT_ADMINS.includes(adminStateCandidate) ? adminStateCandidate : "";
      const adminStateStore = env.SAMBAH_STATS?.getByName?.("sambah-b") ?? null;
      const [
        games,
        reports,
        reportCounterValue,
        savedAdminState,
        bannedUsersValue,
        mutedUsersValue,
        usersDB,
        linksLocked,
        moderationSettingsValue
      ] = await Promise.all([
        getKV(env, "games", {}),
        getAdminData(env, "reports", {}),
        getAdminData(env, "report_counter", 0),
        adminStateUserId ? adminStateStore.getAdminState(adminStateUserId) : Promise.resolve(null),
        getAdminData(env, "banned", []),
        getAdminData(env, "muted_users", []),
        getAdminData(env, "users", {}),
        getAdminData(env, "links_locked", false),
        getAdminData(env, "moderation_settings", { spam: true, ads: true })
      ]);
      let reportCounter = reportCounterValue;
      const adminStates = adminStateUserId && savedAdminState ? { [adminStateUserId]: savedAdminState } : {};
      let bannedUsers = bannedUsersValue;
      let mutedUsers = Array.isArray(mutedUsersValue) ? mutedUsersValue : [];
      const moderationSettings = {
        spam: moderationSettingsValue?.spam !== false,
        ads: moderationSettingsValue?.ads !== false
      };

      const isAdmin = (uid) => BOT_ADMINS.includes(String(uid));
      const isBanned = (uid) => bannedUsers.includes(String(uid));

      // ========== SAMBAH_FORCE_JOIN_V1 ==========
      const JOIN_CHANNEL = "@SambahClanNews";
      const JOIN_URL = "https://ble.ir/SambahClanNews";

      const JOIN_GATE_TEXT = `🔒 عضویت در کانال سمباح الزامی است!

سلام رفیق! 🌟
برای استفاده از امکانات ربات و فعالیت در گروه سمباح B، ابتدا باید عضو کانال رسمی اخبار سمباح بشی.

📢 کانال رسمی: @SambahClanNews

بعد از عضویت، روی دکمه «✅ بررسی عضویت» بزن تا دسترسی‌ات فعال بشه.

❤️ ممنون که همراه خانواده سمباح هستی!`;

      const JOIN_ERROR_TEXT = `⚠️ فعلاً امکان بررسی عضویت وجود ندارد.
دسترسی تا زمان تأیید عضویت فعال نمی‌شود.
لطفاً کمی بعد دوباره بررسی کن.`;

      const JOIN_GATE_KEYBOARD = {
        inline_keyboard: [
          [{
            text: "📢 عضویت در کانال سمباح",
            url: JOIN_URL
          }],
          [{
            text: "✅ بررسی عضویت",
            callback_data: "check_join"
          }]
        ]
      };

      async function checkSambahMembership(userId) {
        const result = await sendRequest("getChatMember", {
          chat_id: JOIN_CHANNEL,
          user_id: String(userId)
        });

        if (!result || result.ok !== true || !result.result) {
          return { ok: false, member: false };
        }

        const member = result.result;
        const status = String(member.status || "").toLowerCase();

        const isMember =
          status === "creator" ||
          status === "administrator" ||
          status === "member" ||
          (status === "restricted" && member.is_member === true);

        return { ok: true, member: isMember };
      }
      // ========== END SAMBAH_FORCE_JOIN_V1 ==========


      // ========== NEW CHAT MEMBERS ==========
      if (update.message?.new_chat_members) {
        const msg = update.message;
        const chat_id = String(msg.chat.id);
        if (chat_id === CHAT_ID_SAMBAH_B) {
          for (const member of msg.new_chat_members) {
            if (!member.is_bot) await recordSambahActivity(env, msg, "joined");
          }
        }

        if (!ALLOWED_CHATS.includes(chat_id)) {
          await sendRequest("leaveChat", { chat_id });
          return new Response("OK");
        }

        if (chat_id === CHAT_ID_SAMBAH_B) {
          for (const member of msg.new_chat_members) {
            if (member.is_bot) continue;

            const userName = member.first_name || "دوست عزیز";
            const userId = String(member.id);

            const welcomeText = `🌟 سلام [${userName}](uid:${userId})، به خانواده بزرگ سمباح خوش اومدی! من ربات رسمی کلن سمباح هستم.

𓄂𝗦𝗔𝗠𝗕𝗔𝗛𓆃

اینجا قراره کنار هم پیشرفت کنیم، قوی‌تر بشیم و لحظات خوبی بسازیم. 🚀

❤️ خوش اومدی به **سمباح**!`;

            const replyMarkup = await getWelcomeKeyboard(env, linksLocked);

            const welcomeResult = await sendRequest("sendMessage", {
              chat_id: CHAT_ID_SAMBAH_B,
              text: welcomeText,
              parse_mode: "Markdown",
              reply_markup: replyMarkup
            });

            if (!welcomeResult.ok) {
              const welcomeError =
                welcomeResult.description ||
                welcomeResult.error ||
                "خطای نامشخص";

              for (const admin of BOT_ADMINS) {
                await sendRequest("sendMessage", {
                  chat_id: admin,
                  text: `⚠️ ارسال خوش‌آمدگویی در سمباح B ناموفق بود.
آیدی عضو: ${userId}
خطای API: ${welcomeError}`
                });
              }
            }
          }
        }

        return new Response("OK");
      }


      // ========== LEFT CHAT MEMBER ==========
      if (
        update.message?.left_chat_member &&
        String(update.message.chat.id) === CHAT_ID_SAMBAH_B
      ) {
        const member = update.message.left_chat_member;
        if (!member.is_bot) {
          await recordSambahActivity(env, update.message, "left");
        }

        if (!member.is_bot) {
          const userName = member.first_name || "دوست عزیز";
          const userId = String(member.id);

          const goodbyeText = `👋 کاربر [${userName}](uid:${userId}) از گروه سمباح B خارج شد.

امیدواریم دوباره ببینیمت! ❤️`;

          const goodbyeResult = await sendRequest("sendMessage", {
            chat_id: CHAT_ID_SAMBAH_B,
            text: goodbyeText,
            parse_mode: "Markdown"
          });

          if (!goodbyeResult.ok) {
            const error =
              goodbyeResult.description ||
              goodbyeResult.error ||
              "خطای نامشخص";

            for (const admin of BOT_ADMINS) {
              await sendRequest("sendMessage", {
                chat_id: admin,
                text: `⚠️ ارسال پیام خداحافظی ناموفق بود.
آیدی عضو: ${userId}
خطای API: ${error}`
              });
            }
          }
        }

        return new Response("OK");
      }

      // ========== MESSAGE ==========
      if (update.message) {
        const msg = update.message;
        const chat_id = String(msg.chat.id);
        const user_id = String(msg.from.id);
        const user_name = msg.from.first_name || "Player";

        if (!ALLOWED_CHATS.includes(chat_id) && chat_id !== user_id) {
          await sendRequest("leaveChat", { chat_id });
          return new Response("OK");
        }
        if (msg.from?.is_bot || BLOCKED_ROBOTS.includes(user_id)) return new Response("OK");

        // ثبت همه پیام‌های گروه در Durable Object، پیش از بررسی عضویت اجباری
        if (chat_id === CHAT_ID_SAMBAH_B) {
          await recordSambahActivity(env, msg);
        }

        // SAMBAH_FORCE_JOIN_V1: block non-members in PV and Sambah B
        if (
          (chat_id === user_id || chat_id === CHAT_ID_SAMBAH_B) &&
          !isAdmin(user_id)
        ) {
          const joinCheck = await checkSambahMembership(user_id);

          if (!joinCheck.member) {
            if (chat_id === CHAT_ID_SAMBAH_B) {
              await sendRequest("deleteMessage", {
                chat_id,
                message_id: msg.message_id
              });
            }

            await sendRequest("sendMessage", {
              chat_id,
              text: joinCheck.ok ? JOIN_GATE_TEXT : JOIN_ERROR_TEXT,
              reply_markup: JOIN_GATE_KEYBOARD
            });

            return new Response("OK");
          }
        }


        // SAMBAH_ENFORCE_MUTED_USERS_V1
        // Enforce saved mute state even if Bale does not apply restrictChatMember.
        if (
          chat_id === CHAT_ID_SAMBAH_B &&
          !isAdmin(user_id) &&
          mutedUsers.includes(user_id)
        ) {
          const mutedDelete = await sendRequest("deleteMessage", {
            chat_id,
            message_id: msg.message_id
          });
          if (!mutedDelete?.ok) {
            console.error("MUTED MESSAGE DELETE FAILED:", {
              user_id,
              message_id: msg.message_id,
              result: mutedDelete
            });
          }
          return new Response("OK");
        }

        // Smart moderation: Sambah B only; admins are exempt.
        if (chat_id === CHAT_ID_SAMBAH_B && !isAdmin(user_id)) {
          const moderationText = String(msg.text || msg.caption || "");
          const statsObject = env.SAMBAH_STATS?.getByName?.("sambah-b");
          if (
            moderationSettings.spam &&
            moderationText &&
            statsObject &&
            await statsObject.checkDuplicateMessage(user_id, moderationText)
          ) {
            const duplicateDelete = await sendRequest("deleteMessage", {
              chat_id,
              message_id: msg.message_id
            });
            if (!duplicateDelete?.ok) {
              console.error("DUPLICATE MESSAGE DELETE FAILED:", duplicateDelete);
            }
            return new Response("OK");
          }

          if (moderationSettings.ads && isLikelyAdvertisement(msg)) {
            const adDelete = await sendRequest("deleteMessage", {
              chat_id,
              message_id: msg.message_id
            });
            if (!adDelete?.ok) {
              console.error("ADVERTISEMENT DELETE FAILED:", adDelete);
            }
            return new Response("OK");
          }
        }

        // Link moderation: Sambah B only; admins are exempt
        if (
          chat_id === CHAT_ID_SAMBAH_B &&
          !isAdmin(user_id) &&
          (linksLocked || isLinkTimeBlocked()) &&
          messageHasLink(msg)
        ) {
          const deleteResult = await sendRequest("deleteMessage", {
            chat_id,
            message_id: msg.message_id
          });

          if (!deleteResult.ok) {
            console.error("LINK DELETE FAILED:", deleteResult);
          }

          return new Response("OK");
        }

        if (isBanned(user_id) && chat_id === user_id) {
          await sendRequest("sendMessage", {
            chat_id,
            text: "🚫 **شما از ربات بن شده‌اید!**",
            reply_markup: JSON.stringify({ inline_keyboard: [[{ text: "📩 درخواست لغو بن", callback_data: "unban_request" }]] })
          });
          return new Response("OK");
        }

        if (!msg.from?.is_bot) {
          usersDB[user_id] = user_name;
          await setAdminData(env, "users", usersDB);
        }

        // ===== PV =====
        if (chat_id === user_id) {
          let waitingReport = null;
          try {
            waitingReport = await env.BALE_KV.get(`waiting_report_${user_id}`);
          } catch (err) {
            console.error("KV ERROR waiting_report:", String(err));
          }
          if (waitingReport && msg.text) {
            reportCounter++;
            const report_id = String(reportCounter);
            reports[report_id] = { sender_id: user_id, sender_name: user_name, text: msg.text };
            await setAdminData(env, "reports", reports);
            await setAdminData(env, "report_counter", reportCounter);
            await env.BALE_KV.delete(`waiting_report_${user_id}`);
            for (const admin of BOT_ADMINS) {
              await sendRequest("sendMessage", {
                chat_id: admin,
                text: `📩 **تیکت جدید #${report_id}**\n\n👤 فرستنده: ${user_name}\n🆔 آیدی: \`${user_id}\`\n\n📝 متن گزارش:\n${msg.text}`,
                parse_mode: "Markdown",
                reply_markup: getAdminReplyKeyboard(report_id)
              });
            }
            await sendRequest("sendMessage", { chat_id: user_id, text: `✅ گزارش شما با شماره #${report_id} برای ادمین‌ها ارسال شد.` });
            return new Response("OK");
          }

          let waitingUserReply = null;
          try {
            waitingUserReply = await env.BALE_KV.get(`waiting_user_reply_${user_id}`);
          } catch (err) {
            console.error("KV ERROR waiting_user_reply:", String(err));
          }
          if (waitingUserReply && msg.text) {
            const rep = reports[waitingUserReply];
            if (rep) {
              for (const admin of BOT_ADMINS) {
                await sendRequest("sendMessage", {
                  chat_id: admin,
                  text: `↩️ **پاسخ ${user_name} به گزارش #${waitingUserReply}:**\n\n${msg.text}`,
                  reply_markup: getAdminReplyKeyboard(waitingUserReply)
                });
              }
            }
            await env.BALE_KV.delete(`waiting_user_reply_${user_id}`);
            await sendRequest("sendMessage", { chat_id: user_id, text: "✅ پاسخ شما برای ادمین ارسال شد." });
            return new Response("OK");
          }

          const st = adminStates[user_id];

          // پاسخ ادمین به گزارش
          if (st && st.step === "waiting_for_admin_reply" && msg.text) {
            const rep = reports[st.report_id];

            if (rep) {
              await sendRequest("sendMessage", {
                chat_id: rep.sender_id,
                text: `📩 **پاسخ ادمین به گزارش #${st.report_id}:**\n\n${msg.text}`,
                reply_markup: getUserReplyKeyboard(st.report_id)
              });
            }

            delete adminStates[user_id];
            await deleteAdminState(env, user_id);

            await sendRequest("sendMessage", {
              chat_id: user_id,
              text: "✅ پاسخ شما برای کاربر ارسال شد."
            });

            return new Response("OK");
          }

          // تشخیص گم شدن وضعیت ادمین
          if (isAdmin(user_id) && msg.text && !st && msg.text.trim() !== "/start") {
            console.error("ADMIN STATE MISSING:", user_id);

            await sendRequest("sendMessage", {
              chat_id: user_id,
              text: "⚠️ وضعیت عملیات مدیریتی پیدا نشد. لطفاً دوباره دکمه عملیات را انتخاب کنید."
            });

            return new Response("OK");
          }

          if (msg.text?.trim() === "/start") {
            if (!isAdmin(user_id)) {
              await sendRequest("sendMessage", { chat_id, text: PV_WELCOME_TEXT, reply_markup: getPvKeyboard() });
            } else {
              const kb = JSON.stringify({
                inline_keyboard: [
                  [{ text: "📢 ارسال پیام همگانی", callback_data: "admin_broadcast" }],
                  [{ text: "🔒 بستن لینک‌ها", callback_data: "lock_links" }],
                  [{ text: "🔓 باز کردن لینک‌ها", callback_data: "unlock_links" }],
                  [{ text: "🛡️ ضداسپم: روشن/خاموش", callback_data: "mod_spam_toggle" }],
                  [{ text: "📢 ضدتبلیغ: روشن/خاموش", callback_data: "mod_ads_toggle" }],
                  [{ text: "🚫 مسدود کردن کاربر", callback_data: "admin_ban" }],
                  [{ text: "✅ آنبن کردن کاربر", callback_data: "admin_unban" }],
                  [{ text: " لیست کاربران بن شده", callback_data: "list_banned" }],
                  [{ text: "📊 آمار ربات", callback_data: "admin_stats" }]
                ]
              });
              await sendRequest("sendMessage", { chat_id, text: "👑 **پنل مدیریت**\nخوش آمدید ادمین عزیز.", reply_markup: kb, parse_mode: "Markdown" });
            }
            return new Response("OK");
          }

          if (st && msg.text) {
            if (st.step === "waiting_for_ban_id") {
              const target = msg.text.trim();

              if (!/^\d+$/.test(target)) {
                await sendRequest("sendMessage", {
                  chat_id,
                  text: "❌ آیدی باید عددی باشد. دوباره ارسال کنید:"
                });
                return new Response("OK");
              }

              if (!bannedUsers.includes(target)) {
                bannedUsers.push(target);
              }

              const saved = await setAdminData(env, "banned", bannedUsers);

              if (saved !== true) {
                await sendRequest("sendMessage", {
                  chat_id,
                  text: "❌ ذخیره بن ربات ناموفق بود؛ عملیات متوقف شد."
                });
                return new Response("OK");
              }

              delete adminStates[user_id];
              const stateSaved = await deleteAdminState(env, user_id);

              let resultText = `🚫 کاربر ${target} فقط از ربات بن شد.`;

              if (!stateSaved) {
                resultText += "\n⚠️ ذخیره پاک‌سازی وضعیت مدیریت ناموفق بود.";
              }

              await sendRequest("sendMessage", {
                chat_id,
                text: resultText
              });

              return new Response("OK");
            }
            if (st.step === "waiting_for_unban_id") {
              const target = msg.text.trim();

              if (!/^\d+$/.test(target)) {
                await sendRequest("sendMessage", {
                  chat_id,
                  text: "❌ آیدی باید عددی باشد. دوباره ارسال کنید:"
                });
                return new Response("OK");
              }

              bannedUsers = bannedUsers.filter(
                id => String(id) !== target
              );

              const saved = await setAdminData(env, "banned", bannedUsers);

              if (saved !== true) {
                await sendRequest("sendMessage", {
                  chat_id,
                  text: "❌ ذخیره آنبن ربات ناموفق بود."
                });
                return new Response("OK");
              }

              delete adminStates[user_id];
              const stateSaved = await deleteAdminState(env, user_id);

              let resultText = `✅ کاربر ${target} فقط از ربات آنبن شد.`;

              if (!stateSaved) {
                resultText += "\n⚠️ ذخیره پاک‌سازی وضعیت مدیریت ناموفق بود.";
              }

              await sendRequest("sendMessage", {
                chat_id,
                text: resultText
              });

              return new Response("OK");
            }
            if (st.step === "waiting_for_video" && msg.video) {
              await setAdminData(env, "video_id", msg.video.file_id);
              delete adminStates[user_id];
              await deleteAdminState(env, user_id);
              await sendRequest("sendMessage", {
                chat_id,
                text: `✅ **فیلم خوش‌آمدگویی ذخیره شد.**\n\n🔑 **آیدی این فیلم:**\n\`${msg.video.file_id}\`\n\n_(این آیدی رو کپی کن و توی کد config.py، به عنوان DEFAULT_VIDEO_ID بذار تا با ریستارت سرور پاک نشه)_`
              });
              return new Response("OK");
            }
            if (st.step === "get_text" && st.target === "pv" && msg.text) {
              let count = 0;
              for (const uid in usersDB) {
                const r = await sendRequest("sendMessage", { chat_id: uid, text: `📢 پیام همگانی\n\n${msg.text}` });
                if (r.ok) count++;
              }
              delete adminStates[user_id];
              await deleteAdminState(env, user_id);
              await sendRequest("sendMessage", { chat_id, text: `✅ به ${count} نفر ارسال شد.` });
              return new Response("OK");
            }
            if (st.step === "get_broadcast_text" && msg.text) {
              const messageText = `📢 پیام همگانی\n\n${msg.text}`;
              let resultText = "";

              if (st.target === "sambah_b") {
                const groupResult = await sendRequest("sendMessage", {
                  chat_id: CHAT_ID_SAMBAH_B,
                  text: messageText
                });

                resultText = groupResult.ok
                  ? "✅ پیام همگانی در گروه سمباح B ارسال شد."
                  : "❌ ارسال پیام در گروه سمباح B ناموفق بود.";

              } else if (st.target === "all") {
                let pvCount = 0;
                let pvFailed = 0;

                for (const uid in usersDB) {
                  const r = await sendRequest("sendMessage", {
                    chat_id: uid,
                    text: messageText
                  });

                  if (r.ok) pvCount++;
                  else pvFailed++;
                }

                const groupResult = await sendRequest("sendMessage", {
                  chat_id: CHAT_ID_SAMBAH_B,
                  text: messageText
                });

                resultText =
                  `📢 نتیجه ارسال همه‌جا:\n` +
                  `✅ پیوی موفق: ${pvCount}\n` +
                  `❌ پیوی ناموفق: ${pvFailed}\n` +
                  (groupResult.ok
                    ? "✅ گروه سمباح B: ارسال موفق"
                    : "❌ گروه سمباح B: ارسال ناموفق");

              } else {
                await sendRequest("sendMessage", {
                  chat_id,
                  text: "❌ مقصد پیام همگانی معتبر نیست."
                });
                return new Response("OK");
              }

              delete adminStates[user_id];
              const cleared = await deleteAdminState(env, user_id);

              if (!cleared) {
                resultText += "\n⚠️ پاک‌سازی وضعیت ارسال ذخیره نشد.";
              }

              await sendRequest("sendMessage", {
                chat_id,
                text: resultText
              });

              return new Response("OK");
            }
          }
        }

        // SAMBAH_GROUP_BAN_UNBAN_INVITE_V3
        // Admin-only commands, only in Sambah B group
        const groupCommandAliases = [
          "بن",
          "انبن",
          "آنبن",
          "ان بن",
          "رفع بن",
          "لف",
          "دعوت",
          "سکوت",
          "رفع سکوت",
          "لغو سکوت"
        ];

        if (
          chat_id === CHAT_ID_SAMBAH_B &&
          msg.text &&
          groupCommandAliases.includes(msg.text.trim())
        ) {
          const groupAdminResult = isAdmin(user_id)
            ? { ok: true, result: { status: "administrator" } }
            : await sendRequest("getChatMember", {
                chat_id: CHAT_ID_SAMBAH_B,
                user_id
              });
          const groupAdminStatus = String(
            groupAdminResult?.result?.status ||
            groupAdminResult?.result?.role ||
            ""
          ).toLowerCase();
          const commandAllowed = isAdmin(user_id) ||
            (groupAdminResult?.ok === true &&
              ["creator", "administrator", "owner", "admin"].includes(groupAdminStatus));

          if (!commandAllowed) {
            await sendRequest("sendMessage", {
              chat_id,
              text: "⛔ این دستور فقط برای مدیران گروه سمباح B فعال است."
            });
            return new Response("OK");
          }
          const command = msg.text.trim();
          const replied = msg.reply_to_message;

          // Support normal messages and system member-removal messages
          const targetUser =
            replied?.from ||
            replied?.from_user ||
            replied?.author ||
            replied?.left_chat_member ||
            replied?.new_chat_members?.[0] ||
            null;

          const targetId = targetUser?.id != null
            ? String(targetUser.id)
            : "";

          if (!targetId || targetUser?.is_bot) {
            await sendRequest("sendMessage", {
              chat_id,
              text: "❌ باید روی پیام یک کاربر واقعی یا پیام خروج او ریپلای کنی و دستور را بفرستی."
            });
            return new Response("OK");
          }

          // SAMBAH_PERMANENT_MUTE_V1
          // Permanent mute and unmute for Sambah B
          if (command === "سکوت" || command === "رفع سکوت" || command === "لغو سکوت") {

            if (isAdmin(targetId)) {
              await sendRequest("sendMessage", {
                chat_id,
                text: "❌ امکان سکوت‌کردن مدیران وجود ندارد."
              });
              return new Response("OK");
            }

            const shouldMute = command === "سکوت";
            const numericTargetId = Number(targetId);
            const numericGroupId = Number(CHAT_ID_SAMBAH_B);

            if (!Number.isSafeInteger(numericTargetId) || !Number.isSafeInteger(numericGroupId)) {
              await sendRequest("sendMessage", {
                chat_id,
                text: "❌ شناسه گروه یا کاربر معتبر نیست؛ عملیات سکوت انجام نشد."
              });
              return new Response("OK");
            }

            // Bale expects a serialized ChatPermissions object.
            const permission = !shouldMute;
            const muteResult = await sendRequest("restrictChatMember", {
              chat_id: numericGroupId,
              user_id: numericTargetId,
              permissions: {
                can_send_messages: permission,
                can_send_media_messages: permission,
                can_send_link_message: permission,
                can_send_forwarded_message: permission,
                can_reply_to_story: permission
              }
            });

            if (muteResult?.ok) {

              if (shouldMute) {
                if (!mutedUsers.includes(targetId)) {
                  mutedUsers.push(targetId);
                }
              } else {
                mutedUsers = mutedUsers.filter(
                  uid => String(uid) !== targetId
                );
              }

              await setAdminData(env, "muted_users", mutedUsers);

              await sendRequest("sendMessage", {
                chat_id,
                text: shouldMute
                  ? `🔇 سکوت دائمی کاربر ${targetUser.first_name || "بدون نام"} فعال شد.`
                  : `🔊 سکوت کاربر ${targetUser.first_name || "بدون نام"} برداشته شد.`
              });

            } else {
              await sendRequest("sendMessage", {
                chat_id,
                text: `❌ ${shouldMute ? "فعال‌سازی سکوت" : "رفع سکوت"} ناموفق بود: ${muteResult?.description || muteResult?.error || "خطای نامشخص"}`
              });
            }

            return new Response("OK");
          }

          // Group ban only; bot ban list is not changed
          if (command === "بن") {
            const groupResult = await sendRequest("banChatMember", {
              chat_id: CHAT_ID_SAMBAH_B,
              user_id: targetId
            });

            await sendRequest("sendMessage", {
              chat_id,
              text: groupResult.ok
                ? `✅ کاربر [${targetUser.first_name || "بدون نام"}](uid:${targetId}) از گروه سمباح B بن شد.`
                : `❌ بن گروه ناموفق بود: ${groupResult.description || groupResult.error || "خطای نامشخص"}`
            });

            return new Response("OK");
          }

          // Group unban only; bot ban list is not changed
          if (
            command === "انبن" ||
            command === "آنبن" ||
            command === "ان بن" ||
            command === "رفع بن" ||
            command === "لف"
          ) {
            const groupResult = await sendRequest("unbanChatMember", {
              chat_id: CHAT_ID_SAMBAH_B,
              user_id: targetId
            });

            await sendRequest("sendMessage", {
              chat_id,
              text: groupResult.ok
                ? `✅ بن گروهی کاربر [${targetUser.first_name || "بدون نام"}](uid:${targetId}) رفع شد.`
                : `❌ رفع بن گروه ناموفق بود: ${groupResult.description || groupResult.error || "خطای نامشخص"}`
            });

            return new Response("OK");
          }

          // Create a one-member invite link; never fall back to a reusable public link.
            const inviteResult = await sendRequest("createChatInviteLink", {
              chat_id: Number(CHAT_ID_SAMBAH_B),
              member_limit: 1
            });

            const invitePayload = inviteResult?.result ?? inviteResult;
            const inviteCandidates = [
              invitePayload?.invite_link,
              invitePayload?.inviteLink,
              inviteResult?.invite_link,
              inviteResult?.inviteLink,
              typeof invitePayload === "string" ? invitePayload : ""
            ].filter(value => typeof value === "string" && value.trim());

            let rawInviteLink = inviteCandidates[0] || "";
            if (!rawInviteLink && invitePayload && typeof invitePayload === "object") {
              const serializedInvite = JSON.stringify(invitePayload);
              const marker = serializedInvite.toLowerCase().indexOf("https://ble.ir/");
              if (marker >= 0) {
                rawInviteLink = serializedInvite.slice(marker).split('"')[0].split("\\")[0].split(" ")[0];
              }
            }

            rawInviteLink = String(rawInviteLink).trim().replace(/[),.;]+$/, "");
            let inviteLink = "";
            try {
              const parsedInvite = new URL(rawInviteLink.startsWith("ble.ir/") ? "https://" + rawInviteLink : rawInviteLink);
              if ((parsedInvite.protocol === "https:" || parsedInvite.protocol === "http:") &&
                  parsedInvite.hostname.toLowerCase() === "ble.ir" &&
                  parsedInvite.pathname !== "/") {
                inviteLink = parsedInvite.href;
              }
            } catch {}

            if (!inviteResult?.ok || !inviteLink) {
              const resultKeys = invitePayload && typeof invitePayload === "object"
                ? Object.keys(invitePayload).join(", ") || "بدون فیلد"
                : typeof invitePayload;
              const failureReason = inviteResult?.description ||
                inviteResult?.error ||
                (inviteResult?.ok ? "API موفق بود اما لینک در پاسخ پیدا نشد؛ فیلدهای پاسخ: " + resultKeys : "پاسخ نامشخص از API بله");
              await sendRequest("sendMessage", {
                chat_id,
                text: `❌ ساخت لینک دعوت یک‌بارمصرف ناموفق بود.\\nدلیل: ${failureReason}`
              });
              return new Response("OK");
            }

            const pvResult = await sendRequest("sendMessage", {
              chat_id: targetId,
              text: `سلام ✨\n\nبرای ورود به گروه سمباح B از لینک اختصاصی زیر استفاده کن. این لینک فقط برای یک عضویت معتبر است:\n${inviteLink}`
            });

            if (pvResult?.ok) {
              await sendRequest("sendMessage", {
                chat_id,
                text: `✅ لینک دعوت یک‌بارمصرف برای کاربر ${targetUser.first_name || targetId} در پیام خصوصی ارسال شد.`
              });
            } else {
              const fallbackResult = await sendRequest("sendMessage", {
                chat_id,
                reply_to_message_id: msg.message_id,
                text: `⚠️ ارسال خصوصی به کاربر ممکن نشد؛ لینک یک‌بارمصرف را برای ارسال دستی دریافت کن:\n${inviteLink}`
              });

              if (!fallbackResult?.ok) {
                await sendRequest("sendMessage", {
                  chat_id,
                  text: `❌ لینک ساخته شد اما ارسال آن ناموفق بود. خطا: ${fallbackResult?.description || fallbackResult?.error || "نامشخص"}`
                });
              }
            }

            return new Response("OK");
        }

        // ===== Groups =====
        if (msg.text) {
          const text = msg.text.trim();

          // آمار گروه سمباح B؛ ادمین‌های ربات و مدیران گروه مجازند
          if (text === "آمار" && chat_id === CHAT_ID_SAMBAH_B) {
            let commandAllowed = isAdmin(user_id);
            if (!commandAllowed) {
              const requesterRole = await sendRequest("getChatMember", {
                chat_id: CHAT_ID_SAMBAH_B,
                user_id
              });
              const requesterStatus = String(requesterRole?.result?.status || "").toLowerCase();
              commandAllowed = requesterRole?.ok === true &&
                (requesterStatus === "administrator" || requesterStatus === "creator");
            }
            if (!commandAllowed) return new Response("OK");

            const memberCountResult = await sendRequest("getChatMembersCount", {
              chat_id: CHAT_ID_SAMBAH_B
            });
            const memberCount = memberCountResult?.ok === true &&
              Number.isFinite(Number(memberCountResult.result))
              ? Number(memberCountResult.result)
              : null;
            const activity = await getSambahStats(env);
            if (!activity) {
              await sendRequest("sendMessage", {
                chat_id: CHAT_ID_SAMBAH_B,
                text: "❌ دریافت آمار از حافظهٔ پایدار ناموفق بود. لطفاً کمی بعد دوباره تلاش کنید.",
                reply_to_message_id: msg.message_id
              });
              return new Response("OK");
            }
            const totalUsers = Object.keys(usersDB || {}).length;
            const bannedRegistered = Object.keys(usersDB || {})
              .filter(uid => bannedUsers.includes(String(uid))).length;

            const statsText = `📊 **گزارش فعالیت روزانه گروه سمباح B**

👥 اعضای فعلی: ${memberCount === null ? "نامشخص" : memberCount}
💬 کل پیام‌های ثبت‌شده: ${activity.total_messages || 0}

📝 متن: ${activity.text || 0}
🖼 عکس: ${activity.photo || 0}
🎬 ویدئو: ${activity.video || 0}
🎞 گیف: ${activity.gif || 0}
🎭 استیکر: ${activity.sticker || 0}
🎤 پیام صوتی: ${activity.voice || 0}
🎵 فایل صوتی: ${activity.audio || 0}
📎 فایل و سند: ${activity.document || 0}
⭕ ویدئوی گرد: ${activity.video_note || 0}
👤 مخاطب: ${activity.contact || 0}
📍 موقعیت مکانی: ${activity.location || 0}
🔗 پیام‌های دارای لینک: ${activity.links || 0}

➕ اعضای واردشده: ${activity.members_joined || 0}
➖ اعضای خارج‌شده: ${activity.members_left || 0}

🗃 کاربران ثبت‌شده در ربات: ${totalUsers}
🚫 بن‌شده‌های ثبت‌شده: ${bannedRegistered}

⏱ شروع آمار امروز: ${activity.started_at ? new Date(activity.started_at).toLocaleString("fa-IR", { timeZone: "Asia/Tehran" }) : "از اولین فعالیت ثبت‌شده"}`;

            await sendRequest("sendMessage", {
              chat_id: CHAT_ID_SAMBAH_B,
              text: statsText,
              parse_mode: "Markdown",
              reply_to_message_id: msg.message_id
            });
            return new Response("OK");
          }

          if (text === "دوز" && msg.reply_to_message) {
            const target_id = String(msg.reply_to_message.from.id);
            const target_name = msg.reply_to_message.from.first_name || "Player";
            if (target_id === user_id || BLOCKED_ROBOTS.includes(target_id)) return new Response("OK");
            games[chat_id] = {
              board: Array(16).fill(""), turn: "❌",
              p1: user_id, p2: target_id,
              p1_name: user_name, p2_name: target_name,
              active: true
            };
            await setKV(env, "games", games);
            await sendRequest("sendMessage", {
              chat_id,
              text: `🎮 **بازی دوز شروع شد!**\n\n❌ ${user_name}\n⭕️ ${target_name}`,
              reply_markup: getBoardKeyboard(games[chat_id].board)
            });
            return new Response("OK");
          }

          if ((text === "لینک" || text === "لینک ها") && chat_id === CHAT_ID_SAMBAH_B) {
            if (linksLocked) {
              await sendRequest("sendMessage", { chat_id, text: "⛔️ **لینک‌ها توسط ادمین قفل شده‌اند.**" });
            } else if (isLinkTimeBlocked()) {
              await sendRequest("sendMessage", { chat_id, text: "⏰ دریافت لینک از ساعت 23 الی 9 ممنوع است." });
            } else {
              await sendRequest("sendMessage", {
                chat_id,
                text: "𓄂𝗦𝗔𝗠𝗕𝗔𝗛𓆃\n🔗 لینک‌های رسمی سمباح\n\nبرای ورود به گروه‌ها و دنبال‌کردن اخبار سمباح، از لینک‌های زیر استفاده کنید:",
                parse_mode: "Markdown",
                reply_markup: await getLinksKeyboard(env)
              });
            }
            return new Response("OK");
          }

          if (text.includes("باطل کردن لینک") && chat_id === CHAT_ID_SAMBAH_B) {
            if (!isAdmin(user_id)) return new Response("OK");
            await sendRequest("sendMessage", { chat_id, text: "⏳ در حال باطل کردن لینک‌ها..." });
            const current = await getAdminData(env, "current_links", FALLBACK_LINKS);
            let report = "🔗 **گزارش:**\n\n";
            for (const c_id in CHATS_INFO) {
              if (current[c_id]) {
                await sendRequest("revokeChatInviteLink", { chat_id: c_id, invite_link: current[c_id] });
              }
              const res_new = await sendRequest("exportChatInviteLink", { chat_id: c_id });
              if (res_new.ok) {
                current[c_id] = res_new.result;
                report += `✅ **${CHATS_INFO[c_id]}**\n${res_new.result}\n\n`;
              } else {
                report += `❌ **${CHATS_INFO[c_id]}**\nدلیل: ${res_new.description || "نامشخص"}\n\n`;
              }
            }
            await setAdminData(env, "current_links", current);
            await sendRequest("sendMessage", { chat_id: user_id, text: report, parse_mode: "Markdown" });
            await sendRequest("sendMessage", { chat_id, text: "✅ **گزارش ارسال شد.**", parse_mode: "Markdown" });
            return new Response("OK");
          }
        }
      }

      // ========== CALLBACK QUERY ==========
      if (update.callback_query) {
        const cq = update.callback_query;
        const chat_id = String(cq.message.chat.id);
        const user_id = String(cq.from.id);
        const data = cq.data;

        // SAMBAH_FORCE_JOIN_V1: membership verification button
        if (data === "check_join") {
          if (isAdmin(user_id)) {
            await sendRequest("answerCallbackQuery", {
              callback_query_id: cq.id,
              text: "✅ دسترسی ادمین تأیید شد."
            });
            return new Response("OK");
          }

          const joinCheck = await checkSambahMembership(user_id);

          if (joinCheck.member) {
            await sendRequest("answerCallbackQuery", {
              callback_query_id: cq.id,
              text: "✅ عضویت شما تأیید شد."
            });
          } else {
            await sendRequest("answerCallbackQuery", {
              callback_query_id: cq.id,
              text: joinCheck.ok
                ? "❌ هنوز عضو کانال نیستید."
                : "⚠️ بررسی عضویت فعلاً ممکن نیست.",
              show_alert: true
            });

            await sendRequest("sendMessage", {
              chat_id,
              text: joinCheck.ok ? JOIN_GATE_TEXT : JOIN_ERROR_TEXT,
              reply_markup: JOIN_GATE_KEYBOARD
            });
          }

          return new Response("OK");
        }

        // Block other bot buttons for non-members too
        if (
          (chat_id === user_id || chat_id === CHAT_ID_SAMBAH_B) &&
          !isAdmin(user_id)
        ) {
          const joinCheck = await checkSambahMembership(user_id);

          if (!joinCheck.member) {
            await sendRequest("answerCallbackQuery", {
              callback_query_id: cq.id,
              text: joinCheck.ok
                ? "❌ ابتدا باید عضو کانال سمباح شوید."
                : "⚠️ بررسی عضویت ممکن نیست.",
              show_alert: true
            });

            await sendRequest("sendMessage", {
              chat_id,
              text: joinCheck.ok ? JOIN_GATE_TEXT : JOIN_ERROR_TEXT,
              reply_markup: JOIN_GATE_KEYBOARD
            });

            return new Response("OK");
          }
        }

        const message_id = cq.message.message_id;
        await sendRequest("answerCallbackQuery", { callback_query_id: cq.id });

        if (data === "unban_request") {
          for (const admin of BOT_ADMINS) {
            await sendRequest("sendMessage", { chat_id: admin, text: `📩 کاربر ${user_id} درخواست لغو بن داده است.` });
          }
          return new Response("OK");
        }
        if (data === "start_report") {
          await env.BALE_KV.put(`waiting_report_${user_id}`, "1");
          await sendRequest("sendMessage", { chat_id: user_id, text: "📝 **لطفاً گزارش، مشخصات معدنتان یا درخواست خود را به صورت یک متن بنویسید:**" });
          return new Response("OK");
        }
        if (data.startsWith("reply_report_")) {
          if (!isAdmin(user_id)) return new Response("OK");
          const reportId = data.split("_")[2];
          adminStates[user_id] = { step: "waiting_for_admin_reply", report_id: reportId };
          await setAdminState(env, user_id, adminStates[user_id]);
          await sendRequest("sendMessage", { chat_id: user_id, text: `📝 **لطفاً پاسخ خود به گزارش #${reportId} را بنویسید:**` });
          return new Response("OK");
        }
        if (data.startsWith("reply_admin_")) {
          const reportId = data.split("_")[2];
          await env.BALE_KV.put(`waiting_user_reply_${user_id}`, reportId);
          await sendRequest("sendMessage", { chat_id: user_id, text: `📝 **لطفاً پاسخ خود به ادمین (گزارش #${reportId}) را بنویسید:**` });
          return new Response("OK");
        }
        if (data.startsWith("doz_")) {
          const game = games[chat_id];
          if (!game || !game.active) return new Response("OK");
          const currentPlayer = game.turn === "❌" ? game.p1 : game.p2;
          if (user_id !== currentPlayer) return new Response("OK");
          const idx = parseInt(data.split("_")[1]);
          if (game.board[idx] !== "") return new Response("OK");
          const sym = game.turn;
          game.board[idx] = sym;

          if (checkWinner(game.board, sym)) {
            game.active = false;
            const winner_name = sym === "❌" ? game.p1_name : game.p2_name;
            await sendRequest("editMessageText", {
              chat_id, message_id,
              text: `🎉 **برنده:** ${sym} ${winner_name}`,
              reply_markup: getBoardKeyboard(game.board)
            });
          } else if (!game.board.includes("")) {
            game.active = false;
            await sendRequest("editMessageText", { chat_id, message_id, text: "🤝 **مساوی!**", reply_markup: getBoardKeyboard(game.board) });
          } else {
            game.turn = sym === "❌" ? "⭕️" : "❌";
            const next_name = game.turn === "❌" ? game.p1_name : game.p2_name;
            await sendRequest("editMessageText", {
              chat_id, message_id,
              text: `🎮 **دوز**\nنوبت: ${game.turn} ${next_name}`,
              reply_markup: getBoardKeyboard(game.board)
            });
          }
          await setKV(env, "games", games);
          return new Response("OK");
        }

        if (!isAdmin(user_id)) return new Response("OK");

        if (data === "admin_stats") {
          const totalUsers = Object.keys(usersDB || {}).length;

          const bannedRegistered = Object.keys(usersDB || {})
            .filter(uid => bannedUsers.includes(String(uid))).length;

          const freeUsers = totalUsers - bannedRegistered;
          const totalBanned = bannedUsers.length;
          const totalTickets = Object.keys(reports || {}).length;
          const totalAdmins = BOT_ADMINS.length;
          const groupActivity = await getSambahStats(env);

          const bannedPercent = totalUsers > 0
            ? ((bannedRegistered / totalUsers) * 100).toFixed(1)
            : "0.0";

          const statsText = `📊 **آمار ربات سمباح**

👥 کل کاربران ثبت‌شده: ${totalUsers}
✅ کاربران آزاد: ${freeUsers}
🚫 کاربران مسدودشده: ${bannedRegistered}
📋 کل شناسه‌های بن: ${totalBanned}
📩 تعداد تیکت‌ها: ${totalTickets}
👑 تعداد مدیران: ${totalAdmins}

📊 **آمار روزانه گروه سمباح B**
📅 تاریخ: ${groupActivity?.day_key || "نامشخص"}
💬 پیام‌های امروز: ${groupActivity?.total_messages ?? "نامشخص"}
➕ اعضای واردشده: ${groupActivity?.members_joined ?? "نامشخص"}
➖ اعضای خارج‌شده: ${groupActivity?.members_left ?? "نامشخص"}
🔗 پیام‌های دارای لینک: ${groupActivity?.links ?? "نامشخص"}

📈 درصد کاربران مسدودشده: ${bannedPercent}%`;

          await sendRequest("sendMessage", {
            chat_id: user_id,
            text: statsText,
            parse_mode: "Markdown"
          });

        } else if (data === "admin_ban") {
          adminStates[user_id] = { step: "waiting_for_ban_id" };
          const saved = await setAdminState(env, user_id, adminStates[user_id]);
          const check = { [user_id]: adminStateStore ? await adminStateStore.getAdminState(user_id) : null };
          if (!saved || check?.[user_id]?.step !== "waiting_for_ban_id") {
            console.error("ADMIN STATE VERIFY FAILED: ban", user_id);
            await sendRequest("sendMessage", {
              chat_id: user_id,
              text: "❌ ذخیره یا بازیابی وضعیت بن ناموفق بود. عملیات متوقف شد."
            });
            return new Response("OK");
          }
          await sendRequest("sendMessage", { chat_id: user_id, text: "🚫 **آیدی عددی کاربر را برای بن کردن بفرستید:**" });
        } else if (data === "admin_unban") {
          adminStates[user_id] = { step: "waiting_for_unban_id" };
          const saved = await setAdminState(env, user_id, adminStates[user_id]);
          const check = { [user_id]: adminStateStore ? await adminStateStore.getAdminState(user_id) : null };
          if (!saved || check?.[user_id]?.step !== "waiting_for_unban_id") {
            console.error("ADMIN STATE VERIFY FAILED: unban", user_id);
            await sendRequest("sendMessage", {
              chat_id: user_id,
              text: "❌ ذخیره یا بازیابی وضعیت آنبن ناموفق بود. عملیات متوقف شد."
            });
            return new Response("OK");
          }
          await sendRequest("sendMessage", { chat_id: user_id, text: "✅ **آیدی عددی کاربر را برای آنبن کردن بفرستید:**" });
        } else if (data === "list_banned") {
          if (bannedUsers.length) {
            const report = "🚫 **کاربران بن شده:**\n\n" + bannedUsers.map(id => `👤 آیدی: \`${id}\``).join("\n");
            await sendRequest("sendMessage", { chat_id: user_id, text: report, parse_mode: "Markdown" });
          } else {
            await sendRequest("sendMessage", { chat_id: user_id, text: "✅ هیچ کاربری بن نشده است." });
          }
        } else if (data === "find_owls") {
          const owls = Object.entries(usersDB)
            .filter(([_, uname]) => uname.includes("𓅓") || uname.includes("🦉"))
            .map(([uid, uname]) => `🦉 ${uname} | \`${uid}\``);
          if (owls.length) {
            await sendRequest("sendMessage", { chat_id: user_id, text: "🚨 **جغدها:**\n\n" + owls.join("\n"), parse_mode: "Markdown" });
          } else {
            await sendRequest("sendMessage", { chat_id: user_id, text: "✅ جغدی یافت نشد." });
          }
        } else if (data === "lock_links") {
          const saved = await setAdminData(env, "links_locked", true);
          await sendRequest("sendMessage", {
            chat_id: user_id,
            text: saved === true
              ? "🔒 لینک‌ها قفل شد."
              : "❌ ذخیره قفل لینک ناموفق بود."
          });
        } else if (data === "unlock_links") {
          const saved = await setAdminData(env, "links_locked", false);
          await sendRequest("sendMessage", {
            chat_id: user_id,
            text: saved === true
              ? "🔓 لینک‌ها باز شد."
              : "❌ ذخیره بازکردن لینک ناموفق بود."
          });
        } else if (data === "mod_spam_toggle" || data === "mod_ads_toggle") {
          const current = await getAdminData(env, "moderation_settings", { spam: true, ads: true });
          const next = {
            spam: current?.spam !== false,
            ads: current?.ads !== false
          };
          if (data === "mod_spam_toggle") next.spam = !next.spam;
          if (data === "mod_ads_toggle") next.ads = !next.ads;
          const saved = await setAdminData(env, "moderation_settings", next);
          await sendRequest("sendMessage", {
            chat_id: user_id,
            text: saved === true
              ? `🛡️ تنظیمات مدیریت گروه ذخیره شد.\nضداسپم: ${next.spam ? "روشن" : "خاموش"}\nضدتبلیغ: ${next.ads ? "روشن" : "خاموش"}`
              : "❌ ذخیره تنظیمات مدیریت گروه ناموفق بود."
          });
        } else if (data === "admin_broadcast") {
          adminStates[user_id] = { step: "choose_target" };
          await setAdminState(env, user_id, adminStates[user_id]);
          const kb = JSON.stringify({ inline_keyboard: [[{ text: "پیوی همه", callback_data: "target_pv" }], [{ text: "گروه سمباح B", callback_data: "target_group" }], [{ text: "🌐 همه‌جا", callback_data: "target_all" }]] });
          await sendRequest("sendMessage", { chat_id: user_id, text: "🎯 کجا؟", reply_markup: kb });
        } else if (data === "change_video") {
          adminStates[user_id] = { step: "waiting_for_video" };
          await setAdminState(env, user_id, adminStates[user_id]);
          await sendRequest("sendMessage", { chat_id: user_id, text: "🎬 **فیلم جدید رو بفرست:**" });
        } else if (data === "target_pv") {
          adminStates[user_id] = { step: "get_text", target: "pv" };
          const saved = await setAdminState(env, user_id, adminStates[user_id]);
          const check = { [user_id]: adminStateStore ? await adminStateStore.getAdminState(user_id) : null };
          if (!saved || check?.[user_id]?.step !== "get_text" || check?.[user_id]?.target !== "pv") {
            console.error("ADMIN STATE VERIFY FAILED: broadcast PV", user_id);
            await sendRequest("sendMessage", {
              chat_id: user_id,
              text: "❌ ذخیره یا بازیابی وضعیت پیام همگانی ناموفق بود."
            });
            return new Response("OK");
          }
          await sendRequest("sendMessage", { chat_id: user_id, text: "📝 متن رو بفرست:" });
        } else if (data === "target_group") {
          adminStates[user_id] = {
            step: "get_broadcast_text",
            target: "sambah_b"
          };

          const saved = await setAdminState(env, user_id, adminStates[user_id]);

          await sendRequest("sendMessage", {
            chat_id: user_id,
            text: saved
              ? "📝 متن پیام برای گروه سمباح B رو بفرست:"
              : "❌ ذخیره وضعیت پیام همگانی ناموفق بود."
          });
        } else if (data === "target_all") {
          adminStates[user_id] = {
            step: "get_broadcast_text",
            target: "all"
          };

          const saved = await setAdminState(env, user_id, adminStates[user_id]);

          await sendRequest("sendMessage", {
            chat_id: user_id,
            text: saved
              ? "📝 متن پیام برای پیوی همه کاربران و گروه سمباح B رو بفرست:"
              : "❌ ذخیره وضعیت پیام همگانی ناموفق بود."
          });
        } else if (data.startsWith("broadcast_")) {
          const target_cid = data.slice("broadcast_".length);
          if (target_cid !== CHAT_ID_SAMBAH_B) {
            await sendRequest("sendMessage", {
              chat_id: user_id,
              text: "❌ این گروه در فهرست گروه‌های مجاز نیست."
            });
            return new Response("OK");
          }
          adminStates[user_id] = { step: "get_broadcast_text", target: "sambah_b" };
          const saved = await setAdminState(env, user_id, adminStates[user_id]);
          await sendRequest("sendMessage", {
            chat_id: user_id,
            text: saved ? "📝 متن پیام برای گروه سمباح B رو بفرست:" : "❌ ذخیره وضعیت پیام همگانی ناموفق بود."
          });
        }
        return new Response("OK");
      }

      return new Response("OK");
    } catch (err) {
      console.error("WORKER MAIN ERROR:", err);
      return new Response("OK", { status: 200 });
    }
  }
};
