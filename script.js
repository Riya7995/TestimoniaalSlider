const testimonials = [
  {
    photoUrl:
      "https://plus.unsplash.com/premium_photo-1688350808212-4e6908a03925?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: " I love apple! This is an amazing service and it has saved me and my small business so much time. I plan to use it for a long time to come.",
    name: "Chetna G",
  },
  {
    photoUrl:
      "https://plus.unsplash.com/premium_photo-1688350839154-1a131bccd78a?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: " I would recommend apple for anyone trying to get the word out about their business. It has saved me so much time!",
    name: "Roshni G",
  },
  {
    photoUrl:
      "https://plus.unsplash.com/premium_photo-1731966051268-b891d5438fd0?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "I have been using apple for over a year now and I love it! I can't imagine life without it. It's so easy to use, and the customer service is great.",
    name: "Ragini G",
  },
  {
    photoUrl:
      "https://plus.unsplash.com/premium_photo-1770451223374-dec2e81ff7b7?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "If you are a business owner, and you don't have apple in your toolkit just yet, I highly recommend that you check it out.",
    name: "Rashmi G",
  },
];
const imgE1 = document.querySelector("img");
const textE1 = document.querySelector(".text");
const usernameE1 = document.querySelector(".username");

let idx = 0;

updateTestimonial();

function updateTestimonial() {
  const { name, photoUrl, text } = testimonials[idx];

  imgE1.src = photoUrl;
  usernameE1.innerText = name;
  textE1.innerHTML = text;
  
  idx++;
  if (idx === testimonials.length) {
    idx = 0;
  }
  setTimeout(() => {
    updateTestimonial();
  }, 4000);
}
