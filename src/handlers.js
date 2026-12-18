const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateExpense } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Meirzhan Zhaumytbai',
      group: 'SE-2531',
      variant: 9,
      resource: 'Expenses',
      endpoints: [
        'GET /',
        'GET /api/expenses',
        'GET /api/expenses?category=<value>',
        'GET /api/expenses/:id',
        'POST /api/expenses',
        'PUT /api/expenses/:id',
        'PATCH /api/expenses/:id',
        'DELETE /api/expenses/:id',
      ],
    },
  });
}

async function listExpenses(req, res, url) {
  const records = await readAll();
  const categoryFilter = url.searchParams.get('category');

  if (categoryFilter !== null && categoryFilter.trim() !== '') {
    const target = categoryFilter.trim().toLowerCase();
    const filtered = records.filter(
      (item) => typeof item.category === 'string' && item.category.toLowerCase() === target
    );
    return sendJson(res, 200, { count: filtered.length, data: filtered });
  }

  sendJson(res, 200, { count: records.length, data: records });
}

async function getExpenseById(req, res, id) {
  const records = await readAll();
  const found = records.find((item) => item.id === id);
  if (!found) {
    return sendError(res, 404, 'Expense not found');
  }
  sendJson(res, 200, { data: found });
}

async function createExpense(req, res) {
  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    if (err.message === 'NOT_AN_OBJECT') {
      return sendError(res, 400, 'Request body must be a JSON object');
    }
    return sendError(res, 400, 'Invalid JSON body');
  }

  const { errors, data } = validateExpense(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const now = new Date().toISOString();
  const newExpense = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const records = await readAll();
  records.push(newExpense);
  await writeAll(records);

  sendJson(res, 201, { data: newExpense }, { Location: `/api/expenses/${newExpense.id}` });
}

async function replaceExpense(req, res, id) {
  const records = await readAll();
  const index = records.findIndex((item) => item.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Expense not found');
  }

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    if (err.message === 'NOT_AN_OBJECT') {
      return sendError(res, 400, 'Request body must be a JSON object');
    }
    return sendError(res, 400, 'Invalid JSON body');
  }

  const { errors, data } = validateExpense(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const existing = records[index];
  const updated = {
    id: existing.id,
    ...data,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  records[index] = updated;
  await writeAll(records);

  sendJson(res, 200, { data: updated });
}

async function updateExpense(req, res, id) {
  const records = await readAll();
  const index = records.findIndex((item) => item.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Expense not found');
  }

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    if (err.message === 'NOT_AN_OBJECT') {
      return sendError(res, 400, 'Request body must be a JSON object');
    }
    return sendError(res, 400, 'Invalid JSON body');
  }

  const { errors, data } = validateExpense(body, true);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const existing = records[index];
  const updated = {
    ...existing,
    ...data,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  records[index] = updated;
  await writeAll(records);

  sendJson(res, 200, { data: updated });
}

async function deleteExpense(req, res, id) {
  const records = await readAll();
  const index = records.findIndex((item) => item.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Expense not found');
  }

  records.splice(index, 1);
  await writeAll(records);

  res.writeHead(204);
  res.end();
}

module.exports = {
  getInfo,
  listExpenses,
  getExpenseById,
  createExpense,
  replaceExpense,
  updateExpense,
  deleteExpense,
};
