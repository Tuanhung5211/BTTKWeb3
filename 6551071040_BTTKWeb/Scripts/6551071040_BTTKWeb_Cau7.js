function login(e) {
  e.preventDefault();
  const user = document.getElementById("username").value;
  document.getElementById("result").innerHTML = user;
  return false;
}
