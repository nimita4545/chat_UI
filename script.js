function send(){
  let input = document.getElementById("msg");
  let div = document.createElement("div");

  div.className="msg";
  div.innerText = input.value;

  document.getElementById("messages").appendChild(div);
  input.value="";
}