// ── DOM refs ──
const icon     = document.getElementById('icon');
const title    = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
const btnYes   = document.getElementById('btn-yes');
const btnNo    = document.getElementById('btn-no');
const result   = document.getElementById('result');
const resetBtn = document.getElementById('reset-btn');

// ── Default state ──
const DEFAULT = {
  icon:     '⚠️',
  title:    'Bạn có chắc không?',
  subtitle: 'Hành động này không thể hoàn tác. Vui lòng xác nhận lựa chọn của bạn.',
};

// ── Handlers ──
function handleYes() {
  lockButtons();
  animateIcon('✅');
  showResult('yes', '✓ Đã xác nhận! Hành động được thực hiện.');
  title.textContent    = 'Xác nhận thành công!';
  subtitle.textContent = 'Cảm ơn bạn đã xác nhận. Hệ thống đang xử lý yêu cầu.';
  showReset();
}

function handleNo() {
  lockButtons();
  animateIcon('❌');
  showResult('no', '✕ Đã huỷ! Hành động không được thực hiện.');
  title.textContent    = 'Đã huỷ bỏ';
  subtitle.textContent = 'Không có thay đổi nào được áp dụng.';
  showReset();
}

function handleReset() {
  // Reset icon
  icon.textContent     = DEFAULT.icon;
  title.textContent    = DEFAULT.title;
  subtitle.textContent = DEFAULT.subtitle;

  // Hide result & reset btn
  result.classList.remove('show', 'yes-result', 'no-result');
  result.textContent = '';
  resetBtn.style.display = 'none';

  // Re-enable buttons
  btnYes.classList.remove('disabled');
  btnNo.classList.remove('disabled');

  // Bounce card back in
  const card = document.getElementById('card');
  card.style.animation = 'none';
  requestAnimationFrame(() => {
    card.style.animation = 'slideUp 0.4s cubic-bezier(.22,1,.36,1) both';
  });
}

// ── Helpers ──
function lockButtons() {
  btnYes.classList.add('disabled');
  btnNo.classList.add('disabled');
}

function animateIcon(emoji) {
  icon.style.transform = 'scale(1.4) rotate(-8deg)';
  icon.textContent     = emoji;
  setTimeout(() => { icon.style.transform = 'scale(1) rotate(0deg)'; }, 220);
}

function showResult(type, msg) {
  result.textContent = msg;
  result.className   = `result ${type}-result`;
  requestAnimationFrame(() => result.classList.add('show'));
}

function showReset() {
  setTimeout(() => { resetBtn.style.display = 'inline-block'; }, 400);
}
