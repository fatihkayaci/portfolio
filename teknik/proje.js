// Teknik taraf: proje sayfası. Karoya basınca aynı kabuğun içinde açılır (pano.js çağırır).
// Sophram tam sayfa: baş, künye, 7 karar (yerinde açılır; kodu olan kararda kesit yanında), "Koddan".
// Öbür projeler sade: baş, künye ve eldeki kod kesitleri ("Koddan", kararlarla aynı alt alta satırlar).
// Kaynaklar: kararların metni taslak-karar.js (s1–s7), soru başlıkları teknik-sophram.html, künye ve özet taslak-duvar.js,
// kod kesitleri taslak-kanit.js (depolardan birebir; atlanan yerler "…"). Gizlilik: deploy.yml'deki yedek yolu ve
// veritabanı konteyner adı "…" ile kısaltıldı. Uzun satırlar yalnız "…" ile kısaltıldı, kod değiştirilmedi.

// ---- kod kesitleri. p: proje; ad: başlık (yetkinlik adı); alt: kısa not; ne: neyi gösteriyor; parca: [tür, dosya, içerik]
const K = {
  xmin: { p: 'sophram', parca: [['kod', 'Backend/RestaurantBill.Persistence/Context/RestaurantBillDbContext.cs', String.raw`// Para ve masa durumu taşıyan satırlarda Postgres'in xmin sistem kolonu concurrency token olarak kullanılır:
// aynı kaydı eşzamanlı güncelleyen iki istekten ikincisi sessizce ezmek yerine DbUpdateConcurrencyException alır.
…
foreach (Type entityType in new[] { typeof(CashRegister), typeof(Order), typeof(Table), typeof(Shift), typeof(StockItem) })
    modelBuilder.Entity(entityType).Property<uint>("xmin").IsRowVersion();`],
    ['kod', 'Backend/RestaurantBill.Application/Common/ConcurrencyRetry.cs', String.raw`public static async Task<T> ExecuteAsync<T>(
    IAppDbContext db, Func<CancellationToken, Task<T>> attempt, …)
{
    for (int retry = 0; ; retry++)
    {
        try
        {
            return await attempt(cancellationToken);
        }
        catch (DbUpdateConcurrencyException) when (retry < maxRetries)
        {
            db.ChangeTracker.Clear();
        }
    }
}`]] },

  hub: { p: 'sophram', parca: [['kod', 'Backend/RestaurantBill.Infrastructure/Hubs/KitchenHub.cs', String.raw`[Authorize]
public class KitchenHub : Hub
{
    public override async Task OnConnectedAsync()
    {
        string? restaurantId = Context.User?.FindFirst("RestaurantId")?.Value;
        if (Guid.TryParse(restaurantId, out Guid id))
            await Groups.AddToGroupAsync(Context.ConnectionId, HubGroups.Restaurant(id));

        await base.OnConnectedAsync();
    }
}`]] },

  react: { p: 'sophram', parca: [['kod', 'frontend/src/features/stats/components/tables/useLiveTables.ts', String.raw`useEffect(() => {
    let timer: number | undefined;
    const schedule = () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => refreshRef.current(), 600);
    };
    const tableHub = createHubConnection('/table-hub');
    for (const event of ['TableStatusChanged', 'OrderUpdated', 'OrderClosed', …]) {
        tableHub.connection.on(event, schedule);
    }
    const cashierHub = createHubConnection('/cashier-hub');
    cashierHub.connection.on('OrdersChanged', schedule);
    …
}, []);`]] },

  deploy: { p: 'sophram', parca: [['kod', '.github/workflows/deploy.yml', String.raw`# 1) Her deploy'dan önce veritabanı yedeği. Migration'lar API açılırken uygulanır; …
#    … Yedek alınamazsa (boş dosya, pg_dump hatası) deploy DURUR, canlı eski hâliyle kalır.
BACKUP="…/restaurant-$(date +%Y%m%d-%H%M)-pre-deploy.sql"
docker exec … sh -c 'pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB"' > "$BACKUP"
test -s "$BACKUP"
gzip -f "$BACKUP"
…
# 3) Hazır imajları indir. Eski sürüm bu sırada çalışmaya devam eder.
…
docker compose pull api frontend
…
# 4) Yalnız değişen konteynerler yeniden başlar: kesinti birkaç saniye.
docker compose up -d --no-build`]] },

  // kararlara bağlanmayanlar: "Koddan"
  xunit: { p: 'sophram', ad: 'xUnit', alt: '1.495 test tanımından dördü',
    ne: '1.495 test tanımından dördü: iki garson aynı anda aynı siparişe eklerse yeniden deneme satırı çiftliyor mu, diğerinin eklemesini eziyor mu?',
    parca: [['liste', 'Backend/RestaurantBill.Application.Tests/Features/Orders/ConcurrencyRetryTests.cs', [
      'AddLines_ConflictWithConcurrentAdd_RetriesAndKeepsBothWithoutDuplicates',
      'AddProduct_ConflictWithConcurrentAdd_RetriesAndSucceeds',
      'AddLines_ConflictEveryTime_GivesUpAfterBoundedRetries_NothingSaved',
      'ExecuteAsync_ClearsTrackedEntitiesBeforeEachRetry']],
    ['kod', 'İlk testin doğrulamaları, aynı dosya', String.raw`Assert.True(result.IsSuccess, result.Error);
Assert.Equal(2, _db.SaveCalls); // çakışan deneme + başarılı yeniden deneme
List<OrderItem> items = await StoredItemsAsync();
Assert.Equal(2, Assert.Single(items, i => i.ProductId == _cayId).Quantity); // 4 değil: yeniden deneme istekten kurulur
Assert.Equal(1, Assert.Single(items, i => i.ProductId == _suId).Quantity);  // diğer garsonun eklemesi ezilmedi
Assert.Equal(2 * 15m + 10m, await StoredTotalAsync());
Assert.Equal(1, cashier.OrdersChangedCount); // bildirim yalnızca başarılı kayıttan sonra, bir kez`]] },

  migration: { p: 'sophram', ad: 'EF Core, migration', alt: '78 migration’ın en son on ikisi',
    ne: '78 migration\'ın en son on ikisi, dosya adlarından. Soldaki tarih migration\'ın oluşturulduğu gün.',
    parca: [['liste', 'Backend/RestaurantBill.Persistence/Migrations/', [
      ['16 Ara', 'AddStaffMessaging'], ['7 Ara', 'AddMenuChangeRequests'], ['7 Ara', 'AddKitchenPermissions'], ['6 Ara', 'AddInquiries'], ['6 Ara', 'AddStock'],
      ['3 Ara', 'AddDeliveryTrackingCode'], ['3 Ara', 'AddPhoneOrders'], ['2 Ara', 'AddFinanceRecurring'], ['2 Ara', 'AddFinanceEntries'], ['2 Ara', 'AddIbanPaymentNotes'],
      ['2 Ara', 'AddCategoryImage'], ['1 Ara', 'AddPlatformPanel'], ['…', 've 66 migration daha']]]] },

  dogrulama: { p: 'sophram', ad: 'FluentValidation', alt: '107 doğrulayıcı, tek davranış',
    ne: 'Her komut işleyiciye varmadan MediatR hattında doğrulayıcılardan geçiyor. Sophram\'da 107 doğrulayıcı bu tek davranışla çalışıyor.',
    parca: [['kod', 'Backend/RestaurantBill.Application/Behaviors/ValidationBehavior.cs', String.raw`public async Task<TResponse> Handle(TRequest request, RequestHandlerDelegate<TResponse> next, CancellationToken cancellationToken)
{
    if (_validators.Any())
    {
        var context = new ValidationContext<TRequest>(request);

        var validationResults = await Task.WhenAll(
            _validators.Select(v => v.ValidateAsync(context, cancellationToken)));

        var failures = validationResults
            .SelectMany(r => r.Errors)
            .Where(f => f != null)
            .ToList();

        if (failures.Count != 0)
        {
            string ilkHataMesaji = failures.First().ErrorMessage;

            throw new RestaurantBill.Domain.Exceptions.ValidationException(ilkHataMesaji);
        }
    }

    return await next();
}`]] },

  garanti: { p: 'leyla', ad: 'Garanti BBVA sanal POS', alt: 'dönüşte imza kontrolü',
    ne: 'Bankadan dönen ödeme sonucu, imzası tutmadan kabul edilmiyor. Sonucu taşıyan alanlar ve sipariş numarası imzanın içinde olmak zorunda; karşılaştırma sabit sürede.',
    parca: [['kod', 'backend/src/LeylaPektas.Infrastructure/Payments/GarantiPaymentProvider.cs', String.raw`// Callback'te imzalanmış olması zorunlu alanlar: bunlar hash dışında kalırsa sonuç taklit edilebilir.
private static readonly string[] RequiredSignedFields = ["mdstatus", "procreturncode"];
…
var names = hashParams.Split(':', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
    .Select(x => x.ToLowerInvariant())
    .ToList();

if (RequiredSignedFields.Any(required => !names.Contains(required)) ||
    (!names.Contains("orderid") && !names.Contains("oid")))
    return false;

var digest = string.Concat(names.Select(name => Get(fields, name) ?? "")) + _options.StoreKey;
var digestBytes = Encoding.UTF8.GetBytes(digest);

var sha512 = SHA512.HashData(digestBytes);
var received = receivedHash.Trim();

// Base64 büyük/küçük harfe duyarlıdır, hex değildir.
return FixedTimeEquals(Convert.ToBase64String(sha512), received) ||
       FixedTimeEquals(Convert.ToHexString(sha512), received.ToUpperInvariant()) ||
       …`]] },

  jwt: { p: 'leyla', ad: 'JWT, refresh token', alt: 'yeniden kullanılan token',
    ne: 'Token\'ın kendisi değil yalnız özeti saklanıyor. Kullanılmış bir token yeniden gelirse çalınmış sayılıyor ve kişinin bütün oturumları kapanıyor.',
    parca: [['kod', 'backend/src/LeylaPektas.Application/Features/Auth/RefreshAccessToken/RefreshAccessTokenCommandHandler.cs', String.raw`var tokenHash = _codeHasher.Hash(request.RefreshToken);
var existingToken = await _context.RefreshTokens.Include(x => x.User).FirstOrDefaultAsync(x => x.TokenHash == tokenHash, cancellationToken);
…
if (existingToken.RevokedAt is not null && !withinReuseGrace)
{
    var activeTokens = await _context.RefreshTokens
        .Where(x => x.UserId == existingToken.UserId && x.RevokedAt == null)
        .ToListAsync(cancellationToken);

    foreach (var token in activeTokens)
        token.Revoke();

    await _context.SaveChangesAsync(cancellationToken);
    …
    return Result<LoginResponse>.Failure("Token yeniden kullanıldı, tüm oturumlar sonlandırıldı.");
}`]] },

  eposta: { p: 'leyla', ad: 'Arka plan işleri', alt: 'e-posta kuyruğu',
    ne: 'E-posta önce veritabanına yazılıyor; arka plandaki iş 15 saniyede bir gönderiyor. SMTP düşerse 1 dakikadan 3 saate açılan aralıklarla altı kez deniyor.',
    parca: [['kod', 'backend/src/LeylaPektas.Api/Jobs/OutboxEmailSenderService.cs', String.raw`private static readonly TimeSpan Interval = TimeSpan.FromSeconds(15);
private const int MaxAttemptCount = 6;
private const int BatchSize = 50;

// Başarısız denemeler arasındaki bekleme: kısa SMTP kesintilerinde e-posta kalıcı olarak düşmesin (toplam ~4,5 saat).
private static readonly TimeSpan[] RetryDelays =
[
    TimeSpan.FromMinutes(1), TimeSpan.FromMinutes(5), TimeSpan.FromMinutes(15),
    TimeSpan.FromHours(1), TimeSpan.FromHours(3), TimeSpan.FromHours(3)
];
…
// Her mesajdan sonra kaydedilir: toplu gönderimin ortasında süreç kapanırsa gönderilenler tekrar gitmez.
await context.SaveChangesAsync(stoppingToken);`]] },

  kuyruk: { p: 'borsa', ad: 'PostgreSQL', alt: 'iş kuyruğu bir tablo',
    ne: 'Veri toplayıcının iş kuyruğu ayrı bir araç değil, bir PostgreSQL tablosu. İşçiler aynı satırı kapmadan, birbirini beklemeden iş alıyor.',
    parca: [['kod', 'backend/Borsa.Collector/JobQueue.cs', String.raw`var sql = $"""
    update collector.job set status = 'running', attempts = attempts + 1, updated_at = now()
    where id = (
        select id from collector.job
        {pick}
        limit 1 for update skip locked)
    returning id, kind, key, payload::text, attempts, priority, sort_key
    """;`]] },

  indeks: { p: 'borsa', ad: 'Düz SQL, sorgu iyileştirme', alt: 'kapsayan indeks',
    ne: 'Tablo tarihe göre dizili; bir hissenin satırları binlerce sayfaya dağılıyordu. Kapsayan indeksle hisse sayfası tabloya hiç gitmeden indeksten okunuyor.',
    parca: [['kod', 'backend/Borsa.Collector/schema.sql', String.raw`-- Hisse bazlı okumalar (hisse sayfası, kimden kime) tabloya gitmeden indeksten sıralı okunur. Tablo tarihe göre dizili
-- olduğundan bir hissenin satırları binlerce sayfaya dağılır; düz (symbol_id, d) indeksiyle soğuk hisse 25–40 sn sürüyordu.
…
create index if not exists takas_position_symbol_cover on mkt.takas_position (symbol_id, d, member_id) include (quantity);
drop index if exists mkt.takas_position_symbol_d;
…
-- Aynı neden: hissenin AKD günleri ve aralık toplamları index-only scan ile okunur.
create index if not exists akd_daily_symbol_cover on mkt.akd_daily (symbol_id, d, member_id)
    include (buy_qty, sell_qty, net_qty, buy_volume, sell_volume);
drop index if exists mkt.akd_daily_symbol_d;`]] },

  htaccess: { p: 'sayda', ad: 'Apache, .htaccess', alt: 'eski adresler yeni sayfalarına',
    ne: 'Eski WordPress ve ASP.NET sitesinin adresleri tek tek yeni sayfalarına yönleniyor; siteye hiç ait olmamış adresler kalıcı olarak yok (410).',
    parca: [['kod', 'public/.htaccess', String.raw`# Eski blog yolu
RewriteRule ^rehber/?$ /blog/ [R=301,L]
RewriteRule ^rehber/(.*)$ /blog/$1 [R=301,L]
…
# Eski WordPress dönemi adresleri (?page_id=...) ana sayfaya
RewriteCond %{QUERY_STRING} (^|&)page_id=
RewriteRule ^$ /? [R=301,L]

# Siteye hiç ait olmamış spam adresler: kalıcı olarak yok (410)
RewriteRule ^vrmak/ - [G,L]
…
# Eski ASP.NET sitesi (query string'li adresler)
RewriteCond %{QUERY_STRING} (^|&)PNR=3(&|$)
RewriteRule ^Proje_Detay.aspx/?$ /projeler/atlas-park-avm-ofis/? [R=301,L,NC]`]] },

  hat: { p: 'trend', ad: 'CQRS, MediatR', alt: 'kendi istek hattım',
    ne: 'TrendEndex\'te MediatR yerine kendi gönderici hattımı yazdım: işleyiciyi DI\'dan buluyor, davranışları sondan başa sarıyor.',
    parca: [['kod', 'backend/TrendEndex.Application/Common/Messaging/Sender.cs', String.raw`private sealed class RequestWrapper<TRequest, TResult> : RequestWrapper<TResult> where TRequest : IRequest<TResult>
{
    public override Task<TResult> Handle(IRequest<TResult> request, IServiceProvider services, CancellationToken ct)
    {
        var typed = (TRequest)request;
        var handler = services.GetService<IRequestHandler<TRequest, TResult>>()
                      ?? throw new InvalidOperationException($"{typeof(TRequest).Name} için işleyici kayıtlı değil.");

        RequestHandlerDelegate<TResult> next = () => handler.Handle(typed, ct);
        foreach (var behavior in services.GetServices<IPipelineBehavior<TRequest, TResult>>().Reverse())
        {
            var inner = next;
            next = () => behavior.Handle(typed, inner, ct);
        }
        return next();
    }
}`]] },
};

// ---- projeler: özet (taslak-duvar.js), künye, doğrulanmış sayılar, kararlar, "Koddan"
// TrendEndex'in duvardaki özeti "kapattım" diyor; durumu "şimdilik durdu" olduğu için karodaki cümle kullanıldı.
const SAYFA = {
  sophram: {
    ozet: 'Kendi ürünüm: restoranda sipariş, mutfak, kasa ve paket servisi tek sistemde, birden çok şube tek hesaptan.',
    say: [['819', 'commit'], ['334', 'uç nokta'], ['1.495', 'test tanımı'], ['78', 'migration'], ['53', 'tablo'], ['6', 'SignalR hub']],
    kunye: [['Sunucu', '.NET 9, ASP.NET Core, MediatR, SignalR'], ['Arayüz', 'React 19, TypeScript, Vite, Tailwind'], ['Veri', 'PostgreSQL 16, EF Core'], ['Yayın', 'Docker Compose, GitHub Actions, nginx']],
    giris: 'Her biri gerçek bir sorundan çıktı.',
    // soru: teknik-sophram.html; dert, sec, yol, neden: taslak-karar.js (s1–s7); kod: K'deki kesitler
    karar: [
      { id: 'k1', soru: 'Aynı siparişe iki istek gelirse ne oluyor?', kod: ['xmin'],
        dert: 'Başta son yazan kazanıyordu: iki kasiyer aynı siparişi aynı anda öderse kasa bakiyesi bozulabilirdi.',
        sec: [['Denetimsiz bırakmak, son yazan kazanır', 0], ["PostgreSQL'in satır sürümüyle (xmin) kontrol", 1]],
        yol: 'Sipariş, masa, kasa, vardiya ve stok kayıtlarına xmin kontrolü koydum; ek kolon gerekmedi. Pilotta ürünler ve set menüler ayrı isteklerle gidip birbirine takılınca gönderimi tek isteğe topladım. Yine çakışırsa sunucu siparişi taze okuyup iki kez daha deniyor.',
        neden: 'Kasada son yazanın kazanması kabul edilemezdi. Yeniden deneme güvenli, çünkü eklemeler birbirini ezmiyor.' },
      { id: 'k2', soru: 'Bir şube başka şubenin verisine ulaşabilir mi?',
        dert: 'Bütün şubeler aynı veritabanında. Bir dönem birçok uç kaydı yalnızca kimlik numarasıyla buluyordu; numarayı bilen başka bir şubenin kullanıcısı da o kayda ulaşabilirdi.',
        sec: [['Kaydı yalnızca kimlik numarasıyla bulmak (eski hâli)', 0], ['Her sorguyu erişilebilen şubelerle süzmek', 1]],
        yol: 'Her istek önce kullanıcının erişebildiği şubeleri çıkarıyor, her sorgu bu listeyle süzülüyor. Her kayıt türü şubeye giden yolunu biliyor: ürün, kategorisi üzerinden şubesine bağlanıyor.',
        neden: 'Bir şube başka şubenin verisine ulaşmamalı; fark edince kapattım. Şubeler arası erişimi testler de deniyor.' },
      { id: 'k3', soru: 'Yetki değişince ne kadar beklemek gerekiyor?',
        dert: 'Garsonun ödeme alıp alamayacağı ya da hangi bölgenin masalarına bakacağı anahtarda olsaydı, yönetici bir yetkiyi kaldırınca anahtarın yenilenmesini beklemek gerekirdi.',
        sec: [['Her şeyi anahtara koymak: daha az sorgu, ama değişiklik anahtarın ömrü kadar gecikir', 0], ['Rol anahtarda, ince yetkiler veritabanında', 1]],
        yol: 'Garson, kasiyer, mutfak gibi rolleri oturum anahtarında taşıyorum; kaba kontrol veritabanına gitmeden yapılıyor. İnce yetkileri her istekte veritabanından okuyorum.',
        neden: 'Değişiklik hemen geçerli oluyor. Rolün kendisi değişirse sonraki yenilemede bütün oturumlar kapanıyor ve kişi yeniden giriş yapıyor.' },
      { id: 'k4', soru: 'Ödeme neden bir vardiyaya bağlı?',
        dert: 'Sophram para çekmiyor; kasada nakit, kart, QR ya da IBAN ile alınan ödemeyi kaydediyor. Gün sonunda kasa farkı çıkabiliyor.',
        sec: null,
        yol: 'Her ödeme bir kasaya ve o kasanın açık vardiyasına yazılıyor; kasiyer yalnızca kendi vardiyasındaki kasaya ödeme alabiliyor. Kayıt KDV oranına göre ayrı satırlara bölünüyor.',
        neden: 'Gün sonunda kasa farkı çıkarsa doğru kişiye yazılsın diye.' },
      { id: 'k5', soru: 'Ekranlara veri mi gidiyor, sinyal mi?', kod: ['hub', 'react'],
        dert: 'Garson siparişi gönderince mutfak, kasa ve müşterinin QR sayfası hemen haberdar olmalı. Müşterinin sayfasında giriş yok.',
        sec: [['Olayla birlikte bütün veriyi göndermek', 0], ['Yalnızca sinyal; veri normal istekle okunur', 1]],
        yol: 'SignalR bağlantısından çoğunlukla “bu sipariş değişti” sinyali geçiyor; ekran listeyi normal bir istekle yeniden okuyor. Mutfakta olaylar art arda gelince ekran kısa bekleyip hepsi için tek istek atıyor.',
        neden: 'Veriyi olayla yollamak, giriş yapılmamış bir sayfaya sipariş ayrıntısı göndermek demekti. Sinyal ürün, tutar ya da isim taşımıyor.' },
      { id: 'k6', soru: 'Yayına alırken neyi şansa bırakmıyorum?', kod: ['deploy'],
        dert: 'Sunucu küçük, 1,8 GB bellekli. Yeni sürüm sunucunun üstünde derleniyordu; arayüzün derlemesi bellek yetmediği için düşüyordu.',
        sec: [['Sunucuda derlemek: denedim, bellek yetmedi', 0], ["GitHub'da derleyip imajı sunucuya çekmek", 1]],
        yol: "Testler geçerse imajlar GitHub'da hazırlanıyor, sunucu yalnızca çekip çalıştırıyor. Her yayından önce yedek alınıyor; yedek alınamazsa yayın duruyor. Ters giderse önceki sürümün imajına dönebiliyorum.",
        neden: 'Sunucuda bellek yetmiyordu. Yedek şart, çünkü veritabanı değişiklikleri uygulama açılırken uygulanıyor.' },
      { id: 'k7', soru: 'Repository katmanını neden kaldırdım?',
        dert: 'İlk sürümde her tablo için bir repository, üstünde unit of work vardı. Uygulama büyüdükçe bu katman sorguyu parça parça kurmayı, yalnızca gereken alanları çekmeyi ve sayfalamayı zorlaştırdı.',
        sec: [["Repository'de kalmak", 0], ['Doğrudan EF Core, bir arayüz arkasından', 1]],
        yol: '18 repository sınıfını sildim; komutlar ve sorgular veritabanına bir arayüz arkasından, doğrudan EF Core ile erişiyor. Testleri sahte repository’lerden bellekte çalışan gerçek bir veritabanı bağlamına taşıdım.',
        neden: "O katman, EF Core'un üstünde onun daha az yetenekli bir kopyası olmuştu." },
    ],
    koddan: ['xunit', 'migration', 'dogrulama'] },
  leyla: {
    ozet: "Hair Hotel'in protez saç bakım ürünleri için bir mağaza: vitrin, yönetim paneli ve ikisini besleyen API.",
    kunye: [['Sunucu', '.NET 10, MediatR'], ['Arayüz', 'Next.js 16, React 19, Tailwind'], ['Veri', 'PostgreSQL 16, EF Core'], ['Ödeme', 'Garanti BBVA ortak ödeme sayfası, canlıda'], ['Yayın', 'Docker Compose, yedekli tek düğme']],
    koddan: ['garanti', 'jwt', 'eposta'] },
  borsa: {
    ozet: 'Lotların hangi kurumdan çıkıp hangisine girdiğini gün gün gösteren panel. CyfTech ile geliştiriyoruz; veri toplayıcı, veritabanı ve yayın tarafı benim.',
    kunye: [['Sunucu', '.NET 10 Minimal API, ayrı veri toplayıcı'], ['Arayüz', 'Next.js 16, Chart.js'], ['Veri', 'PostgreSQL 17, düz SQL'], ['Yayın', 'Docker Compose, Caddy']],
    koddan: ['kuyruk', 'indeks'] },
  sayda: {
    ozet: "1996'dan beri çalışan bir inşaat şirketinin kurumsal sitesi. Veritabanı yok, sunucuda çalışan tek kod form dosyası.",
    kunye: [['Site', 'Astro, tamamen statik'], ['İçerik', 'JSON dosyaları'], ['Form', 'PHP, kendi SMTP istemcisiyle'], ['Sunucu', 'Apache, .htaccess']],
    koddan: ['htaccess'] },
  trend: {
    kunye: [['Neyle yazdık', '.NET 10, React 19, PostgreSQL 17, PayTR, Claude API']],
    koddan: ['hat'] },
  learn: {
    ozet: "Mikroservis mimarisini öğrenmek için yazdığım bir e-öğrenme backend'i: dört bağımsız servis, her birinin kendi veritabanı, önlerinde tek bir kapı.",
    kunye: [['Sunucu', '.NET 10; Identity, Catalog, Enrollment, Notification'], ['Giriş', 'YARP API Gateway'], ['Mesajlaşma', 'REST ve RabbitMQ'], ['Veri', 'Servis başına PostgreSQL, Redis'], ['Kayıt', 'Serilog, Seq']],
    koddan: [] },
};

// ---- kod görünümü (taslak-kanit.js'teki sade kesit: satır numarası yok, sekme yok)
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const KW = /("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\b(?:public|private|protected|internal|static|readonly|sealed|abstract|override|async|await|return|var|const|let|if|else|foreach|for|new|class|catch|when|try|throw|in|is|not|null|true|false|typeof|create|index|include|drop|update|select|from|where|limit|skip|locked|set|returning|exists|on|function)\b)/g;
const atla = s => s.replace(/…/g, '<span class="atla">…</span>');
const renkle = satir => {
  const t = satir.trimStart();
  if (t === '…') return '<span class="atla">…</span>';
  const yorumAt = (() => { if (/^(\/\/|#|--)/.test(t)) return satir.length - t.length; const m = satir.search(/\s\/\/\s/); return m >= 0 ? m + 1 : -1; })();
  const govde = yorumAt >= 0 ? satir.slice(0, yorumAt) : satir, yorum = yorumAt >= 0 ? satir.slice(yorumAt) : '';
  let o = '', i = 0;
  govde.replace(KW, (m, _g, at) => { o += atla(esc(govde.slice(i, at))) + (m[0] === '"' || m[0] === "'" ? `<span class="dz">${atla(esc(m))}</span>` : `<span class="an">${esc(m)}</span>`); i = at + m.length; return m; });
  o += atla(esc(govde.slice(i)));
  return o + (yorum ? `<span class="yr">${esc(yorum)}</span>` : '');
};
// satır kırılırsa devamı satırın girintisinin (yorumsa yorum işaretinin) hizasından sürer
const girinti = s => { const m = s.match(/^(\s*)((?:\/\/|#|--)\s*)?/); return m[1].length + (m[2] ? m[2].length : 4); };
const parcaHtml = ([tur, yol, ic]) => {
  if (tur === 'kod') return `<figure class="pj-kk"><pre><code>${ic.split('\n').map(s => `<span class="sat" style="--g:${girinti(s)}ch">${renkle(s) || ' '}</span>`).join('')}</code></pre><figcaption>${esc(yol)}</figcaption></figure>`;
  const liste = ic.map(x => Array.isArray(x) ? `<li><span class="tar">${esc(x[0])}</span><span>${esc(x[1])}</span></li>` : `<li><span class="tar">[Fact]</span><span>${esc(x)}</span></li>`).join('');
  return `<figure class="pj-kli"><ul>${liste}</ul><figcaption>${esc(yol)}</figcaption></figure>`;
};
const kesitler = idler => idler.flatMap(id => K[id].parca).map(parcaHtml).join('');

// ---- sayfa
const ADIM = (n, ad, ic) => `<div class="pj-adim"><h4><i>${n}</i>${ad}</h4>${ic}</div>`;
const kararAc = k => { let n = 0;
  const adimlar = ADIM(++n, 'Dert', `<p>${k.dert}</p>`) +
    (k.sec ? ADIM(++n, 'Seçenekler', `<ul class="pj-oy">${k.sec.map(([t, s]) => `<li class="${s ? 'sec' : 'red'}"><span class="im" aria-hidden="true"></span>${t}${s ? '' : '<span class="gizli"> (seçmedim)</span>'}</li>`).join('')}</ul>`) : '') +
    ADIM(++n, 'Seçtiğim yol', `<p>${k.yol}</p>`) + ADIM(++n, 'Neden', `<p class="pj-neden">${k.neden}</p>`);
  return k.kod ? `<div class="pj-ac-ic yanli"><div class="pj-adimlar">${adimlar}</div><div class="pj-kanit"><p class="pj-l">Kodda</p>${kesitler(k.kod)}</div></div>`
    : `<div class="pj-ac-ic"><div class="pj-adimlar d${n}">${adimlar}</div></div>`; };
const sayiHtml = say => say.length ? `<dl class="pj-say n${say.length}">${say.map(([s, a]) => `<div><dt>${a}</dt><dd>${s}</dd></div>`).join('')}</dl>` : '';

export function projeHTML(p) {
  const s = SAYFA[p.id], say = s.say || p.sayB || p.say;
  const durum = `<span class="k-durum${p.durumSinif ? ' ' + p.durumSinif : ''}">${p.durum}${p.durumEk ? ' · ' + p.durumEk : ''}</span>`;
  const gorsel = p.bina ? `<img class="pj-bina" src="img/bina-${p.bina}.webp" alt="">` : '<span class="pj-arsa k-arsa" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
  const bas = `<header class="pj-bas k-${p.id}">
 ${gorsel}
 <div class="pj-kim"><div class="pj-adsat"><h1 class="k-ad ark pj-ad" tabindex="-1">${p.ad}</h1>${durum}</div><p class="pj-ne">${s.ozet || p.ne}</p></div>
 ${sayiHtml(say)}
</header>
<dl class="pj-kunye">${s.kunye.map(([a, d]) => `<div><dt>${a}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
  const kararlar = s.karar ? `<section class="pj-kararlar" aria-labelledby="pj-kb">
 <header class="pj-bl"><h2 id="pj-kb">Kararlar</h2><p>${s.giris}</p></header>
 <ol class="pj-kl">${s.karar.map((k, i) => `<li class="pj-k" data-k="${k.id}">
  <button type="button" class="pj-soru" aria-expanded="false" aria-controls="pj-${k.id}"><span class="pj-no">${String(i + 1).padStart(2, '0')}</span><span class="pj-q">${k.soru}</span>${k.kod ? '<span class="pj-kodvar">kod</span>' : ''}<span class="pj-art" aria-hidden="true"></span></button>
  <div class="pj-ac" id="pj-${k.id}" hidden>${kararAc(k)}</div></li>`).join('')}</ol>
</section>` : '';
  // kod kesitleri: kararlarla aynı satır kalıbı (basınca yerinde açılır), ama karar değil: numara yerine kod işareti, soru yerine kesitin adı ve kısa notu
  const kd = s.koddan;
  const koddan = kd.length ? `<section class="pj-koddan" aria-labelledby="pj-kd">
 <header class="pj-bl"><h2 id="pj-kd">Koddan</h2><p>Depodan birebir; atladığım yerler “…”.</p></header>
 <ul class="pj-kl pj-xl">${kd.map(id => `<li class="pj-k pj-xk" data-k="x-${id}">
  <button type="button" class="pj-soru" aria-expanded="false" aria-controls="pj-x-${id}"><span class="pj-no pj-kodno" aria-hidden="true">{ }</span><span class="pj-q"><b>${K[id].ad}</b><span class="pj-xalt">${K[id].alt}</span></span><span class="pj-art" aria-hidden="true"></span></button>
  <div class="pj-ac" id="pj-x-${id}" hidden><div class="pj-ac-ic ust"><p class="pj-xne">${K[id].ne}</p>${kesitler([id])}</div></div></li>`).join('')}</ul>
</section>` : '';
  return `<div class="pj kay${s.karar ? ' tam' : ' sade'}${s.karar || kd.length ? '' : ' bos'}" data-p="${p.id}">${bas}${kararlar}${koddan}</div>`;
}

// Tek açık: aynı anda bir karar ya da bir kesit; hepsi kapalı gelir. Kaydıran, sayfanın kendisi (.pj.kay): bina şeridi yerinde kalır.
export function projeBagla(kok, { ac } = {}) {
  const pj = kok.querySelector('.pj'); if (!pj) return;
  const kaydirici = pj;
  const ac_ = (id, kaydir) => {
    pj.querySelectorAll('.pj-k').forEach(li => {
      const acik = li.dataset.k === id;
      li.querySelector('.pj-soru').setAttribute('aria-expanded', acik);
      li.classList.toggle('acik', acik);
      li.querySelector('.pj-ac').hidden = !acik;
    });
    pj.classList.toggle('var-acik', !!id);
    if (!id || !kaydir) return;
    // açılan kısım görünür kalsın; scrollIntoView yerine yalnız sayfanın kendi kaydırması (girişte arka sayfa kaymasın)
    const hedef = pj.querySelector(`.pj-k[data-k="${id}"]`); if (!hedef) return;
    requestAnimationFrame(() => {
      const r = kaydirici.getBoundingClientRect(), h = hedef.getBoundingClientRect();
      if (h.bottom > r.bottom - 16) kaydirici.scrollTop += Math.min(h.bottom - r.bottom + 24, h.top - r.top - 16);
      else if (h.top < r.top) kaydirici.scrollTop -= r.top - h.top + 16;
    });
  };
  pj.addEventListener('click', e => {
    const b = e.target.closest('.pj-soru'); if (!b) return;
    const id = b.closest('.pj-k').dataset.k;
    ac_(b.getAttribute('aria-expanded') === 'true' ? null : id, true);
  });
  ac_(ac || null, !!ac);
  return ac_;
}

// Binanın bodrumu (is/*.html): aynı içerik, sayfada düz yazı olarak. bodrum.mjs basar. Uzun metinler <details>; betik varken pencerede açılır.
// Masaüstünde özet, üç sayı ve "Tüm teknik detaylar" görünür; .tum pencerede açılır. Telefonda ve betik yokken .tum sayfada durur. sn: teknik filmin süresi
export function bodrumHTML(p, sn) {
  const s = SAYFA[p.id], say = s.say || p.sayB || p.say || [], ilk = (p.say || say).slice(0, 3), kalan = say.filter(([, a]) => !ilk.some(([, b]) => a === b)), uzun = (b, alt, ic) => `<details><summary><b>${b}</b>${alt ? `<small>${alt}</small>` : ''}</summary><div class="metin">${ic}</div></details>`, olcu = l => l.length ? `<dl class="olcu">${l.map(([n, a]) => `<div><dt>${a}</dt><dd>${n}</dd></div>`).join('')}</dl>\n` : '';
  return `<p>${s.ozet || p.ne}</p>
${olcu(ilk)}<div class="dugme"><a class="btn tumu" href="#detay">Tüm teknik detaylar</a><a class="tekfilm" href="../film/neyle.html?bolum=${p.id}" data-film="teknik">Teknik filmi izle</a></div>
<div class="tum" id="detay">
${olcu(kalan)}<dl class="kunye">${s.kunye.map(([a, d]) => `<dt>${a}</dt><dd>${d}</dd>`).join('')}</dl>
${s.karar ? `<h3>Kararlar</h3>\n<div class="kararlar">\n${s.karar.map(k => uzun(k.soru, k.kod ? 'kodu da var' : '', kararAc(k))).join('\n')}\n</div>\n` : ''}${s.koddan.length ? `<h3>Koddan</h3>\n<div class="koddan">\n${s.koddan.map(id => uzun(K[id].ad, K[id].alt, `<p>${K[id].ne}</p>${kesitler([id])}`)).join('\n')}\n</div>\n` : ''}<div class="dugme"><a class="btn iki" href="../film/neyle.html?bolum=${p.id}" data-film="teknik">Teknik filmi izle (${sn} saniye)</a><a href="../?teknik">Bütün projelerin teknik tarafı</a></div>
</div>`;
}
