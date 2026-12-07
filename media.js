/*
    media.js - used on the Media page
    CS 111 Final Project - Bennett Price

    Builds the photo gallery from an array, lets the user pick which
    job's photos to show, and opens a photo full-size when it is clicked.
*/

// Every photo on the Media page (job = which job page it belongs to)
const photos = [
    { job: "job1", src: "images/job1/photo1.jpg", alt: "1st Gen March 05 event flyer" },
    { job: "job1", src: "images/job1/photo2.jpg", alt: "1st Gen March 05 record flyer" },
    { job: "job1", src: "images/job1/photo3.jpg", alt: "1st Gen at The Cellar event flyer" },
    { job: "job1", src: "images/job1/photo4.jpg", alt: "1st Gen Rave event flyer" },

    { job: "job2", src: "images/job2/photo1.jpg", alt: "Lakeshore Festival lineup poster" },
    { job: "job2", src: "images/job2/photo2.jpg", alt: "DJ performing for the crowd at Lakeshore Festival" },
    { job: "job2", src: "images/job2/photo3.jpg", alt: "Backstage in front of the main stage screens" },
    { job: "job2", src: "images/job2/photo4.jpg", alt: "DJ performing at sunset at Lakeshore Festival" },

    { job: "job3", src: "images/job3/photo1.jpg", alt: "Sidepiece event poster" },
    { job: "job3", src: "images/job3/photo2.jpg", alt: "Odd Mob event poster" },
    { job: "job3", src: "images/job3/photo3.jpg", alt: "Up and Up poster featuring Omnom" },
    { job: "job3", src: "images/job3/photo4.jpg", alt: "Up and Up poster featuring Shipwrek" },

    { job: "job4", src: "images/job4/photo1.jpg", alt: "Luke Alexander event poster" },
    { job: "job4", src: "images/job4/photo2.jpg", alt: "Yung Bae event poster" },
    { job: "job4", src: "images/job4/photo3.jpg", alt: "Price Management record logo" },
    { job: "job4", src: "images/job4/photo4.jpg", alt: "DJ Pauly D tour poster" }
];

// Get the parts of the page we need
const gallery = document.getElementById("mediaGallery");
const jobSelect = document.getElementById("jobSelect");
const photoViewer = document.getElementById("photoViewer");
const viewerImg = document.getElementById("viewerImg");

// Returns an array of the photos for the chosen job
// ("all" returns every photo)
function getPhotosForJob(job) {
    if (job === "all") {
        return photos;
    } else {
        return photos.filter(function(photo) {
            return photo.job === job;
        });
    }
}

// Clears the gallery, then adds an image for each photo
// from the job picked in the dropdown
function showPhotos() {
    const chosenPhotos = getPhotosForJob(jobSelect.value);
    gallery.innerHTML = "";

    for (let i = 0; i < chosenPhotos.length; i++) {
        const img = document.createElement("img");
        img.src = chosenPhotos[i].src;
        img.alt = chosenPhotos[i].alt;

        // Clicking this image opens it full-size
        img.addEventListener("click", function() {
            openViewer(img);
        });

        gallery.appendChild(img);
    }
}

// Shows the clicked photo full-size and hides the gallery
function openViewer(clickedImg) {
    viewerImg.src = clickedImg.src;
    viewerImg.alt = clickedImg.alt;
    photoViewer.classList.add("show");
    gallery.classList.add("hide");
}

// Hides the full-size photo and brings the gallery back
function closeViewer() {
    photoViewer.classList.remove("show");
    gallery.classList.remove("hide");
}

// Clicking the full-size photo closes it
photoViewer.addEventListener("click", closeViewer);

// Show every photo when the page first loads
showPhotos();
