# GitHub Kullanıcı Arama Uygulaması

Bu proje, GitHub kullanıcılarını arayıp profil bilgilerini ve depolarını görüntüleyen basit bir istemci tarafı  uygulamasıdır.

## Özellikler
- GitHub kullanıcı adı ile arama
- Profil bilgilerini gösterme (avatar, ad, şirket, konum, e-posta, takipçi, takip edilen, repo sayısı)
- "View all repositories" bağlantısı ile repoları tablo halinde aç/kapa
- Arama geçmişi (tekrar eden giriş eklenmez; UI her yenilemede kopyalar temizlenir)
- "Clear All" ile tüm arama geçmişini temizleme

## Kurulum ve Çalıştırma
1. Bu projeyi indirin veya klonlayın.
2. Ekstra kurulum yoktur.
3. `index.html` dosyasını tarayıcıda açın.

Not: GitHub API oran sınırlamaları nedeniyle çok sık isteklerde geçici kısıtlamalar olabilir.

## Kullanım
- Arama kutusuna bir GitHub kullanıcı adı yazıp "Search" butonuna tıklayın.
- Profil bilgileri üst bölümde, repolar ise "View all repositories" bağlantısına tıklayınca listelenir.
- "Clear" butonu yalnızca giriş kutusunu temizler.
- "Recent Searches" alanında geçmiş aramalar görünür; "Clear All" geçmişi siler.

## Proje Yapısı
```
css/
  app.css
  content.css
  header.css
img/
  (görseller)
js/
  github.js     # GitHub API istekleri
  ui.js         # UI güncellemeleri ve DOM işlemleri
  main.js       # Event bağlama ve akış
index.html      # Uygulama ana sayfası
```

## Teknolojiler
- HTML5, CSS3 (Bootstrap 5)
- JavaScript (Fetch API)

## Bilinen Sınırlamalar
- GitHub API anonim çağrılarda sınırlıdır; çoklu isteklerde geçici hata olabilir.
- Tarih alanı (`created_at`) ISO formatında gösterilir.

## Lisans
Bu proje eğitim amaçlıdır. Serbestçe kullanabilir ve geliştirebilirsiniz.
