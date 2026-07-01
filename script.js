const products = [
  {
    name: "Laptop",
    price: "₹50,000",
    image: "images/laptop.jpg"
  },
  {
    name: "Phone",
    price: "₹20,000",
    image: "images/phone.jpg"
  }
];
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    document.getElementById(pageId).style.display = "block";
}