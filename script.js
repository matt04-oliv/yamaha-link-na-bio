  // Destaca o dia atual automaticamente
  const dias = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  const hoje = new Date().getDay(); // 0 = domingo
  const diaKey = dias[hoje];

  // Remove highlight padrão
  document.querySelectorAll('.hour-row').forEach(r => {
    r.classList.remove('today');
    if (r.id === 'row-dom') r.classList.add('closed');
  });

  const rowHoje = document.getElementById('row-' + diaKey);
  const tagHoje = document.getElementById('today-tag-' + diaKey) || document.getElementById('today-tag');

  if (rowHoje) {
    rowHoje.classList.add('today');
    rowHoje.classList.remove('closed');
  }

  // Mostra o badge "Hoje"
  const allTags = document.querySelectorAll('[id^="today-tag"]');
  allTags.forEach(t => t.style.display = 'none');
  const tagEl = document.getElementById('today-tag-' + diaKey);
  if (tagEl) tagEl.style.display = 'inline-block';
  // fallback para segunda
  if (diaKey === 'seg') document.getElementById('today-tag').style.display = 'inline-block';