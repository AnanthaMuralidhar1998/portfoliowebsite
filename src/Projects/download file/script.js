function downloadFile(){
    var file = document.createElement("a");
    file.href = "HTML Notes 1 .pptx";
    file.download = "HTML Notes"
    document.body.appendChild(file);
    file.click();
} 