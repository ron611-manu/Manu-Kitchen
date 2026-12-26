window.BOOK_CHAPTERS = [
  {
    id: 'navidad',
    number: 'Capítulo I',
    number_en: 'Chapter I',
    title: 'Navidad',
    title_en: 'Christmas',
    subtitle: 'Recetas decembrinas compartidas con cariño por mi tía Miriam Morao, siguiendo la tradición caraqueña.',
    subtitle_en: 'Holiday classics lovingly shared by my aunt Miriam Morao, following Caracas tradition.',
    image: 'assets/real-torta-1.jpg',
    accentNote: 'Compartidas por mi tía Miriam Morao.',
    accentNote_en: 'Shared by my aunt Miriam Morao.'
  },
  {
    id: 'postres',
    number: 'Capítulo II',
    number_en: 'Chapter II',
    title: 'Postres',
    title_en: 'Desserts',
    subtitle: 'Dulces de sobremesa, galletas recién horneadas y clásicos de la casa.',
    subtitle_en: 'Sweet treats, freshly baked cookies, and homemade classics.',
    image: 'assets/chapter-postres.jpg',
    accentNote: 'Vainilla, chocolate oscuro y horno tibio.',
    accentNote_en: 'Vanilla, dark chocolate, and a warm oven.'
  },
  {
    id: 'salados',
    number: 'Capítulo III',
    number_en: 'Chapter III',
    title: 'Salados',
    title_en: 'Savory',
    subtitle: 'Platos emblemáticos de nuestra mesa venezolana, al estilo clásico de Armando Scannone.',
    subtitle_en: 'Iconic Venezuelan dishes inspired by Armando Scannone’s classic kitchen.',
    image: 'assets/chapter-salados.jpg',
    accentNote: 'Papelón, sofrito lento y mesa familiar.',
    accentNote_en: 'Papelón, slow sofrito, and family table.'
  },
  {
    id: 'bebidas',
    number: 'Capítulo IV',
    number_en: 'Chapter IV',
    title: 'Bebidas & Brunch',
    title_en: 'Drinks & Brunch',
    subtitle: 'Copas frescas para brindar, tardes soleadas y reuniones en casa.',
    subtitle_en: 'Refreshing glasses for toasting, sunny afternoons, and gatherings at home.',
    image: 'assets/cover-bow.jpg',
    accentNote: 'Hielo cristalino, cítricos y buenos brindis.',
    accentNote_en: 'Crystal ice, citrus, and warm toasts.'
  }
];

window.DEFAULT_RECIPES = [
  {
    id: 'nav-torta-negra',
    category: 'navidad',
    title: 'Torta Negra Navideña (Macerado de 1 año)',
    title_en: 'Venezuelan Black Christmas Cake (1-Year Maceration)',
    subtitle: 'Bizcocho húmedo, oscuro y especiado con frutas maceradas durante un año y una capa brillante de chocolate por arriba.',
    subtitle_en: 'Rich, spiced dark fruitcake made with 1-year macerated fruits and finished with a glossy chocolate glaze.',
    prepMinutes: 95,
    servings: 14,
    difficulty: 'Especial',
    ovenTemp: '175 °C',
    tags: ['Navidad', 'Tía Miriam Morao', 'Estilo Scannone'],
    source: 'Compartida por mi tía Miriam Morao',
    nutrition: { kcal: 420, protein: 5, carbs: 56, fat: 18 },
    mediaType: 'image',
    image: 'assets/real-torta-1.jpg',
    media: [
      { type: 'image', src: 'assets/real-torta-1.jpg' },
      { type: 'image', src: 'assets/real-torta-2.jpg' }
    ],
    favorite: true,
    dryIngredients: [
      { amount: 500, unit: 'gr', name: 'frutas confitadas, pasas, ciruelas pasas y nueces (maceradas 1 año)', density: 0.75 },
      { amount: 250, unit: 'gr', name: 'harina de trigo todo uso tamizada', density: 0.55 },
      { amount: 225, unit: 'gr', name: 'mantequilla sin sal a temperatura ambiente', density: 0.95 },
      { amount: 200, unit: 'gr', name: 'azúcar moscabada o papelón rallado', density: 0.85 },
      { amount: 150, unit: 'gr', name: 'chocolate oscuro para la cobertura superior', density: 0.9 },
      { amount: 1, unit: 'cda', name: 'polvo para hornear' },
      { amount: 1, unit: 'cdta', name: 'canela, clavo y nuez moscada molida' }
    ],
    liquidIngredients: [
      { amount: 250, unit: 'ml', name: 'huevos batidos (5 huevos)' },
      { amount: 120, unit: 'ml', name: 'ron añejo o vino dulce del macerado' },
      { amount: 80, unit: 'ml', name: 'crema de leche para fundir el chocolate de arriba' },
      { amount: 1, unit: 'cdta', name: 'esencia de vainilla' }
    ],
    steps: [
      'Escurre ligeramente las frutas maceradas de 1 año (reservando el líquido) y pásalas por 2 cucharadas de la harina para que no se hundan.',
      'Cremar la mantequilla con el azúcar oscura o papelón hasta que esté esponjosa. Agrega los huevos uno a uno y la vainilla.',
      'Incorpora alternando la harina con el polvo de hornear y las especias, junto con el líquido del macerado.',
      'Mezcla las frutas enharinadas con movimientos envolventes y vierte en un molde enmantequillado y enharinado.',
      'Hornea a 175 °C durante 65 a 75 minutos hasta que el palillo salga limpio. Al enfriar, baña por arriba con el chocolate fundido en la crema tibia.'
    ],
    steps_en: [
      'Lightly drain the 1-year macerated fruits (reserve liquid) and toss with 2 tbsp flour.',
      'Cream butter and dark sugar/papelón until fluffy. Beat in eggs one at a time and vanilla.',
      'Fold in sifted flour, baking powder, and spices alternating with the maceration liquid.',
      'Gently fold in the floured fruits and pour into a greased, floured pan.',
      'Bake at 175 °C (350 °F) for 65–75 minutes. Once cool, pour melted dark chocolate ganache over the top.'
    ],
    note: 'Las recetas de Navidad de este capítulo me las compartió con muchísimo cariño mi tía Miriam Morao.',
    note_en: 'Our Christmas chapter recipes were lovingly shared by my aunt Miriam Morao.'
  },
  {
    id: 'nav-pan-de-jamon',
    category: 'navidad',
    title: 'Pan de Jamón con Queso Crema',
    title_en: 'Venezuelan Ham Bread with Cream Cheese',
    subtitle: 'Masa suave enriquecida estilo Scannone, rellena de jamón, tocineta, pimentón, queso crema y barnizada con agua de papelón.',
    subtitle_en: 'Soft enriched dough filled with smoked ham, bacon, bell pepper, cream cheese, and glazed with papelón syrup.',
    prepMinutes: 120,
    servings: 12,
    difficulty: 'Media',
    ovenTemp: '190 °C',
    tags: ['Navidad', 'Tía Miriam Morao', 'Tradición'],
    source: 'Compartida por mi tía Miriam Morao',
    nutrition: { kcal: 365, protein: 14, carbs: 42, fat: 15 },
    mediaType: 'image',
    image: 'assets/real-pan-1.jpg',
    media: [
      { type: 'image', src: 'assets/real-pan-1.jpg' },
      { type: 'image', src: 'assets/real-pan-2.jpg' }
    ],
    favorite: true,
    dryIngredients: [
      { amount: 550, unit: 'gr', name: 'harina de trigo panadera o todo uso', density: 0.55 },
      { amount: 15, unit: 'gr', name: 'levadura seca instantánea', density: 0.6 },
      { amount: 400, unit: 'gr', name: 'jamón ahumado en lonjas finas', density: 0.9 },
      { amount: 180, unit: 'gr', name: 'tocineta picada y dorada ligeramente', density: 0.85 },
      { amount: 200, unit: 'gr', name: 'queso crema firme en tiras', density: 0.95 },
      { amount: 100, unit: 'gr', name: 'pimentón rojo en julianas finas', density: 0.6 },
      { amount: 120, unit: 'gr', name: 'pasas y aceitunas rellenas con pimentón', density: 0.7 }
    ],
    liquidIngredients: [
      { amount: 220, unit: 'ml', name: 'leche tibia' },
      { amount: 80, unit: 'ml', name: 'mantequilla derretida tibia' },
      { amount: 90, unit: 'ml', name: 'agua de papelón (papelón disuelto en agua tibia para barnizar)' },
      { amount: 1, unit: 'pieza', name: 'huevo batido para la masa' }
    ],
    steps: [
      'Disuelve la levadura en la leche tibia con una cucharada de papelón. Mezcla con la harina, el huevo, una pizca de sal y la mantequilla hasta lograr una masa lisa; deja levar 1 hora.',
      'Estira la masa en rectángulo de 4 mm de grosor. Cubre dejando 2 cm en los bordes con el jamón, la tocineta, las tiras de queso crema, el pimentón, las pasas y las aceitunas.',
      'Enrolla apretando suavemente y sella las puntas. Coloca en bandeja y deja reposar 30 minutos.',
      'Pincha la superficie con un tenedor, hornea a 190 °C por 35 minutos y barniza dos veces con agua de papelón en los últimos 10 minutos para un brillo dorado.'
    ],
    steps_en: [
      'Activate yeast in warm milk. Knead with flour, egg, salt, and melted butter until smooth; proof 1 hour.',
      'Roll into a thin rectangle. Layer ham, lightly crisped bacon, cream cheese strips, red bell pepper, raisins, and olives.',
      'Roll tightly, seal ends, and rest 30 minutes.',
      'Dock with a fork, bake at 190 °C (375 °F) for 35 minutes, brushing generously with papelón syrup during the last 10 minutes.'
    ],
    note: 'El agua de papelón al final le da el color caramelo brillante inconfundible de la receta de mi tía Miriam Morao.',
    note_en: 'Brushing with papelón water gives that signature glossy amber crust.'
  },
  {
    id: 'pos-galletas-chocolate',
    category: 'postres',
    title: 'Galletas de Chocolate Clásicas',
    title_en: 'Classic Chocolate Chip Cookies',
    subtitle: 'Bordes dorados y crujientes con centro suave y abundantes trozos de chocolate oscuro.',
    subtitle_en: 'Golden crisp edges with a soft chewy center packed with dark chocolate chunks.',
    prepMinutes: 30,
    servings: 16,
    difficulty: 'Fácil',
    ovenTemp: '180 °C',
    tags: ['Postre', 'Horno', 'Chocolate'],
    source: 'Manu’s Kitchen en casa',
    nutrition: { kcal: 215, protein: 3, carbs: 26, fat: 11 },
    mediaType: 'image',
    image: 'assets/real-galletas-1.jpg',
    media: [
      { type: 'image', src: 'assets/real-galletas-1.jpg' },
      { type: 'image', src: 'assets/real-galletas-2.jpg' }
    ],
    favorite: true,
    dryIngredients: [
      { amount: 220, unit: 'gr', name: 'harina de trigo todo uso', density: 0.55 },
      { amount: 115, unit: 'gr', name: 'mantequilla sin sal suavizada', density: 0.95 },
      { amount: 100, unit: 'gr', name: 'azúcar morena', density: 0.85 },
      { amount: 65, unit: 'gr', name: 'azúcar blanca', density: 0.85 },
      { amount: 200, unit: 'gr', name: 'trozos o chispas de chocolate oscuro', density: 0.7 },
      { amount: 0.5, unit: 'cdta', name: 'bicarbonato de sodio y pizca de sal' }
    ],
    liquidIngredients: [
      { amount: 50, unit: 'ml', name: 'huevo batido (1 huevo grande)' },
      { amount: 5, unit: 'ml', name: 'esencia de vainilla' }
    ],
    steps: [
      'Bate la mantequilla con ambos azúcares hasta cremar. Añade el huevo y la vainilla.',
      'Incorpora la harina, el bicarbonato y la sal sin sobrebatir, y mezcla los trozos de chocolate.',
      'Forma bolitas sobre bandeja con papel encerado y hornea a 180 °C durante 11 a 13 minutos hasta dorar los bordes.'
    ],
    steps_en: [
      'Cream butter with brown and white sugars. Beat in egg and vanilla.',
      'Fold in flour, baking soda, salt, and dark chocolate chunks.',
      'Scoop onto parchment-lined tray and bake at 180 °C (350 °F) for 11–13 minutes until edges are golden.'
    ],
    note: 'Sácalas cuando el centro aún se vea suave; terminan de asentarse en la bandeja.',
    note_en: 'Pull them out while centers still look soft; they set as they cool.'
  },
  {
    id: 'pos-quesillo-venezolano',
    category: 'postres',
    title: 'Quesillo Venezolano Tradicional',
    title_en: 'Traditional Venezuelan Caramel Flan (Quesillo)',
    subtitle: 'Textura cremosa con huequitos clásicos, caramelo dorado y toque de ron.',
    subtitle_en: 'Silky caramel custard with classic pinholes and a hint of Venezuelan rum.',
    prepMinutes: 65,
    servings: 8,
    difficulty: 'Fácil',
    ovenTemp: '175 °C',
    tags: ['Clásico', 'Sin gluten', 'Estilo Scannone'],
    source: 'Manu’s Kitchen en casa',
    nutrition: { kcal: 280, protein: 7, carbs: 34, fat: 12 },
    mediaType: 'image',
    image: 'assets/quesillo.jpg',
    favorite: false,
    dryIngredients: [
      { amount: 150, unit: 'gr', name: 'azúcar blanca para el caramelo', density: 0.85 }
    ],
    liquidIngredients: [
      { amount: 395, unit: 'ml', name: 'leche condensada (1 lata)' },
      { amount: 395, unit: 'ml', name: 'leche líquida completa (misma medida de la lata)' },
      { amount: 250, unit: 'ml', name: 'huevos enteros (5 huevos)' },
      { amount: 15, unit: 'ml', name: 'ron añejo y 1 cdta de vainilla' }
    ],
    steps: [
      'Derrite el azúcar directamente en la quesillera hasta formar un caramelo ámbar y cubre el fondo y paredes.',
      'Licúa los huevos, la leche condensada, la leche líquida, el ron y la vainilla brevemente.',
      'Vierte en la quesillera, tapa y hornea a baño de María a 175 °C por 55 minutos. Enfría muy bien antes de desmoldar.'
    ],
    steps_en: [
      'Caramelize sugar directly in the mold until amber and coat the sides.',
      'Blend eggs, condensed milk, whole milk, rum, and vanilla briefly.',
      'Pour into mold, cover, and bake in a water bath at 175 °C (350 °F) for 55 minutes. Chill thoroughly before unmolding.'
    ],
    note: 'Déjalo refrigerar toda la noche para que el caramelo líquido se integre perfecto.',
    note_en: 'Chill overnight so the caramel syrup coats every slice.'
  },
  {
    id: 'sal-asado-negro',
    category: 'salados',
    title: 'Asado Negro de la Abuela Nancy',
    title_en: 'Grandma Nancy’s Venezuelan Asado Negro',
    subtitle: 'Muchacho redondo sellado lentamente en papelón hasta lograr su salsa oscura, espesa y agridulce estilo Scannone.',
    subtitle_en: 'Eye-of-round beef braised slowly with caramelized papelón in a rich sweet-savory glaze.',
    prepMinutes: 130,
    servings: 8,
    difficulty: 'Especial',
    ovenTemp: 'Fuego lento',
    tags: ['Abuela Nancy', 'Estilo Scannone', 'Clásico'],
    source: 'Receta de mi Abuela Nancy',
    nutrition: { kcal: 390, protein: 35, carbs: 18, fat: 19 },
    mediaType: 'image',
    image: 'assets/real-asado.jpg',
    media: [
      { type: 'image', src: 'assets/real-asado.jpg' }
    ],
    favorite: true,
    dryIngredients: [
      { amount: 1500, unit: 'gr', name: 'muchacho redondo limpio', density: 1 },
      { amount: 140, unit: 'gr', name: 'papelón rallado (el toque dulce tradicional)', density: 0.85 },
      { amount: 180, unit: 'gr', name: 'cebolla, ají dulce y pimentón picados', density: 0.65 },
      { amount: 250, unit: 'gr', name: 'tomates maduros sin piel ni semillas', density: 0.9 },
      { amount: 3, unit: 'dientes', name: 'ajo machacado, sal y pimienta' }
    ],
    liquidIngredients: [
      { amount: 60, unit: 'ml', name: 'aceite vegetal para caramelizar el papelón' },
      { amount: 350, unit: 'ml', name: 'caldo de carne o agua' },
      { amount: 80, unit: 'ml', name: 'vino tinto seco y salsa inglesa (2 cdas)' }
    ],
    steps: [
      'Adoba el muchacho con ajo, sal y pimienta desde la noche anterior.',
      'En un caldero amplio calienta el aceite, agrega el papelón rallado y deja que oscurezca sin quemarse. Dora la carne por todos sus lados hasta que tome color negro brillante.',
      'Agrega la cebolla, el ají dulce, el pimentón y los tomates; sofríe 8 minutos.',
      'Incorpora el caldo, el vino y la salsa inglesa. Tapa y cocina a fuego muy lento durante 1 hora y 45 minutos volteando ocasionalmente hasta que la carne esté tierna y la salsa espese.'
    ],
    steps_en: [
      'Marinate the beef overnight with crushed garlic, salt, and pepper.',
      'Heat oil in a heavy pot, melt grated papelón until deep dark amber, and sear beef on all sides until richly browned.',
      'Add chopped onion, sweet pepper, bell pepper, and tomatoes; sauté 8 minutes.',
      'Pour in beef stock, red wine, and Worcestershire sauce. Simmer covered on low heat for 1h 45m until tender and glossy.'
    ],
    note: 'Esta es la receta especial de mi Abuela Nancy; sírvela en rebanadas finas con arroz blanco y tajadas.',
    note_en: 'My Grandma Nancy’s signature recipe; serve sliced with white rice and sweet plantains.'
  },
  {
    id: 'sal-garbanzos-papa',
    category: 'salados',
    title: 'Garbanzos con Chorizo, Tajadas y Arroz',
    title_en: 'Spiced Chickpeas with Chorizo, Sweet Plantains & Rice',
    subtitle: 'Guiso casero con sofrito de tomate y chorizo español, acompañado con arroz blanco suelto y tajadas doradas.',
    subtitle_en: 'Hearty chickpea stew with tomato sofrito and chorizo, served with white rice and fried sweet plantains.',
    prepMinutes: 55,
    servings: 6,
    difficulty: 'Fácil',
    ovenTemp: 'Caldero',
    tags: ['Receta de mi papá', 'Plato completo', 'Estilo Scannone'],
    source: 'Receta de mi papá',
    nutrition: { kcal: 540, protein: 22, carbs: 64, fat: 21 },
    mediaType: 'image',
    image: 'assets/garbanzos.jpg',
    favorite: true,
    dryIngredients: [
      { amount: 400, unit: 'gr', name: 'garbanzos remojados desde la noche anterior', density: 0.78 },
      { amount: 220, unit: 'gr', name: 'chorizo español o ahumado en ruedas', density: 0.9 },
      { amount: 350, unit: 'gr', name: 'tomates maduros picados para el sofrito', density: 0.9 },
      { amount: 150, unit: 'gr', name: 'cebolla, pimentón y ají dulce en cuadritos', density: 0.65 },
      { amount: 300, unit: 'gr', name: 'arroz blanco cocido y 2 plátanos maduros en tajadas', density: 0.8 }
    ],
    liquidIngredients: [
      { amount: 45, unit: 'ml', name: 'aceite onotado o vegetal para el sofrito y las tajadas' },
      { amount: 750, unit: 'ml', name: 'agua o caldo de la cocción de los garbanzos' }
    ],
    steps: [
      'Cuece los garbanzos en agua abundante hasta que estén tiernos pero firmes.',
      'Aparte prepara el sofrito: dora el chorizo en aceite y añade la cebolla, ají dulce, pimentón y tomate hasta lograr una salsa espesa.',
      'Incorpora el sofrito a los garbanzos con un poco de su caldo y cocina 20 minutos a fuego suave para que tome cuerpo.',
      'Sirve bien caliente acompañado con arroz blanco suelto y tajadas de plátano maduro recién fritas.'
    ],
    steps_en: [
      'Simmer soaked chickpeas until tender yet firm.',
      'Brown sliced chorizo, then sauté onion, sweet pepper, bell pepper, and tomato for a rich sofrito.',
      'Stir sofrito into the chickpeas with cooking broth and simmer 20 minutes until thickened.',
      'Serve hot alongside fluffy white rice and golden fried sweet plantains.'
    ],
    note: 'La receta consentida de mi papá; las tajadas maduras equilibran perfecto el sabor del chorizo.',
    note_en: 'My dad’s favorite recipe; sweet plantains balance the savory chorizo beautifully.'
  },
  {
    id: 'sal-empanadas-venezolanas',
    category: 'salados',
    title: 'Empanadas Venezolanas Doradas',
    title_en: 'Golden Venezuelan Empanadas',
    subtitle: 'Masa crujiente de maíz con un toque de papelón y harina de trigo, rellena de tu guiso favorito y frita en aceite bien caliente.',
    subtitle_en: 'Crisp cornmeal turnovers with a hint of papelón and wheat flour in the dough, filled your way and fried in hot oil.',
    prepMinutes: 40,
    servings: 8,
    difficulty: 'Fácil',
    ovenTemp: 'Aceite bien caliente',
    tags: ['Desayuno', 'Cualquier relleno', 'Estilo Scannone'],
    source: 'Manu’s Kitchen en casa',
    nutrition: { kcal: 330, protein: 11, carbs: 36, fat: 16 },
    mediaType: 'image',
    image: 'assets/real-empanadas.jpg',
    media: [
      { type: 'image', src: 'assets/real-empanadas.jpg' }
    ],
    favorite: false,
    dryIngredients: [
      { amount: 260, unit: 'gr', name: 'harina de maíz blanco precocida', density: 0.6 },
      { amount: 40, unit: 'gr', name: 'harina de trigo todo uso (para mayor suavidad)', density: 0.55 },
      { amount: 25, unit: 'gr', name: 'papelón rallado para la masa', density: 0.85 },
      { amount: 400, unit: 'gr', name: 'relleno a elegir (carne mechada, pollo guisado, queso o caraotas)', density: 0.9 },
      { amount: 1, unit: 'cdta', name: 'sal fina' }
    ],
    liquidIngredients: [
      { amount: 420, unit: 'ml', name: 'agua tibia (con el papelón disuelto)' },
      { amount: 350, unit: 'ml', name: 'aceite bien caliente para freír' }
    ],
    steps: [
      'Disuelve el papelón y la sal en el agua tibia. Mezcla la harina de maíz con el toque de harina de trigo y agrégalas poco a poco amasando hasta obtener una masa suave y sin grumos.',
      'Forma bolitas, aplástalas sobre un plástico ligeramente engrasado formando círculos delgados.',
      'Coloca el relleno que prefieras en el centro, dobla por la mitad y sella el borde con un envase redondo.',
      'Fríe en aceite bien caliente hasta que queden bien doradas y crujientes; escurre sobre papel absorbente.'
    ],
    steps_en: [
      'Dissolve papelón and salt in warm water. Gradually knead in cornmeal until smooth and pliable.',
      'Flatten dough balls onto lightly oiled plastic wrap into thin rounds.',
      'Spoon your choice of filling (shredded beef, chicken, cheese, or black beans), fold, and crimp edges.',
      'Fry in very hot oil until golden and crisp; drain on paper towels.'
    ],
    note: 'El papelón en la masa y el aceite bien caliente son la clave para que queden crujientes y sin absorber grasa.',
    note_en: 'Papelón in the dough and hot oil ensure a crisp, non-greasy golden crust.'
  },
  {
    id: 'beb-tinto-de-verano',
    category: 'bebidas',
    title: 'Tinto de Verano con Chino y Naranja',
    title_en: 'Tinto de Verano (Tempranillo, Lemon Soda & Orange)',
    subtitle: 'Copa fresca y ligera con vino Tempranillo, chinotto bien frío y rodaja de naranja.',
    subtitle_en: 'Crisp and refreshing Spanish-style spritz with Tempranillo wine, chilled lemon soda, and orange.',
    prepMinutes: 5,
    servings: 2,
    difficulty: 'Fácil',
    ovenTemp: 'Bien frío',
    tags: ['Bebida', 'Tempranillo', 'Refrescante'],
    source: 'Manu’s Kitchen en casa',
    nutrition: { kcal: 135, protein: 0, carbs: 11, fat: 0 },
    mediaType: 'image',
    image: 'assets/tinto-verano.jpg',
    favorite: true,
    dryIngredients: [
      { amount: 2, unit: 'rodajas', name: 'naranja fresca' },
      { amount: 6, unit: 'cubos', name: 'hielo grande' }
    ],
    liquidIngredients: [
      { amount: 200, unit: 'ml', name: 'vino tinto Tempranillo joven frío' },
      { amount: 200, unit: 'ml', name: 'gaseosa de limón / chinotto ("chino") bien fría' }
    ],
    steps: [
      'Llena dos copas grandes con abundante hielo.',
      'Vierte partes iguales de vino Tempranillo frío y chino (gaseosa de limón) muy frío.',
      'Remueve una sola vez suavemente y decora con una rodaja de naranja fresca.'
    ],
    steps_en: [
      'Fill two large wine glasses with plenty of ice.',
      'Pour equal parts chilled Tempranillo wine and ice-cold lemon-lime soda.',
      'Stir gently once and garnish with a fresh orange slice.'
    ],
    note: 'Sírvelo al momento con todo bien frío para conservar todas las burbujas.',
    note_en: 'Serve immediately while both ingredients are ice cold to keep the fizz.'
  }
];
