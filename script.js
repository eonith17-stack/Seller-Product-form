document.addEventListener("DOMContentLoaded", function() {
    // alert("JS Loaded");

    // Initialize EmailJS
    emailjs.init("fcWvYUKRwAn9Qt6HA");

    const form = document.getElementById("seller-form");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const fileInput = document.getElementById("product_img");
        const file = fileInput.files[0];

        if (!file) {
            alert("Please upload product image");
            return;
        }

        // Upload file to Cloudinary
        const cloudData = new FormData();
        cloudData.append("file", file);
        cloudData.append("upload_preset", "Eonith product img");

        let fileURL = "";

        try {
            const cloudRes = await fetch(
                "https://api.cloudinary.com/v1_1/diqfsmilg/auto/upload",
                { method: "POST", body: cloudData }
            );
            const cloudResult = await cloudRes.json();
            fileURL = cloudResult.secure_url;
        } catch (err) {
            alert("File upload failed");
            console.error(err);
            return;
        }

        // Collect form data
        const formData = new FormData(this);

        const templateParams = {
            seller_first_name: formData.get("seller_first_name"),
            seller_last_name: formData.get("seller_last_name"),
            shop_name: formData.get("shop_name"),
            email: formData.get("email"),
            shop_address: formData.get("shop_address"),
            state: formData.get("state"),
            city: formData.get("city"),
            pin_code: formData.get("code"),
            shop_phone: formData.get("shop_phn"),
            seller_phone: formData.get("seller_phn"),
            product_name: formData.get("product_name"),
            product_price: formData.get("product_price"),
            product_details: formData.get("product_details"),
            quantity: formData.get("quantity"),
            warranty: formData.get("warranty"),
            product_img: fileURL
        };

        // Send email
        emailjs.send("service_54v7qph", "template_x8s7tg8", templateParams)
            .then(() => {
                window.location.href = "success.html";
            })
            .catch((error) => {
                alert("Email sending failed");
                console.error(error);
            });
    });
});
