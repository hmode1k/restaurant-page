const loadHome = function() {

    const content = document.getElementById("content");
    content.innerHTML = "";


    const header = document.createElement("h1");
    const textNode1 = document.createElement("p");
    const textNode2 = document.createElement("p");
    const textNode3 = document.createElement("p");
    const textNode4 = document.createElement("p");

    header.innerHTML = "The Rustic Bean";
    textNode1.innerHTML = `Nestled in the heart of the city, The Rustic Bean was born from a simple dream shared by two childhood friends - a passion for quality coffee and a longing for authentic human connection. What started as a humble cart in 2012 has blossomed into the warm, aromatic sanctuary you see today.`;
    textNode2.innerHTML = `We source our beans directly from sustainable farms in the misty highlands of Colombia and Ethiopia, then roast them in small batches to ensure each cup tells a story. Our baristas aren't just coffee makers; they're storytellers, artists, and your daily dose of sunshine.`;
    textNode3.innerHTML = `But we're more than just coffee. Our pastries are baked fresh each morning by Maria, our Italian grandmother-in-residence who swears her secret is "a pinch of love in every batch." The mismatched furniture? Each piece has been rescued and restored, carrying histories as rich as our dark roast.`;
    textNode4.innerHTML = `At The Rustic Bean, we believe every great conversation begins with great coffee. So pull up a chair, stay awhile, and become part of our story.`;

    content.append(header);
    content.append(textNode1);
    content.append(textNode2);
    content.append(textNode3);
    content.append(textNode4);
};

export { loadHome };