function toggleMenu() {
      const navLinks = document.getElementById('navLinks');
      navLinks.classList.toggle('show');
    }

    function sendMessage(event) {
      event.preventDefault();
      const name = document.getElementById('name').value;
      alert(`Thank you, ${name}! Your message has been sent.`);
      event.target.reset();
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('show');
      });
    });
    var typed = new Typed(".text",{
        strings: ["am Frontend Developer", "Love Coding"],
        typeSpeed:200,
        backSpeed:70,
        backDelay:1000,
        loop:true
    })