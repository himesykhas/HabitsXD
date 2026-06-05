import Dexie from 'dexie';

export const db = new Dexie('habitsxd');

db.version(1).stores({
  pages: 'id, workspace_id, parent_id, title, updated_at',
  tasks: 'id, page_id, workspace_id, status, due_date',
  comments: 'id, page_id, block_id, author_id',
  tags: 'id, workspace_id, name',
  page_tags: '[page_id+tag_id]'
});
