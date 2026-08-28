console.log('cadastro')

function montarHTML(){
    const body = document.querySelector("body")
    body.insertAdjacentHTML("beforeend", `
        <main>
    <form>
            <h1>Cadastro</h1>
            <div>
                <label for="email">E-mail</label>
                <input id="email" type="email">
            </div>
            <div>
                <label for="senha">Senha</label>
                <input id="senha" type="password">
            </div>
            <button type="submit">Cadastrar o EMAIL</button>
        </form>
        
   </main>`)
}
montarHTML()

function fazerCadastro(){
      const form = document.querySelector("form")
      console.log(form, 'form?')
    form.addEventListener("submit", (event) => {
        event.preventDefault()
        const inputEmail = document.querySelector("#email")
        const inputSenha = document.querySelector("#senha")
        console.log(inputEmail.value, inputSenha.value)
        const user = {
            email:inputEmail.value,
            senha:inputSenha.value
        }
        localStorage.setItem("user",JSON.stringify(user))
        location.href = "/login"
    }
)}
fazerCadastro()
