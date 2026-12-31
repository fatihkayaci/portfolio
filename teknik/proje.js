// Teknik taraf: proje sayfası. Karoya basınca aynı kabuğun içinde açılır (pano.js çağırır).
// Sophram tam sayfa: baş, künye, 12 karar (yerinde açılır; kodu olan kararda kesit yanında), "Koddan".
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
  xunit: { p: 'sophram', ad: 'xUnit', alt: '1.577 test tanımından dördü',
    ne: '1.577 test tanımından dördü: iki garson aynı anda aynı siparişe eklerse yeniden deneme satırı çiftliyor mu, diğerinin eklemesini eziyor mu?',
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

  migration: { p: 'sophram', ad: 'EF Core, migration', alt: '89 migration’ın en son on ikisi',
    ne: '89 migration\'ın en son on ikisi, dosya adlarından. Soldaki tarih migration\'ın oluşturulduğu gün.',
    parca: [['liste', 'Backend/RestaurantBill.Persistence/Migrations/', [
      ['29 Ara', 'AddEmailTemplates'], ['27 Ara', 'AddDemoSampleTracking'], ['27 Ara', 'AddMembershipCodes'], ['27 Ara', 'AddDemoAccounts'], ['22 Ara', 'AddTermsAcceptance'],
      ['22 Ara', 'AddDeliveryFailure'], ['22 Ara', 'AddKitchenCancelAndDefaultPrep'], ['22 Ara', 'AddPaymentRefunds'], ['22 Ara', 'AddProcessedRequests'], ['22 Ara', 'KeepHistoryOnTableAndRegisterDelete'],
      ['22 Ara', 'AddPaidKitchenItems'], ['16 Ara', 'AddStaffMessaging'], ['…', 've 77 migration daha']]]] },

  dogrulama: { p: 'sophram', ad: 'FluentValidation', alt: '120’den fazla doğrulayıcı, tek davranış',
    ne: 'Her komut işleyiciye varmadan MediatR hattında doğrulayıcılardan geçiyor. Sophram\'da 120\'den fazla doğrulayıcı bu tek davranışla çalışıyor.',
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

  yayin: { p: 'leyla', ad: 'Tek düğmeyle yayın', alt: 'kendiliğinden geri dönüş',
  ne: 'Yeni sürüm sağlıklı açılmazsa betik önceki sürüme dönüyor. Uygulanmamış veritabanı değişikliği varsa ya da yedek okunamıyorsa yayın hiç başlamıyor.',
  parca: [['kod', 'scripts/deploy.sh', String.raw`say "Önceki sürüme dönülüyor"
if restore_previous && docker compose up -d --no-build --wait --wait-timeout 180 && check_sites; then
  echo "::error::Yeni sürüm sağlıklı açılmadı, önceki sürüme dönüldü. Site çalışıyor."
else
  echo "::error::Yeni sürüm açılmadı ve geri dönüş de başarısız oldu. SUNUCUYA HEMEN BAKILMALI."
fi ;;
…
[ -z "$PENDING" ] || fail "Uygulanmamış veritabanı değişikliği var, deploy başlamadı: $(echo $PENDING)"
…
docker exec -i "$DB_CONTAINER" pg_restore --list < "$DUMP" > /dev/null || fail "Yedek okunamadı, deploy başlamadı."
…
STAGE=switch
say "Yeni sürüme geçiliyor"
docker compose up -d --no-build --wait --wait-timeout 180
check_sites
STAGE=done`]] },

  smtp: { p: 'sayda', ad: 'PHP, SMTP', alt: 'formun kendi posta istemcisi',
    ne: 'Form, e-postayı posta sunucusuyla kendisi konuşarak gönderiyor. Her adımda beklediği cevabı arıyor; gelmezse hangi adımda kaldığını döndürüyor.',
    parca: [['kod', 'public/form.php', String.raw`// Minimal SMTP istemcisi (SSL/465 veya STARTTLS/587). Başarıda null, hatada hata metni döner.
function smtp_send(array $cfg, string $from, string $to, string $message): ?string
{
…
    $send('DATA');
    $fail = $expect($read(), '354');
    if ($fail) { fclose($socket); return "DATA: $fail"; }

    // Satır başındaki noktaları çiftle (dot-stuffing)
    $normalized = str_replace(["\r\n", "\r"], "\n", $message);
    $send(str_replace("\n", "\r\n", preg_replace('/^\./m', '..', $normalized)));
    $send('.');
    $fail = $expect($read(), '250');
…
    return $fail ? "gonderim: $fail" : null;
}`]] },

  sss: { p: 'sayda', ad: 'Yapısal veri, JSON-LD', alt: 'sorular arama motoruna da gidiyor',
    ne: 'Yazının altındaki sorular bir kez yazılıyor. Sayfada görünen liste de arama motorunun okuduğu FAQPage verisi de aynı kayıttan çıkıyor.',
    parca: [['kod', 'src/pages/blog/[slug].astro', String.raw`const faqItems = blocks.flatMap((block) =>
  block.type === 'faq' ? block.items.map((item) => ({ question: plain(item.question), answer: plain(item.answer) })) : []
);`],
    ['kod', 'src/utils/schema.ts', String.raw`export function faqLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}`]] },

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
    say: [['890', 'commit'], ['364', 'uç nokta'], ['1.577', 'test tanımı'], ['89', 'migration'], ['59', 'tablo'], ['6', 'SignalR hub']],
    kunye: [['Sunucu', '.NET 9, ASP.NET Core, MediatR, SignalR'], ['Arayüz', 'React 19, TypeScript, Vite, Tailwind'], ['Veri', 'PostgreSQL 16, EF Core'], ['Yayın', 'Docker Compose, GitHub Actions, nginx']],
    giris: 'Her biri gerçek bir sorundan çıktı.',
    // soru: teknik-sophram.html; dert, sec, yol, neden: taslak-karar.js (s1–s7); kod: K'deki kesitler
    karar: [
      { id: 'k1', soru: 'Aynı siparişe iki istek gelirse ne oluyor?', kod: ['xmin'],
        dert: 'Başta son yazan kazanıyordu: iki kasiyer aynı siparişi aynı anda öderse kasa bakiyesi bozulabilirdi.',
        sec: [['Kontrol etmemek', 0, 'En kolayı, ama son yazan diğerinin yazdığını silebilir.'],
          ['Siparişi kilitlemek', 0, 'Çakışma olmazdı, ama aynı siparişe dokunan herkes sırasını beklerdi.'],
          ['RabbitMQ ile sıraya koymak', 0, 'İstekler tek tek işlenirdi, ama garson sonucu hemen göremezdi; bakılacak bir program daha olurdu.'],
          ["PostgreSQL'in satır numarasıyla (xmin) kontrol", 1, 'Kimse beklemiyor, yalnızca çakışan duruyor. Bedeli, onu yeniden denemek.']],
        yol: 'Her siparişin veritabanında, sipariş değiştikçe değişen bir numarası var (xmin). Siparişi okurken bu numarayı da alıyorum, yazarken hâlâ aynı mı diye bakıyorum. Aynıysa yazılıyor. Değiştiyse araya biri girmiş demektir; ürün eklemede sunucu siparişi yeniden okuyup en fazla iki kez daha deniyor. Aynı kontrol masa, kasa, vardiya ve stokta da var.',
        neden: 'Bu nadir olur, o yüzden herkesi bekletmek yerine yalnızca çakışanı durduruyorum. İki garson aynı anda çay ve künefe eklerse ikisi de siparişe girmeli; ikincisini sunucu kendisi yeniden deniyor. Ödemede denemiyor, çünkü aynı parayı iki kez yazabilir; orada kasiyer yeniden bakıyor.' },
      { id: 'k2', soru: 'Bir şube başka şubenin verisine ulaşabilir mi?',
        dert: 'Bütün restoranlar ve şubeler aynı veritabanında duruyor. Bir şubenin garsonu, başka bir şubenin siparişini açamamalı.',
        sec: null,
        yol: 'Kullanıcı giriş yapınca şubesi token’a yazılıyor. Sunucu şubeyi istekten değil oradan okuyor ve kaydı yalnızca o şubenin içinde arıyor. Başka şubenin siparişi istenirse “bulunamadı” dönüyor. Restoran sahibi ise kendi bütün şubelerini görebiliyor.',
        neden: 'Şubeyi kullanıcıya sorsaydım başka bir şubeyi yazabilirdi. Token’ı ise değiştiremez, çünkü sunucunun imzası var. Şubeler arası erişimi testler de deniyor.' },
      { id: 'k3', soru: 'Yetki değişince ne kadar beklemek gerekiyor?',
        dert: 'Garsona “ödeme alabilir” gibi yetkiler veriliyor. Bu yetki token’da yazsaydı, yönetici kaldırdıktan sonra garson yeni token alana kadar, yani 15 dakikaya kadar ödeme almaya devam ederdi.',
        sec: [['Yetkileri token’a yazmak', 0, 'Her işlemde sorgu atmazdım, ama kaldırılan yetki 15 dakikaya kadar geçerli kalırdı.'], ['Rol token’da, yetkiler veritabanında', 1, 'İşlem başına küçük bir sorgu var, ama değişiklik hemen geçerli.']],
        yol: 'Token’da yalnızca kişinin kim olduğu, şubesi ve rolü var. Yetkisini sunucu her işlemde veritabanından okuyor; yönetici kaldırdığı an geçerli oluyor.',
        neden: 'Yetki nadir değişir, ama değiştiğinde çoğu zaman acildir. Ödeme alırken sipariş ve kasa zaten okunuyor, bir sorgu daha fark etmiyor.' },
      { id: 'k4', soru: 'Ödeme neden bir vardiyaya bağlı?',
        dert: 'Aynı kasayı gün içinde birden çok kişi kullanıyor. Akşam çekmecede 5.000 ₺ olması gerekirken 4.800 ₺ çıkarsa, eksiğin kimin zamanında olduğu bilinmeli.',
        sec: [['Ödemeyi yalnızca güne yazmak', 0, 'Daha kolay, ama kasa eksik çıkınca kimin zamanında olduğu bilinmezdi.'],
          ['Ödemeyi açık vardiyaya yazmak', 1, 'Eksiğin hangi vardiyada olduğu belli. Bedeli, vardiyasız ödeme alınamaması.']],
        yol: 'Her ödeme, o an açık olan vardiyaya yazılıyor. Kasiyer yalnızca kendi vardiyasına ödeme alabiliyor, vardiyası yoksa alamıyor. Yönetici ödeme alırken kasada açık vardiya yoksa sistem onun adına açıyor.',
        neden: 'Her vardiya kendi içinde sayılıyor; kasa eksik çıkarsa kimse başkasının açığını üstlenmiyor.' },
      { id: 'k5', soru: 'Ekranlara veri mi gidiyor, sinyal mi?', kod: ['hub', 'react'],
        dert: 'Garson siparişi gönderince mutfak, kasa ve müşterinin QR sayfası bunu hemen görmeli. Sunucu bu ekranlara siparişin kendisini mi göndersin, yoksa yalnızca “değişti” diye haber mi versin?',
        sec: [['Siparişi doğrudan göndermek', 0, 'Bir istek az olurdu, ama ekran bir parçayı kaçırırsa eksik kalırdı.'],
          ['Yalnızca sinyal göndermek', 1, 'Ekran her seferinde güncel listenin tamamını alıyor. Bedeli, sinyalden sonra bir istek daha.']],
        yol: 'Sunucu SignalR ile çoğunlukla yalnızca “bir şey değişti” diyor, ekran güncel listeyi kendisi istiyor. Mutfakta sinyaller art arda gelirse ekran kısa bir an bekleyip hepsi için tek istek atıyor.',
        neden: 'Kaçan bir sinyal ekranı yanlış bırakmıyor: bir sonrakinde ya da bağlantı geri gelince liste baştan okunuyor.' },
      { id: 'k6', soru: 'Yayına alırken neyi şansa bırakmıyorum?', kod: ['deploy'],
        dert: 'Yeni sürümü canlı sunucuda derliyordum. Derleme ağır bir iş; o sırada restoranlara hizmet veren uygulamayla aynı işlemciyi ve belleği kullanıyor. Yayın uzuyor, canlı sistem de yavaşlayabiliyor.',
        sec: [['Sunucuda derlemek', 0, 'Kurulumu kolay, ama her yayında canlı sistemi yoruyor.'],
          ["GitHub'da derleyip hazır paketi indirmek", 1, 'Sunucu yalnızca indirip başlatıyor, kesinti birkaç saniye. Bedeli, kurulacak bir düzen daha.']],
        yol: "Testler geçerse paket GitHub'da hazırlanıyor. Yayından önce veritabanı yedekleniyor; yedek alınamazsa yayın duruyor, canlıya dokunulmuyor. Yeni sürüm bozuk çıkarsa eskisini tek komutla geri başlatıyorum.",
        neden: 'Kodu geri almak kolay, silinen veriyi geri getirmek değil. Yeni sürüm veritabanını da değiştirebildiği için yedeksiz yayına çıkmıyorum.' },
      { id: 'k7', soru: 'Repository katmanını neden kaldırdım?',
        dert: 'İlk sürümde bir GenericRepository ve ondan türeyen 18 repository vardı. Hepsi aynı birkaç hazır işi biliyordu. Bana şubelerin yalnızca kimlikleri lazımken bütün bilgileri geliyor, gerisini atıyordum.',
        sec: [['Repository ile devam etmek', 0, 'Sorgular tek yerde dururdu, ama her yeni ihtiyaçta ya fazla veri çekecek ya da yeni bir metot ekleyecektim.'],
          ["Doğrudan EF Core kullanmak", 1, 'Yalnızca gereken alanları isteyebiliyorum. Bedeli, kodun EF Core’a bağlı olması.']],
        yol: "18 repository'yi, GenericRepository'yi ve UnitOfWork'ü sildim. Kod veritabanına bir arayüz arkasından, doğrudan EF Core ile erişiyor.",
        neden: 'EF Core bu işleri zaten yapıyor. Üstüne koyduğum katman bana bir şey kazandırmıyor, sorguyu kısıtlıyordu. EF Core kullanmadığım bir projede ise repository hâlâ işe yarar.' },
      { id: 'k8', soru: 'Aynı istek iki kez gelirse ne oluyor?',
        dert: 'Garson masaya bir çay ekliyor. Sunucu çayı yazıyor, ama “tamam” cevabı yolda kayboluyor. Garson hata görüp yeniden basıyor. Sunucuya iki kez “Masa 5, 1 çay” geliyor; bu bir tekrar da olabilir, masa gerçekten ikinci çayı istemiş de.',
        sec: [['Kaçıncı deneme olduğunu göndermek', 0, 'Tekrar olduğu anlaşılırdı, ama hangi işin tekrarı olduğu anlaşılmazdı.'],
          ['Ödemede kalan tutara bakmak', 0, 'Çoğu durumda yeterdi, ama ekran yenilenince tutar değişir ve aynı ödeme yeni sanılırdı.'],
          ['Her işe bir numara vermek', 1, 'Tekrar da yeni iş de belli. Bedeli, numaraları kaydetmek ve cevap kaybolunca bir kez sormak.']],
        yol: 'Ekran her iş için bir numara üretiyor, sunucu işi ve numarayı birlikte kaydediyor. Onay gelince ekran numarayı siliyor, sonraki iş yeni numara alıyor. Onay gelmezse aynı iş yeniden gönderilirken ekran önce sunucuya soruyor: “Bunu yazdın mı?” Yazdıysa ikinci kez yazılmıyor ve garsona söyleniyor, yazmadıysa aynı numarayla gidiyor.',
        neden: 'Cevap gelmemesi “olmadı” demek değil; iş yapılmış da olabilir, yapılmamış da. Bunu içeriğe bakarak tahmin etseydim ya aynı çay iki kez yazılır ya da ikinci çay kaybolurdu. Aynı kural ödemede, iadede, kasada ve stokta da geçerli.' },
      { id: 'k9', soru: 'Bağlantı kopup gelince ekran kaçırdığını nasıl öğreniyor?',
        dert: 'Mutfak tabletinin interneti iki dakika gidiyor. O arada garson Masa 7’ye köfte ekliyor; köfte veritabanına yazılıyor ama “bir şey değişti” sinyali mutfağa ulaşmıyor. İnternet geri gelince her şey düzelmiş görünüyor, köfte ise ekranda yok.',
        sec: [['Aşçıya “sayfayı yenile” demek', 0, 'Köfte gelirdi, ama aşçının servis sırasında uyarıyı fark etmesine bağlı kalırdı.'],
          ['Düzenli aralıklarla sormak', 0, 'Kendiliğinden gelirdi, ama hem gecikir hem de hiçbir şey değişmese bile bütün gün istek atardı.'],
          ['Yeniden bağlanınca listeyi baştan çekmek', 1, 'Bağlantı gelir gelmez tek istek yetiyor. Bedeli, az şey değişse de listenin tamamını okumak.']],
        yol: 'Bağlantı kopunca ekran bunu söylüyor ve sunucuya yeniden bağlanmayı deniyor: hemen, sonra seyrekleşerek, en sonunda 15 saniyede bir. Bağlanınca denemeyi bırakıyor ve veritabanındaki güncel listeyi çekiyor. Mutfak, kasa, garson ve yönetici ekranları aynı şekilde çalışıyor.',
        neden: 'Bağlantının geri gelmesi kaçan sinyali geri getirmiyor. Ekran neyi kaçırdığını bilmiyor, listenin tamamını aldığı için bilmesi de gerekmiyor. Bağlantının geldiğini ilk ekranın kendisi fark ettiği için ne aşçının yenilemesi ne de sunucunun ayrıca haber vermesi gerekiyor.' },
      { id: 'k10', soru: 'Hesabın yarısı ödenince KDV hangi üründen yazılıyor?',
        dert: 'Masanın hesabı 1.000 lira: 700 lirası %10, 300 lirası %20 KDV’li. Masadan biri “500 lirasını buradan al” diyor. Hangi ürünleri ödediği belli değil, ama her ödemenin yanına KDV’si de yazılıyor; KDV raporu bu kayıtlardan çıkıyor.',
        sec: [['Hepsini tek orana yazmak', 0, 'Hesap tamamen kapanınca toplam tutardı, ama arada bakılan rapor KDV’yi fazla ya da eksik gösterirdi.'],
          ['Hesaptaki paylarına göre bölmek', 1, 'Rapor her ödemede masada ne varsa ona uyuyor. Bedeli, tek ödeme için oran başına ayrı kayıt.']],
        yol: 'Sunucu hesabın ne kadarının hangi oranda olduğuna bakıyor ve ödemeyi aynı payla bölüyor: 500 liranın 350 lirası %10’a, 150 lirası %20’ye yazılıyor. Kuruş farkı payı en büyük olana ekleniyor. Kasiyer ürünleri seçerek öderse bölmeye gerek kalmıyor, çünkü oran üründen belli.',
        neden: 'Müşteri için fark yok, iki durumda da 500 lira ödüyor; fark restoranın raporunda. Son ödeme, her oranda daha önce yazılanı düşerek alınıyor. Hesap kaç parçada ödenirse ödensin KDV’si ürünlerinkiyle aynı çıkıyor.' },
      { id: 'k11', soru: 'QR’dan gelen sipariş neden doğrudan mutfağa düşmüyor?',
        dert: 'Müşteri masadaki QR kodu okutup telefonundan sipariş veriyor. Siparişi gönderenin gerçekten o masada oturduğu yalnız koda bakarak bilinemez; doğrudan mutfağa düşseydi sahte bir siparişin yemeği de yapılmaya başlanırdı.',
        sec: [['Siparişi doğrudan mutfağa göndermek', 0, 'Daha hızlı olurdu, ama yemek kimse kontrol etmeden ocağa girerdi.'],
          ['Önce garsona onaylatmak', 1, 'Mutfağa yalnız kontrol edilmiş sipariş gidiyor. Bedeli, garson bakana kadar beklemek.']],
        yol: 'QR’dan gelen sipariş önce bir istek olarak garsonun ekranına düşüyor. Garson onaylarsa masanın hesabına ekleniyor ve mutfağa gidiyor. Onaylamazsa nedenini yazabiliyor, müşteri de telefonunda görüyor. Bir masadan gelen istekler onaylanmadan birikirse yenisi alınmıyor; personel isterse o masanın QR siparişini tamamen kapatabiliyor.',
        neden: 'Mutfak yemek yaparken her sipariş için birine soramaz. Kontrol, mutfaktan önce, masayı gören kişide olmalı.' },
      { id: 'k12', soru: 'İki garson aynı anda satarsa stok nasıl doğru kalıyor?',
        dert: 'Stokta 10 köfte var. Ayşe 2 köfte satıyor, Mehmet aynı anda 3 köfte. İkisi de 10 görüyor; Ayşe 8 yazıyor, Mehmet onun üstüne 7. Oysa 5 kalmalıydı.',
        sec: [['Satmadan hemen önce stoka bir daha bakmak', 0, 'Çoğu zaman yeterdi, ama bakmakla yazmak arasında yine başkası satabilir.'],
          ['Garsona “stok değişti, tekrar dene” demek', 0, 'Stok doğru kalırdı, ama garsona yoğun saatte fazladan bir adım çıkardı.'],
          ['Sistemin kendisinin yeniden denemesi', 1, 'Garson hiçbir şey fark etmiyor. Bedeli, yoğun anda kaydın çok kısa gecikebilmesi.']],
        yol: 'Kayıt sırasında xmin’e bakılıyor. Satır arada değiştiyse yazılmıyor; sunucu son stoku okuyup satışı onun üstünden düşüyor ve yeniden deniyor. Mehmet’in 3 köftesi 10’dan değil 8’den düşüyor, 5 kalıyor. Stok satışı durdurmuyor: malzeme bitince ürün “Tükendi” oluyor, sayı eksiye inerse sayım ya da alış girilmemiş demek.',
        neden: 'Mehmet’in ne satmak istediği belli, yalnız gördüğü sayı eski. Bunu ona sormak fazladan bir adım olurdu; sistem onun yerine deneyebilir.' },
    ],
    koddan: ['xunit', 'migration', 'dogrulama'] },
  leyla: {
    ozet: "Hair Hotel'in protez saç bakım ürünleri için bir mağaza: vitrin, yönetim paneli ve ikisini besleyen API.",
    kunye: [['Sunucu', '.NET 10, MediatR'], ['Arayüz', 'Next.js 16, React 19, Tailwind'], ['Veri', 'PostgreSQL 16, EF Core'], ['Ödeme', 'Garanti BBVA ortak ödeme sayfası, canlıda'], ['Yayın', 'Docker Compose, yedekli tek düğme']],
    giris: 'Çoğu canlıdaki bir mağazanın çıkardığı sorular.',
  karar: [
  { id: 'l1', soru: 'Tek düğmeyle yayın yarıda kalırsa ne oluyor?', kod: ['yayin'],
    dert: 'Yeni sürümde yedeği, gereken veritabanı değişikliğini ve derlemeyi sunucuda sırayla elle yapıyordum.',
    sec: [['Adımları her seferinde elle yapmak (eski hâli)', 0], ["GitHub'dan elle başlatılan tek düğme", 1]],
    yol: 'Düğmeye basınca önce testler koşuyor, sonra veritabanı yedekleniyor; yedek okunamazsa yayın başlamıyor. Yeni sürüm site açıkken derleniyor. Açılmazsa ya da siteler cevap vermezse betik önceki sürüme kendisi dönüyor.',
    neden: 'Betik kodu geri alabiliyor ama veritabanını almıyor. Bu yüzden uygulanmamış bir veritabanı değişikliği görürse hiçbir şeye dokunmadan duruyor; onu elle uygulayıp düğmeye yeniden basıyorum.' },
  { id: 'l2', soru: 'Müşteri ödeyip sekmeyi kapatırsa sipariş ne olur?', kod: ['garanti'],
    dert: "Garanti'nin ortak ödeme sayfasında sonuç, müşterinin tarayıcısıyla geri geliyor. Sekme o anda kapanırsa kart çekilmiş ama sipariş ödenmemiş görünebilir; ödemesi gelmeyen sipariş de 30 dakika sonra iptal ediliyordu.",
    sec: [['Süre dolunca doğrudan iptal etmek (eski hâli)', 0], ['İptalden önce bankaya sormak', 1]],
    yol: 'Süre dolunca sunucu, sonucu gelmemiş ödemeyi bankaya soruyor. Ödenmişse sipariş iptal edilmiyor, ödendi olarak işleniyor. Banka cevap vermezse iptal erteleniyor; altı saat sonra hâlâ cevap yoksa sipariş iptal ediliyor ve panele uyarı düşüyor.',
    neden: 'Ödenmiş bir siparişi iptal etmek istemedim, ama stok da süresiz kilitli kalmamalıydı.' },
  { id: 'l3', soru: 'Son ürünü iki kişi aynı anda alırsa?',
    dert: 'Stok okunuyor, düşülüyor ve yeni sayı geri yazılıyordu. Aynı anda gelen iki sipariş aynı sayıyı okursa son ürün iki kez satılabilirdi.',
    sec: [['Okuduğum sayıyı düşüp denetimsiz yazmak (eski hâli)', 0], ["PostgreSQL'in satır sürümüyle (xmin) kontrol", 1]],
    yol: 'Stok kaydına satır sürümü kontrolü koydum: yarışı kaybeden sipariş kaydedilmiyor, müşteriye stoğun değiştiği söyleniyor. Stok ödemeden önce, sipariş açılırken ayrılıyor; ödeme gelmezse geri bırakılıyor.',
    neden: 'Müşteri ödeme sayfasındayken aynı ürünü başkası alamasın diye.' },
  { id: 'l4', soru: 'İki sekme açmak neden hırsızlık sayılıyordu?', kod: ['jwt'],
    dert: 'Yenileme anahtarı her kullanımda değişiyor; eskisi yeniden gelirse çalınmış sayılıp bütün oturumlar kapanıyor. İki sekme aynı anda yenileme isteyince ikincisi eski anahtarla geliyor ve kişinin bütün oturumları kapanıyordu.',
    sec: [['Her tekrarı hırsızlık saymak (eski hâli)', 0], ['Aynı ana denk gelen yenilemeye kısa bir pay bırakmak', 1]],
    yol: 'Yeni değişmiş bir anahtar kısa bir süre daha kabul ediliyor. Süre ilk değişimden başlıyor ve uzatılamıyor. Tarayıcı tarafında da aynı anda gelen yenilemeleri tek isteğe topladım.',
    neden: 'İki sekme bir saldırı değil, yarış. Süre dışında gelen eski anahtar hâlâ bütün oturumları kapatıyor.' },
  { id: 'l5', soru: 'Tek panelden iki siteyi farklı kişiler nasıl yönetiyor?',
    dert: 'Panel hem mağazayı hem Hair Hotel sitesini yönetiyor. İçerik, talep ve rapor izinleri ikisi için ortaktı; oysa iki tarafa farklı kişiler bakacaktı.',
    sec: [['İki site için ortak izin (eski hâli)', 0], ['Her iznin tek bir siteye ait olması', 1]],
    yol: 'İzinleri siteye göre böldüm; talepler ve raporlar da kişinin iznine göre süzülüyor. Eski izni olan rollere yeni karşılığını veritabanı değişikliğiyle ekledim. Süper yönetici dışında kimse kendinde olmayan bir izni başkasına veremiyor.',
    neden: 'Herkes yalnız kendi tarafını görsün, ama geçişte kimse yetki kaybetmesin istedim. Bir rolün izni değişince eski anahtar hemen geçersiz oluyor; kişi oturumu kapanmadan yeni izinleriyle devam ediyor.' },
  { id: 'l6', soru: 'E-posta sunucusu düşerse sipariş onayı kaybolur mu?', kod: ['eposta'],
    dert: 'E-postalar kuyruktaydı ama beş deneme 15 saniye arayla yapılıyordu. Bir iki dakikalık bir kesinti, onay e-postasının hiç gitmemesine yetebilirdi.',
    sec: [['15 saniyede bir, beş deneme (eski hâli)', 0], ['Giderek açılan aralıklarla altı deneme', 1]],
    yol: 'Onay e-postası, siparişin ödendi kaydıyla birlikte veritabanına yazılıyor; gönderimi arka plandaki iş yapıyor. Aralar bir dakikadan üç saate açılıyor. Son deneme de tutmazsa panele uyarı düşüyor.',
    neden: 'Kısa bir kesinti yüzünden e-posta kaybolmasın diye. Her gönderim ayrı kaydediliyor ki iş yarıda kesilirse gidenler yeniden gitmesin.' },
],
    koddan: [] },
  borsa: {
    ozet: 'Kurumların takas hareketlerini gün gün gösteren üyelikli panel. CyfTech ekibiyle geliştiriyoruz; arayüzden veritabanına ve yayına kadar her aşamasında yer alıyorum.',
    kunye: [['Sunucu', '.NET 10 Minimal API, ayrı veri toplayıcı'], ['Arayüz', 'Next.js 16, Chart.js'], ['Veri', 'PostgreSQL 17, düz SQL'], ['Yayın', 'Docker Compose, Caddy']],
    giris: 'Hepsi büyüyen verinin çıkardığı sorular.',
  karar: [
  { id: 'b1', soru: 'Bir hisse sayfası neden yarım dakikada açılıyordu?', kod: ['indeks'],
    dert: 'Takas tablosu tarihe göre dizili. Tek bir hissenin satırları diskte binlerce sayfaya dağılıyordu; ilk kez açılan bir hisse sayfası yarım dakikayı bulabiliyordu.',
    sec: [['Hisse ve tarihe göre düz indeks (eski hâli)', 0], ['Gereken alanları da içinde taşıyan kapsayan indeks', 1]],
    yol: 'Takas ve günlük alım satım tablolarına, hisseye göre sıralı ve okunacak değerleri de içeren birer indeks kurduk, eskilerini kaldırdık. Aynı sayfa artık en geç 1,4 saniyede açılıyor.',
    neden: 'Düz indeks satırın yerini söylüyor ama değer için yine tabloya gitmek gerekiyordu. Kapsayan indekste değer indeksin içinde, sıralı okunuyor.' },
  { id: 'b2', soru: 'Kim topladı, kim boşalttı: bunu ne zaman hesaplıyoruz?',
    dert: 'Panelin asıl sorusu iki gün arasındaki lot farkı. Bazı ekranlar bunu her istekte baştan hesaplıyor, bazıları kaynaktan gelen hazır fark alanını topluyordu. O alan bir günlük farka eşit çıkmadı.',
    sec: [['Kaynağın hazır fark alanını kullanmak', 0], ['Farkı her istekte yeniden hesaplamak', 0], ['Farkı önceden hesaplayıp ayrı tabloda tutmak', 1]],
    yol: 'Farkı veri toplayıcı hesaplatıyor, sonuç ayrı bir tabloya yazılıyor; panel oradan okuyor. Her günün hangi veriyle hesaplandığını da saklıyoruz. Yeni gün gelince ya da eksik bir gün tamamlanınca yalnızca etkilenen günler yeniden hesaplanıyor.',
    neden: 'Kural tek yerde duruyor; akış, piyasa ve dikkat çekenler ekranları aynı farkı gösteriyor.' },
  { id: 'b3', soru: 'Listede olmayan hisse sıfır mı demek?',
    dert: 'Büyük bir kurumun portföyü kaynaktan her zaman tek seferde tam gelmiyor. Eksik hisseyi sıfır saysak, kurum elindekinin hepsini satmış gibi görünürdü.',
    sec: [['Gelmeyen hisseyi sıfır saymak', 0], ['Portföy tam değilse “bilinmiyor” demek', 1]],
    yol: 'Portföy yarım geldiyse eksik hisseleri tamamlayacak yeni bir iş sıraya giriyor. Gelmeyen hisseyi yalnızca o günün portföyü eksiksizse sıfır sayıyoruz; değilse o kurum için fark yazmıyoruz.',
    neden: 'Yanlış bir satış göstermektense o satırı hiç göstermemek daha doğru.' },
  { id: 'b4', soru: 'İş kuyruğu neden veritabanında?', kod: ['kuyruk'],
    dert: "2020'den bugüne her kurumun her günü ayrı bir iş. Kaynağın istek sınırı var, hepsi bir anda çekilemiyor; süreç yarıda kapanırsa nerede kaldığını bilmesi gerekiyor.",
    sec: null,
    yol: "Her iş PostgreSQL'de bir satır. İşçiler aynı satırı kapmadan iş alıyor; önce yeni günler, sonra geçmiş geliyor. Hata alan iş her seferinde biraz daha uzun bekleyip yeniden deneniyor, yarıda kalan iş 10 dakika sonra sıraya dönüyor. Bütün işçiler aynı hız sınırından geçiyor.",
    neden: 'Kalınan yer veriyle aynı veritabanında duruyor; ayrı bir kuyruk servisi çalıştırmamız gerekmiyor.' },
  { id: 'b5', soru: 'Panel veriyi neden kaynağa sormuyor?',
    dert: 'İlk sürüm PHP idi. Hisse sayfası açılırken veri önbellekte yoksa kaynağa soruluyordu; sayfa kaynağın cevabını bekliyordu.',
    sec: [['Sayfa açılırken kaynağa sormak, cevabı dosyada saklamak (eski hâli)', 0], ['Veriyi ayrı bir programla toplamak, paneli veritabanından okutmak', 1]],
    yol: 'Veri toplayıcıyı API’den ayrı bir .NET programı yaptık; sunucuda kendi konteynerinde, kendi bellek sınırıyla çalışıyor. Saat başı son günlerin eksiğine bakıyor, bulduğunu veritabanına yazıyor. Panel piyasa verisini yalnızca oradan okuyor.',
    neden: 'Sayfanın açılması kaynağın hızına ve istek sınırına bağlı kalmıyor.' },
],
    koddan: [] },
  sayda: {
    ozet: "1996'dan beri çalışan bir inşaat şirketinin kurumsal sitesi. Veritabanı yok, sunucuda çalışan tek kod form dosyası.",
    kunye: [['Site', 'Astro, tamamen statik'], ['İçerik', 'JSON dosyaları'], ['Form', 'PHP, kendi SMTP istemcisiyle'], ['Sunucu', 'Apache, .htaccess']],
    giris: 'Sade bir sitenin arkasındaki sorular.',
  karar: [
  { id: 's1', soru: 'Sitede neden veritabanı yok?',
    dert: 'Kuruluş yılı sitenin üstünde, altında, hakkımızda sayfasında ve arama motoruna giden veride geçiyor. Aynı bilgi ayrı ayrı yazılsaydı biri düzelir, öbürü eski kalırdı.',
    sec: null,
    yol: 'Projeler, haberler, yazılar ve şirket bilgileri JSON dosyalarında duruyor. 34 projenin sayfası tek şablondan çıkıyor, 13 haber ve 6 yazı da öyle. Site yayından önce derleniyor, sunucuya hazır sayfalar gidiyor. Yönetim panelini ilk planda bilerek dışarıda bıraktım.',
    neden: 'Bilgi tek yerde durunca onu okuyan her sayfa birlikte değişiyor. Bedeli şu: panel olmadığı için her içerik değişikliğinde siteyi yeniden derlemek gerekiyor.' },
  { id: 's2', soru: 'Eski adresler yeni siteye kaç adımda varıyor?', kod: ['htaccess'],
    dert: "Eski sitede 39 proje ve 13 haber sayfası vardı, adresleri de bambaşkaydı. İlk kurallarım çalışıyordu ama hedeflerin sonunda eğik çizgi yoktu; sunucu ziyaretçiyi bir kez daha yönlendiriyordu. Search Console'da bulunamayan eski liste sayfaları da çıktı.",
    sec: [['Sonunda eğik çizgi olmayan hedef (eski hâli): iki yönlendirme', 0], ['Doğrudan sayfanın son adresi: tek yönlendirme', 1]],
    yol: "Eski proje ve haber adreslerini tek tek yeni sayfalarına bağladım. Karşılığı olmayan liste sayfaları proje listesine gidiyor. Sonra hedefleri sayfaların son adresine çevirdim ve hepsini derlenmiş siteyle karşılaştırdım. Site içindeki bağlantıları da derleme sırasında aynı biçime getiriyorum.",
    neden: 'Başka sitelerin eski adreslere verdiği bağlantılar boşa gitmesin diye. Arama motoru da her bağlantıda fazladan bir yönlendirmeyle uğraşmasın.' },
  { id: 's3', soru: 'Sunucusu olmayan bir sitede form nasıl e-posta gönderiyor?', kod: ['smtp'],
    dert: 'Site hazır sayfalardan oluştuğu için form kendi başına e-posta gönderemiyor. Formları önce hazır bir servise göre yazmıştım; o da üçüncü bir tarafa ve aylık gönderim sınırına bağlı kalmak demekti.',
    sec: [['Hazır form servisi (Web3Forms): ilk hâli', 0], ["PHP'nin kendi mail() işlevi: ikinci hâli", 0], ['Posta sunucusuna doğrudan bağlanan küçük bir SMTP istemcisi', 1]],
    yol: 'Sunucuda çalışan tek bir PHP dosyası yazdım. İletişim, teklif, kariyer ve bülten formları oraya geliyor. Dosya posta sunucusuna kendisi bağlanıyor ve her adımda beklediği cevabı arıyor. Posta şifresi kod deposunda yok.',
    neden: 'mail() paylaşımlı sunucuda çoğu zaman çalışmıyor. Kendi istemcimde gönderim başarısız olursa hangi adımda takıldığı kayda geçiyor.' },
  { id: 's4', soru: 'Dokuz büyük fotoğraf açılışı neden yavaşlatmıyor?',
    dert: 'Ana sayfanın girişinde dokuz büyük fotoğraf sırayla dönüyor. Sayfa yüklenince öbür sekizini birden indiriyordum; bu da ilk fotoğrafla yarışıyordu.',
    sec: [['Sayfa yüklenince kalan fotoğrafların hepsini indirmek (eski hâli)', 0], ['Her fotoğrafı sırası gelmeden hemen önce indirmek', 1]],
    yol: 'İlk fotoğraf öncelikli iniyor. İkincisi sayfa yüklendikten üç saniye sonra geliyor, sonrakiler sıraları yaklaştıkça. Her birinin 960 piksellik küçük bir kopyası da var; hangisinin ineceğini ekrana göre tarayıcı seçiyor.',
    neden: 'Ziyaretçinin ilk gördüğü şey ilk fotoğraf. Henüz sırası gelmemiş bir fotoğraf onu bekletmemeli.' },
  { id: 's5', soru: 'Yazılar neden cevapla başlıyor?', kod: ['sss'],
    dert: 'Kentsel dönüşümü arayan kişi bir soruyla geliyor: kaç ay sürer, rapor kaç günde çıkar, müteahhit nasıl seçilir?',
    sec: [['Bütün sorular için genel bir SSS sayfası', 0], ['Her soruyu ilgili yazının altında cevaplamak', 1]],
    yol: "Yayındaki altı yazının başlığı bir soru ya da aranan konu; cevap ilk cümlede. Her yazıda tablo, kaynaklar ve altta sık sorulan sorular var. Bu soruların bir kısmı Search Console'daki gerçek aramalardan geldi. Aynı sorular sayfaya yapısal veri olarak da ekleniyor.",
    neden: 'Ayrı bir SSS sayfasının aramaya katkı sağlayacağını düşünmedim. Soruyu bir kez yazıyorum; sayfada görünenle arama motorunun okuduğu aynı kayıttan çıkıyor.' },
],
    koddan: [] },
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
// kararın altındaki davet: mektup formunu, hangi karar için yazıldığı hazır gelecek şekilde açar (sahne/posta.js okur). kok: sayfadan ana sayfaya yol
const yazHTML = (k, p, kok) => `<p class="pj-yaz">Sen olsan farklı mı yapardın? <a href="${kok}?karar=${encodeURIComponent(`${p.duz}: ${k.soru}`)}#iletisim" data-yaz>Bana yaz</a></p>`;
// listenin sonu: yazılanlar kararların hepsi değil
const DEVAM = '<p class="pj-devam"><b>Devamı geliyor.</b> Bunlar verdiğim kararların bir kısmı; kalanları sırayla yazıyorum.</p>';
const kararAc = (k, p, kok) => kararIc(k) + yazHTML(k, p, kok);
const kararIc = k => { let n = 0;
  const adimlar = ADIM(++n, 'Sorun', `<p>${k.dert}</p>`) +
    (k.sec ? ADIM(++n, 'Seçenekler', `<ul class="pj-oy">${k.sec.map(([t, s, not]) => `<li class="${s ? 'sec' : 'red'}${not ? ' notlu' : ''}"><span class="im" aria-hidden="true"></span>${not ? '<span>' : ''}${t}${s ? '' : '<span class="gizli"> (seçmedim)</span>'}${not ? `<span class="oy-not">${not}</span></span>` : ''}</li>`).join('')}</ul>`) : '') +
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
  <div class="pj-ac" id="pj-${k.id}" hidden>${kararAc(k, p, './')}</div></li>`).join('')}</ol>
 ${DEVAM}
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
${s.karar ? `<h3>Kararlar</h3>\n<div class="kararlar">\n${s.karar.map(k => uzun(k.soru, k.kod ? 'kodu da var' : '', kararAc(k, p, '../'))).join('\n')}\n</div>\n${DEVAM}\n` : ''}${s.koddan.length ? `<h3>Koddan</h3>\n<div class="koddan">\n${s.koddan.map(id => uzun(K[id].ad, K[id].alt, `<p>${K[id].ne}</p>${kesitler([id])}`)).join('\n')}\n</div>\n` : ''}<div class="dugme"><a class="btn iki" href="../film/neyle.html?bolum=${p.id}" data-film="teknik">Teknik filmi izle (${sn} saniye)</a><a href="../teknik/">Bütün projelerin teknik tarafı</a></div>
</div>`;
}
