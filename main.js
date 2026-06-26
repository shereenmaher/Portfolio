/*dark/light mode*/
function myFunction() {
   var element = document.body;
   element.classList.toggle("dark-mode");
}

/*navigte to about section */
var aboutLink = document.getElementById("about-link");
var aboutSection = document.getElementById("navigate-about");

aboutLink.addEventListener("click", function () {
    aboutSection.scrollIntoView({
        behavior: "smooth"
    });
});
/*navigte to skills section */

var skillsLink = document.getElementById("skills-link");
var skillsSection = document.getElementById("navigate-skills");

skillsLink.addEventListener("click", function () {
    skillsSection.scrollIntoView({
        behavior: "smooth"
    });
});
/*navigte to projects section */

var projectsLink = document.getElementById("projects-link");
var projectsSection = document.getElementById("navigate-projects");

projectsLink.addEventListener("click", function () {
    projectsSection.scrollIntoView({
        behavior: "smooth"
    });
});
/*navigte to contact section */

var contactLink = document.getElementById("contact-link");
var contactSection = document.getElementById("navigate-contact");

contactLink.addEventListener("click", function () {
    contactSection.scrollIntoView({
        behavior: "smooth"
    });
});
/*navigte to message section */

var messageLink = document.getElementById("message-link");
var messageSection = document.getElementById("navigate-message");

messageLink.addEventListener("click", function () {
    messageSection.scrollIntoView({
        behavior: "smooth"
    });
});
/*alert send message button */
$(document).ready(function(){
  $(".send").click(function(){
    alert("Thank you for reaching out. We will get back to you as soon as possible");
  });
});


