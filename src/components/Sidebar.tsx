import { LayoutDashboard, UploadCloud, MessageSquare, FolderOpen, PieChart, Settings } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar = ({ activeTab, setActiveTab }: SidebarProps) => {
  const menuItems = [
    { id: 'upload', icon: UploadCloud, label: 'Upload Center' },
    { id: 'workspace', icon: MessageSquare, label: 'Smart Workspace' },
    { id: 'output', icon: FolderOpen, label: 'Output Manager' },
    { id: 'stats', icon: PieChart, label: 'Analytics' },
  ];

  return (
    <div className="w-64 h-screen bg-[#333333] flex flex-col flex-shrink-0 text-white shadow-xl z-20">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-gray-700">
        <div className="w-8 h-8 bg-[#165DFF] rounded-lg flex items-center justify-center mr-3">
          <LayoutDashboard className="w-5 h-5 text-white" />
        </div>
        <h1 className="font-bold text-lg tracking-wide">ENTERPRISE<span className="text-[#165DFF]">PRO</span></h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center px-4 py-3 text-sm font-medium rounded-md transition-all duration-200 group relative",
              activeTab === item.id 
                ? "bg-[#165DFF] text-white shadow-lg shadow-blue-900/50" 
                : "text-gray-400 hover:bg-gray-700 hover:text-white"
            )}
          >
            <item.icon className={cn(
              "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
              activeTab === item.id ? "text-white" : "text-gray-500 group-hover:text-white"
            )} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-700">
        <button className="w-full flex items-center px-4 py-3 text-sm font-medium text-gray-400 rounded-md hover:bg-gray-700 hover:text-white transition-colors">
          <Settings className="mr-3 h-5 w-5" />
          Settings
        </button>
        <div className="mt-4 flex items-center px-4">
          <div className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center text-xs font-bold text-white">
            JD
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-white">John Doe</p>
            <p className="text-xs text-gray-400">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};
