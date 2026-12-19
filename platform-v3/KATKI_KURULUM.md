# Tarihİz katkı formu

Mevcut `super-worker`, öğrenci oturumları, anket ve araştırma kayıtları değiştirilmez.

1. `supabase/migrations/002_contributions.sql` dosyasını akfkogdwfcpuyoksiuia projesinde uygula. Bu dosya ayrı bir özel tablo ve özel Storage alanı açar. Public okuma veya yazma politikası eklemez.
2. `supabase/functions/tarihiz-contributions/index.ts` dosyasını aynı projeye `tarihiz-contributions` adıyla yayımla. Gateway JWT doğrulaması kapalı olmalıdır: bu işlev mevcut super-worker ile aynı özel bearer oturumunu kendisi doğrular. Projedeki mevcut CODE_PEPPER ve service role ayarları kullanılır; bunları istemciye aktarma.
3. Gerçek gönderim ve özel dosya erişimi denemesini yap. Konu, kaynak bağlantısı, dosya yükleme, oturum hatası ve ağ hatasında formun korunmasını doğrula. Test girdilerini araştırma yanıtlarıyla karıştırma.
4. Doğrulandıktan sonra `config.js` içindeki `contributionEnabled` değerini `true` yap.

Katkılar Supabase Table Editor içindeki `tarihiz_contributions` tablosunda `pending` durumuyla görülür. Dosyalar aynı adlı özel Storage bucket içinde `file_path` ile bulunur. `status` yönetici tarafından approved/rejected yapılabilir; bu durum web sitesinde otomatik yayın oluşturmaz. Kişisel iletişim bilgileri yalnızca yöneticinin erişimindedir.

Gönderi başına UUID, sonucu bilinmeyen ağ hatalarından sonra tekrar denemelerde aynı katkının çoğalmasını önler. Dosya/DB hatasında kullanıcıya başarı gösterilmez. Dosya yüklendikten sonra DB hatası olursa aynı UUID ile yeniden gönderim dosyayı yeniden kullanır.
