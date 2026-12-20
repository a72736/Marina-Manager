# Marina Manager

Aplicação de consola em Python para gestão de marinas, com site promocional estático em Docusaurus.

## Site

O site apresenta a aplicação, as funcionalidades, uma demonstração ilustrativa do terminal e um manual de operação. Requer Node.js 24 (a versão usada no CI) e npm.

```bash
npm ci
npm run start
```

Para compilar e visualizar o resultado:

```bash
npm run build
npm run serve
```

Abra o endereço apresentado pelo servidor, com a base `/Marina-Manager/`. O conteúdo estático é criado em `build/`.

## Publicação no GitHub Pages

O projeto está configurado para o repositório `a72736/Marina-Manager` e para o endereço previsto https://a72736.github.io/Marina-Manager/.

1. Copie os ficheiros do ZIP para a raiz do clone existente, preservando a pasta `.git` desse clone. Confirme as alterações com `git status`.
2. Crie uma branch de trabalho, faça commit e abra um pull request para `main` (ou integre primeiro em `desenvolvimento`).
3. Em **Settings → Pages → Build and deployment → Source**, selecione **GitHub Actions**.
4. Após integrar em `main`, o workflow **Publicar no GitHub Pages** compila e publica automaticamente. Também pode executá-lo manualmente na aba **Actions**, selecionando `main`.
5. Verifique a execução na aba Actions e abra o URL indicado em Pages.

Os pushes em `desenvolvimento` e os pull requests para ambas as branches executam apenas a compilação, sem publicar. A publicação requer permissão para alterar o repositório e as definições de Pages.

Se utilizar outro utilizador/repositório, atualize `url`, `baseUrl`, `organizationName`, `projectName` e as ligações GitHub em `docusaurus.config.js`, `src/pages/index.js` e `docs/Manual/manual.md`.

## Aplicação Python

O código original e os testes foram preservados. Consulte `reports/MANUAL_CLI.md`. A execução da CLI tem dependências/importações por resolver no projeto original, incluindo o módulo `storage`; não foi alterada por este trabalho de website.

Os tutoriais originais do Docusaurus continuam disponíveis na documentação. Os ficheiros do blogue de exemplo continuam no repositório mas a publicação do blogue está desativada.