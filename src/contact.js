const loadContact = function() {

    const content = document.getElementById("content");
    content.innerHTML = "";

    const header = document.createElement("h1");
    const email = document.createElement('h3');
    const phone = document.createElement('h3');
    const address = document.createElement('h3');

    email.id = 'email'
    email.classList.add('contact');
    email.innerHTML = 'support@therusticbean.com'

    phone.id = 'phone';
    phone.classList.add('contact');
    phone.innerHTML = '(543) 422-9475'

    address.id = 'address';
    address.classList.add('contact');
    address.innerHTML = '123 False Street, <br>Jacksonville, <br>Florida'
    header.innerHTML = "The Rustic Bean";

    content.append(header);
    content.append(email);
    content.append(phone);
    content.append(address);

}

export { loadContact };