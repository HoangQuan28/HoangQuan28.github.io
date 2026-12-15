const menu = document.querySelector('#menu');
const projects = [...document.querySelectorAll('#screens article')];
const visited = new Set();
let current = 0;
const buttons = projects.map((project, index) => {
  const button = document.createElement('button');
  button.textContent = project.dataset.title;
  button.setAttribute('aria-controls', project.id);
  button.addEventListener('click', () => select(index));
  menu.append(button);
  return button;
});
function select(index) {
  const count = projects.length;
  current = (index + count) % count;
  visited.add(current);
  projects.forEach((project, i) => {
    project.hidden = i !== current;
    buttons[i].setAttribute('aria-pressed', String(i === current));
    buttons[i].classList.toggle('visited', visited.has(i));
  });
  document.querySelector('#progress').textContent = `${visited.size}/${count} explored`;
  document.querySelector('#stars').textContent = '★'.repeat(visited.size) + '☆'.repeat(count - visited.size);
  if (visited.size === count) {
    document.querySelector('#stages').classList.add('completed');
    document.querySelector('#hint').textContent = '★ All stages explored';
  }
}
document.querySelector('#back').onclick = () => select(current - 1);
document.querySelector('#next').onclick = () => select(current + 1);
document.querySelector('#stages').addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  select(current + (event.key === 'ArrowLeft' ? -1 : 1));
  buttons[current].focus({preventScroll:true});
});
menu.hidden = false;
document.querySelector('.controls').hidden = false;
select(0);
