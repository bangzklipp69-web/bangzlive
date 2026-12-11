BANGZLIVE DONATION PAGE
=======================

FILES
- index.html: page structure
- style.css: cream, brown and sky-blue styling
- script.js: amount selector and copy-number interaction
- donate-qr.png: QR code containing the mobile money number and sending instructions

HOSTING
1. Keep all files in the same folder.
2. Upload the contents of this folder to your hosting provider's public web root (often public_html).
3. Open index.html through your domain to test the page.
4. For a QR code that opens the live donation page, generate a second QR using your final hosted URL after publishing.

IMPORTANT PAYMENT LIMITATION
This is a static website. It displays the recipient number 0779199835 and instructions, but it does not initiate, process, or verify mobile money payments. The donor must send money manually using their mobile money menu and verify the recipient name before confirming. Automated checkout requires an approved MTN MoMo/Airtel Money merchant or payment-gateway integration with credentials and a backend.

UPDATE THE NUMBER
Edit RECIPIENT_NUMBER near the top of script.js and update/regenerate donate-qr.png if the number changes.

NETWORK
Confirm whether 0779199835 is MTN MoMo or Airtel Money and update the page wording if you want the network named explicitly.
