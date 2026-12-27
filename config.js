/* ============================================================
   お江戸弁当 接続先の設定（全画面共通・ここ1か所を直す）
   2026-12-27 休み⑥で新設
   ・画面はこのファイルを「表示し終えてから」読む。届いたら端末に控えを残し、次に開いた時からその値で動く。
     だから変えた値が効くのは「2回目に開いた時」から。古い接続先は、切り替えてもしばらく生かしておく。
   ・読めなくても画面は止まらない（端末の控え → 画面に書いてある予備 の順で動く）。
   ・値を変えたら、予備もそろえる：
       python3 15_ソース/tools/config-url.py apply <画面.html ...>   （予備を今の値に書き直す）
       bash deploy-front.sh config.js <画面.html ...>
   ・ここは誰でも見られる場所。合言葉やトークンは絶対に書かない。
   ============================================================ */
(function () {
  var C = {
    GAS_URL:    'https://script.google.com/macros/s/AKfycbxkcAI-Nkl3aoUZKgluss5AawPDc7aluPokONkYz6f2ikwl0S487JvhKdKh6QSp1xhEhA/exec', // メインGAS
    SALES_API:  'https://script.google.com/macros/s/AKfycbyYFiCThF2bjcXABLqkTESbfsskSXURKzfGOACihV1CE5-yGbS53iDghhO7ROr_pRyfGQ/exec', // 営業GAS
    VENDOR_API: 'https://script.google.com/macros/s/AKfycbxYi-4WvR9m9EwE2KHFJPJrk0_47SSvterFrUpKRkHgDlRA2fFE1WfwumWP6U5dKtO_Mg/exec', // 業者GAS
    RECIPE_API: 'https://script.google.com/macros/s/AKfycbwlHS1jmbTrlndHgdNlL3o5Rjq2HF8MoOI_xQrRxpJzM6kBR5bLRljJsgAtTnF-v1C_/exec'  // レシピGAS
  };
  window.OEDO_CONFIG = C;
  try { localStorage.setItem('oedo_config_v1', JSON.stringify(C)); } catch (e) {}
})();
