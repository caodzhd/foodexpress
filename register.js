function register(){

    // LẤY DỮ LIỆU

    const username =
    document.getElementById("username").value;

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    const message =
    document.getElementById("message");

    // KIỂM TRA RỖNG

    if(username === "" ||
       email === "" ||
       password === ""){

        message.style.color = "red";

        message.innerHTML =
        "Vui lòng nhập đầy đủ thông tin";

        return;
    }

    // PASSWORD NGẮN

    if(password.length < 6){

        message.style.color = "red";

        message.innerHTML =
        "Mật khẩu tối thiểu 6 ký tự";

        return;
    }

    // KIỂM TRA USER ĐÃ TỒN TẠI

    const savedUser =
    localStorage.getItem("username");

    if(username === savedUser){

        message.style.color = "red";

        message.innerHTML =
        "Tài khoản đã tồn tại";

        return;
    }

    // LƯU DỮ LIỆU

    localStorage.setItem("username", username);

    localStorage.setItem("email", email);

    localStorage.setItem("password", password);

    message.style.color = "green";

    message.innerHTML =
    "Đăng ký thành công";

    // CHUYỂN TRANG

    setTimeout(() => {

        window.location.href = "login.html";

    }, 1500);
}