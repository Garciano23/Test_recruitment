# test/features/auth.feature
Funcionalidade: Autenticação de Usuário
  Como um usuário do sistema
  Eu quero poder me autenticar
  Para acessar recursos protegidos

  Cenario: Registrar um novo usuário com sucesso
    Dado que eu tenho um novo usuário
    Quando eu faço uma requisição POST para "/auth/register" com os dados do usuário
    Então o status da resposta deve ser 201
    E a resposta deve conter um token de acesso

  Cenario: Tentar registrar um usuário com email já existente
    Dado que já existe um usuário cadastrado
    Quando eu tento me registrar com o mesmo email
    Então o status da resposta deve ser 400
    E a mensagem de erro deve indicar que o email já está em uso

  Cenario: Fazer login com credenciais válidas
    Dado que tenho um usuário cadastrado
    Quando eu faço login com credenciais válidas
    Então o status da resposta deve ser 200
    E a resposta deve conter um token de acesso

  Cenario: Tentar fazer login com credenciais inválidas
    Dado que tenho um usuário cadastrado
    Quando eu faço login com credenciais inválidas
    Então o status da resposta deve ser 401
    E a mensagem de erro deve indicar credenciais inválidas

  Cenario: Acessar recurso protegido sem token
    Quando eu tento acessar um recurso protegido sem token
    Então o status da resposta deve ser 401
    E a mensagem de erro deve indicar que o token é necessário

  Cenario: Acessar recurso protegido com token válido
    Dado que estou autenticado
    Quando eu acesso um recurso protegido
    Então o status da resposta deve ser 200
    E a resposta deve conter os dados do perfil do usuário
