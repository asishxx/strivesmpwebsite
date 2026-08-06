function login()
{


let user =
document.getElementById(
"username"
).value;



let pass =
document.getElementById(
"password"
).value;



if(
user === "admin" &&
pass === "strivesmp"
)
{

window.location =
"dashboard.html";

}


else
{

document.getElementById(
"error"
).innerHTML =
"❌ Invalid Login";

}


}