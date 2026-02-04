import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye, Trash2, FileCode, FileImage, File, ArrowUpDown, Search, Filter } from 'lucide-react';
import { cn } from '@/utils/cn';

interface OutputFile {
  id: string;
  name: string;
  size: string;
  type: string;
  status: 'completed' | 'generating' | 'failed';
  date: string;
}

const mockFiles: OutputFile[] = [
  { id: '1', name: 'financial_report_Q3.pdf', size: '2.4 MB', type: 'pdf', status: 'completed', date: '2023-10-25 14:30' },
  { id: '2', name: 'market_analysis_data.json', size: '1.1 MB', type: 'json', status: 'completed', date: '2023-10-25 10:15' },
  { id: '3', name: 'product_render_v2.png', size: '4.8 MB', type: 'image', status: 'generating', date: '2023-10-25 15:45' },
  { id: '4', name: 'error_log_dump.txt', size: '0.5 MB', type: 'text', status: 'failed', date: '2023-10-24 09:20' },
  { id: '5', name: 'customer_segmentation.csv', size: '3.2 MB', type: 'csv', status: 'completed', date: '2023-10-23 16:00' },
  { id: '6', name: 'presentation_draft.pptx', size: '5.6 MB', type: 'pptx', status: 'completed', date: '2023-10-22 11:30' },
];

export const OutputManager = () => {
  const [files, setFiles] = useState(mockFiles);
  const [sortConfig, setSortConfig] = useState<{ key: keyof OutputFile; direction: 'asc' | 'desc' } | null>(null);
  const [filter, setFilter] = useState('');

  const handleSort = (key: keyof OutputFile) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });

    const sortedFiles = [...files].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    setFiles(sortedFiles);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'generating': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'failed': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="w-5 h-5 text-red-500" />;
      case 'json': return <FileCode className="w-5 h-5 text-yellow-500" />;
      case 'image': return <FileImage className="w-5 h-5 text-blue-500" />;
      default: return <File className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="p-8 h-full flex flex-col bg-gray-50/50">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#333]">Output Management</h2>
          <p className="text-gray-500 text-sm mt-1">Manage and organize your generated files</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search files..." 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#165DFF] focus:ring-1 focus:ring-[#165DFF] w-64 bg-white"
            />
          </div>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 text-sm font-medium hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex-1 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('name')}>
                  <div className="flex items-center gap-2">
                    File Name
                    <ArrowUpDown className="w-3 h-3 text-gray-400" />
                  </div>
                </th>
                <th className="px-6 py-4 font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('date')}>
                  <div className="flex items-center gap-2">
                    Generated Time
                    <ArrowUpDown className="w-3 h-3 text-gray-400" />
                  </div>
                </th>
                <th className="px-6 py-4 font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('status')}>
                  <div className="flex items-center gap-2">
                    Status
                    <ArrowUpDown className="w-3 h-3 text-gray-400" />
                  </div>
                </th>
                <th className="px-6 py-4 font-semibold text-gray-900 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {files
                .filter(f => f.name.toLowerCase().includes(filter.toLowerCase()))
                .map((file) => (
                <motion.tr 
                  key={file.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        {getFileIcon(file.type)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{file.name}</div>
                        <div className="text-xs text-gray-500">{file.size}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500 font-mono text-xs">
                    {file.date}
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-0.5 rounded-full text-xs font-medium border",
                      getStatusColor(file.status)
                    )}>
                      {file.status.charAt(0).toUpperCase() + file.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-gray-400 hover:text-[#165DFF] hover:bg-blue-50 rounded-lg transition-colors" title="Preview">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-[#165DFF] hover:bg-blue-50 rounded-lg transition-colors" title="Download">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {files.length === 0 && (
           <div className="flex-1 flex items-center justify-center text-gray-400">
             No files found
           </div>
        )}
      </div>
    </div>
  );
};
