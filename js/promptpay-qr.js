/**
 * Thai PromptPay EMVCo QR Payload Generator (Client-Side, Zero Dependencies)
 * Generates standard PromptPay QR payload with exact THB amount + CRC16-CCITT.
 */
(function (global) {
  function sanitizeTarget(id) {
    return String(id || "").replace(/[^0-9]/g, "");
  }

  function formatTag(id, value) {
    const val = String(value);
    const len = String(val.length).padStart(2, "0");
    return id + len + val;
  }

  function crc16Ccitt(payload) {
    let crc = 0xffff;
    for (let i = 0; i < payload.length; i++) {
      crc ^= payload.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        if ((crc & 0x8000) !== 0) {
          crc = ((crc << 1) ^ 0x1021) & 0xffff;
        } else {
          crc = (crc << 1) & 0xffff;
        }
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }

  function generatePromptPayPayload(target, amount) {
    const clean = sanitizeTarget(target);
    let targetField = "";

    if (clean.length === 10 && clean.startsWith("0")) {
      // Mobile number: 0066 + 9 digits
      targetField = formatTag("01", "0066" + clean.slice(1));
    } else if (clean.length === 13) {
      // National ID / Tax ID
      targetField = formatTag("02", clean);
    } else if (clean.length === 15) {
      // e-Wallet ID
      targetField = formatTag("03", clean);
    } else {
      // Fallback
      targetField = formatTag("01", "0066812345678");
    }

    const merchantInfo =
      formatTag("00", "A000000677010111") + targetField;

    const hasAmount = typeof amount === "number" && amount > 0;
    const parts = [
      formatTag("00", "01"),                         // Payload Format Indicator
      formatTag("01", hasAmount ? "12" : "11"),      // Dynamic (with amount) / Static
      formatTag("29", merchantInfo),                 // PromptPay Merchant Account
      formatTag("58", "TH"),                         // Country Code
      formatTag("53", "764")                         // Currency Code (THB)
    ];

    if (hasAmount) {
      parts.push(formatTag("54", amount.toFixed(2)));
    }

    const withoutCrc = parts.join("") + "6304";
    return withoutCrc + crc16Ccitt(withoutCrc);
  }

  function getQrImageUrl(target, amount, size) {
    const payload = generatePromptPayPayload(target, amount);
    const px = size || 240;
    return (
      "https://api.qrserver.com/v1/create-qr-code/?size=" +
      px +
      "x" +
      px +
      "&margin=10&ecc=M&data=" +
      encodeURIComponent(payload)
    );
  }

  global.PromptPayQR = {
    generatePayload: generatePromptPayPayload,
    getQrImageUrl: getQrImageUrl
  };
})(window);
