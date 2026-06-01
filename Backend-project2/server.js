const http = require('http');

const PORT = process.env.PORT || 3000;

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
}

function parseJsonBody(req, callback) {
  let body = '';

  req.on('data', chunk => {
    body += chunk;
  });

  req.on('end', () => {
    if (!body) {
      callback(null, {});
      return;
    }

    try {
      callback(null, JSON.parse(body));
    } catch (error) {
      callback(new Error('Invalid JSON payload'));
    }
  });

  req.on('error', () => callback(new Error('Failed to read request body')));
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    sendJson(res, 200, {
      message: 'Backend API is running',
      endpoints: {
        'GET /': 'Returns API status',
        'POST /submit': 'Accepts name, email, and message with validation'
      }
    });
    return;
  }

  if (req.method === 'POST' && req.url === '/submit') {
    parseJsonBody(req, (parseError, data) => {
      if (parseError) {
        sendJson(res, 400, { success: false, error: parseError.message });
        return;
      }

      const { name, email, message } = data || {};

      if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 50) {
        sendJson(res, 400, {
          success: false,
          error: 'Name must be a string between 2 and 50 characters.'
        });
        return;
      }

      if (typeof email !== 'string' || !isValidEmail(email.trim())) {
        sendJson(res, 400, {
          success: false,
          error: 'Email must be a valid email address.'
        });
        return;
      }

      if (typeof message !== 'string' || message.trim().length < 5 || message.trim().length > 500) {
        sendJson(res, 400, {
          success: false,
          error: 'Message must be between 5 and 500 characters.'
        });
        return;
      }

      sendJson(res, 201, {
        success: true,
        data: {
          name: name.trim(),
          email: email.trim(),
          message: message.trim()
        },
        response: 'Your request has been received successfully.'
      });
    });
    return;
  }

  sendJson(res, 404, {
    success: false,
    error: 'Route not found.'
  });
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
