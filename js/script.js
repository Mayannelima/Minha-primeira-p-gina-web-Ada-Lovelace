document.getElementById("BotaoEnviar").addEventListener("click", ValidaFormulario)

function ValidaFormulario (){
    if(document.getElementById("nome").value != "" && document.getElementById("email").value != "" && 
    document.getElementById("telefone").value != ""){
        alert("Email cadastrado com sucesso! Verifique sua caixa de email.")
    }else{
        alert("Por favor, preencha os campos NOME, EMAIL e TELEFONE para continuar!")
    }
}
