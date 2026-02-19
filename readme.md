## Yetkili Kargo Yönetim Sistemi

Basit bir **JavaScript kargo yönetim sistemi** projesi. Kullanıcı yetkilerine göre kargo oluşturma, kargo bilgilerini yönetme ve alıcı bilgilerini ayırma işlemleri yapılır.

---

## Özellikler

- **Kullanıcı Sistemi**
  - Kullanıcı adı prompt ile alınır.
  - `admin` kullanıcı kargo oluşturabilir.
  - `user` kullanıcı ekleme yetkisine sahip değildir.
  - Bilinmeyen kullanıcıya uyarı gösterilir.

- **Kargo Oluşturma**
  - Admin kullanıcıdan alınan bilgiler:
    - Gönderici Adı
    - Alıcı Adı
    - Alıcı Şehir
    - Alıcı İlçe
    - Kargo Firması
    - Takip Numarası
  - Bilgiler **nested object** yapısında saklanır.

- **Kargo Bilgilerini Güncelleme**
  - Kargoya `"durum: Hazırlanıyor"` bilgisi eklenir.
  - Orijinal kargo object’i bozulmaz (spread operator kullanılmıştır).

- **Kargo Özeti**
  - `Object.entries()` ile tüm kargo bilgileri key-value formatında listelenir.
  - Nested objeler de okunaklı şekilde yazdırılır.

- **Alıcı Bilgilerini Ayırma**
  - Alıcı adı ayrı değişkende tutulur.
  - Geri kalan adres bilgileri başka bir object altında saklanır (rest operator kullanılmıştır).

---