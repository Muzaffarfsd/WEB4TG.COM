export type NicheCategory = 'shop' | 'service' | 'b2b';

export interface MiniAppDemo {
  slug: string;
  caseSlug?: string;
  title: string;
  shortTitle: string;
  category: NicheCategory;
  categoryLabel: string;
  year: string;
  tagline: string;
  summary: string;
  liveUrl: string;
  basePriceRub: number;
  launchDays: string;
  metrics: { label: string; value: string }[];
  features: string[];
  /** Real captured mobile screenshots from w4tg.up.railway.app */
  screens: { src: string; label: string }[];
  /** Soft gallery canvas backdrop behind the real phone frames (zero water/neon) */
  cardBg: string;
  cardDark?: boolean;
  stickerAsset: string;
  gridSpan?: 'wide' | 'tall' | 'medium';
  flagship?: boolean;
  architectureNotes?: {
    challenge: string;
    solution: string;
    stack: string[];
    userFlow: string[];
  };
}

export const STUDIO_CONTACTS = {
  domain: 'https://web4tg.com',
  showcaseBase: 'https://w4tg.up.railway.app',
  telegramManager: 'https://t.me/web4tgs',
  telegramManagerHandle: '@web4tgs',
  telegramBot: 'https://t.me/w4tg_bot',
  telegramBotHandle: '@w4tg_bot',
  telegramChannel: 'https://t.me/web4_tg',
  email: 'web4tg@gmail.com',
  instagram: 'https://instagram.com/web4tg',
  tiktok: 'https://tiktok.com/@web4tg',
  youtube: 'https://youtube.com/@WEB4TG',
} as const;

export const MINI_APP_DEMOS: MiniAppDemo[] = [
  {
    slug: 'muraka-fashion',
    caseSlug: 'odezhda',
    title: 'Магазин одежды',
    shortTitle: 'Одежда',
    category: 'shop',
    categoryLabel: 'ОДЕЖДА · E-COMMERCE',
    year: '2026',
    tagline: 'Редакционный каталог одежды в Telegram с размерной сеткой, зумом ткани и живой корзиной',
    summary:
      '24 модели в 5 категориях, галерея с зумом, выбор размера S–2XL, избранное, капсульные подборки и мгновенное оформление заказа прямо в чате.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/muraka-fashion/app',
    basePriceRub: 150000,
    launchDays: '10 дней',
    metrics: [
      { label: 'Конверсия в заказ', value: '+44%' },
      { label: 'Запуск с нуля', value: '10 дней' },
      { label: 'Комиссия МП', value: '0%' },
    ],
    features: [
      'Лукбуки и дропы новых коллекций',
      'Размерная сетка S–2XL + зум ткани',
      'Корзина, СБП / ЮKassa и CDEK',
      'Повторные продажи через push в Telegram',
    ],
    screens: [
      { src: '/media/screens/screen-odezhda.png', label: 'Главная и каталог' },
      { src: '/media/screens/screen-odezhda-2.png', label: 'Карточка и размеры' },
    ],
    cardBg: '#F4F4F2',
    stickerAsset: '/media/stickers/fashion.png',
    gridSpan: 'wide',
    flagship: true,
    architectureNotes: {
      challenge:
        'Бренды и шоурумы одежды в СНГ теряют до 28% маржи на комиссиях маркетплейсов и до 60% покупателей при переходе из Telegram-канала на тяжёлый мобильный сайт.',
      solution:
        'Спроектировали нативный магазин одежды в Telegram: открытие за 0.7 сек прямо из поста в канале, полноэкранные коллекции, быстрый выбор размера и оплата в 2 касания.',
      stack: ['React 19', 'Telegram WebApp SDK', 'ЮKassa / СБП', '1С / МойСклад', 'Push-триггеры'],
      userFlow: [
        'Покупатель нажимает «Открыть каталог» прямо в Telegram-канале магазина',
        'Листает коллекцию и открывает карточку вещи с зумом фактуры и таблицей размеров',
        'В одно касание выбирает размер и оформляет самовывоз или доставку курьером',
        'Бот присылает чек, трек-номер и приглашение на новый дроп',
      ],
    },
  },
  {
    slug: 'nike-sneakers',
    caseSlug: 'krossovki',
    title: 'Магазин кроссовок и обуви',
    shortTitle: 'Кроссовки',
    category: 'shop',
    categoryLabel: 'КРОССОВКИ И ОБУВЬ',
    year: '2026',
    tagline: 'Витрина кроссовок с EU-размерами 38–45, 4 ракурсами каждой пары и сравнением моделей',
    summary:
      'Фильтр по размеру EU 38–45, галерея с зумом, сравнение силуэтов, коллекции по сезону и мгновенная бронь редких пар.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/nike-sneakers/app',
    basePriceRub: 150000,
    launchDays: '9 дней',
    metrics: [
      { label: 'Повторные покупки', value: '×2.4' },
      { label: 'Время до оплаты', value: '18 сек' },
      { label: 'Средний чек', value: '+29%' },
    ],
    features: [
      'EU / US / CM размерный гид',
      '4 студийных ракурса + сравнение пар',
      'Подборки по сезонам и силуэтам',
      'Уведомления о возврате размера в наличие',
    ],
    screens: [
      { src: '/media/screens/screen-krossovki.png', label: 'Витрина кроссовок' },
    ],
    cardBg: '#EEF3F8',
    stickerAsset: '/media/stickers/sneaker.png',
    gridSpan: 'medium',
    flagship: true,
    architectureNotes: {
      challenge:
        'Магазины кроссовок и обуви в Telegram продают вручную через личку: менеджеры часами отвечают «есть ли 42-й?» и теряют горячих клиентов ночью.',
      solution:
        'Автоматическая витрина остатков по EU-размерам, сравнение пар, живые отзывы и автоматическая бронь сразу после оплаты.',
      stack: ['React 19', 'Остатки в реальном времени', 'СБП / Kaspi / Карты СНГ', 'AmoCRM'],
      userFlow: [
        'Клиент фильтрует каталог по своему EU-размеру за 1 секунду',
        'Сравнивает две пары по посадке, материалу и сезону',
        'Оплачивает заказ напрямую без переписки с менеджером',
        'Получает авто-уведомление, когда нужный размер снова появляется на складе',
      ],
    },
  },
  {
    slug: 'apple-store',
    caseSlug: 'apple',
    title: 'Магазин техники Apple',
    shortTitle: 'Техника Apple',
    category: 'shop',
    categoryLabel: 'ТЕХНИКА APPLE',
    year: '2026',
    tagline: 'Конфигуратор iPhone, Mac и iPad с выбором цвета, памяти и сравнением до 3 устройств',
    summary:
      '8 категорий техники, умный подборщик под задачи, живой выбор цвета корпуса и объёма памяти 256 ГБ – 2 ТБ, сравнение характеристик.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/apple-store/app',
    basePriceRub: 180000,
    launchDays: '12 дней',
    metrics: [
      { label: 'Конверсия конфигуратора', value: '+52%' },
      { label: 'Допродажа аксессуаров', value: '+34%' },
      { label: 'Заявки в Trade-in', value: '×1.9' },
    ],
    features: [
      'Конфигуратор: цвет, память, SIM / eSIM',
      'Сравнение до 3 устройств бок о бок',
      'Подбор модели под бюджет и сценарий',
      'Допродажа чехлов, AirPods и гарантии',
    ],
    screens: [
      { src: '/media/screens/screen-apple.png', label: 'Каталог техники' },
      { src: '/media/screens/screen-apple-2.png', label: 'Конфигуратор модели' },
    ],
    cardBg: '#121316',
    cardDark: true,
    stickerAsset: '/media/stickers/tech.png',
    gridSpan: 'medium',
    flagship: true,
    architectureNotes: {
      challenge:
        'Магазины техники Apple в СНГ публикуют прайс-листы текстовыми сообщениями в каналах — покупателю неудобно сравнивать версии, объём памяти и актуальную цену.',
      solution:
        'Перенесли культуру конфигуратора техники прямо в Telegram: мгновенное переключение цвета и памяти с автообновлением цены, сравнение до 3 моделей и Trade-in.',
      stack: ['React 19', 'Динамический прайс по курсу', 'Trade-in модуль', 'Bitrix24 / 1С'],
      userFlow: [
        'Покупатель выбирает категорию: смартфоны, ноутбуки, планшеты или часы',
        'Переключает цвет корпуса и память — цена и наличие обновляются мгновенно',
        'Сравнивает 3 модели и добавляет аксессуары со скидкой комплекта',
        'Оформляет экспресс-доставку курьером за 2 часа',
      ],
    },
  },
  {
    slug: 'lumi-studio',
    caseSlug: 'salon-krasoty',
    title: 'Салон красоты',
    shortTitle: 'Салон красоты',
    category: 'service',
    categoryLabel: 'САЛОН КРАСОТЫ · ЗАПИСЬ',
    year: '2026',
    tagline: 'Онлайн-запись к мастеру за 4 шага, портфолио, сертификаты и напоминания в Telegram',
    summary:
      'Направления (волосы, ногти, брови, уход), профили мастеров, живые окна расписания, подарочные сертификаты и тест подбора процедуры.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/lumi-studio/app',
    basePriceRub: 170000,
    launchDays: '10 дней',
    metrics: [
      { label: 'Онлайн-записи', value: '+68%' },
      { label: 'Неявки клиентов', value: '−41%' },
      { label: 'Экономия админа', value: '14 ч/нед' },
    ],
    features: [
      'Запись за 4 шага: услуга → мастер → слот',
      'Синхронизация с YCLIENTS / Dikidi',
      'Электронные подарочные сертификаты',
      'Автонапоминания за 24 ч и 2 ч в Telegram',
    ],
    screens: [
      { src: '/media/screens/screen-salon.png', label: 'Витрина салона' },
      { src: '/media/screens/screen-salon-2.png', label: 'Онлайн-запись' },
    ],
    cardBg: '#F4F1EC',
    stickerAsset: '/media/stickers/beauty.png',
    gridSpan: 'tall',
    flagship: true,
    architectureNotes: {
      challenge:
        'Клиенты салонов красоты не хотят звонить по телефону и забывают о визитах, а шаблонные виджеты записи выглядят чужеродно и не продают сертификаты.',
      solution:
        'Создали эстетичное приложение записи прямо в Telegram: выбор мастера по работам, живой календарь без регистрации и бережные автонапоминания.',
      stack: ['React 19', 'YCLIENTS API', 'Telegram Bot Reminders', 'Подарочные сертификаты'],
      userFlow: [
        'Гость открывает приложение салона прямо из Telegram или Instagram',
        'Выбирает процедуру и видит свободные окна нужного мастера',
        'Подтверждает запись в одно касание без СМС и звонков',
        'Получает напоминание и персональное приглашение на повторный визит',
      ],
    },
  },
  {
    slug: 'skincare-aura',
    caseSlug: 'kosmetika',
    title: 'Магазин косметики и ухода',
    shortTitle: 'Косметика',
    category: 'shop',
    categoryLabel: 'КОСМЕТИКА И УХОД',
    year: '2026',
    tagline: 'Тест подбора ухода за 30 секунд, конструктор рутины, дневник кожи и бонусная карта',
    summary:
      'Персональный подбор средств по типу кожи, сборка полной рутины утро/вечер, мультибрендовый каталог с отзывами и начислением баллов.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/skincare-aura/app',
    basePriceRub: 180000,
    launchDays: '12 дней',
    metrics: [
      { label: 'Товаров в чеке', value: '×2.8' },
      { label: 'LTV клиента', value: '+55%' },
      { label: 'Прохождение теста', value: '74%' },
    ],
    features: [
      'Диагностический тест кожи за 30 сек',
      'Сборка полной рутины в 1 корзину',
      'Накопительные бонусы и рефералы',
      'AI-консультант по составам и активам',
    ],
    screens: [
      { src: '/media/screens/screen-kosmetika.png', label: 'Подбор ухода и каталог' },
    ],
    cardBg: '#F1F3EF',
    stickerAsset: '/media/stickers/beauty.png',
    gridSpan: 'tall',
    flagship: true,
    architectureNotes: {
      challenge:
        'В косметике главный барьер — страх ошибиться с подбором средств. Обычные каталоги продают 1 позицию вместо комплексного ухода.',
      solution:
        'Встроили 30-секундный тест и конструктор рутины прямо в Telegram: покупатель получает готовую схему из 3–4 средств и добавляет весь набор одной кнопкой.',
      stack: ['React 19', 'Движок подбора ухода', 'AI-консультант', 'Лояльность и баллы'],
      userFlow: [
        'Покупатель отвечает на 4 вопроса о типе кожи за 30 секунд',
        'Приложение собирает персональный комплекс ухода утро/вечер',
        'Оформляет заказ со списанием накопленных бонусов',
        'Через 45 дней бот напоминает обновить заканчивающееся средство',
      ],
    },
  },
  {
    slug: 'china-buyer',
    caseSlug: 'b2b',
    title: 'Оптовый магазин и байер из Китая',
    shortTitle: 'B2B и Байер',
    category: 'b2b',
    categoryLabel: 'B2B · ОПТ И ЗАКУПКИ СНГ',
    year: '2026',
    tagline: 'Оптовые заказы коробками и подбор товаров из Китая по фото с доставкой по 10 странам СНГ',
    summary:
      'Два готовых B2B-направления: оптовые закупки коробками с сохранёнными матрицами и байер-сервис с заявкой по фото/ссылке и расчётом логистики.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/china-buyer/app',
    basePriceRub: 220000,
    launchDays: '14 дней',
    metrics: [
      { label: 'Повтор заказа', value: '×4 быстрее' },
      { label: 'География СНГ', value: '10 стран' },
      { label: 'Ошибки менеджеров', value: '−85%' },
    ],
    features: [
      'Запрос выкупа по фото, ссылке или описанию',
      'Заказ коробками и повтор матрицы в 1 клик',
      'Расчёт доставки по 10 странам СНГ',
      'Интеграция с 1С и счетами юрлиц',
    ],
    screens: [
      { src: '/media/screens/screen-b2b.png', label: 'Запрос по фото и каталог' },
    ],
    cardBg: '#ECEEF1',
    stickerAsset: '/media/stickers/tg.png',
    gridSpan: 'tall',
    flagship: true,
    architectureNotes: {
      challenge:
        'Оптовые закупки и байер-сервисы в СНГ тонут в Excel-таблицах, пересланных фотографиях и десятках голосовых сообщений в чатах.',
      solution:
        'Перенесли весь цикл в структурированный B2B Telegram Mini App: заявка по фото за 10 секунд, прозрачные статусы выкупа, выбор страны доставки и повтор оптовой корзины в 1 тап.',
      stack: ['React 19', 'PostgreSQL', 'Мультивалюта СНГ', 'Telegram Bot API', '1С'],
      userFlow: [
        'Клиент отправляет фото товара или ссылку прямо в приложении',
        'Выбирает страну доставки СНГ и видит прозрачный расчёт логистики',
        'Отслеживает выкуп, фото со склада и трек в одном экране',
        'Оптовые клиенты повторяют регулярную матрицу закупок в 1 касание',
      ],
    },
  },
  {
    slug: 'women-fashion',
    title: 'Женская одежда',
    shortTitle: 'Женская одежда',
    category: 'shop',
    categoryLabel: 'ОДЕЖДА',
    year: '2026',
    tagline: 'Шоурум женской одежды с капсульными образами и мгновенным подбором размера',
    summary: 'Редакционная витрина женских коллекций с переходом к каждой вещи прямо с образа.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/women-fashion/app',
    basePriceRub: 150000,
    launchDays: '10 дней',
    metrics: [{ label: 'Чек капсулы', value: '+38%' }],
    features: ['Капсульный лукбук', 'Фильтр размеров', 'Корзина в Telegram'],
    screens: [{ src: '/media/screens/screen-odezhda.png', label: 'Витрина' }],
    cardBg: '#F4F4F2',
    stickerAsset: '/media/stickers/fashion.png',
  },
  {
    slug: 'flower-store',
    title: 'Магазин цветов',
    shortTitle: 'Цветы',
    category: 'shop',
    categoryLabel: 'ЦВЕТЫ',
    year: '2026',
    tagline: 'Каталог букетов, открытки, доп-подарки и доставка к точному часу',
    summary: 'Быстрый заказ букета с фото перед отправкой, выбором открытки и курьером.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/flower-store/app',
    basePriceRub: 150000,
    launchDays: '7 дней',
    metrics: [{ label: 'Конверсия', value: '+40%' }],
    features: ['Букеты и композиции', 'Подарки и открытка', 'Доставка ко времени'],
    screens: [{ src: '/media/screens/screen-salon.png', label: 'Каталог' }],
    cardBg: '#F4F1EC',
    stickerAsset: '/media/stickers/fashion.png',
  },
  {
    slug: 'furniture-studio',
    title: 'Мебельный салон',
    shortTitle: 'Мебель',
    category: 'shop',
    categoryLabel: 'МЕБЕЛЬ · 3D',
    year: '2026',
    tagline: '11 категорий мебели, фактуры дерева и ткани, переключение 3D и фото',
    summary: 'Премиальный каталог мебели с выбором материалов обивки и 3D-просмотром предметов.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/furniture-studio/app',
    basePriceRub: 220000,
    launchDays: '14 дней',
    metrics: [{ label: 'Заявки на проект', value: '+60%' }],
    features: ['Режим 3D / Фото', 'Атлас фактур и ткани', 'Планировщик комнаты'],
    screens: [{ src: '/media/screens/screen-b2b.png', label: 'Каталог мебели' }],
    cardBg: '#ECEEF1',
    stickerAsset: '/media/stickers/tech.png',
  },
  {
    slug: 'takt-coffee',
    title: 'Кофейня',
    shortTitle: 'Кофейня',
    category: 'shop',
    categoryLabel: 'КОФЕЙНЯ',
    year: '2026',
    tagline: 'Конструктор напитков, предзаказ без очереди и карта лояльности гостя',
    summary: 'Гость собирает напиток на нужном молоке за 10 секунд и забирает у бариста без очереди.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/takt-coffee/app',
    basePriceRub: 150000,
    launchDays: '7 дней',
    metrics: [{ label: 'Возврат гостей', value: '+47%' }],
    features: ['Конструктор напитка', 'Карта на 5 штампов', 'Предзаказ к приходу'],
    screens: [{ src: '/media/screens/screen-kosmetika.png', label: 'Меню кофейни' }],
    cardBg: '#F1F3EF',
    stickerAsset: '/media/stickers/tg.png',
  },
  {
    slug: 'jewelry-store',
    title: 'Магазин украшений',
    shortTitle: 'Украшения',
    category: 'shop',
    categoryLabel: 'УКРАШЕНИЯ',
    year: '2026',
    tagline: 'Ювелирная витрина с подбором размера и записью на приватную примерку',
    summary: 'Чистая подача колец, серёг и колье с оформлением доставки или визита в бутик.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/jewelry-store/app',
    basePriceRub: 180000,
    launchDays: '10 дней',
    metrics: [{ label: 'Записи на примерку', value: '+51%' }],
    features: ['Макро-галерея изделий', 'Запись на примерку', 'Подарочная упаковка'],
    screens: [{ src: '/media/screens/screen-salon.png', label: 'Коллекция' }],
    cardBg: '#F4F1EC',
    stickerAsset: '/media/stickers/beauty.png',
  },
  {
    slug: 'medical-center',
    title: 'Медицинский центр',
    shortTitle: 'Медицина',
    category: 'service',
    categoryLabel: 'МЕДИЦИНА',
    year: '2026',
    tagline: 'Онлайн-запись к врачам по отделениям, чек-апы и напоминания в Telegram',
    summary: 'Простой путь пациента без звонков в регистратуру: выбор специалиста, анализы и чек-апы.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/medical-center/app',
    basePriceRub: 170000,
    launchDays: '12 дней',
    metrics: [{ label: 'Онлайн-запись', value: '+63%' }],
    features: ['Отделения и врачи', 'Готовые чек-апы', 'Напоминания о приёме'],
    screens: [{ src: '/media/screens/screen-kosmetika.png', label: 'Запись к врачу' }],
    cardBg: '#EEF3F8',
    stickerAsset: '/media/stickers/tg.png',
  },
  {
    slug: 'opt-market',
    title: 'Оптовый магазин',
    shortTitle: 'Опт HoReCa',
    category: 'b2b',
    categoryLabel: 'B2B · ОПТ',
    year: '2026',
    tagline: 'Закупка коробками, сохранённые матрицы и готовые наборы для бизнеса',
    summary: 'Ускоряет регулярные оптовые закупки для кафе, магазинов и ресторанов в 4 раза.',
    liveUrl: 'https://w4tg.up.railway.app/#/demos/opt-market/app',
    basePriceRub: 200000,
    launchDays: '14 дней',
    metrics: [{ label: 'Повтор заказа', value: '15 сек' }],
    features: ['Заказ коробками', 'Сохранённые матрицы', 'История и счета'],
    screens: [{ src: '/media/screens/screen-b2b.png', label: 'Оптовый каталог' }],
    cardBg: '#ECEEF1',
    stickerAsset: '/media/stickers/fashion.png',
  },
];

export const FLAGSHIP_DEMOS = MINI_APP_DEMOS.filter((d) => d.flagship);

export function getCaseBySlug(caseSlug: string): MiniAppDemo | undefined {
  return MINI_APP_DEMOS.find((d) => d.caseSlug === caseSlug || d.slug === caseSlug);
}

export interface ConfiguratorOption {
  id: string;
  label: string;
  short: string;
  priceRub: number;
  daysAdd: number;
  includedByDefault?: boolean;
}

export const CONFIG_NICHES = [
  { id: 'fashion', label: 'Магазин одежды', baseRub: 150000, baseDays: 9, demoSlug: 'muraka-fashion' },
  { id: 'sneakers', label: 'Магазин кроссовок', baseRub: 150000, baseDays: 9, demoSlug: 'nike-sneakers' },
  { id: 'apple', label: 'Техника Apple', baseRub: 180000, baseDays: 11, demoSlug: 'apple-store' },
  { id: 'beauty', label: 'Салон красоты', baseRub: 170000, baseDays: 10, demoSlug: 'lumi-studio' },
  { id: 'cosmetics', label: 'Магазин косметики', baseRub: 180000, baseDays: 11, demoSlug: 'skincare-aura' },
  { id: 'b2b', label: 'Опт / Байер СНГ', baseRub: 220000, baseDays: 14, demoSlug: 'china-buyer' },
] as const;

export const CONFIG_MODULES: ConfiguratorOption[] = [
  { id: 'payments', label: 'СБП + ЮKassa / Kaspi / Карты СНГ', short: 'Оплата 0% комиссии', priceRub: 0, daysAdd: 0, includedByDefault: true },
  { id: 'crm', label: 'Интеграция 1С / МойСклад / AmoCRM / YCLIENTS', short: 'Авто-синхронизация', priceRub: 45000, daysAdd: 2 },
  { id: 'loyalty', label: 'Лояльность, промокоды и push-рассылки', short: 'Повторные продажи', priceRub: 35000, daysAdd: 1 },
  { id: 'ai-consultant', label: 'AI-консультант 24/7 (продажи + запись)', short: 'ИИ-менеджер в чате', priceRub: 120000, daysAdd: 3 },
  { id: 'voice-ai', label: 'Мультиагентный AI + голосовой ассистент', short: 'До 20 AI-агентов', priceRub: 220000, daysAdd: 4 },
];

export const CURRENCIES = {
  RUB: { symbol: '₽', rate: 1, label: 'RUB ₽' },
  KZT: { symbol: '₸', rate: 5.5, label: 'KZT ₸' },
  USD: { symbol: '$', rate: 1 / 83, label: 'USD $' },
} as const;

export const SWISS_LEDGER_QA = [
  {
    code: '01',
    q: 'Сроки запуска и первая версия',
    a: 'Первое кликабельное демо в вашем Telegram — через 3 дня. Полный запуск с оплатами и CRM — от 7 до 14 дней.',
  },
  {
    code: '02',
    q: 'Оплаты в России, Казахстане и СНГ',
    a: 'Подключаем СБП, ЮKassa, Т-Банк, Kaspi, Stripe, Apple/Google Pay. Деньги идут напрямую на ваш расчётный счёт — 0% комиссии с нашей стороны.',
  },
  {
    code: '03',
    q: 'Условия старта и гарантии',
    a: 'Работаем по договору, предоплата 35%. После запуска — хостинг 99.9% uptime, бэкапы и поддержка от 9 900 ₽/мес.',
  },
  {
    code: '04',
    q: 'Как работает AI-консультант внутри приложения',
    a: 'Отвечает клиентам прямо в Telegram 24/7: подбирает размер одежды и обуви, сравнивает модели iPhone, записывает к мастеру в салон и передаёт заказ в CRM.',
  },
] as const;
