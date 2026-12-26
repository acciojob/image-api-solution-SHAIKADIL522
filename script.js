//your code here

const processImage = async () => {

    const file = document.getElementById("imageInput").files[0];

    const originalImage = document.getElementById("originalImage");
    const processedImage = document.getElementById("processedImage");
    const message = document.getElementById("message");

    // Check image selection
    if (!file) {
        message.textContent = "Please select an image first!";
        return;
    }

    // Check file type
    if (!file.type.startsWith("image/")) {
        message.textContent = "Please select a valid image!";
        return;
    }

    // Display original image
    originalImage.src = URL.createObjectURL(file);

    const url = "https://api.imagga.com/v2/colors";

    const formData = new FormData();

    formData.append("image", file);

    message.textContent = "Processing image...";
    processedImage.innerHTML = "";

    try {

        const response = await fetch(url, {
            method: "POST",

            headers: {
                "Authorization": "Basic " + btoa("api_key:api_secret")
            },

            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.status?.text || "Image processing failed"
            );
        }

        // Get extracted colors
        const colors = data.result.colors.overall_colors;

        // Display color information
        colors.forEach(color => {

            const colorItem = document.createElement("div");

            colorItem.className = "color-item";

            const colorBox = document.createElement("div");

            colorBox.className = "color-box";
            colorBox.style.backgroundColor = color.html_code;

            const details = document.createElement("p");

            details.textContent =
                `${color.closest_palette_color} - ${color.html_code} - ${Number(color.percent).toFixed(2)}%`;

            colorItem.appendChild(colorBox);
            colorItem.appendChild(details);

            processedImage.appendChild(colorItem);

        });

        message.textContent = "Image processed successfully!";

    } catch (error) {

        console.error(error);

        message.textContent = error.message;

    }
};
