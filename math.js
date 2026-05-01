function add(a, b) {
  if (a === undefined || b === undefined) {
    return 0;
  }
  return a + b;
}

module.exports = { add };