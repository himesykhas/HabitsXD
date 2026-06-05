import { useEffect, useMemo, useState } from 'react';
import { GripVertical, Plus, Slash, Code2, MessageCircle, ListChecks, Quote, Type } from 'lucide-react';
import { db } from '../../lib/db.js';

const blockOptions = [
  { type: 'paragraph', label: 'Paragraph', description: 'Normal text block', Icon: Type },
  { type: 'heading', label: 'Heading', description: 'Large section title', Icon: Type },
  { type: 'todo', label: 'Checklist', description: 'Track tasks and subtasks', Icon: ListChecks },
  { type: 'quote', label: 'Quote', description: 'Highlight a note or idea', Icon: Quote },
  { type: 'code', label: 'Code', description: 'Inline code or snippet', Icon: Code2 },
  { type: 'callout', label: 'Callout', description: 'Important note with emphasis', Icon: MessageCircle }
];

const defaultBlocks = [
  { id: 1, type: 'heading', text: 'Welcome to HabitsXD' },
  { id: 2, type: 'paragraph', text: 'Start typing or press / to add a new block.' }
];

function BlockEditor({ pageId = 'landing' }) {
    const [blocks, setBlocks] = useState(defaultBlocks);
  const [pageData, setPageData] = useState({
    title: 'Untitled page',
    description: 'Start typing to build your page.',
    status: 'Draft',
    category: 'Page',
    tags: ['Journal'],
    template: 'Blank page',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });
  const [activeBlock, setActiveBlock] = useState(null);
  const [showBlockMenu, setShowBlockMenu] = useState(false);
  const [showProperties, setShowProperties] = useState(false);
  const [draggedId, setDraggedId] = useState(null);
  const [saveStatus, setSaveStatus] = useState('Loading document...');

  const blockCount = useMemo(() => blocks.length, [blocks.length]);

  useEffect(() => {
    if (activeBlock !== null) {
      const element = document.getElementById(`block-${activeBlock}`);
      element?.focus();
    }
  }, [activeBlock]);

  useEffect(() => {
    const loadPage = async () => {
      const page = await db.pages.get(pageId);
      if (page) {
        setBlocks(page.content || defaultBlocks);
        setPageData({
          title: page.title || 'Untitled page',
          description: page.description || 'Start typing to build your page.',
          status: page.status || 'Draft',
          category: page.category || 'Page',
          tags: page.tags || ['Journal'],
          template: page.template || 'Blank page',
          created_at: page.created_at || new Date().toISOString(),
          updated_at: page.updated_at || new Date().toISOString()
        });
        setSaveStatus('Loaded local document');
      } else {
        const newPage = {
          id: pageId,
          workspace_id: null,
          parent_id: null,
          title: 'Untitled page',
          description: 'Start typing to build your page.',
          status: 'Draft',
          category: 'Page',
          tags: ['Journal'],
          template: 'Blank page',
          content: defaultBlocks,
          is_deleted: false,
          created_by: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        await db.pages.put(newPage);
        setBlocks(defaultBlocks);
        setPageData(newPage);
        setSaveStatus('Created new local document');
      }
    };

    loadPage();
  }, [pageId]);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      const updatedPage = {
        id: pageId,
        workspace_id: null,
        parent_id: null,
        title: pageData.title || 'Untitled page',
        description: pageData.description,
        status: pageData.status,
        category: pageData.category,
        tags: pageData.tags,
        template: pageData.template,
        content: blocks,
        is_deleted: false,
        created_by: null,
        created_at: pageData.created_at || new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      await db.pages.put(updatedPage);
      setPageData(updatedPage);
      setSaveStatus('Saved locally');
    }, 1000);

    return () => clearTimeout(timeout);
  }, [blocks, pageData, pageId]);

  const addBlock = (type, index = blocks.length) => {
    const newBlock = {
      id: Date.now(),
      type,
      text: type === 'heading' ? 'Section title' : type === 'quote' ? 'Quote this thought...' : type === 'callout' ? 'Important note...' : type === 'code' ? 'const hello = "world";' : ''
    };
    setBlocks((current) => {
      const next = [...current];
      next.splice(index, 0, newBlock);
      return next;
    });
    setActiveBlock(newBlock.id);
    setShowBlockMenu(false);
    setBlockQuery('');
  };

  const updateBlockText = (id, text) => {
    setBlocks((current) => current.map((block) => (block.id === id ? { ...block, text } : block)));
  };

  const removeBlock = (id) => {
    setBlocks((current) => current.filter((block) => block.id !== id));
  };

  const insertBlockAfter = (id, type) => {
    const index = blocks.findIndex((block) => block.id === id);
    addBlock(type, index + 1);
  };

  const moveBlock = (id, targetIndex) => {
    setBlocks((current) => {
      const index = current.findIndex((block) => block.id === id);
      if (index === -1 || targetIndex < 0 || targetIndex >= current.length) return current;
      const next = [...current];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  const moveBlockUp = (id) => {
    const index = blocks.findIndex((block) => block.id === id);
    if (index > 0) moveBlock(id, index - 1);
  };

  const moveBlockDown = (id) => {
    const index = blocks.findIndex((block) => block.id === id);
    if (index !== -1 && index < blocks.length - 1) moveBlock(id, index + 1);
  };

  const handleBlockKeyDown = (event, id) => {
    if (event.key === '/' && event.target.value === '') {
      event.preventDefault();
      setShowBlockMenu(true);
      setActiveBlock(id);
    }
  };

  const filteredBlockOptions = useMemo(
    () => blockOptions.filter((option) => option.label.toLowerCase().includes(blockQuery.toLowerCase())),
    [blockQuery]
  );

  const handleDragStart = (id) => {
    setDraggedId(id);
  };

  const handleDrop = (id) => {
    if (draggedId === null || draggedId === id) return;
    const targetIndex = blocks.findIndex((block) => block.id === id);
    moveBlock(draggedId, targetIndex);
    setDraggedId(null);
  };

  return (
    <section className="rounded-[28px] border border-white/10 bg-[#111118] p-6 shadow-soft">
      <div className="mb-6 space-y-4 rounded-[28px] border border-white/10 bg-[#151526]/90 p-5 shadow-soft">
        <div className="relative overflow-hidden rounded-[28px] bg-[#111118]/80">
          <div className="absolute inset-x-0 top-0 h-36 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.18),_transparent_65%)]" />
          <div className="relative p-6">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#8B8BA7]">
              <span className="rounded-full bg-white/5 px-3 py-1">{pageData.template}</span>
              <span className="rounded-full bg-white/5 px-3 py-1">{new Date(pageData.created_at).toLocaleDateString()}</span>
              <span className="rounded-full bg-white/5 px-3 py-1">{pageData.status}</span>
            </div>
            <p className="max-w-3xl text-sm leading-7 text-textSecondary">{pageData.description}</p>
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.35em] text-[#8B8BA7]">Document editor</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <input
                value={pageData.title}
                onChange={(event) => setPageData((current) => ({ ...current, title: event.target.value }))}
                className="min-w-0 rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-3xl font-semibold text-white outline-none placeholder:text-textSecondary"
                placeholder="Untitled page"
              />
              <span className="text-sm text-textSecondary">{blockCount} blocks</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-textSecondary">{pageData.category}</span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-textSecondary">{pageData.status}</span>
              {pageData.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-[#111118] px-3 py-1 text-xs text-textSecondary">{tag}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowProperties((current) => !current)}
              className="inline-flex items-center gap-2 rounded-full bg-[#141424] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1D1D2A]"
            >
              <Type size={16} /> Properties
            </button>
            <div className="rounded-full bg-[#0D0D16] px-4 py-3 text-sm text-textSecondary">{saveStatus}</div>
          </div>
        </div>

        {showProperties && (
          <div className="grid gap-4 rounded-[28px] border border-white/10 bg-[#0F1120] p-5">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-[#8B8BA7]">Status</label>
                <select
                  value={pageData.status}
                  onChange={(event) => setPageData((current) => ({ ...current, status: event.target.value }))}
                  className="w-full rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-sm text-white outline-none"
                >
                  <option>Draft</option>
                  <option>Published</option>
                  <option>Archived</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-[#8B8BA7]">Category</label>
                <select
                  value={pageData.category}
                  onChange={(event) => setPageData((current) => ({ ...current, category: event.target.value }))}
                  className="w-full rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-sm text-white outline-none"
                >
                  <option>Page</option>
                  <option>Design</option>
                  <option>Project</option>
                  <option>Note</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-[#8B8BA7]">Template</label>
                <select
                  value={pageData.template}
                  onChange={(event) => setPageData((current) => ({ ...current, template: event.target.value }))}
                  className="w-full rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-sm text-white outline-none"
                >
                  <option>Blank page</option>
                  <option>Meeting notes</option>
                  <option>Project plan</option>
                  <option>Weekly agenda</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-[#8B8BA7]">Tags</label>
                <input
                  value={pageData.tags.join(', ')}
                  onChange={(event) => setPageData((current) => ({ ...current, tags: event.target.value.split(',').map((tag) => tag.trim()).filter(Boolean) }))}
                  className="w-full rounded-3xl border border-white/10 bg-[#111118] px-4 py-3 text-sm text-white outline-none"
                  placeholder="Write, Product, Ideas"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-[#8B8BA7]">Description</label>
              <textarea
                value={pageData.description}
                onChange={(event) => setPageData((current) => ({ ...current, description: event.target.value }))}
                className="w-full resize-none rounded-[24px] border border-white/10 bg-[#111118] px-4 py-4 text-sm text-white outline-none"
                rows="4"
                placeholder="Add a brief summary for this page"
              />
            </div>
          </div>
        )}
      </div>

      {showBlockMenu && (
        <div className="mb-6 grid gap-3 rounded-[28px] border border-white/10 bg-[#0E0E16] p-4 shadow-soft">
          <div className="flex flex-wrap items-center gap-3">
            <input
              value={blockQuery}
              onChange={(event) => setBlockQuery(event.target.value)}
              placeholder="Search blocks..."
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-[#111118] px-4 py-3 text-sm text-white outline-none placeholder:text-textSecondary"
            />
            <button
              type="button"
              onClick={() => setShowBlockMenu(false)}
              className="rounded-full border border-white/10 bg-[#141424] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1D1D2A]"
            >
              Close
            </button>
          </div>
          {filteredBlockOptions.map(({ type, label, description, Icon }) => (
            <button
              key={type}
              type="button"
              onClick={() => addBlock(type, blocks.findIndex((block) => block.id === activeBlock) + 1)}
              className="grid w-full grid-cols-[auto_1fr] gap-4 rounded-3xl border border-white/10 bg-[#111118] px-4 py-4 text-left text-sm text-white transition hover:border-[#7C3AED] hover:bg-[#161624]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-3xl bg-[#10101F] text-[#7C3AED]">
                <Icon size={18} />
              </span>
              <div className="min-w-0">
                <div className="font-semibold">{label}</div>
                <p className="mt-1 text-xs text-textSecondary">{description}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      <div className="space-y-4">
        {blocks.map((block, index) => (
          <div
            key={block.id}
            draggable
            onDragStart={() => handleDragStart(block.id)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => handleDrop(block.id)}
            className="group rounded-[28px] border border-white/10 bg-[#13131F] p-5 shadow-soft transition hover:border-[#7C3AED]"
          >
            <div className="mb-4 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.25em] text-[#8B8BA7]">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-3xl bg-[#0D0D16] text-[#7C3AED]">
                  <GripVertical size={18} />
                </span>
                <span>{block.type}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[#8B8BA7]">
                <button
                  type="button"
                  onClick={() => moveBlockUp(block.id)}
                  disabled={index === 0}
                  className="rounded-full bg-white/5 px-3 py-2 text-xs transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveBlockDown(block.id)}
                  disabled={index === blocks.length - 1}
                  className="rounded-full bg-white/5 px-3 py-2 text-xs transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveBlock(block.id);
                    setShowBlockMenu(true);
                  }}
                  className="rounded-full bg-white/5 px-3 py-2 text-xs transition hover:bg-white/10"
                >
                  / Insert
                </button>
                <button
                  type="button"
                  onClick={() => removeBlock(block.id)}
                  className="rounded-full bg-white/5 px-3 py-2 text-xs text-red-300 transition hover:bg-white/10"
                >
                  Delete
                </button>
              </div>
            </div>
            {block.type === 'heading' ? (
              <input
                id={`block-${block.id}`}
                value={block.text}
                onChange={(event) => updateBlockText(block.id, event.target.value)}
                onFocus={() => setActiveBlock(block.id)}
                className="w-full bg-transparent text-3xl font-semibold text-white outline-none placeholder:text-textSecondary"
                placeholder="Heading text"
                onKeyDown={(event) => handleBlockKeyDown(event, block.id)}
              />
            ) : block.type === 'todo' ? (
              <label className="flex items-center gap-4 rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-3 text-sm text-white">
                <input
                  type="checkbox"
                  className="h-5 w-5 rounded border-white/10 bg-[#111118] text-[#7C3AED]"
                />
                <input
                  id={`block-${block.id}`}
                  value={block.text}
                  onChange={(event) => updateBlockText(block.id, event.target.value)}
                  onFocus={() => setActiveBlock(block.id)}
                  className="w-full bg-transparent text-base text-white outline-none placeholder:text-textSecondary"
                  placeholder="Checklist item"
                  onKeyDown={(event) => handleBlockKeyDown(event, block.id)}
                />
              </label>
            ) : block.type === 'quote' ? (
              <textarea
                id={`block-${block.id}`}
                value={block.text}
                onChange={(event) => updateBlockText(block.id, event.target.value)}
                onFocus={() => setActiveBlock(block.id)}
                className="w-full resize-none rounded-3xl border border-[#7C3AED]/20 bg-[#0D0D16] px-4 py-4 text-base italic text-white outline-none placeholder:text-textSecondary"
                rows="4"
                placeholder="Quote text"
                onKeyDown={(event) => handleBlockKeyDown(event, block.id)}
              />
            ) : block.type === 'code' ? (
              <textarea
                id={`block-${block.id}`}
                value={block.text}
                onChange={(event) => updateBlockText(block.id, event.target.value)}
                onFocus={() => setActiveBlock(block.id)}
                className="w-full resize-none rounded-3xl border border-white/10 bg-[#10101F] px-4 py-4 font-mono text-sm text-[#E5E7EB] outline-none placeholder:text-textSecondary"
                rows="5"
                placeholder="Write code..."
                onKeyDown={(event) => handleBlockKeyDown(event, block.id)}
              />
            ) : block.type === 'callout' ? (
              <div className="rounded-3xl border border-[#7C3AED]/20 bg-[#0F1020] p-4">
                <div className="mb-3 flex items-center gap-3 text-sm font-semibold text-white">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-[#7C3AED]/15 text-[#7C3AED]">
                    <MessageCircle size={16} />
                  </span>
                  Callout
                </div>
                <textarea
                  id={`block-${block.id}`}
                  value={block.text}
                  onChange={(event) => updateBlockText(block.id, event.target.value)}
                  onFocus={() => setActiveBlock(block.id)}
                  className="w-full resize-none bg-transparent text-base text-white outline-none placeholder:text-textSecondary"
                  rows="4"
                  placeholder="Important note..."
                  onKeyDown={(event) => handleBlockKeyDown(event, block.id)}
                />
              </div>
            ) : (
              <textarea
                id={`block-${block.id}`}
                value={block.text}
                onChange={(event) => updateBlockText(block.id, event.target.value)}
                onFocus={() => setActiveBlock(block.id)}
                className="w-full resize-none bg-transparent text-base text-white outline-none placeholder:text-textSecondary"
                rows="4"
                placeholder="Write a paragraph..."
                onKeyDown={(event) => handleBlockKeyDown(event, block.id)}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[28px] border border-white/10 bg-[#0E0E16] p-4 text-sm text-textSecondary">
        <span>Auto-saved locally</span>
        <button
          type="button"
          onClick={() => addBlock('paragraph')}
          className="inline-flex items-center gap-2 rounded-full bg-[#1E1E2A] px-4 py-2 text-sm text-white transition hover:bg-[#272738]"
        >
          <Plus size={14} /> Add paragraph
        </button>
      </div>
    </section>
  );
}

export default BlockEditor;
