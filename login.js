function login(){

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    const message =
    document.getElementById("message");

    // LẤY DỮ LIỆU ĐÃ LƯU

    const savedUser =
    localStorage.getItem("username");

    const savedPass =
    localStorage.getItem("password");

    // KIỂM TRA

    if(username === savedUser &&
       password === savedPass){

        message.style.color = "green";

        message.innerHTML =
        "Đăng nhập thành công";

        // LƯU TRẠNG THÁI LOGIN

        localStorage.setItem("isLogin", "true");

        // CHUYỂN TRANG

        setTimeout(() => {

            window.location.href = "index.html";

        }, 1500);
    }
    else{

        message.style.color = "red";

        message.innerHTML =
        "Sai tài khoản hoặc mật khẩu";
    }
}