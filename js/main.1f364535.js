/* --- TRANSLATIONS & DATA STORE --- */
const translations = {
    sr: {
        nav_about: "O nama",
        nav_menu: "Meni",
        nav_story: "Mocarela",
        nav_reviews: "Utisci",
        nav_location: "Lokacija",
        hero_reviews_count: "(130+ utisaka)",
        hero_tagline: "Ukus tradicije u autentičnom kamenom ambijentu",
        hero_hours: "Pon - Ned: 08:00 - 23:00",
        hero_btn_menu: "Istraži Meni",
        hero_btn_glovo: "Naruči preko Glovo",
        about_tag: "Ambijent & Doživljaj",
        about_title: "Oaza mira i autentičnih ukusa",
        about_desc: "Smešten na Ćemovskom polju, Aero Calabria nudi beg od gradske vreve u jedinstvenom starinskom ambijentu sa masivnim kamenim zidovima i toplinom drvenog enterijera. Mesto gde se spajaju pažljivo pripremljene pice iz peći, sočni roštilj i topao prijem našeg osoblja.",
        feat_1: "Pica iz peći",
        feat_2: "Specijaliteti sa roštilja",
        feat_3: "Karakterističan kameni enterijer",
        banner_quote: '"Mesto gde se miris domaće pice i toplina prave gostoljubivosti spajaju u jedno."',
        menu_tag: "Naša ponuda",
        menu_title: "Jelovnik & Pića",
        menu_subtitle: "Cene su izražene u €. Knjiga utisaka/žalbi se nalazi na šanku.",
        cat_pizza: "🍕 Pice",
        cat_barbecue: "🥩 Roštilj",
        cat_alforno: "🍲 Al Forno & Testenine",
        cat_appetizers: "🧀 Predjela & Hladne plate",
        cat_salads: "🥗 Salate",
        cat_desserts: "🍰 Poslastice",
        cat_drinks: "☕ Pića & Napici",
        pizza_size_large: "Velika (750g)",
        pizza_size_medium: "Srednja (450g)",
        story_badge: "Istorija & Tradicija",
        story_title: "O mocareli",
        story_text_1: "Mozzarella, kako pišu Italijani, a mi izovaramo mocarela, veoma je ukusan, hranljiv i kaloričan sir. Bogata je proteinima koji gode mišićima, nezasićenim masnim kiselinama koje čuvaju srce i krvotok, te vitaminom D i kalcijumom za jačanje kostiju.",
        story_text_2: "Legende kažu da postoji u Italiji oduvek. Još u starom Rimu, u 1. veku nove ere, pripremali su sličan sir od ovčijeg mleka. Zahvaljujući mocareli, u istoriju su ušli i monasi samostana San Lorenzo di Capua koji su je pripremali u 3. veku. Svakoj gladnoj duši koja bi pokucala na njihova vrata odsecali su i davali komad sira i hleba. Sir se tada skraćeno zvao „mozza“, od italijanske reči „mozzare“ – odseći.",
        reviews_tag: "Iskustva gostiju",
        reviews_title: "Šta kažu naši posetioci",
        reviews_based: "Preko 130+ ocjena na Google-u",
        loc_tag: "Posetite nas",
        loc_title: "Gde se nalazimo",
        loc_address_title: "Adresa",
        loc_hours_title: "Radno vreme",
        loc_hours_val: "Ponedeljak - Nedelja: 08:00 – 23:00",
        loc_phone_title: "Telefon za rezervacije & porudžbine",
        loc_btn_call: "Pozovite restoran",
        loc_btn_order: "Naruči dostavu",
        loc_open_maps: "Otvori u Google Maps",
        footer_tagline: "Pica iz peći, roštilj i crnogorska gostoljubivost na Ćemovskom polju.",
        sticky_call: "Pozovi",
        sticky_glovo: "Glovo Dostava"
    },
    en: {
        nav_about: "About Us",
        nav_menu: "Menu",
        nav_story: "Mozzarella",
        nav_reviews: "Reviews",
        nav_location: "Location",
        hero_reviews_count: "(130+ reviews)",
        hero_tagline: "Taste of tradition in an authentic historic atmosphere",
        hero_hours: "Mon - Sun: 08:00 AM - 11:00 PM",
        hero_btn_menu: "Explore Menu",
        hero_btn_glovo: "Order on Glovo",
        about_tag: "Atmosphere & Vibe",
        about_title: "An oasis of peace and authentic flavors",
        about_desc: "Located on Ćemovsko field, Aero Calabria offers a peaceful escape from the city hustle in a unique old-world setting with massive stone walls and warm wooden craftsmanship. A place where freshly baked wood-fired pizza, juicy barbecue, and genuine Montenegrin hospitality come together.",
        feat_1: "Baked Al Forno & Pizza",
        feat_2: "Charcoal Barbecue Specialties",
        feat_3: "Historic Stone & Timber Interior",
        banner_quote: '"A place where the aroma of fresh pizza and true warmth of hospitality meet."',
        menu_tag: "Our Selection",
        menu_title: "Food & Drinks Menu",
        menu_subtitle: "Prices are in €. The complaint book is located at the bar.",
        cat_pizza: "🍕 Pizza",
        cat_barbecue: "🥩 Barbecue",
        cat_alforno: "🍲 Al Forno & Pasta",
        cat_appetizers: "🧀 Appetizers & Platters",
        cat_salads: "🥗 Salads",
        cat_desserts: "🍰 Desserts",
        cat_drinks: "☕ Coffee & Beverages",
        pizza_size_large: "Large (750g)",
        pizza_size_medium: "Medium (450g)",
        story_badge: "History & Tradition",
        story_title: "About Mozzarella",
        story_text_1: "Mozzarella is a delicious, nutritious, and wholesome cheese. Rich in muscle-building proteins, healthy unsaturated fatty acids that protect the heart, as well as vitamin D and calcium to strengthen bones.",
        story_text_2: "Legends say it has existed in Italy since ancient times. Back in ancient Rome (1st century AD), a similar cheese was made from sheep's milk. In the 3rd century, monks of San Lorenzo di Capua monastery made history by offering every traveler a slice of cheese ('mozza', from 'mozzare' meaning to cut) and fresh bread.",
        reviews_tag: "Guest Reviews",
        reviews_title: "What Our Guests Say",
        reviews_based: "Based on 130+ Google reviews",
        loc_tag: "Visit Us",
        loc_title: "Our Location",
        loc_address_title: "Address",
        loc_hours_title: "Opening Hours",
        loc_hours_val: "Monday - Sunday: 08:00 AM – 11:00 PM",
        loc_phone_title: "Phone for Reservations & Orders",
        loc_btn_call: "Call Restaurant",
        loc_btn_order: "Order Delivery",
        loc_open_maps: "Open in Google Maps",
        footer_tagline: "Wood-fired pizza, charcoal grill, and warm hospitality at Ćemovsko field.",
        sticky_call: "Call Now",
        sticky_glovo: "Glovo Delivery"
    },
    ru: {
        nav_about: "О нас",
        nav_menu: "Меню",
        nav_story: "Моцарелла",
        nav_reviews: "Отзывы",
        nav_location: "Локация",
        hero_reviews_count: "(130+ отзывов)",
        hero_tagline: "Вкус традиций в аутентичной атмосфере старинного замка",
        hero_hours: "Пн - Вс: 08:00 - 23:00",
        hero_btn_menu: "Смотреть Меню",
        hero_btn_glovo: "Заказать в Glovo",
        about_tag: "Атмосфера и заведение",
        about_title: "Оазис уюта и аутентичных вкусов",
        about_desc: "Расположенный на Чемовском поле, Aero Calabria предлагает побег от городской суеты в уникальном историческом интерьере с массивными каменными стенами и теплом натурального дерева. Место, где сочетаются пицца из печи, сочный гриль и искреннее черногорское гостеприимство.",
        feat_1: "Свежая пицца из печи",
        feat_2: "Блюда на гриле",
        feat_3: "Уникальный каменный интерьер",
        banner_quote: '«Место, где аромат свежей пиццы встречается с душевным теплом и гостеприимством.»',
        menu_tag: "Наше меню",
        menu_title: "Блюда и Напитки",
        menu_subtitle: "Цены указаны в €. Книга отзывов и предложений находится на барной стойке.",
        cat_pizza: "🍕 Пицца",
        cat_barbecue: "🥩 Гриль & Роштиль",
        cat_alforno: "🍲 Запечённые блюда & Паста",
        cat_appetizers: "🧀 Закуски & Плато",
        cat_salads: "🥗 Салаты",
        cat_desserts: "🍰 Десерты",
        cat_drinks: "☕ Напитки & Кофе",
        pizza_size_large: "Большая (750г)",
        pizza_size_medium: "Средняя (450г)",
        story_badge: "История и Традиция",
        story_title: "История моцареллы",
        story_text_1: "Моцарелла — невероятно вкусный, питательный и полезный сыр. Он богат белками, ненасыщенными жирными кислотами, защищающими сердце, а также витамином D и кальцием для укрепления костей.",
        story_text_2: "Легенды гласят, что этот сыр существовал в Италии ещё во времена Древнего Рима (I век н. э.). В III веке монахи монастыря Сан-Лоренцо-ди-Капуа вошли в историю, угощая каждого путника ломтем сыра («mozza», от итальянского «mozzare» — отрезать) и свежим хлебом.",
        reviews_tag: "Отзывы гостей",
        reviews_title: "Что говорят наши посетители",
        reviews_based: "Более 130+ оценок на Google",
        loc_tag: "Заезжайте в гости",
        loc_title: "Как нас найти",
        loc_address_title: "Адрес",
        loc_hours_title: "Часы работы",
        loc_hours_val: "Понедельник - Воскресенье: 08:00 – 23:00",
        loc_phone_title: "Телефон для брони и заказов",
        loc_btn_call: "Позвонить в ресторан",
        loc_btn_order: "Заказать доставку",
        loc_open_maps: "Открыть в Google Карте",
        footer_tagline: "Пицца из печи, гриль и черногорское гостеприимство на Чемовском поле.",
        sticky_call: "Позвонить",
        sticky_glovo: "Glovo Доставка"
    }
};

/* Menu items translated across SR, EN, RU */
const menuData = {
    pizza: [
        { sr: "Margherita", en: "Margherita", ru: "Маргарита", desc_sr: "paradajz, sir, origano", desc_en: "tomato, cheese, oregano", desc_ru: "томаты, сыр, орегано", p_large: "6.90", p_med: "5.00" },
        { sr: "Napoletana", en: "Napoletana", ru: "Наполетана", desc_sr: "paradajz, sir, origano, šunka", desc_en: "tomato, cheese, oregano, ham", desc_ru: "томаты, сыр, орегано, ветчина", p_large: "7.50", p_med: "5.50" },
        { sr: "Capricciosa", en: "Capricciosa", ru: "Капричоза", desc_sr: "paradajz, sir, origano, šunka, pečurke", desc_en: "tomato, cheese, oregano, ham, mushrooms", desc_ru: "томаты, сыр, орегано, ветчина, шампиньоны", p_large: "7.80", p_med: "5.80" },
        { sr: "Quattro formaggi", en: "Quattro Formaggi", ru: "Четыре сыра", desc_sr: "paradajz, 4 vrste sira", desc_en: "tomato, four kinds of cheese", desc_ru: "томаты, 4 вида сыра", p_large: "7.90", p_med: "5.90" },
        { sr: "Quattro stagioni", en: "Quattro Stagioni", ru: "Четыре сезона", desc_sr: "paradajz, sir, origano, šunka, tuna, pečurke, pavlaka", desc_en: "tomato, cheese, oregano, ham, tuna, mushrooms, sour cream", desc_ru: "томаты, сыр, орегано, ветчина, тунец, грибы, сметана", p_large: "7.90", p_med: "5.90" },
        { sr: "Calzone", en: "Calzone", ru: "Кальцоне", desc_sr: "paradajz, sir, šunka, pečurke", desc_en: "tomato, cheese, ham, mushrooms", desc_ru: "томаты, сыр, ветчина, грибы", p_large: "7.70", p_med: "5.70" },
        { sr: "Pescatore", en: "Pescatore", ru: "Пескаторе", desc_sr: "paradajz, sir, origano, tuna, pečurke", desc_en: "tomato, cheese, oregano, tuna, mushrooms", desc_ru: "томаты, сыр, орегано, тунец, грибы", p_large: "7.80", p_med: "5.80" },
        { sr: "Vegetariana", en: "Vegetariana", ru: "Вегетарианская", desc_sr: "paradajz, sir, origano, povrće, pečurke", desc_en: "tomato, cheese, oregano, vegetables, mushrooms", desc_ru: "томаты, сыр, орегано, овощи, грибы", p_large: "7.60", p_med: "5.60" },
        { sr: "Special Calzone - Piroška", en: "Special Calzone - Piroška", ru: "Спец Кальцоне - Пирошка", desc_sr: "paradajz, sir, origano, šunka, pečurke, pavlaka", desc_en: "tomato, cheese, oregano, ham, mushrooms, sour cream", desc_ru: "томаты, сыр, орегано, ветчина, грибы, сметана", p_large: "8.00", p_med: "6.00" },
        { sr: "Nutella", en: "Nutella Pizza", ru: "Пицца Нутелла", desc_sr: "nutella, orasi, šlag", desc_en: "nutella, walnuts, whipped cream", desc_ru: "нутелла, грецкие орехи, взбитые сливки", p_large: "7.80", p_med: "5.60" },
        { sr: "Calabrese", en: "Calabrese", ru: "Калабрезe", desc_sr: "paradajz, 2 vrste sira, origano, crnogorski pršut, pečurke, masline", desc_en: "tomato, 2 types of cheese, oregano, Montenegrin prosciutto, mushrooms, olives", desc_ru: "томаты, 2 вида сыра, орегано, черногорский пршут, грибы, оливки", p_large: "8.00", p_med: "6.00" },
        { sr: "Diavola", en: "Diavola", ru: "Дьявола", desc_sr: "paradajz, sir, kulen, ljuti sos, feferoni, pečurke", desc_en: "tomato, cheese, pepperoni, chili sauce, pepperoni, mushrooms", desc_ru: "томаты, сыр, пепперони, острый соус, феферони, грибы", p_large: "7.90", p_med: "5.90" },
        { sr: "Frutti di mare", en: "Frutti di Mare", ru: "Морская", desc_sr: "paradajz, sir, origano, morski plodovi, pečurke, masline", desc_en: "tomato, cheese, oregano, seafood, mushrooms, olives", desc_ru: "томаты, сыр, орегано, морепродукты, грибы, оливки", p_large: "8.00", p_med: "6.00" },
        { sr: "Mozzarella", en: "Mozzarella", ru: "Моцарелла", desc_sr: "paradajz, mocarela, rukola", desc_en: "tomato, mozzarella, rocket salad", desc_ru: "томаты, моцарелла, свежая руккола", p_large: "7.90", p_med: "5.90" },
        { sr: "Sandrina", en: "Sandrina", ru: "Сандрина", desc_sr: "paradajz, 2 vrste sira, slanina, pečurke", desc_en: "tomato, 2 types of cheese, bacon, mushrooms", desc_ru: "томаты, 2 вида сыра, бекон, грибы", p_large: "7.80", p_med: "5.80" },
        { sr: "Funghi", en: "Funghi", ru: "Фунги", desc_sr: "paradajz, sir, pečurke, origano", desc_en: "tomato, cheese, mushrooms, oregano", desc_ru: "томаты, сыр, шампиньоны, орегано", p_large: "7.50", p_med: "5.50" },
        { sr: "Aero pizza (folded)", en: "Aero Pizza (folded)", ru: "Закрытая Aero пицца", desc_sr: "paradajz, čeri, sir, pileći file", desc_en: "tomato, cherry tomatoes, cheese, chicken fillet", desc_ru: "томаты, черри, сыр, куриное филе", p_large: "8.00", p_med: "6.00" }
    ],
    barbecue: [
        { sr: "Velji Pjat (mešano meso na žaru 1000g)", en: "Velji Pjat (Mixed grill meat 1000g)", ru: "Велји Пјат (Мясное ассорти на гриле 1000g)", price: "15.90" },
        { sr: "Biftek", en: "Beefsteak", ru: "Бифштекс", price: "19.00" },
        { sr: "Biftek sa pečurkama", en: "Beefsteak with mushrooms", ru: "Бифштекс с грибами", price: "19.50" },
        { sr: "Svinjski kare (400g)", en: "Pork chops (400g)", ru: "Свиная корейка (400g)", price: "9.00" },
        { sr: "Pileći file u gorgonzola sosu", en: "Chicken fillet in gorgonzola sauce", ru: "Куриное филе под соусом горгонзола", price: "7.40" },
        { sr: "Punjeni pileći batak", en: "Stuffed chicken leg", ru: "Фаршированное куриное бедро", price: "7.50" },
        { sr: "Pileći medaljoni sa pečurkama", en: "Chicken medallions with mushrooms", ru: "Куриные медальоны с грибами", price: "7.20" },
        { sr: "Aero piletina", en: "Aero chicken", ru: "Курица Aero", price: "7.50" },
        { sr: "Punjene ražnjići", en: "Stuffed skewers", ru: "Фаршированные шашлычки", price: "7.70" },
        { sr: "Punjena pljeskavica", en: "Stuffed pljeskavica", ru: "Фаршированная плескавица", desc_sr: "sa šunkom i sirom", desc_en: "with ham and cheese", desc_ru: "с ветчиной и сыром", price: "7.20" },
        { sr: "Gurmanska pljeskavica", en: "Gourmet pljeskavica", ru: "Гурманская плескавица", desc_sr: "slanina, sir, feferoni", desc_en: "bacon, cheese, chili inside", desc_ru: "с беконом, сыром и острым перцем", price: "7.00" },
        { sr: "Pljeskavica", en: "Pljeskavica (Meat patty)", ru: "Плескавица (Традиционная котлета)", price: "6.90" },
        { sr: "Ćevapi (junetina)", en: "Kebabs / Ćevapi (beef)", ru: "Чевапи (говядина)", price: "7.00" },
        { sr: "Uštipci sa sirom", en: "Uštipci (grilled meatballs with cheese)", ru: "Уштипцы (фрикадельки на гриле с сыром)", price: "7.00" },
        { sr: "Juneća kobasica na žaru", en: "Grill beef sausage", ru: "Говяжья колбаска на гриле", price: "7.30" },
        { sr: "Dimljena kobasica", en: "Smoked sausage", ru: "Копченая колбаска", price: "7.30" },
        { sr: "Pileći file", en: "Chicken fillet", ru: "Куриное филе", price: "6.90" },
        { sr: "Pileći batak", en: "Chicken leg", ru: "Куриное бедро", price: "6.90" },
        { sr: "Pileći ražnjići", en: "Chicken brochettes", ru: "Куриное шашлычки", price: "7.00" },
        { sr: "Povrće na žaru", en: "Grilled vegetables", ru: "Овощи на гриле", price: "4.50" },
        { sr: "Pečurke na žaru", en: "Grilled mushrooms", ru: "Грибы на гриле", price: "4.20" }
    ],
    alforno: [
        { sr: "Biftek 'Al Forno'", en: "Beefsteak 'Al Forno'", ru: "Бифштекс 'Al Forno'", desc_sr: "biftek, povrće, sir (400g)", desc_en: "beefsteak, vegetables, cheese (400g)", desc_ru: "бифштекс, овощи, сыр (400г)", price: "19.00" },
        { sr: "Svinjska rebra", en: "Pork ribs", ru: "Свиные ребрышки", desc_sr: "svinjska rebra, krompir, kajmak (400g)", desc_en: "pork ribs, potato, kajmak cream (400g)", desc_ru: "свиные ребра, картофель, каймак (400г)", price: "9.30" },
        { sr: "Piletina 'Al Forno'", en: "Chicken 'Al Forno'", ru: "Курица 'Al Forno'", desc_sr: "pileći file, povrće, sir (400g)", desc_en: "chicken fillet, vegetables, cheese (400g)", desc_ru: "куриное филе, овощи, сыр (400г)", price: "8.20" },
        { sr: "Kobasice sa krompirom", en: "Sausages with potatoes", ru: "Колбаски с картофелем", desc_sr: "dimljena kobasica, krompir (400g)", desc_en: "smoked sausage, potato (400g)", desc_ru: "копченая колбаса, картофель (400г)", price: "8.20" },
        { sr: "Pasta 'Pasticciata'", en: "Pasta 'Pasticciata'", ru: "Паста 'Pasticciata'", desc_sr: "pene, mljevena junetina, sir", desc_en: "penne, minced beef meat, cheese", desc_ru: "пенне, рубленый фарш, сыр", price: "6.20" },
        { sr: "Pasta 4 vrste sira", en: "Pasta 4 types of cheese", ru: "Паста 4 сыра", desc_sr: "pene, 4 vrste sira", desc_en: "penne, 4 kinds of cheese", desc_ru: "пенне, 4 вида сыра", price: "6.60" },
        { sr: "Pileća pasta", en: "Chicken pasta", ru: "Куриная паста", desc_sr: "pene, piletina, pečurke, sir", desc_en: "penne, chicken, mushrooms, cheese", desc_ru: "пенне, курица, грибы, сыр", price: "6.50" },
        { sr: "Aero pasta", en: "Aero pasta", ru: "Паста Aero", desc_sr: "tuna, crveni sos, listovi parmezana", desc_en: "tuna, red sauce, parmesan leaves", desc_ru: "тунец, томатный соус, пармезан", price: "6.50" },
        { sr: "Pasta Carbonara", en: "Pasta Carbonara", ru: "Паста Карбонара", desc_sr: "pene, sos, slanina, sir", desc_en: "penne, sauce, bacon, cheese", desc_ru: "пенне, соус, бекон, сыр", price: "6.40" },
        { sr: "Pasta Vegetariana", en: "Pasta Vegetariana", ru: "Вегетарианская паста", desc_sr: "pene, povrće, sir", desc_en: "penne, vegetables, cheese", desc_ru: "пенне, овощи, сыр", price: "5.90" },
        { sr: "Pečena palačinka sa šunkom", en: "Baked pancake with ham", ru: "Запеченный блинчик с ветчиной", desc_sr: "sir, prešovana šunka, sos", desc_en: "cheese, pressed ham, sauce", desc_ru: "сыр, ветчина, соус", price: "4.00" },
        { sr: "Pečena palačinka sa kulenom", en: "Baked pancake with pepperoni", ru: "Запеченный блинчик с пепперони", desc_sr: "sir, kulen, sos", desc_en: "cheese, pepperoni, sauce", desc_ru: "сыр, пепперони, соус", price: "4.50" },
        { sr: "Pečena palačinka sa pršutom", en: "Baked pancake with Njegusi prosciutto", ru: "Запеченный блинчик с пршутом", desc_sr: "sir, Njeguški pršut, sos", desc_en: "cheese, Njegusi prosciutto, sauce", desc_ru: "сыр, негушский пршут, соус", price: "4.60" },
        { sr: "Pečena palačinka sa piletinom", en: "Baked pancake with chicken", ru: "Запеченный блинчик с курицей", desc_sr: "piletina, pečurke, parmezan, sos", desc_en: "chicken, mushrooms, parmesan, sauce", desc_ru: "курица, грибы, пармезан, соус", price: "4.80" }
    ],
    appetizers: [
        { sr: "Crnogorski meze (250g)", en: "Montenegrin hors d'oeuvre (250g)", ru: "Черногорское мезе (250g)", desc_sr: "masline, sir, njeguški pršut", desc_en: "olives, cheese, Njegusi prosciutto", desc_ru: "оливки, сыр, негушский пршут", price: "8.50" },
        { sr: "Selekcija sireva (250g)", en: "Cheese selection (250g)", ru: "Сырная тарелка (250g)", price: "7.50" },
        { sr: "Beef prosciutto (Juneći pršut 150g)", en: "Beef prosciutto (150g)", ru: "Говяжий пршут (150g)", price: "5.00" },
        { sr: "Njeguški pršut (150g)", en: "Njegushi prosciutto (150g)", ru: "Негушский пршут (150g)", price: "4.50" },
        { sr: "Njeguški sir (150g)", en: "Njegushi cheese (150g)", ru: "Негушский сыр (150g)", price: "4.00" },
        { sr: "Masline (100g)", en: "Olives (100g)", ru: "Оливки (100g)", price: "2.50" },
        { sr: "Čorba", en: "Broth / Soup", ru: "Домашний суп / Чорба", price: "3.00" },
        { sr: "Jelo dana", en: "Daily dish", ru: "Блюдо дня", price: "5.20" }
    ],
    salads: [
        { sr: "Biftek salata (250g)", en: "Beefsteak salad (250g)", ru: "Салат с бифштексом (250g)", price: "8.20" },
        { sr: "Cezar salata (150g)", en: "Caesar salad (150g)", ru: "Салат Цезарь (150g)", price: "5.90" },
        { sr: "Salata miks (250g)", en: "Salad mix (250g)", ru: "Салатный микс (250g)", price: "5.20" },
        { sr: "Tuna Bašta (150g)", en: "Tuna Garden salad (150g)", ru: "Салат с тунцом Garden (150g)", price: "4.90" },
        { sr: "Grčka salata (150g)", en: "Greek salad (150g)", ru: "Греческий салат (150g)", price: "4.60" },
        { sr: "Juneća salata (200g)", en: "Beef salad (200g)", ru: "Салат с говядиной (200g)", price: "4.20" },
        { sr: "Njeguška salata (200g)", en: "Njegushi salad (200g)", ru: "Негушский салат (200g)", price: "4.20" },
        { sr: "Salata sa tunjevinom i kukuruzom (200g)", en: "Tuna-corn salad (200g)", ru: "Салат с тунцом и кукурузой (200g)", price: "4.00" },
        { sr: "Vitaminska salata (150g)", en: "Vitamin salad (150g)", ru: "Витаминный салат (150g)", price: "4.00" },
        { sr: "Rukola salata (100g)", en: "Rocket salad (100g)", ru: "Салат из рукколы (100g)", price: "4.00" },
        { sr: "Urnebes salata (200g)", en: "Urnebes salad (200g)", ru: "Салат Урнебес (200g)", price: "3.60" },
        { sr: "Šopska salata (200g)", en: "Šopska salad (200g)", ru: "Шопский салат (200g)", price: "2.90" },
        { sr: "Sezonska salata (150g)", en: "Seasonal salad (150g)", ru: "Сезонный салат (150g)", price: "2.30" }
    ],
    desserts: [
        { sr: "Palačinke (200g)", en: "Pancakes (200g)", ru: "Блинчики (200g)", price: "3.00" },
        { sr: "Žito sa šlagom (300g)", en: "Wheat berry with whipped cream (300g)", ru: "Пшеница со взбитыми сливками (300g)", price: "2.70" },
        { sr: "Kolač (150g)", en: "Cake of the day (150g)", ru: "Десерт / Пирожное (150g)", price: "2.50" },
        { sr: "Kugla sladoleda (50g)", en: "Ice cream scoop (50g)", ru: "Шарик мороженого (50g)", price: "1.10" }
    ],
    drinks: [
        { sr: "Espresso kafa", en: "Espresso coffee", ru: "Кофе Эспрессо", price: "1.20" },
        { sr: "Dojč kafa", en: "Deutch coffee", ru: "Кофе Дойч", price: "1.60" },
        { sr: "Kapućino", en: "Cappuccino", ru: "Капучино", price: "1.60" },
        { sr: "Neskafa", en: "Nescafe", ru: "Нескафе", price: "1.70" },
        { sr: "Orangina 0.25l", en: "Orangina 0.25l", ru: "Оранжина 0.25л", price: "2.90" },
        { sr: "Coca Cola / Bitter Lemon 0.33l", en: "Coca Cola / Bitter Lemon 0.33l", ru: "Coca Cola / Bitter Lemon 0.33л", price: "2.30" },
        { sr: "Voćni sok 0.20l", en: "Fruit juice 0.20l", ru: "Фруктовый сок 0.20л", price: "2.30" },
        { sr: "Limunada 0.25l", en: "Fresh Lemonade 0.25l", ru: "Лимонад 0.25л", price: "2.20" },
        { sr: "Nikšićko točeno pivo 0.50l", en: "Nik draft beer 0.50l", ru: "Разливное пиво Nikšićko 0.50л", price: "3.30" },
        { sr: "Heineken 0.25l", en: "Heineken 0.25l", ru: "Heineken 0.25л", price: "2.80" },
        { sr: "Hoegaarden točeno 0.33l", en: "Hoegaarden draft 0.33l", ru: "Разливное Hoegaarden 0.33л", price: "2.60" },
        { sr: "Jameson 0.03l", en: "Jameson 0.03l", ru: "Jameson 0.03л", price: "2.50" },
        { sr: "Pelinkovac / Loza 0.03l", en: "Pelinkovac / Grape brandy 0.03l", ru: "Пелинковац / Лоза 0.03л", price: "2.00" }
    ]
};

const reviewsData = {
    sr: [
        { author: "Kateryna Vasylchenko", rating: "★★★★★", text: "Bilo je tako spontano, došli smo iz Budve samo da probamo picu u prelepom ambijentu i našli smo baš ono što smo tražili! Tako ukusno, neverovatan pogled i fantastična gostoljubivost!" },
        { author: "Bojana Malinovska", rating: "★★★★☆", text: "Nije bilo gužve što je ceo doživljaj učinilo veoma prijatnim. Iako je malo van grada, imate osećaj kao da ste kilometrima daleko od Podgorice — mirna atmosfera je savršen beg od gradske vreve." },
        { author: "kyle savage", rating: "★★★★★", text: "Ovo mesto je fantastično! Hrana je bila ukusna (jelo se pice i dimljenu kobasicu), cene izuzetno pristupačne. Osoblje je bilo izuzetno ljubazno, sa odličnim engleskim i pružio nam je savršenu uslugu." },
        { author: "Isabel", rating: "★★★★★", text: "Došli smo u Crnu Goru kamperom i našli ovo mesto. Imali smo najtopliju dobrodošlicu i najbolju hranu posle dužeg vremena! Pice su sveže i neverovatne, a dimljena kobasica i krompir su prava rapsodija ukusa." },
        { author: "Halcyon Sailor", rating: "★★★★★", text: "Parkirao sam ovde 2 noći tokom putovanja. Veoma topla dobrodošlica i pica koju sam pojeo je bila ubedljivo najbolja. Cene su fer, kafa odlična. Sve u svemu sjajno iskustvo!" }
    ],
    en: [
        { author: "Kateryna Vasylchenko", rating: "★★★★★", text: "It was so spontaneous, we came from Budva just to try pizza in a beautiful place, and found what we were looking for! So tasty, incredibly nice view! Thank you for hospitality!" },
        { author: "Bojana Malinovska", rating: "★★★★☆", text: "There wasn’t too much crowd, which made the whole experience very pleasant. Although it’s a bit outside the city, it feels like you’re miles away from Podgorica — a perfect escape from the busy city vibe." },
        { author: "kyle savage", rating: "★★★★★", text: "This place is amazing! Food was delicious (had pizzas and smoked sausage), very reasonable prices. Patrick was extremely nice, chatty with amazing English and gave perfect service throughout." },
        { author: "Isabel", rating: "★★★★★", text: "Came into Montenegro in our campervan and found this place. We have had the warmest welcome and some of the best food we have had in ages! Pizzas are fresh and just incredible." },
        { author: "Halcyon Sailor", rating: "★★★★★", text: "I parked here for 2 nights on my travels. Very warm welcome and the pizza I had was the best by far, prices were very fair as well. Friendly staff and great coffee!" }
    ],
    ru: [
        { author: "Kateryna Vasylchenko", rating: "★★★★★", text: "Это было так спонтанно! Мы приехали из Будвы специально, чтобы попробовать пиццу в красивом месте, и нашли именно то, что искали. Невероятно вкусно, прекрасный вид и отличное гостеприимство!" },
        { author: "Bojana Malinovska", rating: "★★★★☆", text: "Народу было немного, что сделало вечер очень приятным. Хотя ресторан находится за городом, кажется, будто ты в сотне километров от Подгорицы — идеальное место, чтобы отдохнуть от суеты." },
        { author: "kyle savage", rating: "★★★★★", text: "Замечательное место! Еда великолепная (заказывали пиццу и копченые колбаски), цены очень адекватные. Персонал невероятно вежливый, отлично говорит по-английски и обеспечил идеальный сервис." },
        { author: "Isabel", rating: "★★★★★", text: "Приехали в Черногорию на автодоме и нашли это место. Нас встретили с самым теплым радушием, а еда оказалась лучшей за долгое время! Пицца свежайшая, а колбаски с картофелем — настоящий восторг." },
        { author: "Halcyon Sailor", rating: "★★★★★", text: "Останавливался здесь на 2 ночи во время путешествия. Очень теплый прием, пицца — лучшая из всех, что я пробовал, и цены более чем честные. Дружелюбный персонал и отличный кофе!" }
    ]
};

/* State */
let currentLang = 'sr';
let currentCategory = 'pizza';

/* DOM Elements */
document.addEventListener('DOMContentLoaded', () => {
    // Set Year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    // Language Switcher
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            if (lang !== currentLang) {
                currentLang = lang;
                langBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                updatePageLanguage();
            }
        });
    });

    // Category Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.getAttribute('data-category');
            currentCategory = cat;
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu();
        });
    });

    // Initialize Render
    updatePageLanguage();
});

function updatePageLanguage() {
    // Update simple static data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    // Re-render Dynamic Menu & Reviews
    renderMenu();
    renderReviews();
}

function renderMenu() {
    const grid = document.getElementById('menuGrid');
    const pizzaHeader = document.getElementById('pizzaSizeHeader');
    grid.innerHTML = '';

    if (currentCategory === 'pizza') {
        pizzaHeader.classList.add('show');
    } else {
        pizzaHeader.classList.remove('show');
    }

    const items = menuData[currentCategory] || [];

    items.forEach(item => {
        const title = item[currentLang] || item.sr;
        const desc = item[`desc_${currentLang}`] || item.desc_sr || '';

        const card = document.createElement('div');
        card.className = 'menu-item-card';

        if (currentCategory === 'pizza') {
            card.innerHTML = `
                <div class="menu-item-header">
                    <span class="item-name">${title}</span>
                    <div class="item-prices-dual">
                        <span class="item-price">${item.p_large}€</span>
                        <span class="item-price" style="color: var(--text-secondary);">${item.p_med}€</span>
                    </div>
                </div>
                ${desc ? `<div class="item-desc">${desc}</div>` : ''}
            `;
        } else {
            card.innerHTML = `
                <div class="menu-item-header">
                    <span class="item-name">${title}</span>
                    <span class="item-price">${item.price}€</span>
                </div>
                ${desc ? `<div class="item-desc">${desc}</div>` : ''}
            `;
        }

        grid.appendChild(card);
    });
}

function renderReviews() {
    const carousel = document.getElementById('reviewsCarousel');
    carousel.innerHTML = '';

    const list = reviewsData[currentLang] || reviewsData.sr;

    list.forEach(rev => {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div>
                <div class="review-stars">${rev.rating}</div>
                <p class="review-text">"${rev.text}"</p>
            </div>
            <div class="review-author">— ${rev.author}</div>
        `;
        carousel.appendChild(card);
    });
}