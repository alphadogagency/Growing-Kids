import './site';
import './homepage-motion';
import './area-picker';

function openPreviewNotes() {
  if (location.hash !== '#preview-notes') return;
  const notes = document.querySelector<HTMLDetailsElement>('#preview-notes');
  if (notes) notes.open = true;
}
window.addEventListener('hashchange', openPreviewNotes);
openPreviewNotes();
