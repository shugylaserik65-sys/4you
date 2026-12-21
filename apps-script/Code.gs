// 1-курс. Математика тесті — нәтижелерді Google кестесіне жазу
const SHEET_ID = '1kLB94ApHhH514zIMii37pjcVkPNZaxXmy8LkQDGdEdc';

function doGet(e) {
  const t = HtmlService.createTemplateFromFile('Index');
  t.v = (e && e.parameter && e.parameter.v === '2') ? '2' : '1';
  return t.evaluate()
    .setTitle('1-курс. Математика тесті. ' + t.v + '-нұсқа')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function saveResult(r) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    const clean = x => String(x == null ? '' : x).replace(/^[=+\-@]/, "'$&").slice(0, 300);
    sh.appendRow([
      new Date(), clean(r.fio), clean(r.grp), clean(r.v) + '-нұсқа',
      Number(r.correct), Number(r.ball), Number(r.grade),
      Number(r.minutes), clean(r.answers)
    ]);
  } finally {
    lock.releaseLock();
  }
  return true;
}
