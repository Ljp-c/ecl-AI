import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { UploadZone } from '@/components/UploadZone';
import { ChatInterface } from '@/components/ChatInterface';
import { OutputManager } from '@/components/OutputManager';
import { FilePreview } from '@/components/FilePreview';
import { motion, AnimatePresence } from 'framer-motion';

export function App() {
  const [activeTab, setActiveTab] = useState('upload');

  const renderContent = () => {
    switch (activeTab) {
      case 'upload':
        return <UploadZone />;
      case 'workspace':
        return (
          <div className="flex h-full">
            <div className="w-[400px] border-r border-gray-200 bg-gray-50">
              <ChatInterface />
            </div>
            <div className="flex-1 min-w-0 bg-gray-50/50">
              <FilePreview />
            </div>
          </div>
        );
      case 'output':
        return <OutputManager />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <h2 className="text-xl font-medium text-gray-600">Module Under Development</h2>
              <p className="mt-2">This feature is coming soon to the enterprise suite.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#F5F7FA] overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
