// js/footer.js
export function createFooter() {
  const footer = document.createElement('footer.js');
  footer.className = 'footer';
  const year = new Date().getFullYear();
  footer.innerHTML = `&copy; ${year} ModularTodos — Demo project`;
  return footer;
}
