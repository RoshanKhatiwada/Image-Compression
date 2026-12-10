"use strict";
const $ = (id) => document.getElementById(id);
const form = $("compress-form");
const input = $("image-file");
const drop = $("drop-zone");
const slider = $("quality");
const submit = $("submit");
const maxBytes = 20 * 1024 * 1024;
let currentFile = null;
let originalURL = null;
let compressedURL = null;
let busy = false;

function formatSize(bytes) {
  if (bytes < 1000) return `${bytes} B`;
  if (bytes < 1000000) return `${(bytes / 1000).toFixed(1)} KB`;
  return `${(bytes / 1000000).toFixed(2)} MB`;
}
function status(message, error = false) {
  $("status").textContent = message;
  $("status").classList.toggle("error", error);
}
function clearResult() {
  if (compressedURL) URL.revokeObjectURL(compressedURL);
  compressedURL = null;
  $("compressed-image").removeAttribute("src");
  $("compressed-image").hidden = true;
  $("placeholder").hidden = false;
  $("results").hidden = true;
  $("result-quality").hidden = true;
  $("compressed-size").textContent = "—";
  $("download").removeAttribute("href");
}
function resetSelection() {
  if (originalURL) URL.revokeObjectURL(originalURL);
  originalURL = null;
  currentFile = null;
  input.value = "";
  $("original-image").removeAttribute("src");
  $("preview").hidden = true;
  $("selected").hidden = true;
  clearResult();
  submit.disabled = true;
  status("");
}
function selectFile(file) {
  resetSelection();
  if (!file) return;
  if (
    !["image/jpeg", "image/png", "image/gif"].includes(file.type) &&
    !(file.type === "" && /\.(jpe?g|png|gif)$/i.test(file.name))
  ) {
    status("Please choose a JPG, PNG or GIF image.", true);
    return;
  }
  if (file.size === 0 || file.size > maxBytes) {
    status("Choose a non-empty image under the 20 MB application limit.", true);
    return;
  }
  currentFile = file;
  originalURL = URL.createObjectURL(file);
  $("original-image").src = originalURL;
  $("file-name").textContent = file.name;
  $("file-size").textContent = formatSize(file.size);
  $("original-size").textContent = formatSize(file.size);
  $("selected").hidden = false;
  $("preview").hidden = false;
  submit.disabled = false;
}
function setBusy(value) {
  busy = value;
  submit.disabled = value || !currentFile;
  input.disabled = value;
  slider.disabled = value;
  $("remove").disabled = value;
  $("reset").disabled = value;
  submit.textContent = value ? "Compressing…" : "Compress image →";
}
// JavaScript handles file selection and native form validation would otherwise
// reject drag-and-drop files, which are held in currentFile rather than input.files.
form.noValidate = true;
input.addEventListener("change", () => selectFile(input.files[0]));
for (const event of ["dragenter", "dragover"]) {
  drop.addEventListener(event, (e) => {
    e.preventDefault();
    if (!busy) drop.classList.add("dragging");
  });
}
for (const event of ["dragleave", "drop"]) {
  drop.addEventListener(event, (e) => {
    e.preventDefault();
    drop.classList.remove("dragging");
  });
}
drop.addEventListener("drop", (e) => {
  if (!busy) selectFile(e.dataTransfer.files[0]);
});
slider.addEventListener("input", () => {
  $("quality-value").textContent = `${slider.value}%`;
  if (compressedURL) {
    clearResult();
    status("Quality changed. Compress again to update your result.");
  }
});
$("remove").addEventListener("click", resetSelection);
$("reset").addEventListener("click", () => {
  resetSelection();
  slider.value = 70;
  $("quality-value").textContent = "70%";
  drop.scrollIntoView({ behavior: "smooth", block: "center" });
  input.focus({ preventScroll: true });
});
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (busy || !currentFile) return;
  clearResult();
  const file = currentFile;
  const quality = slider.value;
  const data = new FormData();
  data.append("image_file", file, file.name);
  data.append("quality", quality);
  setBusy(true);
  status("Uploading and processing your image…");
  try {
    const response = await fetch("compress.php", {
      method: "POST",
      body: data,
      cache: "no-store",
    });
    const type = response.headers.get("content-type") || "";
    if (!response.ok || !type.toLowerCase().startsWith("image/jpeg")) {
      const detail = type.startsWith("text/plain")
        ? (await response.text()).slice(0, 300)
        : "";
      throw new Error(
        detail ||
          `Compression failed (HTTP ${response.status}). Check PHP and hosting limits.`,
      );
    }
    const blob = await response.blob();
    if (!blob.size) throw new Error("The server returned an empty image.");
    compressedURL = URL.createObjectURL(blob);
    $("compressed-image").src = compressedURL;
    $("compressed-image").hidden = false;
    $("placeholder").hidden = true;
    $("compressed-size").textContent = formatSize(blob.size);
    const saved = file.size - blob.size;
    const reduction = (100 * saved) / file.size;
    $("change-label").textContent =
      saved >= 0 ? "Size reduction" : "Size increase";
    $("saved-label").textContent = saved >= 0 ? "Space saved" : "Extra space";
    $("reduction").textContent = `${Math.abs(reduction).toFixed(1)}%`;
    $("saved").textContent = formatSize(Math.abs(saved));
    const largest = Math.max(file.size, blob.size);
    $("original-bar").style.width = `${(100 * file.size) / largest}%`;
    $("compressed-bar").style.width = `${(100 * blob.size) / largest}%`;
    $("result-note").textContent =
      saved > 0
        ? "Compare the previews before downloading."
        : "The output is not smaller. Try a lower quality setting or keep the original.";
    $("download").href = compressedURL;
    $("download").download =
      (file.name.replace(/\.[^.]+$/, "") || "image") + "-compressed.jpg";
    $("result-quality").textContent = `${quality}% JPEG quality`;
    $("result-quality").hidden = false;
    $("results").hidden = false;
    status("Image processed successfully.");
  } catch (error) {
    status(
      error instanceof Error ? error.message : "Unable to compress the image.",
      true,
    );
  } finally {
    setBusy(false);
  }
});
