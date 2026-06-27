const clock = document.getElementById("clock");

function updateClock(){

    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString();

}

updateClock();

setInterval(updateClock,1000);



const github = document.getElementById("github");

fetch("https://api.github.com/users/Anjalikasar14")

.then(response=>response.json())

.then(data=>{

github.innerHTML=`

<h2>🐙 GitHub Profile</h2>

<p>⭐ Public Repositories : ${data.public_repos}</p>

<p>👥 Followers : ${data.followers}</p>

<p>📦 Following : ${data.following}</p>

<p>📍 Location : ${data.location ?? "Not Set"}</p>

<p>❤️ Bio : ${data.bio ?? "No bio available"}</p>

`;

})

.catch(()=>{

github.innerHTML="<h2>Unable to load GitHub data.</h2>";

});