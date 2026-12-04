// Contact form behaviour (FR-08, AC-07, AC-08). Client validation is for usability only;
// api/contact.php validates everything again. Messages come from the page (data-messages).
(function () {
  'use strict';

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function length(value) {
    return Array.from(value).length;
  }

  document.querySelectorAll('[data-contact-form]').forEach(function (form) {
    var msgs = JSON.parse(form.dataset.messages || '{}');
    var status = form.querySelector('[data-form-status]');
    var submit = form.querySelector('button[type="submit"]');
    var startedAt = form.querySelector('[data-started-at]');
    var fields = {
      name: form.querySelector('#cf-name'),
      email: form.querySelector('#cf-email'),
      message: form.querySelector('#cf-message'),
    };
    var names = Object.keys(fields);
    startedAt.value = String(Date.now());

    function setError(input, message) {
      var error = document.getElementById(input.id + '-error');
      if (!error) return;
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        error.textContent = message;
        error.hidden = false;
      } else {
        input.removeAttribute('aria-invalid');
        error.textContent = '';
        error.hidden = true;
      }
    }

    function check(name) {
      var value = fields[name].value.trim();
      if (name === 'name') {
        if (!value) return msgs.errors.nameRequired;
        if (length(value) < 2 || length(value) > 100) return msgs.errors.nameLength;
      }
      if (name === 'email') {
        if (!value) return msgs.errors.emailRequired;
        if (!EMAIL_RE.test(value) || value.length > 254) return msgs.errors.emailInvalid;
      }
      if (name === 'message') {
        if (!value) return msgs.errors.messageRequired;
        if (length(value) < 10 || length(value) > 2000) return msgs.errors.messageLength;
      }
      return null;
    }

    function validate() {
      var firstInvalid = null;
      names.forEach(function (name) {
        var message = check(name);
        setError(fields[name], message);
        if (message && !firstInvalid) firstInvalid = fields[name];
      });
      return firstInvalid;
    }

    function showStatus(kind, text, withAlternative) {
      status.className = 'form-status form-status--' + kind;
      status.replaceChildren(document.createTextNode(text));
      if (withAlternative && msgs.altUrl) {
        var p = document.createElement('p');
        p.append(document.createTextNode(msgs.alternative + ' '));
        var a = document.createElement('a');
        a.href = msgs.altUrl;
        a.rel = 'noopener noreferrer';
        a.target = '_blank';
        a.textContent = msgs.altLabel;
        p.append(a);
        status.append(p);
      }
    }

    // After the first error, re-check a field while typing. Not on blur: pressing "Send" would blur the field,
    // hide its error and move the button away from the pointer before the click is complete (D-02).
    names.forEach(function (name) {
      fields[name].addEventListener('input', function () {
        if (fields[name].hasAttribute('aria-invalid')) setError(fields[name], check(name));
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      status.replaceChildren();
      var firstInvalid = validate();
      if (firstInvalid) {
        showStatus('error', msgs.errors.summary);
        firstInvalid.focus();
        return;
      }

      var data = new FormData(form);
      var body = {
        name: String(data.get('name') || ''),
        email: String(data.get('email') || ''),
        message: String(data.get('message') || ''),
        website: String(data.get('website') || ''),
        lang: String(data.get('lang') || ''),
        // Time spent on the page; measured on the client, so clock differences don't matter.
        elapsed_ms: Date.now() - Number(startedAt.value),
      };

      submit.disabled = true;
      submit.textContent = msgs.sending;

      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      })
        .then(function (response) {
          return response
            .json()
            .catch(function () {
              return null;
            })
            .then(function (result) {
              if (response.ok && result && result.ok) {
                showStatus('ok', msgs.result.ok);
                form.reset();
                startedAt.value = String(Date.now());
              } else {
                var code = result && result.error && msgs.result[result.error] ? result.error : 'server';
                showStatus('error', msgs.result[code], code === 'server' || code === 'not_implemented');
              }
            });
        })
        .catch(function () {
          showStatus('error', msgs.result.network, true);
        })
        .finally(function () {
          submit.disabled = false;
          submit.textContent = msgs.send;
        });
    });
  });
})();
