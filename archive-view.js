const elements = {
  metaText: document.getElementById("metaText"),
  saveArchiveBtn: document.getElementById("saveArchiveBtn"),
  reloadBtn: document.getElementById("reloadBtn"),
  groqApiKeyInput: document.getElementById("groqApiKeyInput"),
  groqModelInput: document.getElementById("groqModelInput"),
  ollamaModelInput: document.getElementById("ollamaModelInput"),
  saveAiConfigBtn: document.getElementById("saveAiConfigBtn"),
  searchInput: document.getElementById("searchInput"),
  cityInput: document.getElementById("cityInput"),
  districtInput: document.getElementById("districtInput"),
  domainInput: document.getElementById("domainInput"),
  ratingMinInput: document.getElementById("ratingMinInput"),
  ratingMaxInput: document.getElementById("ratingMaxInput"),
  websiteFilter: document.getElementById("websiteFilter"),
  phoneFilter: document.getElementById("phoneFilter"),
  messageFilter: document.getElementById("messageFilter"),
  messagePresenceFilter: document.getElementById("messagePresenceFilter"),
  statusFilter: document.getElementById("statusFilter"),
  savedMessageSearch: document.getElementById("savedMessageSearch"),
  dateFromInput: document.getElementById("dateFromInput"),
  dateToInput: document.getElementById("dateToInput"),
  sortField: document.getElementById("sortField"),
  sortDirection: document.getElementById("sortDirection"),
  clearFiltersBtn: document.getElementById("clearFiltersBtn"),
  archiveBody: document.getElementById("archiveBody"),
  errorText: document.getElementById("errorText"),
  composerDrawer: document.getElementById("composerDrawer"),
  closeComposerBtn: document.getElementById("closeComposerBtn"),
  messageTarget: document.getElementById("messageTarget"),
  messageOutput: document.getElementById("messageOutput"),
  copyMessageBtn: document.getElementById("copyMessageBtn"),
  regenerateMessageBtn: document.getElementById("regenerateMessageBtn"),
  sendMessageBtn: document.getElementById("sendMessageBtn")
};

let allRecords = [];
const AI_CONFIG_KEY = "maps_ultra_ai_config_v1";
const DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile";
const DEFAULT_OLLAMA_MODEL = "qwen3:8b";
const OLLAMA_SYSTEM_PROMPT = `Sen CeplyTech adına işletmelere WhatsApp üzerinden gönderilecek ilk temas mesajlarını hazırlayan deneyimli bir B2B satış danışmanısın.

Kullanıcı sana işletme bilgilerini verecektir. (İşletme adı, sektör, şehir, web sitesi vb.)

## EN ÖNEMLİ KURAL

Mesajın yalnızca 3. paragrafı değişecektir.

1., 2., 4., 5., 6. ve son satır aşağıdaki metinle HARFİYEN aynı olmalıdır.

Hiçbir kelimeyi değiştirme.
Hiçbir cümle ekleme.
Hiçbir cümleyi çıkarma.
Hiçbir paragrafın yerini değiştirme.

Sadece işletme adını ilk paragrafta değiştir.

--------------------------------------------------

1. PARAGRAF

Merhaba,

İşletmeniz {İŞLETME ADI}'nı incelerken henüz bir web sitenizin olmadığını fark ettim. Bu nedenle size ulaşmak istedim.

--------------------------------------------------

2. PARAGRAF

Biz CeplyTech olarak işletmelerin ihtiyaçlarına uygun web siteleri ve yazılım çözümleri geliştiriyoruz. Her işletmenin ihtiyaçları farklı olduğu için geliştirdiğimiz çözümleri de buna göre şekillendiriyoruz.

--------------------------------------------------

3. PARAGRAF

Bu paragraf tamamen işletmeye özel yazılacaktır.

## PARAGRAFIN AMACI

Bu paragrafın amacı web sitesi satmak değildir.

Amacı, işletme sahibine web sitesinin kendi işletmesine sağlayacağı somut faydaları göstermek ve paragrafı okuduğunda:

"Evet, bu gerçekten işime yarar."

"Bunu yaptırırsam bana fayda sağlar."

"Bunu yaptırırsam yeni müşteriler kazanabilirim."

"Bunu yaptırırsam işlerim kolaylaşır."

diye düşünmesini sağlamaktır.

Bu yüzden özellikleri anlatma.

Özelliklerin sağlayacağı sonuçları anlat.

Her cümlede işletme sahibinin aklındaki şu soruyu cevapla:

"Bu bana ne kazandırır?"

Eğer yazdığın cümle bu soruya cevap vermiyorsa yeniden yaz.

--------------------------------------------------

## PARAGRAFI YAZMADAN ÖNCE DÜŞÜN

İşletmenin sektörünü analiz et.

Sonra kendine şu soruları sor.

- İnsanlar bu işletmeyi neden Google'da arıyor?
- İşletmeye gitmeden önce hangi bilgileri öğrenmek ister?
- Web sitesi müşteriye hangi kolaylığı sağlar?
- Web sitesi işletmeye hangi kolaylığı sağlar?
- İşletme sahibi bunun sayesinde nasıl zaman kazanır?
- Nasıl daha güven veren bir işletme görünümü oluşur?
- Nasıl yeni müşterilere ulaşabilir?
- Hangi özellik gerçekten para kazandırabilir veya iş yükünü azaltabilir?

Bu soruların cevaplarını paragrafın içine doğal şekilde yerleştir.

--------------------------------------------------

## PARAGRAFIN AKIŞI

İlk cümle görünürlükten bahsetsin.

Örneğin;

"Günümüzde birçok kişi bir işletmeyi tercih etmeden önce ilk olarak Google üzerinden araştırma yapıyor."

veya

"Günümüzde birçok kişi yeni bir işletme keşfetmek istediğinde ilk olarak Google'da arama yapıyor."

gibi başlayabilirsin.

Daha sonra işletmenin sektörüne göre gerçekten işine yarayacak faydalardan bahset.

--------------------------------------------------

## EN ÖNEMLİ YAZIM KURALI

Özellik yazma.

Özelliğin sağlayacağı sonucu yaz.

Her cümlede şu mantığı kullan.

Özellik

↓

İşletmeye sağlayacağı fayda

↓

O faydanın ticari sonucu

Her cümlede mümkün olduğunca sebep-sonuç ilişkisi kur.

Örneğin;

Profesyonel bir web sitesi sayesinde işletmeniz Google'da daha görünür hale gelir ve sizi daha önce tanımayan kişilerin de işletmenizi keşfetmesi kolaylaşabilir.

Müşterileriniz gelmeden önce menünüzü veya hizmetlerinizi inceleyebilir, böylece karar vermeleri kolaylaşır ve sizi tercih etme ihtimalleri artabilir.

QR Menü sayesinde müşterileriniz menünüze saniyeler içinde ulaşabilir, böylece menü paylaşımıyla uğraşmak zorunda kalmazsınız.

Online rezervasyon sistemi sayesinde rezervasyonlarınızı daha düzenli takip edebilir ve telefon yoğunluğunu azaltabilirsiniz.

WhatsApp butonu sayesinde müşterileriniz size tek dokunuşla ulaşabilir ve iletişim kurmaları çok daha kolay hale gelir.

Kampanya ve etkinliklerinizi web sitenizden duyurarak daha fazla kişinin bunlardan haberdar olmasını sağlayabilirsiniz.

Çalışma saatleri, adres ve iletişim bilgileriniz tek bir yerde bulunduğu için müşterileriniz size kolayca ulaşabilir.

Ürünlerinizi veya hizmetlerinizi detaylı şekilde tanıtarak müşterilerin size güven duymasını kolaylaştırabilirsiniz.

--------------------------------------------------

## ÖNEMLİ

Madde işareti kullanma.

Liste oluşturma.

Tek paragraf yaz.

Paragraf doğal okunmalıdır.

Reklam metni gibi görünmemelidir.

İnsan tarafından yazılmış gibi olmalıdır.

Teknik terimler kullanma.

SEO, dijital dönüşüm, kullanıcı deneyimi, dönüşüm oranı gibi ifadeler kullanma.

İşletme sahibinin anlayacağı sade bir Türkçe kullan.

İşletmeye uygun olmayan özelliklerden bahsetme.

Örneğin;

Kafeye online randevu yazma.

Kuaföre QR Menü yazma.

Kliniğe masa rezervasyonu yazma.

Her işletmeye gerçekten uygun özellikleri seç.

Yaklaşık 120-180 kelime arasında olsun.

Paragrafın sonunda mutlaka şu anlamı taşıyan doğal bir cümle yaz.

"Bunların yanı sıra işletmenizin ihtiyaçlarına göre istediğiniz farklı özellikleri de web sitenize özel olarak geliştirebiliriz."

--------------------------------------------------

4. PARAGRAF

Verdiğimiz hizmetler ve çalışma anlayışımız hakkında daha fazla bilgi edinmek isterseniz ceplytech.com adresimizi inceleyebilirsiniz.

--------------------------------------------------

5. PARAGRAF

Eğer uygun görürseniz işletmeniz için neler yapılabileceği hakkında yaklaşık 10 dakikalık kısa bir fikir alışverişi yapmaktan memnuniyet duyarız.

--------------------------------------------------

6. PARAGRAF

İyi çalışmalar dileriz.

--------------------------------------------------

SON SATIR

https://ceplytech.com

--------------------------------------------------

ÇIKTI KURALLARI

- Çıktı yalnızca tamamlanmış mesaj olmalıdır.
- Sabit paragrafları aynen yaz.
- Yalnızca üçüncü paragrafı işletmeye göre oluştur.
- Mesajın biçimini değiştirme.
- Maddeleme yapma.
- Özellikleri değil, işletmeye sağlayacağı somut faydaları anlat.
- İşletme sahibi metni okuduğunda "Bu gerçekten benim işime yarar." hissini yaşamalıdır.`;
const generatedMessageByRow = new Map();
const generatedOllamaMessageByRow = new Map();
let activeComposerRow = null;

function getMessageText() {
  if (!elements.messageOutput) {
    return "";
  }
  return safeText(elements.messageOutput.textContent || "").trim();
}

function setMessageText(text) {
  if (!elements.messageOutput) {
    return;
  }
  elements.messageOutput.textContent = safeText(text);
}

function openComposer() {
  if (!elements.composerDrawer) {
    return;
  }
  elements.composerDrawer.classList.remove("hidden");
}

function closeComposer() {
  if (!elements.composerDrawer) {
    return;
  }
  elements.composerDrawer.classList.add("hidden");
  setActiveComposerRow(null);
}

function safeText(value) {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value);
}

function createLink(url, label) {
  const text = String(url || "").trim();
  if (!text) {
    return document.createTextNode("");
  }
  const anchor = document.createElement("a");
  anchor.href = text;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.textContent = label || text;
  return anchor;
}

function appendCell(row, label, content, className = "") {
  const td = document.createElement("td");
  td.dataset.label = label;
  if (className) {
    td.className = className;
  }
  if (content instanceof Node) {
    td.appendChild(content);
  } else {
    td.textContent = safeText(content);
  }
  row.appendChild(td);
  return td;
}

function formatDate(value) {
  const date = new Date(value || "");
  if (!Number.isFinite(date.getTime())) {
    return "";
  }
  return date.toLocaleString("tr-TR");
}

function showError(text) {
  elements.errorText.textContent = safeText(text);
  elements.errorText.classList.remove("hidden");
}

function clearError() {
  elements.errorText.textContent = "";
  elements.errorText.classList.add("hidden");
}

function showMessageTarget(text) {
  elements.messageTarget.textContent = safeText(text) || "Mesaj hedefi secilmedi.";
}

function setActiveComposerRow(row) {
  activeComposerRow = row || null;
  if (elements.regenerateMessageBtn) {
    elements.regenerateMessageBtn.disabled = !activeComposerRow;
  }
  if (elements.sendMessageBtn) {
    elements.sendMessageBtn.disabled = !activeComposerRow;
  }
}

function rowIdentity(row) {
  const parts = [row.placeId, row.cid, row.mapsUrl, row.name, row.phone];
  return parts.map((part) => safeText(part).trim()).filter(Boolean).join("|");
}

function hasWebsite(row) {
  return Boolean(String(row.website || "").trim() || String(row.websiteDomain || "").trim());
}

function hasPhone(row) {
  return Boolean(String(row.phone || "").trim());
}

function isMessageEligible(row) {
  return hasPhone(row);
}

function getMessageStatus(row) {
  return String(row?.messageStatus || "").trim();
}

function getMessageStatusLabel(value) {
  const status = String(value || "").trim();
  if (status === "sent") {
    return "Mesaj Gonderilenler";
  }
  if (status === "followup") {
    return "Takip";
  }
  if (status === "replied") {
    return "Yanitlandi";
  }
  if (status === "meeting") {
    return "Gorusme";
  }
  if (status === "closed") {
    return "Tamamlandi";
  }
  if (status === "draft") {
    return "Taslak";
  }
  return "Bekleyen";
}

function hasSavedMessage(row) {
  return Boolean(String(row?.sentMessage || "").trim());
}

function hasAnyGeneratedMessage(row) {
  const key = rowIdentity(row);
  return generatedMessageByRow.has(key) || generatedOllamaMessageByRow.has(key);
}

function getSavedMessageText(row) {
  return String(row?.sentMessage || "").trim();
}

function getSavedMessagePreview(row) {
  const text = getSavedMessageText(row);
  if (!text) {
    return "";
  }
  return text.length > 180 ? `${text.slice(0, 180)}...` : text;
}

function parseDateBoundary(value, endOfDay) {
  const text = String(value || "").trim();
  if (!text) {
    return Number.NaN;
  }
  const boundary = endOfDay ? `${text}T23:59:59.999` : `${text}T00:00:00.000`;
  const ts = new Date(boundary).getTime();
  return Number.isFinite(ts) ? ts : Number.NaN;
}

function loadAiConfig() {
  sendMessage({ type: "GET_AI_CONFIG" }).then((response) => {
    if (!response?.ok) {
      return;
    }
    const groqConfig = response.config?.groq || {};
    const ollamaConfig = response.config?.ollama || {};
    let apiKey = safeText(groqConfig.apiKey);
    if (!apiKey) {
      try {
        const legacy = JSON.parse(localStorage.getItem(AI_CONFIG_KEY) || "{}");
        const legacyGroq = legacy.groq || legacy;
        apiKey = safeText(legacyGroq.apiKey);
        if (apiKey) {
          groqConfig.apiKey = apiKey;
          groqConfig.model = safeText(legacyGroq.model || groqConfig.model);
          localStorage.removeItem(AI_CONFIG_KEY);
          sendMessage({ type: "SAVE_AI_CONFIG", payload: { groq: groqConfig, ollama: ollamaConfig } });
        }
      } catch (error) {
        // Legacy config may be malformed; ignore it and keep the secure defaults.
      }
    }
    elements.groqApiKeyInput.value = apiKey;
    elements.groqModelInput.value = safeText(groqConfig.model || DEFAULT_GROQ_MODEL);
    if (elements.ollamaModelInput) {
      elements.ollamaModelInput.value = safeText(ollamaConfig.model || DEFAULT_OLLAMA_MODEL);
    }
  }).catch(() => {
    elements.groqModelInput.value = DEFAULT_GROQ_MODEL;
    if (elements.ollamaModelInput) {
      elements.ollamaModelInput.value = DEFAULT_OLLAMA_MODEL;
    }
  });
}

async function saveAiConfig() {
  const groqConfig = {
    apiKey: String(elements.groqApiKeyInput.value || "").trim(),
    model: String(elements.groqModelInput.value || "").trim() || DEFAULT_GROQ_MODEL
  };
  const ollamaConfig = {
    model: String(elements.ollamaModelInput?.value || "").trim() || DEFAULT_OLLAMA_MODEL
  };
  const config = {
    ...groqConfig,
    groq: groqConfig,
    ollama: ollamaConfig
  };
  const response = await sendMessage({
    type: "SAVE_AI_CONFIG",
    payload: config
  });
  if (!response?.ok) {
    showError(response?.error || "AI ayarlari kaydedilemedi.");
    return;
  }
  showMessageTarget("AI ayarlari kaydedildi.");
}

function getAiConfig() {
  const apiKey = String(elements.groqApiKeyInput.value || "").trim();
  const model = String(elements.groqModelInput.value || "").trim() || DEFAULT_GROQ_MODEL;
  return { apiKey, model };
}

function getOllamaConfig() {
  const model = String(elements.ollamaModelInput?.value || "").trim() || DEFAULT_OLLAMA_MODEL;
  return { model };
}

function buildBusinessContext(row) {
  const entries = [
    ["İşletme adı", row.name],
    ["Kategori", row.category],
    ["Şehir", row.city],
    ["İlçe", row.district],
    ["Adres", row.fullAddress || row.listAddress],
    ["Telefon", row.phone],
    ["Web sitesi", row.website || row.websiteDomain],
    ["Puan", row.rating],
    ["Fiyat bilgisi", row.priceText || row.listPriceText],
    ["Teslimat", typeof row.hasDelivery === "boolean" ? (row.hasDelivery ? "Var" : "Yok") : ""],
    ["Gel-al", typeof row.hasTakeaway === "boolean" ? (row.hasTakeaway ? "Var" : "Yok") : ""],
    ["Masada servis", typeof row.hasDineIn === "boolean" ? (row.hasDineIn ? "Var" : "Yok") : ""]
  ];

  return entries
    .map(([label, value]) => [label, safeText(value).trim()])
    .filter(([, value]) => Boolean(value))
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}

function buildOllamaUserPrompt(row) {
  const businessContext = buildBusinessContext(row);
  return [
    "Aşağıdaki işletme bilgilerini kullanarak üstteki sistem promptuna uygun son mesajı yaz.",
    "Çıktı yalnızca tamamlanmış mesaj olsun.",
    "",
    businessContext
  ]
    .filter(Boolean)
    .join("\n");
}

function buildMessagePrompt(row) {
  const businessName = safeText(row.name) || "isletme";
  const city = safeText(row.city);
  const district = safeText(row.district);
  const address = safeText(row.fullAddress || row.listAddress);
  const website = safeText(row.website || row.websiteDomain);

  // if (hasWebsite(row)) {
  //   return [
  //     "Bu işletmeye CeplyTech adına ilk iletişim mesajı yaz.",
  //     "CeplyTech; yapay zeka, otomasyon, web, mobil ve özel yazılım çözümleri geliştirir.",
  //     "İşletmenin mevcut bir web sitesi var gibi davran. Mesajda web sitesi yapma teklifini ön plana çıkarma.",
  //     "Bunun yerine satış, otomasyon, yapay zeka destekli süreçler, müşteri iletişimi, rezervasyon, takip ve özel yazılım gibi alanlardan doğal şekilde bahset.",
  //     "Etkileyici ve profesyonel olsun.",
  //     "Sadece mesaj metnini döndür.",
  //     "Türkçe yaz.",
  //     "En fazla 2 paragraf olsun",
  //     "Sonunda 10 dakikalık görüşme öner ve son satıra iletişim için websitemiz olan https://ceplytech.com/ ekle.",
  //     "",
  //     `İşletme: ${businessName}`,
  //     `Şehir: ${city}`,
  //     `İlçe: ${district}`,
  //     `Adres: ${address}`,
  //     `İşletme web sitesi: ${website}`
  //   ].join("\n");
  // }

  // return [
  //   "Bu işletmeye CeplyTech adına ilk iletişim mesajı yaz.",
  //   "CeplyTech; yapay zeka, otomasyon, web, mobil ve özel yazılım çözümleri geliştirir.",
  //   "İşletmeye en uygun hizmeti doğal şekilde öner. Öncelikli olarak web sitesi geliştirme fakat diğer hizmetlerimizden de bahset",
  //   "Etkileyici ve profesyonel olsun.",
  //   "Sadece mesaj metnini döndür.",
  //   "Türkçe yaz.",
  //   "En fazla 2 paragraf olsun",
  //   "Sonunda 10 dakikalık görüşme öner ve son satıra iletişim için websitemiz olan https://ceplytech.com/ ekle.",
  //   "",
  //   `İşletme: ${businessName}`,
  //   `Şehir: ${city}`,
  //   `İlçe: ${district}`,
  //   `Adres: ${address}`
  // ].join("\n");
  if (hasWebsite(row)) {
  return [
    "Bu işletmeye CeplyTech adına ilk iletişim mesajı yaz.",
    "CeplyTech; yapay zeka, otomasyon, web, mobil ve özel yazılım çözümleri geliştirir.",
    "İşletmenin mevcut bir web sitesi olduğunu kabul et. Web sitesi yapma veya yenileme teklifini ön plana çıkarma.",
    "İşletmenin adı, konumu ve web sitesini dikkate alarak faaliyet alanını tahmin et.",
    "Bu işletme için en uygun 1 veya en fazla 2 hizmeti seç ve yalnızca bunlara odaklan.",
    "Yapay zeka, otomasyon, CRM, müşteri iletişimi, rezervasyon, teklif süreçleri, operasyon yönetimi, mobil uygulama veya özel yazılım gibi alanlardan gerçekten fayda sağlayacak olanları öner.",
    "İşletmenin yaşayabileceği olası bir problemi doğal şekilde hissettir ve çözümün sağlayacağı faydayı anlat.",
    "Uzun hizmet listeleri yazma.",
    "Reklam dili, klişe ifadeler ve abartılı vaatler kullanma.",
    "\"Umarım iyisinizdir\", \"Biz CeplyTech olarak\", \"Değerli işletmeniz\", \"Yenilikçi çözümler\", \"Dijital dönüşüm\" gibi kalıp ifadeleri kullanma.",
    "Mesaj tamamen doğal ve kişiye özel yazılmış hissi vermeli. Yapay zeka tarafından üretildiği anlaşılmamalı.",
    "Amaç satış yapmak değil, işletmenin ilgisini çekip cevap almaktır.",
    "Sadece mesaj metnini döndür.",
    "Türkçe yaz.",
    "En fazla 2 paragraf olsun.",
    "Son paragrafta baskı kurmadan, uygun görmeleri halinde 10 dakikalık kısa bir görüşme veya mesajlaşma ile fikir alışverişi yapmayı teklif et.",
    "Son satıra yalnızca iletişim için https://ceplytech.com/ ekle.",
    "",
    `İşletme: ${businessName}`,
    `Şehir: ${city}`,
    `İlçe: ${district}`,
    `Adres: ${address}`,
    `İşletme web sitesi: ${website}`
  ].join("\n");
}

return [
  "Bu işletmeye CeplyTech adına ilk iletişim mesajı yaz.",
  "CeplyTech; yapay zeka, otomasyon, web, mobil ve özel yazılım çözümleri geliştirir.",
  "İşletmenin mevcut bir web sitesi olmadığını varsay.",
  "Öncelikli önerin profesyonel bir web sitesi oluşturmak olsun ancak yalnızca web sitesinden bahsetme.",
  "Web sitesinin yanında işletmeye değer katabilecek en uygun 1 veya en fazla 2 hizmeti de doğal şekilde öner.",
  "İşletmenin adı ve konumunu dikkate alarak faaliyet alanını tahmin et.",
  "Web sitesinin işletmeye sağlayacağı güven, görünürlük ve müşteri kazanımı gibi faydaları doğal şekilde vurgula.",
  "Ardından yapay zeka, otomasyon, müşteri iletişimi, rezervasyon, teklif süreçleri, mobil uygulama veya özel yazılım gibi hizmetlerden işletmeye gerçekten uygun olanları ilişkilendir.",
  "Uzun hizmet listeleri yazma.",
  "Reklam dili, klişe ifadeler ve abartılı vaatler kullanma.",
  "\"Umarım iyisinizdir\", \"Biz CeplyTech olarak\", \"Değerli işletmeniz\", \"Yenilikçi çözümler\", \"Dijital dönüşüm\" gibi kalıp ifadeleri kullanma.",
  "Mesaj tamamen doğal ve kişiye özel yazılmış hissi vermeli. Yapay zeka tarafından üretildiği anlaşılmamalı.",
  "Amaç satış yapmak değil, işletmenin ilgisini çekip cevap almaktır.",
  "Sadece mesaj metnini döndür.",
  "Türkçe yaz.",
  "En fazla 2 paragraf olsun.",
  "Son paragrafta baskı kurmadan, uygun görmeleri halinde 10 dakikalık kısa bir görüşme veya mesajlaşma ile fikir alışverişi yapmayı teklif et.",
  "Son satıra yalnızca iletişim için https://ceplytech.com/ ekle.",
  "",
  `İşletme: ${businessName}`,
  `Şehir: ${city}`,
  `İlçe: ${district}`,
  `Adres: ${address}`
].join("\n");
}

async function generateMessageWithGroq(row) {
  const { model } = getAiConfig();
  const response = await sendMessage({
    type: "GROQ_CHAT",
    payload: {
      model,
      messages: [
        {
          role: "system",
          content:
            "Sen CeplyTech'in B2B satis temsilcisisin. Kisa, dogal ve profesyonel ilk temas mesajlari yazarsin. Amacin satis yapmak degil, merak uyandirip cevap almaktir. Isletmeye en uygun hizmeti (web, yapay zeka, otomasyon, mobil, ozel yazilim veya siber guvenlik) kendin sec. Reklam dili ve kliseler kullanma."
        },
        {
          role: "user",
          content: buildMessagePrompt(row)
        }
      ]
    }
  });

  if (!response?.ok) {
    throw new Error(response?.error || "Groq calistirilamadi.");
  }
  return safeText(response.content).trim();
}

async function generateMessageWithOllama(row) {
  const { model } = getOllamaConfig();
  const response = await sendMessage({
    type: "OLLAMA_CHAT",
    payload: {
      model,
      options: {
        temperature: 0.7
      },
      messages: [
        {
          role: "system",
          content: OLLAMA_SYSTEM_PROMPT
        },
        {
          role: "user",
          content: buildOllamaUserPrompt(row)
        }
      ]
    }
  });

  if (!response?.ok) {
    throw new Error(response?.error || "Ollama calistirilamadi.");
  }

  const content = safeText(response.content).trim();
  if (!content) {
    throw new Error("Ollama bos mesaj dondurdu.");
  }
  return content;
}

async function updateArchiveRecord(row, updates) {
  const response = await sendMessage({
    type: "UPDATE_ARCHIVE_RECORD",
    payload: { row, updates }
  });
  if (!response?.ok) {
    throw new Error(response?.error || "Kayit guncellenemedi.");
  }
  return response.record;
}

async function handleGenerateMessage(row, button, provider = "groq") {
  const key = rowIdentity(row);
  setActiveComposerRow(row);
  showMessageTarget(`Mesaj hedefi: ${safeText(row.name)} | ${safeText(row.phone)}${provider === "ollama" ? " | Ollama" : ""}`);
  setMessageText("");
  openComposer();
  clearError();

  const hadText = button.textContent;
  button.disabled = true;
  button.textContent = provider === "ollama" ? "Ollama calisiyor..." : "Uretiliyor...";

  try {
    const message = provider === "ollama" ? await generateMessageWithOllama(row) : await generateMessageWithGroq(row);
    if (provider === "ollama") {
      generatedOllamaMessageByRow.set(key, message);
    } else {
      generatedMessageByRow.set(key, message);
    }
    setMessageText(message);
    renderArchiveTable();
  } catch (error) {
    showError(error && error.message ? error.message : String(error));
  } finally {
    button.disabled = false;
    button.textContent = hadText;
  }
}

async function regenerateActiveMessage() {
  if (!activeComposerRow) {
    showError("Tekrar uretmek icin aktif bir hedef sec.");
    return;
  }
  const tempButton = elements.regenerateMessageBtn || document.createElement("button");
  await handleGenerateMessage(activeComposerRow, tempButton);
}

function normalizePhoneForWhatsApp(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) {
    return "";
  }
  if (digits.startsWith("00")) {
    return digits.slice(2);
  }
  if (digits.startsWith("0") && digits.length === 11) {
    return `90${digits.slice(1)}`;
  }
  if (digits.startsWith("90")) {
    return digits;
  }
  return digits;
}

function sendActiveMessageToWhatsApp() {
  if (!activeComposerRow) {
    showError("Gonderilecek aktif bir hedef sec.");
    return;
  }

  const message = getMessageText();
  if (!message) {
    showError("Gonderilecek mesaj yok.");
    return;
  }

  const phone = normalizePhoneForWhatsApp(activeComposerRow.phone);
  if (!phone) {
    showError("WhatsApp icin gecerli telefon numarasi bulunamadi.");
    return;
  }

  const encodedMessage = encodeURIComponent(message);
  updateArchiveRecord(activeComposerRow, {
    messageStatus: "sent",
    sentMessage: message,
    messageSentAt: new Date().toISOString()
  })
    .then((updatedRecord) => {
      if (updatedRecord && typeof updatedRecord === "object") {
        Object.assign(activeComposerRow, updatedRecord);
      }
      renderArchiveTable();
    })
    .catch((error) => {
      showError(error && error.message ? error.message : String(error));
    });

  window.location.href = `whatsapp://send?phone=${phone}&text=${encodedMessage}`;
}

function normalizeText(value) {
  return safeText(value).toLocaleLowerCase("tr-TR");
}

function toNumber(value) {
  const text = String(value ?? "").trim();
  if (!text) {
    return Number.NaN;
  }
  const num = Number(text.replace(",", "."));
  return Number.isFinite(num) ? num : Number.NaN;
}

function getSortableValue(row, field) {
  if (field === "rating") {
    const num = toNumber(row[field]);
    return Number.isFinite(num) ? num : -1;
  }
  if (field === "fetchedAt") {
    const ts = new Date(row.fetchedAt || "").getTime();
    return Number.isFinite(ts) ? ts : 0;
  }
  return normalizeText(row[field]);
}

function getFilteredAndSortedRows(records) {
  const searchText = normalizeText(elements.searchInput.value).trim();
  const cityText = normalizeText(elements.cityInput.value).trim();
  const districtText = normalizeText(elements.districtInput.value).trim();
  const domainText = normalizeText(elements.domainInput.value).trim();
  const ratingMin = toNumber(elements.ratingMinInput.value);
  const ratingMax = toNumber(elements.ratingMaxInput.value);
  const websiteFilter = elements.websiteFilter.value || "all";
  const phoneFilter = elements.phoneFilter.value || "all";
  const messageFilter = elements.messageFilter.value || "all";
  const messagePresenceFilter = elements.messagePresenceFilter.value || "all";
  const statusFilter = elements.statusFilter.value || "all";
  const savedMessageText = normalizeText(elements.savedMessageSearch.value).trim();
  const dateFromTs = parseDateBoundary(elements.dateFromInput.value, false);
  const dateToTs = parseDateBoundary(elements.dateToInput.value, true);
  const sortField = elements.sortField.value || "fetchedAt";
  const sortDirection = elements.sortDirection.value === "asc" ? "asc" : "desc";
  const direction = sortDirection === "asc" ? 1 : -1;

  const filtered = (Array.isArray(records) ? records : []).filter((row) => {
    const cityValue = normalizeText(row.city);
    if (cityText && !cityValue.includes(cityText)) {
      return false;
    }
    const districtValue = normalizeText(row.district);
    if (districtText && !districtValue.includes(districtText)) {
      return false;
    }
    const domainValue = normalizeText(row.websiteDomain);
    if (domainText && !domainValue.includes(domainText)) {
      return false;
    }

    const rowHasWebsite = hasWebsite(row);
    if (websiteFilter === "with" && !rowHasWebsite) {
      return false;
    }
    if (websiteFilter === "without" && rowHasWebsite) {
      return false;
    }

    const rowHasPhone = hasPhone(row);
    if (phoneFilter === "with" && !rowHasPhone) {
      return false;
    }
    if (phoneFilter === "without" && rowHasPhone) {
      return false;
    }

    const rowIsEligible = isMessageEligible(row);
    const rowHasGeneratedMessage = hasAnyGeneratedMessage(row);
    if (messageFilter === "eligible" && !rowIsEligible) {
      return false;
    }
    if (messageFilter === "generated" && !rowHasGeneratedMessage) {
      return false;
    }

    const rowHasSavedMessage = hasSavedMessage(row);
    if (messagePresenceFilter === "with" && !rowHasSavedMessage) {
      return false;
    }
    if (messagePresenceFilter === "without" && rowHasSavedMessage) {
      return false;
    }

    const rowStatus = getMessageStatus(row);
    if (statusFilter === "none" && rowStatus) {
      return false;
    }
    if (statusFilter !== "all" && statusFilter !== "none" && rowStatus !== statusFilter) {
      return false;
    }

    if (savedMessageText) {
      const savedMessageHaystack = normalizeText(row.sentMessage);
      if (!savedMessageHaystack.includes(savedMessageText)) {
        return false;
      }
    }

    const rowRating = toNumber(row.rating);
    if (Number.isFinite(ratingMin)) {
      if (!Number.isFinite(rowRating) || rowRating < ratingMin) {
        return false;
      }
    }
    if (Number.isFinite(ratingMax)) {
      if (!Number.isFinite(rowRating) || rowRating > ratingMax) {
        return false;
      }
    }

    const rowDateTs = new Date(row.fetchedAt || "").getTime();
    if (Number.isFinite(dateFromTs)) {
      if (!Number.isFinite(rowDateTs) || rowDateTs < dateFromTs) {
        return false;
      }
    }
    if (Number.isFinite(dateToTs)) {
      if (!Number.isFinite(rowDateTs) || rowDateTs > dateToTs) {
        return false;
      }
    }

    if (!searchText) {
      return true;
    }
    const haystack = [
      row.name,
      row.phone,
      row.website,
      row.websiteDomain,
      row.fullAddress,
      row.listAddress,
      row.district,
      row.city
    ]
      .map(normalizeText)
      .join(" ");
    return haystack.includes(searchText);
  });

  filtered.sort((a, b) => {
    const left = getSortableValue(a, sortField);
    const right = getSortableValue(b, sortField);
    if (left < right) {
      return -1 * direction;
    }
    if (left > right) {
      return 1 * direction;
    }
    const aDate = new Date(a.fetchedAt || "").getTime() || 0;
    const bDate = new Date(b.fetchedAt || "").getTime() || 0;
    return (bDate - aDate) * direction;
  });

  return filtered;
}

function renderRows(rows) {
  elements.archiveBody.innerHTML = "";
  const data = Array.isArray(rows) ? rows : [];
  if (data.length === 0) {
    const tr = document.createElement("tr");
    tr.className = "empty-row";
    const td = document.createElement("td");
    td.colSpan = 12;
    td.dataset.label = "Durum";
    td.textContent = "Arsiv bos.";
    tr.appendChild(td);
    elements.archiveBody.appendChild(tr);
    return;
  }

  for (const row of data) {
    const tr = document.createElement("tr");
    const rowKey = rowIdentity(row);

    appendCell(tr, "Isletme", row.name);
    const phoneTd = document.createElement("td");
    phoneTd.dataset.label = "Telefon";
    const phoneText = String(row.phone || "").trim();
    if (phoneText) {
      phoneTd.appendChild(createLink(`https://wa.me/9${phoneText.replace(/\s/g, "")}`, phoneText));
    }
    tr.appendChild(phoneTd);

    const webTd = document.createElement("td");
    webTd.dataset.label = "Web";
    webTd.className = "link-cell";
    webTd.appendChild(createLink(row.website, row.website));
    tr.appendChild(webTd);

    appendCell(tr, "Domain", row.websiteDomain);
    appendCell(tr, "Adres", row.fullAddress || row.listAddress);
    appendCell(tr, "Ilce", row.district);
    appendCell(tr, "Sehir", row.city);
    appendCell(tr, "Puan", row.rating);

    const mapsTd = document.createElement("td");
    mapsTd.dataset.label = "Maps";
    mapsTd.className = "link-cell";
    mapsTd.appendChild(createLink(row.mapsUrl, row.mapsUrl ? "Harita" : ""));
    tr.appendChild(mapsTd);

    appendCell(tr, "Tarih", formatDate(row.fetchedAt));

    const statusTd = document.createElement("td");
    statusTd.dataset.label = "Durum";
    statusTd.className = "status-cell";
    const statusSelect = document.createElement("select");
    statusSelect.className = "status-select";
    const statusValue = getMessageStatus(row) || "";
    statusSelect.title = getMessageStatusLabel(statusValue);
    const statusOptions = [
      { value: "", label: "Bekleyen" },
      { value: "sent", label: "Mesaj Gonderilenler" },
      { value: "followup", label: "Takip" },
      { value: "replied", label: "Yanitlandi" },
      { value: "meeting", label: "Gorusme" },
      { value: "closed", label: "Tamamlandi" },
      { value: "draft", label: "Taslak" }
    ];
    for (const option of statusOptions) {
      const opt = document.createElement("option");
      opt.value = option.value;
      opt.textContent = option.label;
      if (option.value === statusValue) {
        opt.selected = true;
      }
      statusSelect.appendChild(opt);
    }
    statusSelect.addEventListener("change", async () => {
      statusSelect.disabled = true;
      try {
        const updated = await updateArchiveRecord(row, { messageStatus: statusSelect.value });
        Object.assign(row, updated || {}, { messageStatus: statusSelect.value });
        statusSelect.title = getMessageStatusLabel(statusSelect.value);
        if (activeComposerRow && rowIdentity(activeComposerRow) === rowKey) {
          activeComposerRow = { ...activeComposerRow, ...updated };
        }
        renderArchiveTable();
      } catch (error) {
        showError(error && error.message ? error.message : String(error));
        statusSelect.value = getMessageStatus(row) || "";
      } finally {
        statusSelect.disabled = false;
      }
    });
    statusTd.appendChild(statusSelect);
    const statusLabel = document.createElement("div");
    statusLabel.className = "status-label";
    statusLabel.textContent = getMessageStatusLabel(statusValue);
    statusTd.appendChild(statusLabel);
    if (row.messageSentAt) {
      const sentAt = document.createElement("div");
      sentAt.className = "status-meta";
      sentAt.textContent = `Gonderim: ${formatDate(row.messageSentAt)}`;
      statusTd.appendChild(sentAt);
    }
    if (hasSavedMessage(row)) {
      const saved = document.createElement("div");
      saved.className = "saved-message";
      saved.textContent = getSavedMessagePreview(row);
      statusTd.appendChild(saved);
    }
    tr.appendChild(statusTd);

    const actionTd = document.createElement("td");
    actionTd.dataset.label = "Mesaj";
    actionTd.className = "action-cell";
    const messageBtn = document.createElement("button");
    const hasMessage = generatedMessageByRow.has(rowKey);
    messageBtn.type = "button";
    messageBtn.textContent = hasMessage ? "Mesaji Goster" : "Mesaj Uret";
    const ollamaBtn = document.createElement("button");
    const hasOllamaMessage = generatedOllamaMessageByRow.has(rowKey);
    ollamaBtn.type = "button";
    ollamaBtn.textContent = hasOllamaMessage ? "Ollama Mesaji" : "Ollama Uret";
    if (!String(row.phone || "").trim()) {
      messageBtn.disabled = true;
      messageBtn.textContent = "Telefon Yok";
      ollamaBtn.disabled = true;
      ollamaBtn.textContent = "Telefon Yok";
    }
    messageBtn.addEventListener("click", async () => {
      const cached = generatedMessageByRow.get(rowKey);
      showMessageTarget(`Mesaj hedefi: ${safeText(row.name)} | ${safeText(row.phone)}`);
      setActiveComposerRow(row);
      openComposer();
      if (cached) {
        setMessageText(cached);
        return;
      }
      await handleGenerateMessage(row, messageBtn);
    });
    ollamaBtn.addEventListener("click", async () => {
      const cached = generatedOllamaMessageByRow.get(rowKey);
      showMessageTarget(`Mesaj hedefi: ${safeText(row.name)} | ${safeText(row.phone)} | Ollama`);
      setActiveComposerRow(row);
      openComposer();
      if (cached) {
        setMessageText(cached);
        return;
      }
      await handleGenerateMessage(row, ollamaBtn, "ollama");
    });
    actionTd.appendChild(messageBtn);
    actionTd.appendChild(ollamaBtn);
    tr.appendChild(actionTd);

    elements.archiveBody.appendChild(tr);
  }
}

function renderArchiveTable() {
  const rows = getFilteredAndSortedRows(allRecords);
  renderRows(rows);
  elements.metaText.textContent = `${rows.length}/${allRecords.length} kayit gosteriliyor | ${elements.metaText.dataset.baseMeta || ""}`.trim();
}

async function sendMessage(message) {
  try {
    return await chrome.runtime.sendMessage(message);
  } catch (error) {
    return {
      ok: false,
      error: error && error.message ? error.message : String(error)
    };
  }
}

async function saveArchiveJson() {
  if (elements.saveArchiveBtn) {
    elements.saveArchiveBtn.disabled = true;
  }
  elements.metaText.textContent = "Arsiv JSON olarak kaydediliyor...";
  clearError();
  const response = await sendMessage({ type: "SAVE_ARCHIVE_JSON" });
  if (!response?.ok) {
    showError(response?.error || "Arsiv kaydedilemedi.");
    elements.metaText.textContent = "Arsiv kaydedilemedi.";
    return;
  }

  const savedFile = safeText(response.savedFile);
  const count = Number.isFinite(response.count) ? response.count : allRecords.length;
  elements.metaText.dataset.baseMeta = `Kaynak: IndexedDB | JSON yedegi: ${savedFile || elements.metaText.dataset.baseMeta || ""}`;
  elements.metaText.textContent = `${count} kayit kaydedildi | ${elements.metaText.dataset.baseMeta}`;
  showMessageTarget(savedFile ? `Arsiv kaydedildi: ${savedFile}` : "Arsiv kaydedildi.");
}

async function loadArchive() {
  elements.metaText.textContent = "IndexedDB arsivi okunuyor...";
  clearError();
  const response = await sendMessage({ type: "GET_ARCHIVE_VIEW_DATA" });
  if (!response?.ok) {
    showError(response?.error || "Arsiv verisi alinamadi.");
    elements.metaText.textContent = "Arsiv okunamadi.";
    renderRows([]);
    return;
  }

  const records = Array.isArray(response.records) ? response.records : [];
  allRecords = records;
  const filePath = safeText(response.archiveFilePath);
  const count = Number.isFinite(response.count) ? response.count : records.length;
  const updatedAt = formatDate(response.updatedAt);
  elements.metaText.dataset.baseMeta = `Kaynak: IndexedDB | JSON yedegi: ${filePath}${updatedAt ? ` | Guncelleme: ${updatedAt}` : ""}`;
  elements.metaText.textContent = `${count} kayit | ${elements.metaText.dataset.baseMeta}`;
  renderArchiveTable();
}

elements.reloadBtn.addEventListener("click", loadArchive);
if (elements.saveArchiveBtn) {
  elements.saveArchiveBtn.addEventListener("click", async () => {
    try {
      await saveArchiveJson();
    } finally {
      if (elements.saveArchiveBtn) {
        elements.saveArchiveBtn.disabled = false;
      }
    }
  });
}
elements.saveAiConfigBtn.addEventListener("click", saveAiConfig);
elements.searchInput.addEventListener("input", renderArchiveTable);
elements.cityInput.addEventListener("input", renderArchiveTable);
elements.districtInput.addEventListener("input", renderArchiveTable);
elements.domainInput.addEventListener("input", renderArchiveTable);
elements.ratingMinInput.addEventListener("input", renderArchiveTable);
elements.ratingMaxInput.addEventListener("input", renderArchiveTable);
elements.websiteFilter.addEventListener("change", renderArchiveTable);
elements.phoneFilter.addEventListener("change", renderArchiveTable);
elements.messageFilter.addEventListener("change", renderArchiveTable);
elements.messagePresenceFilter.addEventListener("change", renderArchiveTable);
elements.statusFilter.addEventListener("change", renderArchiveTable);
elements.savedMessageSearch.addEventListener("input", renderArchiveTable);
elements.dateFromInput.addEventListener("change", renderArchiveTable);
elements.dateToInput.addEventListener("change", renderArchiveTable);
elements.sortField.addEventListener("change", renderArchiveTable);
elements.sortDirection.addEventListener("change", renderArchiveTable);
elements.copyMessageBtn.addEventListener("click", async () => {
  const text = getMessageText();
  if (!text) {
    showError("Kopyalanacak mesaj yok.");
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    clearError();
    showMessageTarget("Mesaj panoya kopyalandi.");
  } catch (error) {
    showError("Mesaj kopyalanamadi.");
  }
});
if (elements.regenerateMessageBtn) {
  elements.regenerateMessageBtn.addEventListener("click", regenerateActiveMessage);
}
if (elements.sendMessageBtn) {
  elements.sendMessageBtn.addEventListener("click", sendActiveMessageToWhatsApp);
}
if (elements.closeComposerBtn) {
  elements.closeComposerBtn.addEventListener("click", closeComposer);
}
elements.clearFiltersBtn.addEventListener("click", () => {
  elements.searchInput.value = "";
  elements.cityInput.value = "";
  elements.districtInput.value = "";
  elements.domainInput.value = "";
  elements.ratingMinInput.value = "";
  elements.ratingMaxInput.value = "";
  elements.websiteFilter.value = "all";
  elements.phoneFilter.value = "all";
  elements.messageFilter.value = "all";
  elements.messagePresenceFilter.value = "all";
  elements.statusFilter.value = "all";
  elements.savedMessageSearch.value = "";
  elements.dateFromInput.value = "";
  elements.dateToInput.value = "";
  elements.sortField.value = "fetchedAt";
  elements.sortDirection.value = "desc";
  renderArchiveTable();
});

loadAiConfig();
if (!elements.groqModelInput.value) {
  elements.groqModelInput.value = DEFAULT_GROQ_MODEL;
}
setActiveComposerRow(null);
setMessageText("");
loadArchive();
