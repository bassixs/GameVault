// Game Store Database
const gamesData = [
  // Steam Games
  {
    id: 1,
    title: "Elden Ring",
    platform: "steam",
    price: 59.99,
    oldPrice: null,
    discount: null,
    rating: 4.8,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    genre: "Action RPG",
    description: "Эпическое фэнтезийное приключение в открытом мире от FromSoftware и Джорджа Мартина."
  },
  {
    id: 2,
    title: "Baldur's Gate 3",
    platform: "steam",
    price: 47.99,
    oldPrice: 59.99,
    discount: 20,
    rating: 4.9,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg",
    genre: "RPG",
    description: "Масштабная RPG по правилам D&D 5-й редакции с глубоким сюжетом."
  },
  {
    id: 3,
    title: "Cyberpunk 2077",
    platform: "steam",
    price: 29.99,
    oldPrice: 59.99,
    discount: 50,
    rating: 4.5,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    genre: "Action RPG",
    description: "Футуристический боевик в открытом мире Найт-Сити."
  },
  {
    id: 4,
    title: "Red Dead Redemption 2",
    platform: "steam",
    price: 40.19,
    oldPrice: 59.99,
    discount: 33,
    rating: 4.9,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
    genre: "Action Adventure",
    description: "Эпическая история об эпохе Дикого Запада от Rockstar Games."
  },
  {
    id: 5,
    title: "The Witcher 3: Wild Hunt",
    platform: "steam",
    price: 9.99,
    oldPrice: 39.99,
    discount: 75,
    rating: 4.9,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
    genre: "RPG",
    description: "Легендарная RPG о приключениях ведьмака Геральта из Ривии."
  },
  {
    id: 6,
    title: "Counter-Strike 2",
    platform: "steam",
    price: 0,
    oldPrice: null,
    discount: null,
    rating: 4.6,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg",
    genre: "FPS",
    description: "Легендарный тактический шутер с обновлённой графикой."
  },
  {
    id: 7,
    title: "Hogwarts Legacy",
    platform: "steam",
    price: 41.99,
    oldPrice: 59.99,
    discount: 30,
    rating: 4.7,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg",
    genre: "Action RPG",
    description: "Приключение в мире Гарри Поттера в открытом мире Хогвартса."
  },
  {
    id: 8,
    title: "GTA V",
    platform: "steam",
    price: 14.99,
    oldPrice: 29.99,
    discount: 50,
    rating: 4.8,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
    genre: "Action",
    description: "Культовый экшен в открытом мире Лос-Сантоса."
  },

  // PlayStation Games
  {
    id: 9,
    title: "God of War Ragnarök",
    platform: "playstation",
    price: 49.99,
    oldPrice: 69.99,
    discount: 29,
    rating: 4.9,
    image: "https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xJ8XB3bi888QTLZYdl7Oi0s.png",
    genre: "Action Adventure",
    description: "Продолжение эпической саги о Кратосе и скандинавской мифологии."
  },
  {
    id: 10,
    title: "Spider-Man 2",
    platform: "playstation",
    price: 69.99,
    oldPrice: null,
    discount: null,
    rating: 4.8,
    image: "https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/1c7b75d8ed9271516546560d219ad0b22ee0a263b4537bd8.png",
    genre: "Action",
    description: "Играйте за Питера Паркера и Майлза Моралеса в Нью-Йорке."
  },
  {
    id: 11,
    title: "The Last of Us Part II",
    platform: "playstation",
    price: 29.99,
    oldPrice: 59.99,
    discount: 50,
    rating: 4.7,
    image: "https://image.api.playstation.com/vulcan/ap/rnd/202311/1717/bfd28e8a1ed5acb0802e1386a9dce9fc45f9576b86df49b3.png",
    genre: "Action Adventure",
    description: "Продолжение истории Элли в постапокалиптическом мире."
  },
  {
    id: 12,
    title: "Horizon Forbidden West",
    platform: "playstation",
    price: 39.99,
    oldPrice: 69.99,
    discount: 43,
    rating: 4.6,
    image: "https://image.api.playstation.com/vulcan/ap/rnd/202107/3100/HO8vkO9pfXhwbHi5WHECQJdN.png",
    genre: "Action RPG",
    description: "Элой отправляется на Запретный Запад, чтобы спасти мир."
  },
  {
    id: 13,
    title: "Final Fantasy XVI",
    platform: "playstation",
    price: 49.99,
    oldPrice: 69.99,
    discount: 29,
    rating: 4.5,
    image: "https://image.api.playstation.com/vulcan/ap/rnd/202211/2222/l8QTpQNFUuGiveYGWWbh0fE5.png",
    genre: "Action RPG",
    description: "Эпическая история о войне и судьбе в мире Валистии."
  },
  {
    id: 14,
    title: "Ghost of Tsushima",
    platform: "playstation",
    price: 29.99,
    oldPrice: 59.99,
    discount: 50,
    rating: 4.8,
    image: "https://image.api.playstation.com/vulcan/ap/rnd/202106/2322/c16gs5Tcg1tPJZR4JQEX7fDw.png",
    genre: "Action Adventure",
    description: "Станьте последним самураем на острове Цусима."
  },
  {
    id: 15,
    title: "Demon's Souls",
    platform: "playstation",
    price: 49.99,
    oldPrice: 69.99,
    discount: 29,
    rating: 4.6,
    image: "https://image.api.playstation.com/vulcan/ap/rnd/202011/1215/xqACpPjB2kfRPJRIcHxKxkAR.png",
    genre: "Action RPG",
    description: "Полный ремейк культовой тёмной фэнтезийной RPG."
  },
  {
    id: 16,
    title: "Ratchet & Clank: Rift Apart",
    platform: "playstation",
    price: 39.99,
    oldPrice: 69.99,
    discount: 43,
    rating: 4.7,
    image: "https://image.api.playstation.com/vulcan/ap/rnd/202101/2921/DwCC3gGPfQS4sWWLnBIaHB4N.png",
    genre: "Action",
    description: "Межпространственные приключения с невероятной графикой."
  }
];

// Banner slides data
const bannersData = [
  {
    id: 1,
    title: "Зимняя распродажа",
    subtitle: "Скидки до 75%",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
  },
  {
    id: 2,
    title: "PlayStation Hits",
    subtitle: "Лучшие эксклюзивы",
    image: "https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xJ8XB3bi888QTLZYdl7Oi0s.png",
    color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
  },
  {
    id: 3,
    title: "Новинки Steam",
    subtitle: "Горячие релизы 2024",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg",
    color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
  }
];

export { gamesData, bannersData };
