import { useParams } from 'react-router-dom';
import BlockEditor from '../components/editor/BlockEditor.jsx';
import AISidebar from '../components/ai/AISidebar.jsx';

function Document() {
  const { id } = useParams();
  const pageId = id || 'landing';

  return (
    <section className="mx-auto max-w-7xl py-10">
      <div className="mb-8 rounded-[24px] border border-white/10 bg-[#1C1C28] p-8 shadow-glow">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#8B8BA7]">Document</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">{`Page: ${pageId}`}</h1>
            <p className="mt-3 text-sm leading-7 text-textSecondary">Edit content, add blocks, and collaborate with AI enhancements.</p>
          </div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <BlockEditor pageId={pageId} />
        <AISidebar />
      </div>
    </section>
  );
}

export default Document;
