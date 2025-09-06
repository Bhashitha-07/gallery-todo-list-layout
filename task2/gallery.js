const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");

// Add new image
function addImage() {
  let url = document.getElementById("imageUrl").value.trim();

  if (url === "") {
    alert("Please enter an image URL!");
    return;
  }

  // Create new image box
  let imgBox = document.createElement("div");
  imgBox.classList.add("img-box");

  let img = document.createElement("img");
  img.src = url;
  img.alt = "New Image";

  let removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.classList.add("remove-btn");
  removeBtn.addEventListener("click", function() {
    imgBox.remove();
  });

  // Lightbox event
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });

  imgBox.appendChild(img);
  imgBox.appendChild(removeBtn);
  gallery.appendChild(imgBox);

  document.getElementById("imageUrl").value = "";
}

// Remove existing images
document.querySelectorAll(".remove-btn").forEach(btn => {
  btn.addEventListener("click", function() {
    this.parentElement.remove();
  });
});

// Lightbox close
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Close when clicking outside image
lightbox.addEventListener("click", (e) => {
  if (e.target !== lightboxImg) {
    lightbox.style.display = "none";
  }
});
