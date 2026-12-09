document.querySelectorAll<HTMLElement>('[data-area-picker]').forEach(picker => {
    const controls = picker.querySelector<HTMLElement>('[data-area-controls]');
    const select = picker.querySelector<HTMLSelectElement>('select');
    const results = picker.querySelector<HTMLElement>('[data-area-results]');
    const fallback = picker.querySelector<HTMLElement>('[data-area-fallback]');
    const status = picker.querySelector<HTMLElement>('[data-area-status]');
    if (!controls || !select || !results || !fallback || !status) return;
    const update = () => {
      let count = 0;
      results.querySelectorAll<HTMLElement>('[data-city]').forEach(group => {
        group.hidden = group.dataset.city !== select.value;
        if (!group.hidden) count = group.querySelectorAll('a').length;
      });
      results.hidden = count === 0;
      status.textContent = count ? `${count} ${count === 1 ? 'school' : 'schools'} in ${select.value}. Choose a school below.` : '';
    };
    select.addEventListener('change', update);
    update();
    controls.hidden = false;
    fallback.hidden = true;
  });
