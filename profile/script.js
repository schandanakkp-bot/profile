const photoUpload = document.getElementById('photoUpload');
    const profilePreview = document.getElementById('profilePreview');

    photoUpload.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                profilePreview.setAttribute('src', e.target.result);
                // In a real application, you'd send 'file' to your server here for permanent storage.
                // console.log("File selected:", file.name, file.type, file.size);
            }
            reader.readAsDataURL(file);
        }
    });