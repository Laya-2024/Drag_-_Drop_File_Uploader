const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const fileList = document.getElementById('fileList');
const browseBtn = document.querySelector('.browse-btn');

let files = [];

// Browse button
browseBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  fileInput.click();
});

// File select
fileInput.addEventListener('change', (e) => {
  addFiles(e.target.files);
});

// Prevent default drag behavior on document
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
  document.body.addEventListener(eventName, (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
});

// Drag over
uploadBox.addEventListener('dragenter', (e) => {
  e.preventDefault();
  uploadBox.classList.add('drag');
});

uploadBox.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadBox.classList.add('drag');
});

// Drag leave
uploadBox.addEventListener('dragleave', (e) => {
  e.preventDefault();
  uploadBox.classList.remove('drag');
});

// Drop
uploadBox.addEventListener('drop', (e) => {
  e.preventDefault();
  e.stopPropagation();
  uploadBox.classList.remove('drag');
  
  const droppedFiles = e.dataTransfer.files;
  if (droppedFiles.length > 0) {
    addFiles(droppedFiles);
  }
});

// Add files
function addFiles(newFiles) {
  Array.from(newFiles).forEach(file => {
    files.push(file);
  });
  displayFiles();
}

// Display files
function displayFiles() {
  if (files.length === 0) {
    fileList.innerHTML = '';
    return;
  }
  
  fileList.innerHTML = files.map((file, i) => `
    <div class="file-item">
      <span class="file-icon">📄</span>
      <div class="file-info">
        <div class="file-name">${file.name}</div>
        <div class="file-size">${(file.size / 1024).toFixed(1)} KB</div>
      </div>
      <button class="remove-btn" onclick="removeFile(${i})">✕</button>
    </div>
  `).join('');
}

// Remove file
function removeFile(index) {
  files.splice(index, 1);
  displayFiles();
}