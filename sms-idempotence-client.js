
async function smsIdemTicket(email, telephone, message) {

  if (!email || !globalThis.crypto?.subtle ||
      !globalThis.crypto?.randomUUID) {
    throw new Error('Protection SMS indisponible');
  }

  const donnees = JSON.stringify([
    String(email).trim().toLowerCase(),
    String(telephone).trim(),
    String(message)
  ]);

  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(donnees)
  );

  const empreinte = Array.from(
    new Uint8Array(digest),
    b => b.toString(16).padStart(2, '0')
  ).join('');

  const stockage = 'capturair-sms-pending-v1:' + empreinte;

  let key = localStorage.getItem(stockage);

  if (!key) {
    key = crypto.randomUUID();
    localStorage.setItem(stockage, key);
  }

  if (!/^[A-Za-z0-9_-]{16,128}$/.test(key)) {
    throw new Error('Cle SMS locale invalide');
  }

  return {key, stockage};
}

function smsIdemForget(ticket) {
  if (!ticket) return;

  try {
    if (localStorage.getItem(ticket.stockage) === ticket.key) {
      localStorage.removeItem(ticket.stockage);
    }
  } catch {
    // En cas de doute, conserver la protection.
  }
}

