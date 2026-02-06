import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut, Download, FileText, Image, FileSpreadsheet } from 'lucide-react';
import { cn } from '@/utils/cn';

// --- Mock Data ---
const MOCK_FILES = [
  { id: 1, name: 'financial_report_Q3.pdf', type: 'PDF', size: '2.4 MB', icon: FileText, color: 'bg-red-50 text-red-600', contentColor: 'bg-red-200' },
  { id: 2, name: 'project_timeline_v2.xlsx', type: 'Excel', size: '1.8 MB', icon: FileSpreadsheet, color: 'bg-green-50 text-green-600', contentColor: 'bg-green-200' },
  { id: 3, name: 'design_mockup_final.png', type: 'Image', size: '4.2 MB', icon: Image, color: 'bg-blue-50 text-blue-600', contentColor: 'bg-blue-200' },
  { id: 4, name: 'meeting_minutes_2023.pdf', type: 'PDF', size: '1.1 MB', icon: FileText, color: 'bg-red-50 text-red-600', contentColor: 'bg-red-200' },
  { id: 5, name: 'budget_proposal.xlsx', type: 'Excel', size: '850 KB', icon: FileSpreadsheet, color: 'bg-green-50 text-green-600', contentColor: 'bg-green-200' },
  { id: 6, name: 'team_photo.jpg', type: 'Image', size: '5.6 MB', icon: Image, color: 'bg-purple-50 text-purple-600', contentColor: 'bg-purple-200' },
  { id: 7, name: 'contract_draft_v1.pdf', type: 'PDF', size: '900 KB', icon: FileText, color: 'bg-orange-50 text-orange-600', contentColor: 'bg-orange-200' },
];

export const FilePreview = () => {
  const [zoom, setZoom] = useState(100);
  const [currentIndex, setCurrentIndex] = useState(0);
  const lastScrollTime = useRef(0);
  const scrollThrottleDelay = 500; 

  const currentFile = MOCK_FILES[currentIndex];

  const switchDocument = useCallback((newIndex: number) => {
    if (newIndex < 0 || newIndex >= MOCK_FILES.length || newIndex === currentIndex) return;
    setCurrentIndex(newIndex);
  }, [currentIndex]);

  // Wheel event on the Sidebar area
  const handleWheel = useCallback((e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastScrollTime.current < scrollThrottleDelay) return;

    if (e.deltaY > 0) { // Scroll Down -> Next
      if (currentIndex < MOCK_FILES.length - 1) {
        lastScrollTime.current = now;
        switchDocument(currentIndex + 1);
      }
    } else if (e.deltaY < 0) { // Scroll Up -> Prev
      if (currentIndex > 0) {
        lastScrollTime.current = now;
        switchDocument(currentIndex - 1);
      }
    }
  }, [currentIndex, switchDocument]);
  
  return (
    <div className="h-full flex flex-col bg-[#F5F7FA] p-6 overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 shrink-0 h-12">
            <h2 className="text-xl font-bold text-[#333]">File Preview</h2>
             <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-md shadow-sm hover:bg-gray-50 flex items-center">
                    <Download className="w-4 h-4 mr-2" /> Download
                </button>
            </div>
        </div>

        <div className="flex-1 flex gap-6 min-h-0">
            {/* COMPACT VERTICAL CAROUSEL (Refactored Section) */}
            <div 
                className="w-24 shrink-0 relative flex flex-col items-center justify-center bg-gray-100 rounded-2xl overflow-hidden py-4 select-none border border-gray-200 shadow-inner"
                onWheel={handleWheel}
            >
                {/* Background Track Indicator */}
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-gray-200">
                    <motion.div 
                        className="w-full bg-[#165DFF]"
                        animate={{ 
                            height: `${100 / MOCK_FILES.length}%`,
                            top: `${(currentIndex / MOCK_FILES.length) * 100}%`
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                </div>

                {/* Items Container */}
                <div className="relative w-full h-full flex items-center justify-center">
                   <AnimatePresence initial={false}>
                       {MOCK_FILES.map((file, idx) => {
                           // Calculate relative position
                           const offset = idx - currentIndex;
                           // Show only items within range -2 to +2 (or even tighter: -1 to +1 as requested)
                           if (Math.abs(offset) > 2) return null;

                           let yPos = offset * 60; // 60px spacing
                           let scale = offset === 0 ? 1 : 0.7;
                           let opacity = offset === 0 ? 1 : 0.4;
                           let zIndex = offset === 0 ? 10 : 5 - Math.abs(offset);
                           
                           // Hierarchical adjustments
                           if (Math.abs(offset) >= 2) opacity = 0; // Fade out edges

                           return (
                               <motion.button
                                   key={file.id}
                                   layoutId={`item-${file.id}`}
                                   onClick={() => switchDocument(idx)}
                                   initial={{ opacity: 0, y: yPos + (offset > 0 ? 20 : -20) }}
                                   animate={{ 
                                       y: yPos, 
                                       scale: scale, 
                                       opacity: opacity, 
                                       zIndex: zIndex
                                   }}
                                   exit={{ opacity: 0, scale: 0.5 }}
                                   transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                   className={cn(
                                       "absolute flex flex-col items-center justify-center w-14 h-14 rounded-xl shadow-sm transition-colors duration-200",
                                       offset === 0 ? "bg-white border-2 border-[#165DFF] shadow-lg" : "bg-white/80 border border-transparent hover:bg-white"
                                   )}
                               >
                                   <file.icon className={cn("w-6 h-6", offset === 0 ? "text-[#165DFF]" : "text-gray-400")} />
                                   {offset === 0 && (
                                       <motion.span 
                                           initial={{ opacity: 0, y: 5 }}
                                           animate={{ opacity: 1, y: 0 }}
                                           className="absolute -bottom-6 text-[10px] font-bold text-[#165DFF] whitespace-nowrap bg-blue-50 px-2 py-0.5 rounded-full"
                                       >
                                           {idx + 1} / {MOCK_FILES.length}
                                       </motion.span>
                                   )}
                               </motion.button>
                           );
                       })}
                   </AnimatePresence>
                </div>
                
                {/* Decoration */}
                <div className="absolute top-0 w-full h-12 bg-gradient-to-b from-[#F5F7FA] to-transparent z-20 pointer-events-none"/>
                <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-[#F5F7FA] to-transparent z-20 pointer-events-none"/>
            </div>

            {/* Main Preview (Right Side) */}
            <div className="flex-1 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col overflow-hidden relative">
                {/* Toolbar */}
                 <div className="h-12 border-b border-gray-100 flex items-center justify-between px-4 bg-gray-50/50">
                    <div className="flex items-center gap-2">
                        <ToolbarButton icon={<ZoomIn className="w-4 h-4"/>} onClick={() => setZoom(z => Math.min(z + 10, 200))}/>
                        <ToolbarButton icon={<ZoomOut className="w-4 h-4"/>} onClick={() => setZoom(z => Math.max(z - 10, 50))}/>
                        <div className="h-4 w-[1px] bg-gray-300 mx-2"/>
                        <span className="text-xs font-medium text-gray-600">{currentFile.name}</span>
                    </div>
                 </div>
                 
                 {/* Content */}
                 <div className="flex-1 bg-gray-100/50 relative overflow-hidden flex items-center justify-center p-8" onWheel={handleWheel}>
                      <motion.div
                        key={currentFile.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        style={{ scale: zoom / 100 }}
                        className="bg-white shadow-xl rounded-lg w-full max-w-2xl aspect-[1/1.4] flex flex-col overflow-hidden"
                      >
                         {/* Mock Content */}
                         <div className="p-8 flex-1">
                             <div className="flex items-center gap-4 mb-6">
                                 <div className={`p-3 rounded-lg ${currentFile.color} bg-opacity-20`}>
                                     <currentFile.icon className="w-8 h-8" />
                                 </div>
                                 <h1 className="text-xl font-bold text-gray-800">Project Document</h1>
                             </div>
                             <div className="space-y-3">
                                 <div className="h-4 bg-gray-100 rounded w-full"/>
                                 <div className="h-4 bg-gray-100 rounded w-full"/>
                                 <div className="h-4 bg-gray-100 rounded w-3/4"/>
                                 <div className="h-4 bg-gray-100 rounded w-5/6"/>
                             </div>
                             <div className="mt-8 h-48 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center">
                                 <span className="text-gray-400 text-sm">Preview Content Area</span>
                             </div>
                         </div>
                      </motion.div>
                 </div>
            </div>
        </div>
    </div>
  );
};

const ToolbarButton = ({ icon, onClick }: { icon: React.ReactNode, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className="p-1.5 text-gray-500 hover:text-[#165DFF] hover:bg-blue-50 rounded transition-colors"
  >
    {icon}
  </button>
);
