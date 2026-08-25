const downloadButtons = document.querySelectorAll(".button--download[download]");

downloadButtons.forEach((button) => {
  button.addEventListener("click", async (event) => {
    event.preventDefault();

    const originalLabel = button.innerHTML;
    const fileUrl = button.href;
    const fileName = button.getAttribute("download") || fileUrl.split("/").pop();

    button.setAttribute("aria-busy", "true");
    button.textContent = "Preparing download…";

    try {
      const response = await fetch(fileUrl);

      if (!response.ok) {
        throw new Error(`Download failed: ${response.status}`);
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const temporaryLink = document.createElement("a");

      temporaryLink.href = blobUrl;
      temporaryLink.download = fileName;
      document.body.appendChild(temporaryLink);
      temporaryLink.click();
      temporaryLink.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (error) {
      // Keep the normal link as a fallback when fetch is unavailable (for example, file:// previews).
      window.location.href = fileUrl;
    } finally {
      button.innerHTML = originalLabel;
      button.removeAttribute("aria-busy");
    }
  });
});
