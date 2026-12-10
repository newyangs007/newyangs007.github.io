/* 카톡 공유: 휴대폰에서는 공유 창(카카오톡 선택 가능)을 열고, PC에서는 링크를 복사한다. */
(function () {
  var toast = document.getElementById('toast'), timer;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg; toast.classList.add('on');
    clearTimeout(timer); timer = setTimeout(function () { toast.classList.remove('on'); }, 2800);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, no) {
      var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy') ? ok() : no(); } catch (e) { no(e); }
      document.body.removeChild(t);
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-share]'); if (!b) return;
    var url = location.href.split('#')[0], title = document.title;
    var mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (navigator.share && mobile) {
      navigator.share({ title: title, url: url }).catch(function () {});
      return;
    }
    copy(url).then(function () { say('링크를 복사했어요. 카카오톡 대화창에 붙여 넣어 공유하세요.'); },
                    function () { say('링크 복사가 안 됐어요. 주소창의 주소를 복사해 주세요.'); });
  });
})();
