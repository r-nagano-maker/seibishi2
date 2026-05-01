function login() {

  const password =
    document.getElementById("password").value;

  // 好きなパスワードに変更できます
  const correctPassword = "S2M_2025_GAS";

  if (password === correctPassword) {

    localStorage.setItem(
      "authenticated",
      "true"
    );

    window.location.href = "index.html";

  } else {

    document.getElementById(
      "error-message"
    ).innerText =
      "パスワードが違います";

  }
}