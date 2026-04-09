function formatError(err) {
  const fallback = 'Unknown error';
  return {
    name: err && err.name ? err.name : 'Error',
    message: err && err.message ? err.message : fallback,
    code: err && err.code ? err.code : null,
    errno: err && typeof err.errno !== 'undefined' ? err.errno : null,
    sqlState: err && err.sqlState ? err.sqlState : null,
    sqlMessage: err && err.sqlMessage ? err.sqlMessage : null,
    stack: err && err.stack ? err.stack : null
  };
}

function sendServerError(res, scope, context, err) {
  const details = formatError(err);
  console.error(`[${scope}] ${context}:`, details);

  if (process.env.NODE_ENV !== 'production') {
    return res.status(500).json({ message: 'Server error', error: details });
  }

  return res.status(500).json({ message: 'Server error' });
}

module.exports = sendServerError;