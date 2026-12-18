# MapPilot

MapPilot is a Chrome Manifest V3 extension for discovering and organizing local business information from Google Maps. Collected records are stored in the browser's IndexedDB and can be exported as JSON.

## Project Overview

Uzantı bir side panel üzerinden kategori, şehir ve ilçe bazlı arama başlatır. Bir Google Maps sekmesine content script üzerinden bağlanır, işletme kartlarından ve detay panelinden bilgileri ayıklar ve arşivleme akışını service worker yönetir.

## Key Features

- Google Maps'ten işletme adı, adres, ilçe, şehir, puan, telefon, web sitesi ve Maps bağlantısı toplama
- İlçe bazlı toplama ve mevcut kayıtları atlama
- IndexedDB arşivi, JSON içe aktarma ve JSON yedeği indirme
- Side panel canlı durum, ilerleme ve logları
- Arşiv filtreleme, sıralama, durum takibi ve kayıt düzenleme
- Groq veya yerel Ollama ile mesaj taslağı üretme
- WhatsApp Web üzerinden açık telefon numarasına mesaj yönlendirme

## Screenshots

### Side panel

![MapPilot side panel](screenshots/side-panel.png)

### Archive and messaging

![MapPilot archive](screenshots/archive.png)

## Tech Stack

- JavaScript (tarayıcı ortamı)
- Chrome Extension Manifest V3
- IndexedDB
- Chrome Storage, Downloads, Tabs, Side Panel APIs
- Groq OpenAI-compatible chat API
- Ollama local API
- Node.js test runner

## Architecture

- `manifest.json`: extension permissions, service worker, side panel and content script configuration
- `background.js`: run state, IndexedDB archive, downloads, tabs, resume flow and AI proxy
- `content.js`: Google Maps DOM inspection and data collection
- `popup.js`: side panel state and controls
- `archive-view.html` / `archive-view.js`: archive browser and communication workflow
- `initial-archive.json`: bundled seed archive imported once

## Project Structure

```text
mappilot/
├── background.js
├── content.js
├── popup.js
├── archive-view.js
├── sidepanel.html
├── archive-view.html
├── scripts/
│   └── validate-extension.js
└── tests/
    └── manifest.test.js
```

## Installation

1. Chrome veya Chromium tabanlı tarayıcıyı açın.
2. `chrome://extensions/` adresine gidin.
3. Geliştirici Modu'nu açın.
4. `Paketlenmemiş öğe yükle` seçeneğiyle proje klasörünü seçin.

## Configuration

Groq API anahtarı ve model, Arşiv görünümündeki **AI Ayarlari** alanından girilir. Anahtar extension storage alanında tutulur ve service worker'dan Groq API'sine kullanılır.

Ollama için varsayılan yerel model `qwen3:8b`; endpoint arayüzü:

- `http://localhost:11434/api/chat`
- `http://127.0.0.1:11434/api/chat`
- `http://[::1]:11434/api/chat`

Geliştirme amaçlı örnek `.env.example` dosyası verilmiştir. Bu uzantı doğrudan `.env` dosyasını okuyamaz; gerçek anahtarlar UI üzerinden girilmelidir.

## Usage

1. Side panelde kategori, şehir, ilçe ve kayıt limitini girin.
2. `Baslat` ile toplama akışını başlatın.
3. Google Maps sekmesinde işlemlerin tamamlanmasını bekleyin.
4. `Goruntule` ile arşive erişin.
5. İsteğe bağlı olarak Groq veya Ollama ile mesaj taslağı üretin.

## API Documentation

Bu proje harici HTTP API sunmaz. İç extension mesajları service worker ve tarayıcı yüzleri arasında kullanılır.

## Testing

```powershell
npm install
npm run check
```

## Deployment

Kaynakları paketleyip Chrome Web Store Developer Dashboard üzerinden yükleyebilirsiniz. Chrome extension paketleme öncesinde manifest permissions, ikon ve tüm yerel dosya referanslarının mevcut olduğundan emin olun.

## Security

- API anahtarları tarayıcı sekmesi depolamasında tutulmaz.
- Service worker dış istekleri sınırlı `host_permissions` ile yapar.
- Import JSON dosyaları boyut ve kayıt sayısı ile sınırlandırılır.
- Arşiv kaydında kullanıcı kontrollü dış linkler `noopener noreferrer` kullanır.
- Gerçek secret değerleri repoya eklenmemelidir.

## Contributing

Katkı adımları için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın.

## License

Bu proje [MIT License](LICENSE) altında lisanslanmıştır.
