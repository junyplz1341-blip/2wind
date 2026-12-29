(() => {
  const tabs = document.querySelectorAll('.tab-btn');
  const searchInput = document.getElementById('errorSearch');
  const rows = document.querySelectorAll('#errorTableBody tr');
  const countEl = document.getElementById('resultCount');
  let activeBrand = 'all';

  function applyFilter() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;
    rows.forEach((row) => {
      const brand = row.dataset.brand || '';
      const text = row.textContent.toLowerCase();
      const matchBrand = activeBrand === 'all' || brand === activeBrand;
      const matchQuery = !q || text.includes(q);
      const show = matchBrand && matchQuery;
      row.classList.toggle('hidden-row', !show);
      if (show) visible++;
    });
    if (countEl) {
      countEl.textContent = `총 ${visible}개 에러코드 표시 중`;
    }
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeBrand = btn.dataset.filter || 'all';
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilter);
  }

  const copyBtn = document.getElementById('btnCopyPhone');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('010-2806-6545');
        copyBtn.textContent = '복사 완료!';
        setTimeout(() => { copyBtn.textContent = '번호 복사'; }, 1800);
      } catch {
        window.location.href = 'tel:010-2806-6545';
      }
    });
  }

  applyFilter();
})();
