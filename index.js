
let parent=document.querySelector(".main");


async function usersProfile(){

    try{
        const response=await fetch("https://api.github.com/users?per_page=32");

        if(!response.ok){
            throw new Error("data is missing!")
        }
        const data= await response.json();
    
        for(let user of data){
            const mainDiv=document.createElement('div');
            mainDiv.classList.add("user");

            const photo=document.createElement('img');
            photo.src=user.avatar_url;

            const userName=document.createElement('h2');
            userName.textContent=user.login;

            const profile=document.createElement('a');
            profile.href=user.html_url;
            profile.textContent="Visit Profile"

            mainDiv.append(photo,userName,profile);

            parent.append(mainDiv)
        }
    }catch{
        console.log("Error: Something went wrong.");
        
    }
    
}

usersProfile();






