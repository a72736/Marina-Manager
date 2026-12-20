---
title: Manual de operação
description: Guia de utilização do Marina Manager CLI.
---

# Manual de operação

O Marina Manager é uma aplicação de consola desenvolvida em Python para apoiar operadores de cais e capitanias na gestão de embarcações, postos de amarração, estadias e relatórios.

## Começar

Obtenha os ficheiros no [repositório GitHub](https://github.com/a72736/Marina-Manager) e instale o Python 3. O comando de arranque indicado no manual original é:

```bash
python3 main.py
```

:::note
O projeto fornecido contém referências a módulos que não estão presentes na estrutura de importação esperada por `main.py` (por exemplo, `storage`). É necessário resolver essas dependências no código Python para executar a aplicação. O website é independente e estático.
:::

## Menu principal

| Opção | Função |
| --- | --- |
| 1 | Gestão de embarcações: registar, listar, pesquisar, atualizar e remover. |
| 2 | Gestão de pontões e vagas: criar, consultar estados, filtrar e gerir manutenção. |
| 3 | Controlo de estadias: check-in com atribuição de posto compatível e check-out com cálculo do valor. |
| 4 | Relatórios: ocupação, resumo financeiro e alertas de estadias prolongadas. |
| 5 | Guardar dados em disco. |
| 6 | Criar cópia de segurança, quando o módulo está disponível. |
| 0 | Gravar e sair. |

## Boas práticas

- Confirme que não existe uma embarcação atracada antes de colocar um posto em manutenção.
- Utilize a opção **0 — Gravar e sair** para encerrar o programa.
- Crie cópias de segurança dos registos regularmente.

O [manual original](https://github.com/a72736/Marina-Manager/blob/desenvolvimento/reports/MANUAL_CLI.md) permanece no projeto.

{
  "label": "Manual de operação",
  "position": 2,
  "link": {
    "type": "doc",
    "id": "Manual/manual"
  }
}
