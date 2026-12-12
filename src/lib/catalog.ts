import type { Locale } from "./site";

type Text = Record<Locale, string>;

export type AppEntry = {
  slug: string;
  name: Text;
  summary: Text;
  /** public/apps/<slug>.png 가 있으면 아이콘으로 쓰고, 없으면 tone 색의 글자 배지 */
  icon?: string;
  tone: "violet" | "peach" | "mint" | "sky" | "rose" | "lemon";
  /** 스토어 링크. 없으면 "준비 중" */
  playStore?: string;
  appStore?: string;
};

/** 앱 설명은 C:\work\my-business-app\docs\*-feature-spec.md 기준. 출시 상태가 바뀌면 링크만 넣는다. */
export const apps: AppEntry[] = [
  {
    slug: "calculator",
    name: {
      ko: "생활 계산기", en: "Life Calculator", ja: "Life Calculator", es: "Life Calculator", de: "Life Calculator",
      "pt-br": "Life Calculator", id: "Life Calculator", fr: "Life Calculator", vi: "Life Calculator", "zh-tw": "Life Calculator",
    },
    summary: {
      ko: "기본·공학 계산기, 단위 변환, 생활 계산 도구 50개를 한 앱에 모았어요. 회원가입 없이 휴대폰 안에서 계산합니다.",
      en: "A basic and scientific calculator, unit converter and 50 everyday calculators in one app. No sign-up, everything runs on your phone.",
      ja: "標準・関数電卓、単位変換、50種類の生活計算ツールをひとつのアプリに。会員登録なしで、スマホの中だけで計算します。",
      es: "Calculadora básica y científica, conversor de unidades y 50 calculadoras para el día a día en una sola app. Sin registro: todo se calcula en tu teléfono.",
      de: "Standard- und wissenschaftlicher Rechner, Einheitenumrechner und 50 Alltagsrechner in einer App. Ohne Anmeldung, alles läuft auf deinem Handy.",
      "pt-br": "Calculadora básica e científica, conversor de unidades e 50 calculadoras do dia a dia em um só app. Sem cadastro, tudo roda no seu celular.",
      id: "Kalkulator dasar dan ilmiah, konversi satuan, dan 50 kalkulator sehari-hari dalam satu aplikasi. Tanpa daftar, semua dihitung di ponsel Anda.",
      fr: "Calculatrice standard et scientifique, convertisseur d’unités et 50 calculateurs du quotidien dans une seule appli. Sans inscription, tout se fait sur votre téléphone.",
      vi: "Máy tính cơ bản và khoa học, đổi đơn vị và 50 công cụ tính toán hằng ngày trong một ứng dụng. Không cần đăng ký, mọi phép tính chạy ngay trên điện thoại.",
      "zh-tw": "一般與工程計算機、單位換算，加上 50 種生活計算工具，全部收在一個 App。免註冊，所有計算都在手機上完成。",
    },
    icon: "/apps/calculator.png",
    tone: "violet",
    playStore: "https://play.google.com/store/apps/details?id=com.leokim7783.lifecalculator",
  },
  {
    slug: "manun",
    name: {
      ko: "만운", en: "Manwoon", ja: "Manwoon（萬運）", es: "Manwoon", de: "Manwoon",
      "pt-br": "Manwoon", id: "Manwoon", fr: "Manwoon", vi: "Manwoon", "zh-tw": "萬運 Manwoon",
    },
    summary: {
      ko: "사주·타로·관상 등 31가지 운세를 한 앱에서 봅니다. 풀이는 AI 없이 정해진 규칙으로 만듭니다.",
      en: "31 kinds of fortune reading, from Saju (Four Pillars) to tarot and face reading. Readings come from fixed rules, not AI.",
      ja: "四柱推命・タロット・観相など31種類の占いをひとつのアプリで。解説はAIを使わず、決まったルールで作ります。",
      es: "31 tipos de lectura de la fortuna, del Saju (Cuatro Pilares) al tarot y la fisiognomía. Las lecturas salen de reglas fijas, no de IA.",
      de: "31 Arten der Wahrsagung, von Saju (Vier Säulen) über Tarot bis zum Gesichtlesen. Die Deutungen folgen festen Regeln, nicht KI.",
      "pt-br": "31 tipos de leitura da sorte, do Saju (Quatro Pilares) ao tarô e à leitura de rosto. As leituras vêm de regras fixas, não de IA.",
      id: "31 jenis ramalan, dari Saju (Empat Pilar) hingga tarot dan membaca wajah. Tafsirannya dibuat dari aturan tetap, bukan AI.",
      fr: "31 types de voyance, du Saju (Quatre Piliers) au tarot en passant par la lecture du visage. Les interprétations suivent des règles fixes, sans IA.",
      vi: "31 loại xem vận mệnh, từ Tứ trụ (Saju) đến tarot và xem tướng. Lời giải dựa trên quy tắc cố định, không dùng AI.",
      "zh-tw": "八字、塔羅、面相等 31 種運勢，一個 App 全部看。解說不用 AI，而是依固定規則產生。",
    },
    icon: "/apps/manun.png",
    tone: "peach",
  },
  {
    slug: "when-was-it",
    name: {
      ko: "언제더라", en: "When Was It", ja: "When Was It", es: "When Was It", de: "When Was It",
      "pt-br": "When Was It", id: "When Was It", fr: "When Was It", vi: "When Was It", "zh-tw": "When Was It",
    },
    summary: {
      ko: "\u201C마지막으로 언제 했더라?\u201D 한 번 눌러 기록하면 며칠 지났는지와 다음 차례를 알려 줘요.",
      en: "\u201CWhen did I last do that?\u201D Log it with one tap and see how many days have passed and when it\u2019s due next.",
      ja: "「最後にやったのいつだっけ？」ワンタップで記録すると、何日たったかと次の予定を教えてくれます。",
      es: "«¿Cuándo lo hice por última vez?» Regístralo con un toque y mira cuántos días han pasado y cuándo toca la próxima vez.",
      de: "„Wann habe ich das zuletzt gemacht?“ Mit einem Tipp festhalten und sehen, wie viele Tage vergangen sind und wann es wieder fällig ist.",
      "pt-br": "“Quando foi a última vez que fiz isso?” Registre com um toque e veja quantos dias se passaram e quando é a próxima vez.",
      id: "“Kapan terakhir kali saya melakukannya?” Catat dengan sekali ketuk dan lihat sudah berapa hari berlalu serta kapan giliran berikutnya.",
      fr: "« C’était quand, la dernière fois ? » Notez-le d’un geste et voyez combien de jours ont passé et quand revient la prochaine fois.",
      vi: "“Lần cuối mình làm việc này là khi nào nhỉ?” Chạm một lần để ghi lại, xem đã bao nhiêu ngày trôi qua và khi nào đến lượt tiếp theo.",
      "zh-tw": "「上次是什麼時候做的？」點一下就記錄，馬上知道過了幾天、下次該什麼時候做。",
    },
    icon: "/apps/when-was-it.png",
    tone: "mint",
  },
  {
    slug: "pdf-desk",
    name: {
      ko: "PDF 데스크", en: "PDF Desk", ja: "PDF Desk", es: "PDF Desk", de: "PDF Desk",
      "pt-br": "PDF Desk", id: "PDF Desk", fr: "PDF Desk", vi: "PDF Desk", "zh-tw": "PDF Desk",
    },
    summary: {
      ko: "PDF를 보고, 고치고, 스캔해서 만듭니다. 처리는 모두 휴대폰 안에서 하고 원본은 그대로 둬요.",
      en: "View, edit and scan PDFs. All processing stays on your phone and your original file is never changed.",
      ja: "PDFの閲覧・編集・スキャン作成。処理はすべてスマホの中で行い、元のファイルはそのまま残します。",
      es: "Ve, edita y escanea PDF. Todo se procesa en tu teléfono y el archivo original nunca se modifica.",
      de: "PDFs ansehen, bearbeiten und scannen. Alles wird auf dem Handy verarbeitet, die Originaldatei bleibt unverändert.",
      "pt-br": "Veja, edite e digitalize PDFs. Todo o processamento fica no seu celular e o arquivo original nunca é alterado.",
      id: "Lihat, edit, dan pindai PDF. Semua proses berjalan di ponsel Anda dan file asli tidak pernah diubah.",
      fr: "Lisez, modifiez et numérisez des PDF. Tout est traité sur votre téléphone et le fichier d’origine reste intact.",
      vi: "Xem, chỉnh sửa và quét tạo PDF. Mọi xử lý đều diễn ra trên điện thoại, tệp gốc luôn được giữ nguyên.",
      "zh-tw": "檢視、編輯、掃描製作 PDF。所有處理都在手機上完成，原始檔案不會被更動。",
    },
    tone: "sky",
  },
  {
    slug: "photo-box",
    name: {
      ko: "사진정리함", en: "Photo Box", ja: "Photo Box", es: "Photo Box", de: "Photo Box",
      "pt-br": "Photo Box", id: "Photo Box", fr: "Photo Box", vi: "Photo Box", "zh-tw": "Photo Box",
    },
    summary: {
      ko: "사진을 정리하고, 위치·날짜 같은 개인정보를 지우고, 용량을 줄여요. 사진은 밖으로 보내지 않습니다.",
      en: "Sort photos, strip location and other personal data, and shrink file sizes. Your photos never leave the phone.",
      ja: "写真の整理、位置情報や日時などの個人情報の削除、容量の圧縮。写真を外部に送ることはありません。",
      es: "Ordena fotos, elimina la ubicación y otros datos personales y reduce su tamaño. Tus fotos nunca salen del teléfono.",
      de: "Fotos sortieren, Standort und andere persönliche Daten entfernen und Dateien verkleinern. Deine Fotos verlassen nie das Handy.",
      "pt-br": "Organize fotos, remova localização e outros dados pessoais e reduza o tamanho dos arquivos. Suas fotos nunca saem do celular.",
      id: "Rapikan foto, hapus lokasi dan data pribadi lainnya, serta perkecil ukuran file. Foto Anda tidak pernah keluar dari ponsel.",
      fr: "Triez vos photos, supprimez la position et les autres données personnelles, et réduisez leur poids. Vos photos ne quittent jamais le téléphone.",
      vi: "Sắp xếp ảnh, xóa vị trí và các thông tin cá nhân khác, giảm dung lượng. Ảnh của bạn không bao giờ rời khỏi điện thoại.",
      "zh-tw": "整理照片、清除位置與日期等個人資訊、縮小檔案。照片不會傳到手機以外的地方。",
    },
    tone: "rose",
  },
  {
    slug: "diary",
    name: {
      ko: "다이어리", en: "Diary", ja: "Diary", es: "Diary", de: "Diary",
      "pt-br": "Diary", id: "Diary", fr: "Diary", vi: "Diary", "zh-tw": "Diary",
    },
    summary: {
      ko: "필요한 기능만 켜서 쓰는 개인 다이어리. 계정 없이 기기에만 저장합니다.",
      en: "A personal diary where you switch on only the parts you need. No account, stored on your device.",
      ja: "必要な機能だけをオンにして使う個人の日記。アカウント不要で、端末の中だけに保存します。",
      es: "Un diario personal en el que activas solo las funciones que necesitas. Sin cuenta, se guarda en tu dispositivo.",
      de: "Ein persönliches Tagebuch, in dem du nur die Funktionen einschaltest, die du brauchst. Ohne Konto, gespeichert auf deinem Gerät.",
      "pt-br": "Um diário pessoal em que você ativa só as funções de que precisa. Sem conta, salvo no seu aparelho.",
      id: "Buku harian pribadi yang fiturnya bisa Anda nyalakan sesuai kebutuhan. Tanpa akun, tersimpan di perangkat Anda.",
      fr: "Un journal intime où vous n’activez que les fonctions utiles. Sans compte, tout reste sur votre appareil.",
      vi: "Nhật ký cá nhân, chỉ bật những tính năng bạn cần. Không cần tài khoản, dữ liệu lưu trên thiết bị của bạn.",
      "zh-tw": "只開啟需要功能的個人日記。不用帳號，資料只存在你的裝置裡。",
    },
    tone: "lemon",
  },
];

export type WebEntry = {
  slug: string;
  url: string;
  /** 그 사이트의 언어 경로. 없는 언어면 영어로 보낸다 */
  paths: Partial<Record<Locale, string>>;
  name: Text;
  summary: Text;
  icon: "book" | "calculator" | "map";
};

export function webHref(w: WebEntry, locale: Locale): string {
  return `${w.url}/${w.paths[locale] ?? w.paths.en ?? "en"}/`;
}

export const webServices: WebEntry[] = [
  {
    slug: "blog",
    url: "https://blog.manunlab.com",
    paths: { ko: "ko", en: "en" },
    name: { ko: "블로그", en: "Blog", ja: "ブログ", es: "Blog", de: "Blog", "pt-br": "Blog", id: "Blog", fr: "Blog", vi: "Blog", "zh-tw": "部落格" },
    summary: {
      ko: "앱과 웹을 만들며 겪은 개발 이야기, 실용 팁, 책 메모를 한국어와 영어로 씁니다.",
      en: "Notes from building apps and websites, practical dev tips and book notes, in Korean and English.",
      ja: "アプリやWebを作りながら経験した開発の話、実用的なヒント、読書メモを韓国語と英語で書いています。",
      es: "Notas sobre cómo creamos apps y webs, consejos prácticos de desarrollo y apuntes de libros, en coreano e inglés.",
      de: "Erfahrungen aus der App- und Webentwicklung, praktische Tipps und Buchnotizen, auf Koreanisch und Englisch.",
      "pt-br": "Histórias de desenvolvimento de apps e sites, dicas práticas e anotações de livros, em coreano e inglês.",
      id: "Catatan membangun aplikasi dan situs web, tips pengembangan praktis, dan catatan buku, dalam bahasa Korea dan Inggris.",
      fr: "Retours d’expérience sur la création d’applis et de sites, astuces de développement et notes de lecture, en coréen et en anglais.",
      vi: "Chuyện phát triển ứng dụng và web, mẹo lập trình thực tế và ghi chú đọc sách, bằng tiếng Hàn và tiếng Anh.",
      "zh-tw": "記錄開發 App 與網站的經驗、實用技巧和讀書筆記，以韓文和英文撰寫。",
    },
    icon: "book",
  },
  {
    slug: "tools",
    url: "https://tools.manunlab.com",
    paths: { ko: "ko", en: "en", ja: "ja", es: "es", de: "de", "pt-br": "pt-br", id: "id", fr: "fr", vi: "vi", "zh-tw": "zh-tw" },
    name: {
      ko: "생활 도구", en: "Everyday Tools", ja: "生活ツール", es: "Herramientas", de: "Alltagstools", "pt-br": "Ferramentas",
      id: "Alat Harian", fr: "Outils pratiques", vi: "Công cụ tiện ích", "zh-tw": "生活工具",
    },
    summary: {
      ko: "계산기와 PDF·이미지 도구를 브라우저에서 바로 씁니다. 파일은 서버로 보내지 않아요. 10개 언어.",
      en: "Calculators and PDF and image tools that run in your browser. Files are never uploaded. 10 languages.",
      ja: "計算機やPDF・画像ツールをブラウザですぐに使えます。ファイルはサーバーに送りません。10言語対応。",
      es: "Calculadoras y herramientas de PDF e imágenes que funcionan en tu navegador. Los archivos nunca se suben. 10 idiomas.",
      de: "Rechner sowie PDF- und Bildtools direkt im Browser. Dateien werden nie hochgeladen. 10 Sprachen.",
      "pt-br": "Calculadoras e ferramentas de PDF e imagem que rodam no navegador. Os arquivos nunca são enviados. 10 idiomas.",
      id: "Kalkulator serta alat PDF dan gambar yang berjalan di browser. File tidak pernah diunggah. 10 bahasa.",
      fr: "Calculateurs et outils PDF et image qui fonctionnent dans le navigateur. Aucun fichier n’est envoyé. 10 langues.",
      vi: "Máy tính và công cụ PDF, hình ảnh chạy ngay trên trình duyệt. Tệp không bao giờ được tải lên. 10 ngôn ngữ.",
      "zh-tw": "計算機與 PDF、圖片工具，在瀏覽器裡直接使用。檔案不會上傳到伺服器。支援 10 種語言。",
    },
    icon: "calculator",
  },
  {
    slug: "korea",
    url: "https://korea.manunlab.com",
    paths: { ko: "ko", en: "en", ja: "ja", es: "es", de: "de", "pt-br": "pt", id: "id" },
    name: { ko: "Korea Days", en: "Korea Days", ja: "Korea Days", es: "Korea Days", de: "Korea Days", "pt-br": "Korea Days", id: "Korea Days", fr: "Korea Days", vi: "Korea Days", "zh-tw": "Korea Days" },
    summary: {
      ko: "한국을 여행하는 외국인을 위한 관광지·축제·지하철·한식 안내. 한국관광공사 공공데이터를 씁니다.",
      en: "Places, festivals, subway guides and Korean food for visitors to Korea, built on Korea Tourism Organization open data.",
      ja: "韓国を旅する人のための観光地・お祭り・地下鉄・韓国料理ガイド。韓国観光公社の公共データを使っています。",
      es: "Lugares, festivales, guías de metro y comida coreana para quienes visitan Corea, con datos abiertos de la Organización de Turismo de Corea.",
      de: "Sehenswürdigkeiten, Festivals, U-Bahn-Guides und koreanisches Essen für Korea-Reisende, auf Basis offener Daten der Korea Tourism Organization.",
      "pt-br": "Lugares, festivais, guias de metrô e comida coreana para quem visita a Coreia, com dados abertos da Organização de Turismo da Coreia.",
      id: "Tempat wisata, festival, panduan kereta bawah tanah, dan kuliner Korea untuk wisatawan, berdasarkan data terbuka Korea Tourism Organization.",
      fr: "Lieux, festivals, guides du métro et cuisine coréenne pour les voyageurs en Corée, à partir des données ouvertes de l’Office du tourisme coréen.",
      vi: "Điểm tham quan, lễ hội, hướng dẫn tàu điện ngầm và ẩm thực Hàn cho du khách đến Hàn Quốc, dựa trên dữ liệu mở của Tổng cục Du lịch Hàn Quốc.",
      "zh-tw": "為來韓國旅遊的人整理景點、慶典、地鐵和韓國料理資訊，使用韓國觀光公社的公開資料。",
    },
    icon: "map",
  },
];
