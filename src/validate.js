const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_REGEX.test(value)) {
    return false;
  }
  const date = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function validateExpense(input, isPatch = false) {
  const errors = [];
  const data = {};

  if (!isPatch || 'description' in input) {
    if (input.description === undefined || input.description === null) {
      errors.push('description is required');
    } else if (typeof input.description !== 'string' || input.description.trim() === '') {
      errors.push('description must be a non-empty string');
    } else {
      data.description = input.description.trim();
    }
  }

  if (!isPatch || 'amount' in input) {
    if (input.amount === undefined || input.amount === null) {
      errors.push('amount is required');
    } else if (typeof input.amount !== 'number' || Number.isNaN(input.amount) || input.amount <= 0) {
      errors.push('amount must be a number greater than 0');
    } else {
      data.amount = input.amount;
    }
  }

  if (!isPatch || 'category' in input) {
    if (input.category === undefined || input.category === null) {
      errors.push('category is required');
    } else if (typeof input.category !== 'string' || input.category.trim() === '') {
      errors.push('category must be a non-empty string');
    } else {
      data.category = input.category.trim();
    }
  }

  if (!isPatch || 'date' in input) {
    if (input.date === undefined || input.date === null) {
      errors.push('date is required');
    } else if (!isValidDate(input.date)) {
      errors.push('date must be a valid date in YYYY-MM-DD format');
    } else {
      data.date = input.date;
    }
  }

  return { errors, data };
}

module.exports = { validateExpense };
