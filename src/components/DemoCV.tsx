import { Download } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { useToast } from '@/context/ToastContext';
import { downloadFile } from '@/utils/download';
import { renderResume } from '@/utils/resume';
import { selectedProjects } from '@/data/projects';

export default function DemoCV() {
  const { profile, featured } = usePortfolio();
  const notify = useToast();

  function download() {
    const html = renderResume(profile, selectedProjects(featured));
    downloadFile('FolioX-demo-CV.html', html, 'text/html');
    notify('Printable demo CV prepared as an HTML file.');
  }

  return (
    <button type="button" className="action" onClick={download} title="Download a printable sample HTML file">
      Download demo CV <Download size={18} />
    </button>
  );
}
