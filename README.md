# Orbit Chord

**Her bölüm bir şarkı.** vidosGame'in tek dokunuşlu, hybrid-casual mobil oyunu.

Parlak bir çekirdek halkanın etrafında döner. Ekrana dokununca çekirdek teğet yönünde fırlar ve bir üstteki halkanın yörüngesine girmeye çalışır. Halkanın ortasını tutturursan **PERFECT** olur, bölümün melodisinden bir nota çalar; kombo büyüdükçe müziğe bas, ritim ve akor eklenir, tempo hızlanır.

## İçerik

- **100 bölüm, 5 dünya** (her biri 20 bölüm): Neon Bulutsu, Buz Kuşağı, Ateş Bulutsusu, Kırık Yörüngeler, Aurora Denizi. Bölümler oynandıkça sırayla açılır.
- **Halka türleri:** normal, buz, ateş, kırık, ikiz; her bölümün sonunda **Kara Delik**
- **Engeller:** asteroit, müziğin ritmiyle yanan lazer kapısı
- **6 görev:** Uzaylı Yarışı, Kovalamaca, Hayalet Yarışı, Yıldız Avı, Meteor Yağmuru, Karanlık Bulutsu
- **Günlük görevler**, **galaksi** (yenilen Kara Delikler gezegene dönüşür), 6 skin, güçlendiriciler
- **Yardım modu:** nişan ışını ve hedef kilidi
- Türkçe ve İngilizce

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Oyunun tamamı (HTML + CSS + JavaScript, tek dosya) |
| `manifest.json` | Telefona "bu bir uygulama" der: ad, simge, tam ekran |
| `sw.js` | Oyunu telefona kaydeder, internetsiz de açılır |
| `icons/` | Ana ekran simgeleri (192 ve 512 piksel) |

## Çalıştırma

Tarayıcıda `index.html` dosyasını açmak yeterli. Telefona uygulama olarak kurmak için GitHub Pages adresini Chrome ile açıp menüden **Uygulamayı yükle** seçilir.

## Güncelleme

Oyunda değişiklik yapınca `sw.js` içindeki `VERSION` değerini bir artır (ör. `orbit-chord-v1` → `orbit-chord-v2`), sonra commit ve push yap.
