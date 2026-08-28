console.log('login')
function montarHTML(){
    const body = document.querySelector("body")
    body.insertAdjacentHTML("afterbegin", `
        <main>
         <form>
            <h1>Login</h1>
            <div>
                <label for="email">E-mail</label>
                <input id="email" type="email">
            </div>
            <div>
                <label for="senha">Senha</label>
                <input id="senha" type="password">
            </div>
            <button type="submit">entrar</button>
         </form>
          <a href="../cadastro">Fazer cadastro</a>
        </main>
        `)
}
montarHTML()

function compararCadastro(){
    const form = document.querySelector("form")
    form.addEventListener("submit",(e)=>{
        e.preventDefault()
        const inputEmail = document.querySelector("#email")
        const inputSenha = document.querySelector("#senha")
     const user = {
                email:inputEmail.value,
                senha:inputSenha.value
        }
        const userCadastro = JSON.parse(localStorage.getItem("user"))
        console.log(userCadastro,'user cadastro')
        if(user.email == userCadastro.email && user.senha == userCadastro.senha){
              setTimeout(() =>{
            window.location.href = '/'
        }, 3000);
        console.log('sim')
        }else{
            console.log('erro')
        }
    })

}
compararCadastro()