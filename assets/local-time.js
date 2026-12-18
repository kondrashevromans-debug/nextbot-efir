// Время эфира по часовому поясу посетителя (из настроек устройства, без геолокации и запросов).
// Казахстан — «19:00 по Астане», любой пояс России — «17:00 по Москве».
// Остальные и неизвестный пояс — разметка как есть: оба времени.
// Для проверки: ?tz=Asia/Almaty в адресе страницы.
(function () {
  const NB = '\u00a0';
  const KZ = ['Asia/Almaty', 'Asia/Astana', 'Asia/Qostanay', 'Asia/Aqtobe', 'Asia/Aqtau', 'Asia/Atyrau', 'Asia/Oral', 'Asia/Qyzylorda'];
  const RU = ['Europe/Moscow', 'Europe/Simferopol', 'Europe/Kirov', 'Europe/Volgograd', 'Europe/Kaliningrad', 'Europe/Samara',
    'Europe/Ulyanovsk', 'Europe/Astrakhan', 'Europe/Saratov', 'Asia/Yekaterinburg', 'Asia/Omsk', 'Asia/Novosibirsk', 'Asia/Barnaul',
    'Asia/Tomsk', 'Asia/Novokuznetsk', 'Asia/Krasnoyarsk', 'Asia/Irkutsk', 'Asia/Chita', 'Asia/Yakutsk', 'Asia/Khandyga',
    'Asia/Vladivostok', 'Asia/Ust-Nera', 'Asia/Magadan', 'Asia/Sakhalin', 'Asia/Srednekolymsk', 'Asia/Kamchatka', 'Asia/Anadyr'];

  let tz = '';
  try { tz = new URLSearchParams(location.search).get('tz') || Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  const kz = KZ.includes(tz), ru = RU.includes(tz);
  if (!kz && !ru) return;

  const [t, city, cityIn] = kz ? ['19:00', 'Астана', 'Астане'] : ['17:00', 'Москва', 'Москве'];
  const date = `24${NB}декабря`;
  const set = (sel, html) => document.querySelectorAll(sel).forEach(el => { el.innerHTML = html; });
  set('[data-when="chip"]', `${t}${NB}${city}`);
  set('[data-when="fact"]', `${date}, <span class="nw">${t} по${NB}${cityIn}</span>`);
  set('[data-when="sentence"]', `${date} в${NB}${t} по${NB}${cityIn}`);
})();
