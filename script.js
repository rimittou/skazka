document.addEventListener("DOMContentLoaded", () => {

  // --- 1. БАЗА ДАННЫХ БЛЮД (Состав и БЖУ) ---
  const dishData = {
    // ГОРЯЧИЕ БЛЮДА
    "pasta": { title: 'Паста "Золушка"', img: 'img/pasta_zolushka.jpeg', ingredients: "Феттучине, креветки тигровые, мидии, сливки 33%, пармезан, чеснок, базилик.", bju: { kcal: 280, prot: 12, fats: 15, carb: 25 } },
    "burger": { title: 'Бургер "Богатырь"', img: 'img/burger.jpg', ingredients: "Булочка бриошь, говяжья котлета, чеддер, маринованные огурцы, лук красный, фирменный соус.", bju: { kcal: 320, prot: 18, fats: 18, carb: 22 } },
    "steak": { title: 'Стейк "Царский"', img: 'img/steak.png', ingredients: "Говяжья вырезка, розмарин, масло сливочное, овощи гриль (перец, кабачок).", bju: { kcal: 210, prot: 25, fats: 12, carb: 5 } },
    "jarkoe": { title: 'Жаркое "Три медведя"', img: 'img/jarkoe.jpeg', ingredients: "Свинина, картофель, грибы лесные, лук, морковь, бульон, специи.", bju: { kcal: 180, prot: 10, fats: 11, carb: 14 } },
    "plov": { title: 'Плов "Восточная сказка"', img: 'img/plov.jpg', ingredients: "Рис, баранина, лук, морковь, курдюк, зира, барбарис.", bju: { kcal: 260, prot: 15, fats: 15, carb: 18 } },
    "lagman": { title: 'Лагман домашний', img: 'img/lagman.png', ingredients: "Домашняя лапша, говядина, перец болгарский, пекинская капуста, сельдерей, томатная паста.", bju: { kcal: 150, prot: 8, fats: 5, carb: 19 } },
    "kuritsa": { title: 'Куриная грудка "Жар-Птица"', img: 'img/jar-ptitsa.jpg', ingredients: "Куриное филе, ананас консервированный, сыр моцарелла, сливки, зелень.", bju: { kcal: 170, prot: 20, fats: 8, carb: 5 } },
    "manty": { title: 'Манты "Сказочные"', img: 'img/manty.jpeg', ingredients: "Тесто, фарш (говядина/баранина), тыква, лук, специи.", bju: { kcal: 190, prot: 10, fats: 9, carb: 18 } },
    "shashlyk": { title: 'Шашлык из курицы', img: 'img/chicken_shashlyk.png', ingredients: "Куриное бедро, маринад (лук, лимон, паприка), зелень.", bju: { kcal: 165, prot: 20, fats: 9, carb: 1 } },
    "forel": { title: 'Рыба на гриле', img: 'img/salmon_steak.jpg', ingredients: "Филе форели, лимон, оливковое масло, пряные травы (тимьян, розмарин).", bju: { kcal: 180, prot: 22, fats: 10, carb: 0 } },
    "pelmeni": { title: 'Пельмени "Самобранка"', img: 'img/pelmeni.jpg', ingredients: "Тесто, фарш говяжий/свиной, лук, сметана.", bju: { kcal: 240, prot: 12, fats: 12, carb: 20 } },

    // САЛАТЫ
    "salad_sad": { title: 'Салат "Волшебный сад"', img: 'img/magic_garden_salad.jpg', ingredients: "Микс салата, помидоры черри, огурцы, сыр фета, оливковое масло, орегано.", bju: { kcal: 90, prot: 3, fats: 7, carb: 4 } },
    "caesar": { title: 'Салат "Цезарь"', img: 'img/caesar_salad.jpg', ingredients: "Куриное филе, листья романо, гренки, пармезан, соус Цезарь.", bju: { kcal: 190, prot: 15, fats: 14, carb: 4 } },
    "greek": { title: 'Салат "Греческий"', img: 'img/greece_salad.png', ingredients: "Помидоры, огурцы, маслины, сыр фета, лук красный, оливковое масло.", bju: { kcal: 120, prot: 4, fats: 9, carb: 6 } },
    "shuba": { title: 'Сельдь под шубой "Зимняя сказка"', img: 'img/pod_shuboi_salad.jpg', ingredients: "Сельдь, картофель, морковь, свекла, майонез.", bju: { kcal: 175, prot: 8, fats: 12, carb: 8 } },
    "warm_beef_salad": { title: 'Салат "Теплый с говядиной"', img: 'img/warm_beef_salad.png', ingredients: "Говяжья вырезка, руккола, черри, пармезан, бальзамический соус.", bju: { kcal: 230, prot: 18, fats: 16, carb: 4 } },
    "olivie": { title: 'Салат "Оливье"', img: 'img/olivier_salad.png', ingredients: "Курица/колбаса, картофель, морковь, горошек, огурцы маринованные, яйцо, майонез.", bju: { kcal: 160, prot: 7, fats: 11, carb: 7 } },

    // ДЕСЕРТЫ
    "tort": { title: 'Волшебный торт', img: 'img/magical_cake.jpg', ingredients: "Бисквит ванильный, крем-чиз, ягоды свежие (клубника, голубика), сахарная пудра.", bju: { kcal: 350, prot: 4, fats: 18, carb: 45 } },
    "pir_skazka": { title: 'Пирожное "Сказка"', img: 'img/authors_cake.jpg', ingredients: "Шоколадный бисквит, заварной крем, глазурь из темного шоколада.", bju: { kcal: 380, prot: 5, fats: 20, carb: 45 } },
    "cheesecake": { title: 'Чизкейк "Нью-Йорк"', img: 'img/cheesecake.png', ingredients: "Песочная основа, сливочный сыр Филадельфия, ваниль, ягодный соус.", bju: { kcal: 330, prot: 6, fats: 25, carb: 20 } },
    "shtrudel": { title: 'Яблочный штрудель "Золотое яблочко"', img: 'img/strudel.jpeg', ingredients: "Тесто фило, яблоки, корица, изюм, шарик ванильного мороженого.", bju: { kcal: 290, prot: 3, fats: 15, carb: 35 } },
    "tiramisu": { title: 'Тирамису', img: 'img/tiramisu.jpg', ingredients: "Печенье савоярди, сыр маскарпоне, кофе эспрессо, ликер, какао-порошок.", bju: { kcal: 310, prot: 7, fats: 20, carb: 25 } },
    "medovik": { title: 'Медовик домашний', img: 'img/medovik.jpg', ingredients: "Медовые коржи, сметанный крем, орехи.", bju: { kcal: 340, prot: 5, fats: 17, carb: 40 } },
    "blinchiki": { title: 'Блинчики "Аленушка"', img: 'img/pancakes.jpeg', ingredients: "Тонкие блинчики, творог, изюм, сметана.", bju: { kcal: 250, prot: 10, fats: 10, carb: 30 } },
    "icecream": { title: 'Мороженое', img: 'img/ice-cream.png', ingredients: "Сливочное мороженое (ваниль/шоколад/клубника), топинг.", bju: { kcal: 210, prot: 4, fats: 12, carb: 22 } },

    // НАПИТКИ
    "capuchino": { title: 'Сказочный капучино', img: 'img/cappuccino.jpeg', ingredients: "Эспрессо, молоко 3.2%, молочная пенка.", bju: { kcal: 80, prot: 4, fats: 4, carb: 6 } },
    "edinorog": { title: 'Коктейль "Единорог"', img: 'img/cocktail.PNG', ingredients: "Фруктовый сироп, мороженое, молоко, взбитые сливки.", bju: { kcal: 150, prot: 3, fats: 5, carb: 25 } },
    "tea_volshebny": { title: 'Чай "Волшебный"', img: 'img/volshebnyi_tea.png', ingredients: "Травяной сбор (мята, ромашка), мед, долька лимона.", bju: { kcal: 20, prot: 0, fats: 0, carb: 5 } },
    "latte": { title: 'Латте', img: 'img/coffee_latte.jpeg', ingredients: "Эспрессо, кокосовое молоко, сироп (по желанию).", bju: { kcal: 100, prot: 2, fats: 7, carb: 8 } },
    "espresso": { title: 'Эспрессо', img: 'img/coffee_espresso.jpg', ingredients: "Молотый кофе 100% арабика, вода.", bju: { kcal: 2, prot: 0.1, fats: 0, carb: 0.3 } },
    "americano": { title: 'Американо', img: 'img/coffee_americano.jpeg', ingredients: "Эспрессо, горячая вода.", bju: { kcal: 2, prot: 0.1, fats: 0, carb: 0.3 } },
    "hot_choco": { title: 'Горячий шоколад', img: 'img/hot_chocolate.png', ingredients: "Натуральный темный шоколад, молоко, сливки.", bju: { kcal: 220, prot: 6, fats: 15, carb: 20 } },
    "compote": { title: 'Компот "Живая вода"', img: 'img/compote.png', ingredients: "Сухофрукты (яблоки, урюк, изюм), сахар (минимум), вода.", bju: { kcal: 45, prot: 0, fats: 0, carb: 11 } },
    "sok": { title: 'Свежевыжатый сок', img: 'img/juice.jpg', ingredients: "Свежие фрукты (апельсин/яблоко/морковь), без сахара.", bju: { kcal: 40, prot: 0.5, fats: 0.1, carb: 10 } },
    "lemonad": { title: 'Лимонад домашний', img: 'img/refreshing_lemonade.jpg', ingredients: "Лимоны, вода, сахарный сироп, мята.", bju: { kcal: 55, prot: 0, fats: 0, carb: 14 } },
    "morse": { title: 'Морс "Заколдованный лес"', img: 'img/morse.png', ingredients: "Клюква, сахар, вода.", bju: { kcal: 40, prot: 0, fats: 0, carb: 10 } },
    "smuzi": { title: 'Смузи "Ягодный рай"', img: 'img/smuzi.png', ingredients: "Свежие ягоды (клубника, банан), йогурт/молоко.", bju: { kcal: 110, prot: 3, fats: 2, carb: 20 } }
  };

  // --- 2. ЛОГИКА МОДАЛЬНОГО ОКНА ---
  const modal = document.getElementById("dish-modal");

  window.openDishModal = function(id) {
    const data = dishData[id];

    // Если данных нет, показываем заглушку
    if (!data) {
        document.getElementById("modal-title").innerText = "Блюдо уточняется";
        document.getElementById("modal-img").src = '';
        document.getElementById("modal-ingredients").innerText = "Описание уточняется у шеф-повара.";
        document.getElementById("val-kcal").innerText = "-";
        document.getElementById("val-prot").innerText = "-";
        document.getElementById("val-fats").innerText = "-";
        document.getElementById("val-carb").innerText = "-";
    } else {
        document.getElementById("modal-title").innerText = data.title;
        document.getElementById("modal-img").src = data.img;
        document.getElementById("modal-ingredients").innerText = data.ingredients;

        document.getElementById("val-kcal").innerText = data.bju.kcal;
        document.getElementById("val-prot").innerText = data.bju.prot;
        document.getElementById("val-fats").innerText = data.bju.fats;
        document.getElementById("val-carb").innerText = data.bju.carb;
    }

    if(modal) modal.classList.add("open");
  };

  window.closeDishModal = function() {
    if(modal) modal.classList.remove("open");
  };

  if(modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDishModal();
    });
  }


  // --- 3. АНИМАЦИЯ (Оставляем как было) ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".animate-on-scroll").forEach((el, index) => {
    const delay = el.getAttribute("data-delay") || (index % 3) * 100;
    el.style.transitionDelay = `${delay}ms`;
    observer.observe(el);
  });


  // --- 4. УМНАЯ БРОНЬ (С ПРОВЕРКОЙ ВРЕМЕНИ) ---

  const bookingForm = document.getElementById("booking-form");
  const dateInput = document.getElementById("book-date");

  // Ограничение даты (нельзя выбрать вчера)
  if(dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute("min", today);
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const phone = document.getElementById("phone").value;
      const dateVal = document.getElementById("book-date").value;
      const timeVal = document.getElementById("book-time").value;
      const guests = document.getElementById("guests").value;

      // 1. Создаем объект даты для новой попытки
      const newBookingTime = new Date(`${dateVal}T${timeVal}`);

      // 2. Получаем список уже существующих броней из памяти браузера
      let existingBookings = JSON.parse(localStorage.getItem("bookings_db")) || [];

      // 3. ПРОВЕРКА КОНФЛИКТОВ (±60 минут)
      let conflictFound = false;

      for (let booking of existingBookings) {
        const existingTime = new Date(`${booking.date}T${booking.time}`);

        // Разница в миллисекундах
        const diffMs = Math.abs(newBookingTime - existingTime);
        // Переводим в минуты
        const diffMinutes = diffMs / (1000 * 60);

        // Если разница меньше 60 минут - значит занято
        if (diffMinutes < 60) {
          conflictFound = true;
          break;
        }
      }

      if (conflictFound) {
        alert(`⚠️ Извините, время ${timeVal} уже занято или слишком близко к другой брони! \nПожалуйста, выберите время с разницей минимум 1 час.`);
        // Добавляем класс для анимации "тряски"
        bookingForm.classList.add("shake-animation");
        setTimeout(() => bookingForm.classList.remove("shake-animation"), 500);
        return; // Прерываем отправку
      }

      // 4. Если всё чисто — сохраняем
      const newBooking = {
        name: name,
        phone: phone,
        date: dateVal,
        time: timeVal,
        guests: guests,
        created: new Date().toLocaleString()
      };

      existingBookings.push(newBooking);
      localStorage.setItem("bookings_db", JSON.stringify(existingBookings));

      // Имитация успешной отправки
      const btn = bookingForm.querySelector("button[type='submit']");
      const originalText = btn.innerText;
      btn.innerText = "⏳ Бронируем...";

      setTimeout(() => {
        alert(`✅ Успешно! Столик забронирован на ${dateVal} в ${timeVal}.\n(Мы сохранили данные).`);
        bookingForm.reset();
        btn.innerText = originalText;
      }, 1000);
    });
  }

  // --- 5. ФУНКЦИЯ ДЛЯ АДМИНА: СКАЧАТЬ TXT ФАЙЛ ---
  window.downloadBookingsTxt = function() {
    const bookings = JSON.parse(localStorage.getItem("bookings_db")) || [];

    if (bookings.length === 0) {
      alert("Пока нет ни одной брони!");
      return;
    }

    let txtContent = "=== СПИСОК БРОНИРОВАНИЙ КАФЕ СКАЗКА ===\n\n";
    bookings.forEach((b, index) => {
      txtContent += `${index + 1}. ${b.name} (${b.phone})\n`;
      txtContent += `   Дата: ${b.date} | Время: ${b.time} | Гостей: ${b.guests}\n`;
      txtContent += `   Создано: ${b.created}\n`;
      txtContent += "--------------------------------------\n";
    });

    // Создаем невидимую ссылку для скачивания
    const blob = new Blob([txtContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bookings_report.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Плавный скролл
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: "smooth"
        });
      }
    });
  });

});
