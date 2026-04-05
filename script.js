// AUTO FILL DARI LOCAL STORAGE
$(document).on("focus", "#name", function () {
  if(localStorage.getItem("name")) $("#name").val(localStorage.getItem("name"));
  if(localStorage.getItem("email")) $("#email").val(localStorage.getItem("email"));
  if(localStorage.getItem("message")) $("#message").val(localStorage.getItem("message"));
});

// FORM SUBMIT VALIDATION
$(document).on("submit", "#contactForm", function (e) {
  e.preventDefault();
  let name = $("#name").val();
  let email = $("#email").val();
  let message = $("#message").val();
  let valid = true;

  if (name === "") {
    $("#nameError").text("Nama wajib diisi");
    valid = false;
  } else $("#nameError").text("");

  if (!email.includes("@")) {
    $("#emailError").text("Email tidak valid");
    valid = false;
  } else $("#emailError").text("");

  if (message.length < 5) {
    $("#messageError").text("Pesan minimal 5 karakter");
    valid = false;
  } else $("#messageError").text("");

  if (valid) {
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("message", message);
    $("#successMsg").fadeIn().delay(2000).fadeOut();
    $("#contactForm")[0].reset(); // Perbaikan: Reset form setelah kirim
  }
});

// GITHUB API INTEGRATION
$(document).on("click", "#loadGithub", function () {
  let username = $("#githubUser").val();
  if (username === "") {
    alert("Masukkan username GitHub!");
    return;
  }

  $("#loading").show();
  $("#githubData").html("");
  $("#repoList").html("");

  $.ajax({
    url: `https://api.github.com/users/${username}`,
    success: function (data) {
      $("#loading").hide();
      $("#githubData").html(`
        <img src="${data.avatar_url}" width="100" style="border-radius:50%;"><br>
        <h3>${data.name || data.login}</h3>
        <p>Repository: ${data.public_repos} | Followers: ${data.followers}</p>
      `);

      $.ajax({
        url: `https://api.github.com/users/${username}/repos?per_page=5`,
        success: function (repos) {
          $("#repoList").append("<h4>Latest Repos:</h4>");
          repos.forEach(repo => {
            $("#repoList").append(`<li>${repo.name}</li>`);
          });
        }
      });
    },
    error: function () {
      $("#loading").hide();
      $("#githubData").html("<p style='color:red;'>User tidak ditemukan</p>");
    }
  });
});