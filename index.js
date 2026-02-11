function Cong(){
    let a = parseInt(document.getElementById('num1').value);
    let b = parseInt(document.getElementById('num2').value);
    let c = a + b;
    document.getElementById('ketQua').innerHTML = "Kết quả : " + c;
}

function Tru(){
    let a = document.getElementById('num1').value;
    let b = document.getElementById('num2').value;
    let c = a - b;
    document.getElementById('ketQua').innerHTML = "Kết quả : " + c;
}

function Nhan(){
    let a = document.getElementById('num1').value;
    let b = document.getElementById('num2').value;
    let c = a * b;
    document.getElementById('ketQua').innerHTML = "Kết quả : " + c;
}

function Chia(){
    let a = document.getElementById('num1').value;
    let b = document.getElementById('num2').value;
    let c = a / b;
    document.getElementById('ketQua').innerHTML = "Kết quả : " + c;
}