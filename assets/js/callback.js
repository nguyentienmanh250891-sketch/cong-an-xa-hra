(() => {
  const form = document.getElementById('callbackForm');
  if (!form) return;
  const button = document.getElementById('sendButton');
  const status = document.getElementById('formStatus');
  const frame = document.getElementById('submitFrame');
  let submitted = false;
  form.addEventListener('submit', (event) => {
    if (form.action.includes('GOOGLE_APPS_SCRIPT_WEB_APP_URL')) {
      event.preventDefault();
      status.textContent = 'Biểu mẫu đang chờ được cấu hình địa chỉ Google Apps Script. Vui lòng liên hệ trực tiếp cán bộ hỗ trợ.';
      return;
    }
    if (!form.reportValidity()) { event.preventDefault(); return; }
    button.disabled = true;
    button.textContent = 'ĐANG GỬI...';
    status.textContent = 'Đang gửi yêu cầu, vui lòng chờ...';
    submitted = true;
  });
  frame.addEventListener('load', () => {
    if (!submitted) return;
    status.textContent = 'Đã gửi yêu cầu. Cảm ơn bạn! Cán bộ hỗ trợ sẽ liên hệ lại theo số điện thoại đã cung cấp.';
    button.disabled = false;
    button.textContent = 'GỬI THÔNG TIN – NHỜ GỌI LẠI';
    form.reset();
    submitted = false;
  });
})();
