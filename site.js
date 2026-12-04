'use strict';
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
const copyButton = document.getElementById('copy-framework');
if (copyButton) copyButton.addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  const manual = document.getElementById('manual-copy');
  const field = document.getElementById('framework-text');
  copyButton.disabled = true;
  status.textContent = 'Preparing instructions…';
  try {
    const res = await fetch('TrustProof_Universal_Compact.md');
    if (!res.ok) throw new Error('Download failed');
    const text = await res.text();
    if (!text.startsWith('# TrustProof')) throw new Error('Invalid framework');
    try {
      await navigator.clipboard.writeText(text);
      manual.hidden = true;
      status.textContent = 'Copied! Paste the instructions into your chosen AI app.';
    } catch {
      field.value = text;
      manual.hidden = false;
      field.focus(); field.select();
      status.textContent = 'Copy the selected text manually using your device’s Copy option.';
    }
  } catch {
    status.textContent = 'Could not load the instructions. Use the download button or try again online.';
  } finally {copyButton.disabled = false;}
});
