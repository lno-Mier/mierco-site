// Build-time endpoint → dist/api/contact-messages.json.
// contact.php reads it to answer browsers without JavaScript in their language, so the PHP code does not
// duplicate any translated text (AC-13).
import { languages, ui } from '../../i18n/utils';

export function GET() {
  const messages = Object.fromEntries(
    languages.map((lang) => {
      const c = ui(lang).contact;
      return [lang, { title: c.formTitle, back: c.back, result: c.result }];
    }),
  );
  return new Response(JSON.stringify(messages), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
