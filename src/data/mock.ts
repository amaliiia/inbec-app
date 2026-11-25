import type { AgendaEvent, Assignment, ClassSlot, Material, News, Subject, Weekday } from '../types'

export const student = {
    name: 'Ana Beatriz Lima',
    enrollment: '2024.1.0387',
    course: 'Sistemas de Informação',
    semester: '5º · 2026.2',
    shift: 'Noite',
    email: 'ana.lima@inbec.edu.br',
}

export const news: News[] = [
    { id: 1, title: 'Semana de Tecnologia 2026 abre inscrições para minicursos', category: 'Eventos', date: 'Hoje', summary: 'Palestras, oficinas e hackathon de 24 a 28 de novembro no auditório central.', art: 0 },
    { id: 2, title: 'Biblioteca amplia horário de funcionamento até as 22h', category: 'Avisos', date: 'Ontem', summary: 'A mudança vale para todo o período de provas finais.', art: 1 },
    { id: 3, title: 'Turma de Sistemas de Informação vence maratona de programação', category: 'Curso', date: '12 nov', summary: 'Equipe do 5º semestre ficou em 1º lugar na etapa regional.', art: 2 },
    { id: 4, title: 'Calendário de segunda chamada já está disponível', category: 'Avisos', date: '10 nov', summary: 'Confira datas e salas na aba Agenda.', art: 3 },
]

export const currentSemester = '2026.2'

export const semesters: Record<string, Subject[]> = {
    '2026.2': [
        { id: 1, name: 'Engenharia de Software', teacher: 'Prof. Marcos Teles', workload: 80, absences: 6, grades: [8.5, 7.0, null] },
        { id: 2, name: 'Banco de Dados II', teacher: 'Profa. Helena Duarte', workload: 80, absences: 10, grades: [6.5, 5.5, null] },
        { id: 3, name: 'Desenvolvimento Mobile', teacher: 'Prof. Rafael Nogueira', workload: 60, absences: 2, grades: [9.5, 9.0, null] },
        { id: 4, name: 'Redes de Computadores', teacher: 'Prof. Davi Carvalho', workload: 60, absences: 9, grades: [7.0, 4.5, null] },
        { id: 5, name: 'Gestão de Projetos', teacher: 'Profa. Lívia Barros', workload: 40, absences: 3, grades: [8.0, 8.5, null] },
    ],
    '2026.1': [
        { id: 11, name: 'Estrutura de Dados II', teacher: 'Prof. Nelson Pires', workload: 80, absences: 5, grades: [8.0, 7.5, 8.0] },
        { id: 12, name: 'Engenharia de Requisitos', teacher: 'Profa. Camila Reis', workload: 60, absences: 4, grades: [9.0, 8.5, 9.0] },
        { id: 13, name: 'Sistemas Operacionais', teacher: 'Prof. Davi Carvalho', workload: 80, absences: 14, grades: [5.0, 6.0, 6.5] },
        { id: 14, name: 'Programação Web', teacher: 'Prof. Rafael Nogueira', workload: 60, absences: 1, grades: [9.5, 10, 9.5] },
        { id: 15, name: 'Estatística Aplicada', teacher: 'Profa. Joana Melo', workload: 40, absences: 7, grades: [6.0, 4.0, 5.5] },
    ],
    '2025.2': [
        { id: 21, name: 'Algoritmos e Lógica', teacher: 'Prof. Nelson Pires', workload: 80, absences: 3, grades: [9.0, 9.5, 9.0] },
        { id: 22, name: 'Estrutura de Dados I', teacher: 'Prof. Nelson Pires', workload: 80, absences: 9, grades: [7.0, 6.5, 7.5] },
        { id: 23, name: 'Banco de Dados I', teacher: 'Profa. Helena Duarte', workload: 80, absences: 6, grades: [8.0, 7.0, 8.5] },
        { id: 24, name: 'Arquitetura de Computadores', teacher: 'Prof. Davi Carvalho', workload: 60, absences: 12, grades: [5.5, 6.0, 5.0] },
    ],
}

export const weekDays: Weekday[] = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex']

export const schedule: Record<Weekday, ClassSlot[]> = {
    Seg: [
        { start: '19:00', end: '20:40', subject: 'Engenharia de Software', teacher: 'Prof. Marcos Teles' },
        { start: '21:00', end: '22:30', subject: 'Engenharia de Software (prática)', teacher: 'Prof. Marcos Teles' },
    ],
    Ter: [{ start: '19:00', end: '22:30', subject: 'Banco de Dados II', teacher: 'Profa. Helena Duarte' }],
    Qua: [{ start: '19:00', end: '22:30', subject: 'Desenvolvimento Mobile', teacher: 'Prof. Rafael Nogueira' }],
    Qui: [{ start: '19:00', end: '22:30', subject: 'Redes de Computadores', teacher: 'Prof. Davi Carvalho' }],
    Sex: [{ start: '19:00', end: '21:00', subject: 'Gestão de Projetos', teacher: 'Profa. Lívia Barros' }],
}

export const agenda: AgendaEvent[] = [
    { id: 1, day: '17', month: 'NOV', kind: 'prazo', title: 'Entrega: Projeto Mobile (etapa 2)', detail: 'Desenvolvimento Mobile · 23:59' },
    { id: 2, day: '19', month: 'NOV', kind: 'avaliacao', title: 'Prova N2 – Banco de Dados II', detail: 'Sala 204 · 19:00' },
    { id: 3, day: '24', month: 'NOV', kind: 'evento', title: 'Semana de Tecnologia', detail: 'Auditório central · 09:00' },
    { id: 4, day: '26', month: 'NOV', kind: 'avaliacao', title: 'Prova N2 – Redes de Computadores', detail: 'Sala 108 · 19:00' },
    { id: 5, day: '01', month: 'DEZ', kind: 'prazo', title: 'Entrega: Relatório de Gestão de Projetos', detail: 'Gestão de Projetos · 23:59' },
    { id: 6, day: '08', month: 'DEZ', kind: 'evento', title: 'Segunda chamada', detail: 'Secretaria · 19:00' },
]

// Materiais: indexados pelo id da disciplina
export const lessons: Record<number, Material[]> = {
    1: [{ id: 1, title: 'Aula 12 – Arquitetura de APIs REST', subtitle: 'Slides · 11 nov', ext: 'PPT' }, { id: 2, title: 'Aula 11 – Padrões de projeto', subtitle: 'Slides · 04 nov', ext: 'PPT' }],
    2: [{ id: 3, title: 'Aula 9 – Normalização', subtitle: 'Slides · 10 nov', ext: 'PDF' }, { id: 4, title: 'Aula 8 – Índices e desempenho', subtitle: 'Gravação · 03 nov', ext: 'MP4' }],
    3: [{ id: 5, title: 'Aula 10 – Navegação e rotas', subtitle: 'Slides · 12 nov', ext: 'PDF' }, { id: 6, title: 'Aula 9 – Estado e formulários', subtitle: 'Slides · 05 nov', ext: 'PDF' }],
    4: [{ id: 7, title: 'Aula 8 – Roteamento', subtitle: 'Slides · 09 nov', ext: 'PPT' }, { id: 8, title: 'Lista de exercícios 3', subtitle: 'Material de apoio · 02 nov', ext: 'PDF' }],
    5: [{ id: 9, title: 'Aula 7 – Metodologias ágeis', subtitle: 'Slides · 13 nov', ext: 'PDF' }, { id: 10, title: 'Modelo de relatório', subtitle: 'Material de apoio · 06 nov', ext: 'PDF' }],
}

export const assignments: Record<number, Assignment[]> = {
    1: [{ id: 1, title: 'Diagrama de classes do projeto', due: 'Prazo: 21 nov, 23:59', file: 'Enunciado_UML.pdf' }],
    2: [{ id: 2, title: 'Lista de consultas SQL', due: 'Prazo: 18 nov, 23:59', file: 'Lista_SQL.pdf' }],
    3: [
        { id: 3, title: 'Projeto Mobile – etapa 2', due: 'Prazo: 17 nov, 23:59', file: 'Enunciado_Etapa2.pdf' },
        { id: 4, title: 'Exercícios de API', due: 'Entregue em 05 nov', file: 'Roteiro_API.pdf', submitted: 'exercicios_api.zip' },
    ],
    4: [{ id: 5, title: 'Simulação de rede no Packet Tracer', due: 'Prazo: 25 nov, 23:59', file: 'Roteiro_Rede.pdf' }],
    5: [{ id: 6, title: 'Estudo de caso: Scrum', due: 'Prazo: 24 nov, 23:59', file: 'Caso_Scrum.pdf' }],
}