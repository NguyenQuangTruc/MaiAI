
function Submit(event) {
    const input = document.getElementById("input").value;

    if (input.includes("anh nghĩ sao")) {
        document.getElementById("output").innerText = "Tôi nghĩ là trưa nay tôi sẽ ăn cơn với cá!" 

    } else {
        document.getElementById("output").innerText = "khó quá bỏ qua" 
        
    }
}