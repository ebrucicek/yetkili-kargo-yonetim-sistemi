// Yetkili Kargo Yönetim Sistemi

// 1) Kullanıcı Sistemi
let name = prompt("Adınızı girin:");

let users = {
  ali: "admin",
  ayse: "user",
  mehmet: "user"
};

name = name.toLowerCase().trim();

let gondericiAdi;
let aliciAdi;
let aliciSehir;
let aliciIlce;
let kargoFirmasi;
let takipNo;

if (!(name in users)) {
  console.log("Kullanıcı bulunamadı!");
}

else if (users[name] === "user") {
  console.log("Yetkiniz yok!");
}

else if (users[name] === "admin") {
  gondericiAdi = prompt("Gönderici adını giriniz:");
  aliciAdi = prompt("Alıcı adını giriniz:");
  aliciSehir = prompt("Alıcı şehir bilgisini giriniz:");
  aliciIlce = prompt("Alıcı ilçe bilgisini giriniz:");
  kargoFirmasi = prompt("Kargo Firmasını giriniz:");
  takipNo = prompt("Takip Numarasını giriniz:");

  // 2) Admin Onaylandıysa → Kargo Oluştur

  let kargoOlustur = {
    ad: gondericiAdi,
    aliciBilgisi: {
      ad: aliciAdi,
      adres: {
        sehir: aliciSehir,
        ilce: aliciIlce
      }
    },
    kargo: {
      firma: kargoFirmasi,
      takipNumarasi: takipNo
    }
  }

  // 3) Kargo Bilgilerini Güncelle

  let kargoBilgisi = {
    durum: "Hazırlanıyor",
    ...kargoOlustur
  };

  // 4) Kargo Özeti Yazdır

  let kargoOzeti = Object.entries(kargoBilgisi);

  for (let [key, value] of kargoOzeti) {
    console.log(key, ":", value);
  };


  // 5) Alıcı Bilgilerini Ayır


  let { aliciBilgisi, ...kargoGeriKalan } = kargoBilgisi;
  let { ad, ...digerAliciBilgileri } = aliciBilgisi;


  console.log("Alıcı Adı:", ad);
  console.log("Alıcı Adres Bilgileri:", digerAliciBilgileri);
}


