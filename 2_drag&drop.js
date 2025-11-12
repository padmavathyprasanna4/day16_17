// Utilities
  const fmtSize = bytes => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024*1024) return (bytes/1024).toFixed(1) + ' KB';
    return (bytes/(1024*1024)).toFixed(2) + ' MB';
  };

  // Elements
  const dropArea = document.getElementById('drop-area');
  const fileElem = document.getElementById('fileElem');
  const fileList = document.getElementById('fileList');

  // State: map of fileId -> {file, progress, timer}
  const uploads = new Map();
  let nextId = 1;

  function preventDefaults(e){ e.preventDefault(); e.stopPropagation(); }

  ['dragenter','dragover','dragleave','drop'].forEach(evt => {
    dropArea.addEventListener(evt, preventDefaults, false);
  });

  ['dragenter','dragover'].forEach(evt => {
    dropArea.addEventListener(evt, ()=> dropArea.classList.add('dragover'));
  });
  ['dragleave','drop'].forEach(evt => {
    dropArea.addEventListener(evt, ()=> dropArea.classList.remove('dragover'));
  });

  dropArea.addEventListener('drop', handleDrop);
  dropArea.addEventListener('click', ()=> fileElem.click());
  fileElem.addEventListener('change', (e)=> handleFiles(e.target.files));
  dropArea.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' ') fileElem.click(); });

  function handleDrop(e){
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
  }

  function handleFiles(fileListLike){
    const files = Array.from(fileListLike);
    files.forEach(file => addFile(file));
  }

  function addFile(file){
    const id = nextId++;
    uploads.set(id, {file, progress:0, timer:null});
    const row = document.createElement('div'); row.className = 'file-row'; row.dataset.id = id;

    const thumb = document.createElement('div'); thumb.className = 'thumb';
    // If image, show preview
    if (file.type.startsWith('image/')){
      const img = document.createElement('img');
      img.style.maxWidth = '100%'; img.style.maxHeight = '100%';
      const reader = new FileReader();
      reader.addEventListener('load', ()=> { img.src = reader.result; thumb.innerHTML = ''; thumb.appendChild(img); });
      reader.readAsDataURL(file);
    } else {
      // show extension or icon for non-images
      const ext = (file.name.split('.').pop()||'file').toUpperCase();
      thumb.textContent = ext;
    }

    const meta = document.createElement('div'); meta.className = 'meta';
    const name = document.createElement('div'); name.className = 'filename'; name.textContent = file.name;
    const size = document.createElement('div'); size.className = 'filesize'; size.textContent = fmtSize(file.size);
    const progressWrap = document.createElement('div'); progressWrap.className = 'progress';
    const progressBar = document.createElement('i'); progressWrap.appendChild(progressBar);

    meta.appendChild(name); meta.appendChild(size); meta.appendChild(progressWrap);

    const actions = document.createElement('div'); actions.className = 'actions';
    const uploadBtn = document.createElement('button'); uploadBtn.textContent = 'Upload';
    const cancelBtn = document.createElement('button'); cancelBtn.textContent = 'Remove'; cancelBtn.className = 'ghost';
    actions.appendChild(uploadBtn); actions.appendChild(cancelBtn);

    row.appendChild(thumb); row.appendChild(meta); row.appendChild(actions);
    fileList.appendChild(row);

    uploadBtn.addEventListener('click', ()=> startUpload(id, progressBar, uploadBtn));
    cancelBtn.addEventListener('click', ()=> removeFile(id, row));

    // Auto-start small files to show flow
    if (file.size < 50 * 1024) startUpload(id, progressBar, uploadBtn);
  }

  function startUpload(id, progressBarEl, uploadBtn){
    const upload = uploads.get(id);
    if (!upload) return;
    if (upload.timer) return; // already uploading

    uploadBtn.disabled = true; uploadBtn.textContent = 'Uploading...';

    // Simulate upload by incrementing progress every 120ms
    upload.timer = setInterval(()=>{
      upload.progress += Math.random() * 8 + 4; // random bump
      if (upload.progress >= 100) upload.progress = 100;
      progressBarEl.style.width = upload.progress + '%';

      if (upload.progress >= 100){
        clearInterval(upload.timer); upload.timer = null;
        uploadBtn.textContent = 'Done';
        uploadBtn.disabled = true;
        progressBarEl.style.width = '100%';
      }
    }, 120);
  }

  function removeFile(id, rowEl){
    const upload = uploads.get(id);
    if (!upload) return;
    if (upload.timer) clearInterval(upload.timer);
    uploads.delete(id);
    rowEl.remove();
  }

  // Accessibility & keyboard hint
  dropArea.addEventListener('dragover', ()=> dropArea.setAttribute('aria-dropeffect','copy'));
  dropArea.addEventListener('dragleave', ()=> dropArea.removeAttribute('aria-dropeffect'));

  // Expose a small programmatic API for demo/testing
  window.__uploader = {addFile:(f)=> addFile(f), list:()=> Array.from(uploads.values())};