function submitform(event) {
  event.preventDefault();

  let inp_name = document.getElementById("name");
  let inp_email = document.getElementById("email");
  let inp_subject = document.getElementById("subject");
  let inp_feedback = document.getElementById("feedback");

  let nameValue = inp_name.value;
  let emailValue = inp_email.value;
  let subjectValue = inp_subject.value;
  let feedbackValue = inp_feedback.value;

  alert(`Thank you for the feedback!`);

  inp_name.value = "";
  inp_email.value = "";
  inp_subject.value = "";
  inp_feedback.value = "";
}
