const {
  getInfo,
  listExpenses,
  getExpenseById,
  createExpense,
  replaceExpense,
  updateExpense,
  deleteExpense,
} = require('./handlers');
const { sendError } = require('./utils');

async function route(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const method = req.method;

  if (pathname === '/') {
    if (method === 'GET') {
      return getInfo(req, res);
    }
    res.setHeader('Allow', 'GET');
    return sendError(res, 405, `Method ${method} not allowed`);
  }

  if (pathname === '/api/expenses') {
    if (method === 'GET') {
      return await listExpenses(req, res, url);
    }
    if (method === 'POST') {
      return await createExpense(req, res);
    }
    res.setHeader('Allow', 'GET, POST');
    return sendError(res, 405, `Method ${method} not allowed`);
  }

  const itemMatch = pathname.match(/^\/api\/expenses\/([^/]+)$/);
  if (itemMatch) {
    const id = decodeURIComponent(itemMatch[1]);
    if (method === 'GET') {
      return await getExpenseById(req, res, id);
    }
    if (method === 'PUT') {
      return await replaceExpense(req, res, id);
    }
    if (method === 'PATCH') {
      return await updateExpense(req, res, id);
    }
    if (method === 'DELETE') {
      return await deleteExpense(req, res, id);
    }
    res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
    return sendError(res, 405, `Method ${method} not allowed`);
  }

  return sendError(res, 404, 'Route not found');
}

module.exports = { route };
