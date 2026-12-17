/**
 * Crewlly — приём заявок с сайта в Google Таблицу.
 * Установка: scripts/google-sheets/README.md
 *
 * Сайт (app/api/lead/route.ts) шлёт POST с JSON заявки на URL этого веб-приложения:
 *   https://script.google.com/macros/s/.../exec?key=<WEBHOOK_KEY>
 * Ключ в URL отсекает чужие запросы: без него строка в таблицу не добавится.
 */

// ID таблицы — часть её адреса между /d/ и /edit:
// https://docs.google.com/spreadsheets/d/<ID>/edit
const SPREADSHEET_ID = '1ic5ig-2eQDqkQ7aXtvTQuChAfEbzQu-efgkvK4Ra3S8';
const SHEET_NAME = 'Заявки';
const HEADERS = [
  'Дата',
  'Имя',
  'Заведение',
  'E-mail',
  'Телефон',
  'Роль',
  'Сотрудников',
  'Язык сайта',
  'Согласие на рассылку',
  'Статус',
  'Комментарий',
];

/** Запустить один раз вручную: создаёт лист с заголовками и ключ доступа (смотрите «Журнал выполнения»). */
function setup() {
  const sheet = getSheet_();
  const props = PropertiesService.getScriptProperties();
  let key = props.getProperty('WEBHOOK_KEY');
  if (!key) {
    key = Utilities.getUuid().replace(/-/g, '');
    props.setProperty('WEBHOOK_KEY', key);
  }
  Logger.log('Лист готов: ' + sheet.getName());
  Logger.log('WEBHOOK_KEY = ' + key);
  Logger.log('Добавьте в конец URL веб-приложения: ?key=' + key);
}

function doPost(e) {
  try {
    const key = PropertiesService.getScriptProperties().getProperty('WEBHOOK_KEY');
    if (!key || !e || !e.parameter || e.parameter.key !== key) return json_({ ok: false, error: 'forbidden' });

    const lead = JSON.parse(e.postData.contents);
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      getSheet_().appendRow([
        lead.createdAt ? new Date(lead.createdAt) : new Date(),
        text_(lead.name),
        text_(lead.venue),
        text_(lead.email),
        text_(lead.phone),
        text_(lead.role),
        text_(lead.teamSize),
        text_((lead.locale || '').toUpperCase()),
        lead.marketingConsentAt ? 'да, ' + lead.marketingConsentAt : '',
        'Новая',
        '',
      ]);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('dd.mm.yyyy hh:mm');
  }
  return sheet;
}

/**
 * Значение как обычный текст. Апостроф в начале не даёт таблице прочитать
 * "+420 777…" или "=…" как формулу и не теряет ведущий плюс у телефона.
 */
function text_(v) {
  const s = v == null ? '' : String(v).slice(0, 300);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
