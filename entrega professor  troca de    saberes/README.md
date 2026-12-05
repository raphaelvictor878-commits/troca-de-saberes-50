# Troca de Saberes 50+

O Troca de Saberes 50+ é um projeto de Análise e Desenvolvimento de Sistemas da Faculdade Maurício de Nassau, em Aracaju. A ideia é aproximar pessoas a partir de 50 anos em Sergipe por meio de algo que elas sabem fazer ou querem aprender. Quem procura aulas de bordado, por exemplo, pode encontrar alguém que ensine, escrever uma proposta e acompanhar a resposta.

## Equipe

Victor Raphael do Carmo Lima, Maria Eduarda Silva Oliveira e Luiz Eduardo Santos da Silva — 4º período de Análise e Desenvolvimento de Sistemas.

## Como executar o site no Windows

Para rodar o projeto localmente, é preciso ter Docker Desktop, JDK, Maven e Node.js com npm instalados. Os comandos abaixo usam PowerShell. Comece na pasta que contém o arquivo `docker-compose.yml`.

**1. Inicie o banco de dados.** Abra o Docker Desktop, aguarde a inicialização e execute:

```powershell
docker compose up -d db
docker compose ps db
```

Quando o serviço `db` mostrar `healthy`, o PostgreSQL está pronto.

**2. Inicie a API.** Na mesma janela, execute:

```powershell
cd backend
mvn.cmd spring-boot:run
```

Mantenha a janela aberta. A mensagem `Started TrocaDeSaberesApplication` indica que a API iniciou na porta 8080. O comando pressupõe que o Maven está no PATH do Windows.

**3. Inicie a interface.** Abra uma segunda janela na pasta principal do projeto e execute:

```powershell
cd web
npm.cmd ci
npm.cmd run dev
```

Abra o endereço local indicado pelo terminal, normalmente [http://localhost:5173](http://localhost:5173). Nas próximas execuções, basta repetir `npm.cmd run dev` se as dependências continuarem instaladas.

## Como testar uma troca

1. Em **Criar perfil**, cadastre dois participantes fictícios com 50 anos ou mais.
2. Em **Comunidade → Cadastrar conhecimento**, registre **Bordado** para os dois. No primeiro perfil, marque **Quero aprender**. No segundo, **Quero ensinar**.
3. Volte à comunidade, selecione o primeiro perfil e clique em **Encontrar quem pode me ensinar**. O cartão do segundo participante indica o conhecimento em comum. Essa comparação funciona mesmo sem configurar a IA.
4. No cartão do segundo participante, clique em **Propor troca**, escreva uma mensagem e envie.
5. Em **Minhas trocas**, selecione o segundo perfil. Abra **Recebidas** e aceite ou recuse a proposta. Volte ao primeiro perfil e abra **Enviadas** para conferir o resultado.

O seletor de perfis permite demonstrar os dois lados da troca no mesmo navegador. Nesta versão acadêmica, qualquer participante da demonstração pode alternar entre os perfis cadastrados.

## Planos e carrinho

A página **Planos** apresenta o Apoiador (R$ 14,90 por mês) e a modalidade inicial do Parceiro (R$ 149,90 por mês). Ao escolher um deles, o visitante pode revisar o valor, trocar ou remover o plano e cadastrar um perfil sem perder a seleção.

Ao finalizar, o sistema grava um pedido de demonstração no PostgreSQL e exibe o número para conferência. A operação não gera cobrança nem renovação automática. O plano anual e a modalidade Colaborador ainda têm condições em definição.

## Organização do projeto

| Pasta | Conteúdo |
| --- | --- |
| `backend/` | API em Java com Spring Boot. Cuida dos perfis, conhecimentos, trocas, recomendações e pedidos. |
| `web/` | Site em React com Vite. |
| `mobile/` | Aplicativo móvel em React Native com Expo. |
| `docs/` | Relatório de desenvolvimento e documentação da entrega. |
| `scripts/` | Scripts de verificação da API. |

## Como encerrar

Pressione **Ctrl + C** nas janelas da web e da API. Depois, na pasta que contém o arquivo `docker-compose.yml`, execute `docker compose stop db`. Os dados ficam disponíveis para a próxima execução.
