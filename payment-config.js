/* Xenoi Biotech payment links. Paste Razorpay Payment Page links between the quotes. Keep the quotes.
   url = the page the "Pay and register" button opens for visitors in India. Empty = the button is disabled and the page shows a contact message.
   Workshop only: url = the page that charges the DISCOUNTED price (payText); urlNormal = the page that charges the NORMAL price (payTextNormal). The site picks one by date.
   payText = the amount of that page, shown on the button. For research it is the one-time registration fee.
   param = the Payment Page field that is pre-filled with the programme name.
   intlUrl / intlParam / intlFeeText = optional link and fee text for visitors outside India. Empty = they see a contact message. */
window.XB_PAY = {
  programmes: {
    workshop:   { payText: "₹4,100", payTextNormal: "₹5,999", url: "https://pages.razorpay.com/xenoi", urlNormal: "https://pages.razorpay.com/pl_U4QgQ6vQVhkEs3/view", param: "workshop_name", intlUrl: "", intlParam: "", intlFeeText: "" },
    foundation: { payText: "₹2,300", url: "https://pages.razorpay.com/pl_U7TOGw1teog9kT/view", param: "programme_name", intlUrl: "", intlParam: "", intlFeeText: "" },
    applied:    { payText: "₹2,300", url: "https://pages.razorpay.com/pl_U7TOGw1teog9kT/view", param: "programme_name", intlUrl: "", intlParam: "", intlFeeText: "" },
    capstone:   { payText: "₹3,200", url: "https://pages.razorpay.com/pl_U7TZheBUrvlyYW/view", param: "programme_name", intlUrl: "", intlParam: "", intlFeeText: "" },
    research:   { payText: "₹1,000", url: "https://pages.razorpay.com/pl_U7TJN4WSGCcHBM/view", param: "programme_name", intlUrl: "", intlParam: "", intlFeeText: "" }
  }
};
