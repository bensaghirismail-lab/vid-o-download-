const $ = id => document.getElementById(id);
const hosts = ['tiktok.com', 'instagram.com'];
const is = (h, d) => h === d || h.endsWith('.' + d);

$('paste').onclick = async () => {
  try { $('url').value = (await navigator.clipboard.readText()).trim(); }
  catch { $('msg').textContent = 'لصق الرابط يدوياً فالخانة'; }
};

$('url').oninput = () => { $('open').hidden = true; $('msg').textContent = ''; };

$('go').onclick = () => {
  $('open').hidden = true;
  const match = $('url').value.match(/https?:\/\/\S+/);
  let link;
  try { link = new URL(match[0]); }
  catch { $('msg').textContent = 'الرابط ماشي صحيح'; return; }

  if (is(link.hostname, 'youtube.com') || is(link.hostname, 'youtu.be')) {
    $('msg').textContent = 'يوتيوب ما مدعومش فهاد الطريقة';
    return;
  }
  if (!hosts.some(d => is(link.hostname, d))) {
    $('msg').textContent = 'دخل رابط تيك توك أو إنستغرام';
    return;
  }
  navigator.clipboard?.writeText(link.href).catch(() => {});
  $('open').href = 'https://cobalt.tools/#' + encodeURIComponent(link.href);
  $('open').hidden = false;
  $('msg').textContent = 'ضغط على الزر. إلا ما بانش الرابط تما، لصقو.';
};
