import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, Image as ImageIcon, FileText, X, CheckCircle, FolderOpen } from 'lucide-react';
import { cn } from '@/utils/cn';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: 'image' | 'file';
  status: 'uploading' | 'completed' | 'error';
  progress: number;
}

export const UploadZone = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addFiles(Array.from(e.target.files));
    }
  };

  const addFiles = (newFiles: File[]) => {
    const newUploads: UploadedFile[] = newFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type.startsWith('image/') ? 'image' : 'file',
      status: 'uploading',
      progress: 0
    }));

    setFiles(prev => [...newUploads, ...prev]);

    // Simulate upload for each file
    newUploads.forEach(file => {
      simulateUpload(file.id);
    });
  };

  const simulateUpload = (id: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'completed', progress: 100 } : f));
      } else {
        setFiles(prev => prev.map(f => f.id === id ? { ...f, progress } : f));
      }
    }, 200);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  return (
    <div className="p-8 h-full overflow-y-auto custom-scrollbar">
      <h2 className="text-2xl font-bold text-[#333] mb-6">Upload Center</h2>
      
      {/* Upload Area */}
      <div className="mb-8">
        <UploadCard 
          icon={
            <div className="flex gap-4">
              <ImageIcon className="w-10 h-10 text-[#165DFF]" />
              <FolderOpen className="w-10 h-10 text-[#165DFF]" />
            </div>
          } 
          label="Upload Images & Files" 
          subLabel="Support JPG, PNG, WEBP, DOC, PDF, TXT"
          onDrop={handleDrop}
          onSelect={handleFileSelect}
        />
      </div>

      {/* File List */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 min-h-[300px]">
        <h3 className="text-lg font-semibold text-[#333] mb-4 flex items-center justify-between">
          <span>Recent Uploads</span>
          <span className="text-sm font-normal text-gray-500">{files.length} files</span>
        </h3>
        
        {files.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-gray-400">
            <UploadCloud className="w-12 h-12 mb-3 opacity-20" />
            <p>No files uploaded yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence mode='popLayout'>
              {files.map(file => (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex items-center p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="p-2 bg-blue-50 rounded-lg mr-4">
                    {file.type === 'image' ? (
                      <ImageIcon className="w-5 h-5 text-[#165DFF]" />
                    ) : (
                      <FileText className="w-5 h-5 text-[#165DFF]" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0 mr-4">
                    <div className="flex justify-between mb-1">
                      <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                      <span className="text-xs text-gray-500">{(file.size / 1024).toFixed(0)} KB</span>
                    </div>
                    {file.status === 'uploading' ? (
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <motion.div 
                          className="bg-[#165DFF] h-1.5 rounded-full" 
                          initial={{ width: 0 }}
                          animate={{ width: `${file.progress}%` }}
                        />
                      </div>
                    ) : (
                      <p className="text-xs text-green-600 flex items-center">
                        <CheckCircle className="w-3 h-3 mr-1" /> Completed
                      </p>
                    )}
                  </div>

                  <button 
                    onClick={() => removeFile(file.id)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

interface UploadCardProps {
  icon: React.ReactNode;
  label: string;
  subLabel: string;
  onDrop: (e: React.DragEvent) => void;
  onSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const UploadCard = ({ icon, label, subLabel, onDrop, onSelect }: UploadCardProps) => {
  const [isDragOver, setIsDragOver] = useState(false);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => { setIsDragOver(false); onDrop(e); }}
      className={cn(
        "relative h-64 rounded-xl border-2 border-dashed transition-all duration-200 flex flex-col items-center justify-center cursor-pointer bg-white",
        isDragOver 
          ? "border-[#165DFF] bg-blue-50" 
          : "border-gray-300 hover:border-[#165DFF] hover:shadow-md"
      )}
    >
      <input 
        type="file" 
        className="absolute inset-0 opacity-0 cursor-pointer" 
        onChange={onSelect}
        multiple 
      />
      <div className="mb-4 p-4 bg-blue-50 rounded-full">{icon}</div>
      <h3 className="text-lg font-medium text-gray-900">{label}</h3>
      <p className="text-sm text-gray-500 mt-1">{subLabel}</p>
      <button className="mt-6 px-6 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-50 transition-colors text-sm shadow-sm">
        Browse Files
      </button>
    </div>
  );
};
