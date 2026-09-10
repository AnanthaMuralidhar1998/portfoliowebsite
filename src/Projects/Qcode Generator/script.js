function qrgenerate(){
    var qrdata = document.getElementById("qrdata").value;

    if(qrdata == ""){
        alert("enter the data inside the input box to generate the qrcode");
    }else{
        qrimg.src=" https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrdata;
        document.getElementById("qrimg").style.display = "block";
        document.getElementById("qrdata").value = "";
    }
}
