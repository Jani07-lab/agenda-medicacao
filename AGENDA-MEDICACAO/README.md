# Agenda de medicação

App web para organizar horários e doses de medicamentos. A ideia nasceu da minha rotina como técnica de enfermagem, em que administrar cada medicação no horário e na dose certos é essencial.

**🔗 Demo:** https://jani07-lab.github.io/agenda-medicacao/

## Funcionalidades

- Cadastro de medicamentos com nome, dose e horário
- Lista ordenada por horário, com a **próxima dose** em destaque
- Doses **atrasadas** marcadas em vermelho
- Marcar e desmarcar doses dadas, com barra de progresso do dia
- Busca por nome
- Botão "Novo dia", que desmarca todas as doses
- Dados salvos no navegador com `localStorage`, sem precisar de cadastro

## Tecnologias

HTML, CSS e JavaScript puro, sem bibliotecas.

## Como rodar

Abra o arquivo `index.html` no navegador. Não precisa instalar nada.

## Próximos passos

- Notificações no horário de cada dose (Notifications API)
- Vários pacientes, com um back-end em Java e banco SQL
- Histórico de doses por dia

> Projeto de estudo. Não substitui a orientação de profissionais de saúde.

---

### English

Web app to organize medication times and doses, inspired by my work as a nursing technician. It highlights the next dose, flags late ones, tracks daily progress and supports search. Built with plain HTML, CSS and JavaScript. Data is stored in `localStorage`.

Feito por **Janielly Benicio**.
