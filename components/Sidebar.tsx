
import React from 'react';
import { PlusIcon, MenuIcon } from './Icons';

interface SidebarProps {
  onNewChat: () => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNewChat, isSidebarOpen, setIsSidebarOpen }) => {
  return (
    <>
      {/* Overlay for mobile */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden ${isSidebarOpen ? 'block' : 'hidden'}`}
        onClick={() => setIsSidebarOpen(false)}
      ></div>

  {/* Sidebar */}
  <aside className={`fixed top-0 left-0 h-full bg-white text-red-600 flex flex-col transition-transform duration-300 ease-in-out z-40 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 md:w-64 flex-shrink-0`}>
    <div className="p-2 flex justify-between items-center md:hidden">
      <span className="text-lg font-semibold">Sparks Tech AI</span>
      <button onClick={() => setIsSidebarOpen(false)} className="p-2 rounded-full hover:bg-red-100">
        <MenuIcon className="w-6 h-6 text-red-600" />
      </button>
    </div>
        <div className="p-2">
          <button
            onClick={() => {
              onNewChat();
              setIsSidebarOpen(false); // Close sidebar on new chat
            }}
            className="flex items-center w-full px-3 py-2 text-sm font-medium rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors duration-200"
          >
            <PlusIcon className="w-5 h-5 mr-3 text-white" />
            New Chat
          </button>
        </div>
        <div className="flex-grow flex flex-col justify-between p-4">
          <div>
            <p className="text-sm font-medium mb-2">Recent chats</p>
            <div className="space-y-2">
              {/* Chat history items will be populated here */}
            </div>
          </div>
          <div className="border-t border-red-200 pt-4 mt-4">
            <div className="flex flex-col space-y-2">
              <a href="#" className="text-sm text-red-400 hover:text-red-600 transition-colors">
                Updates & FAQ
              </a>
              <a href="#" className="text-sm text-red-400 hover:text-red-600 transition-colors">
                Discord Community
              </a>
              <a href="https://sparkstechnologies.in/" target='_blank' className="text-sm text-red-400 hover:text-red-600 transition-colors">
                Sparks Tech Website
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
