# 🆔 ID Manager - Local Storage System

[Português] Uma aplicação web para gerenciar identificações de usuários com persistência de dados.
[English] A web application to manage user identifications with data persistence.

---

## Português

### 📋 Sobre o Projeto
Este projeto permite registrar um nome associado a um ID e verificar posteriormente se esse registro existe. A aplicação utiliza o armazenamento local do navegador (**LocalStorage**) para que os dados não sejam perdidos ao recarregar a página.

### 🚀 Funcionalidades
- **Criação de Registro:** Salva um par de Nome e ID no navegador.
- **Validação de Dados:** Verifica se os campos estão preenchidos antes de salvar.
- **Proteção de Duplicidade:** O sistema impede que o mesmo ID seja cadastrado novamente.
- **Consulta de Registro:** Busca no banco de dados local o nome vinculado ao ID informado.

### 🛠 Tecnologias Utilizadas
* **HTML5**
* **CSS3**
* **JavaScript (ES6)**

### 🧠 Conceitos Aplicados
* **Manipulação do DOM:** Captura de valores e alteração dinâmica da página.
* **Persistência com LocalStorage:** Uso de `setItem` e `getItem`.
* **Lógica de Programação:** Condicionais para validação de fluxos.

---

## English

### 📋 About the Project
This project allows registering a name associated with an ID and verifying later if that record exists. The application uses the browser's local storage (**LocalStorage**) so that data is not lost when the page is refreshed.

### 🚀 Features
- **Record Creation:** Saves a Name and ID pair in the browser.
- **Data Validation:** Checks if fields are filled before saving.
- **Duplicity Protection:** The system prevents the same ID from being registered again.
- **Record Inquiry:** Searches the local database for the name linked to the provided ID.

### 🛠 Technologies Used
* **HTML5**
* **CSS3**
* **JavaScript (ES6)**

### 🧠 Applied Concepts
* **DOM Manipulation:** Capturing values and dynamic page updates.
* **Persistence with LocalStorage:** Usage of `setItem` and `getItem` methods.
* **Programming Logic:** Conditionals for flow validation and error prevention.
