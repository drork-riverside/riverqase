<p align="center">
  <a href="https://www.riverqase.dev/en">
    <img width="20%" src="./frontend/public/favicon/icon-192.png" alt="RiverQase" />
    <h1 align="center">RiverQase</h1>
  </a>
</p>
</br>
<p align="center">
  <a href="https://github.com/nickhq/riverqase/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/nickhq/riverqase" alt="License">
  </a>
  <a href="https://github.com/nickhq/riverqase/releases">
    <img src="https://img.shields.io/github/v/release/nickhq/riverqase" alt="Release">
  </a>
</p>

RiverQase is an open source test case management system. The application is free and designed for self-hosted use. It can be used in environments with strict security requirements. For more information, please visit the demo site and docs.

[Demo](https://www.riverqase.dev)

[Docs](https://riverqase.dev/docs)

## Getting Started

```bash
git clone https://github.com/nickhq/riverqase.git
```

and start containers with the following command.

```bash
cd riverqase
docker-compose up --build
```

You can access the app at `http://localhost:8000`

[Looking for a non-Docker way?](https://riverqase.dev/docs/getstarted/from-source)

## Why RiverQase

There are many test case management tools available in the market, which can be categorized into proprietary and open-source solutions.

Proprietary tools often come with modern, user-friendly interfaces but tend to be cloud-based, which may raise security concerns for some organizations. While some of them do offer on-premises options, these tend to be significantly more expensive.

There are also open-source tools, but many feature older user interfaces that involve frequent full page reloads, which can hinder usability.

With these challenges in mind, we set out to develop a modern, user-friendly, open-source test case management tool that anyone can use for free in a secure, self-hosted environment.

## Features

### Project-Based

Manage test cases and test runs on a project-by-project basis. Our dashboard provides an at-a-glance view of the types of test cases and their progress for each project. This allows you to monitor project status in real-time and manage efficiently.

![Project-Based](./frontend/public/top/light/project.png)

<hr />

### Test case management

Create folders within projects and define test cases with ease using our modern and intuitive UI. Attaching files enables detailed explanations of test cases, making it easy to share information across the entire team.

![Test Case Management](./frontend/public/top/light/case.png)

<hr />

### Test run management

Defined test cases can be reused multiple times in test runs, enabling efficient test cycles. Additionally, you can visually monitor the status of test runs and projects.

![Test Run Management](./frontend/public/top/light/run.png)

<hr />

### Project member management

Support team development by adding or removing members from projects. You can assign roles and set permissions for each member in detail. We provide three main roles: 'Manager' who manages the entire project, 'Developer' who designs the tests, and 'Reporter' who executes the tests.

![Member Management](./frontend/public/top/light/member.png)

## Supported Languages

RiverQase currently supports the following languages:

- German (de)
- English (en)
- Portuguese (pt-BR)
- Chinese (zh-CN)
- Japanese (ja)

If you would like to add support for another language, feel free to submit a pull request.
