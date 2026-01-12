// Kanban board configuration constants

export const COLUMN_STATUSES = {
  TODO: 'todo',
  DOING: 'doing',
  DONE: 'done',
};

export const COLUMN_TITLES = {
  [COLUMN_STATUSES.TODO]: 'À faire',
  [COLUMN_STATUSES.DOING]: 'En cours',
  [COLUMN_STATUSES.DONE]: 'Terminé',
};

export const COLUMNS = Object.values(COLUMN_STATUSES);

export const DEFAULT_TASKS = [
  { id: 1, content: "Analyser la demande client", status: COLUMN_STATUSES.TODO },
  { id: 2, content: "Créer la maquette Figma", status: COLUMN_STATUSES.TODO },
  { id: 3, content: "Configurer l'environnement React", status: COLUMN_STATUSES.DOING },
  { id: 4, content: "Déployer la V1", status: COLUMN_STATUSES.DONE },
];

export const STORAGE_KEY = 'kanban-tasks';
