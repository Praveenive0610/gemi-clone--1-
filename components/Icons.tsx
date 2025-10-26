
import React from 'react';

export const GeminiIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.85 4.85C14.05 4.05 13.05 3.5 12 3.5C10.25 3.5 8.7 4.5 7.9 6L12 10L14.85 4.85Z" fill="#8AB4F8"/>
        <path d="M12 10L7.9 6C7.3 7.15 7.1 8.5 7.35 9.8L12 14.45L12 10Z" fill="#F4B400" fillOpacity="0.75"/>
        <path d="M16.15 11.15L12 7L7.85 11.15C8.65 11.95 9.45 12.5 10.5 12.8L12 11.3L16.15 11.15Z" fill="#EA4335" fillOpacity="0.75"/>
        <path d="M12 20.5C10.95 20.5 9.95 20.05 9.15 19.25L12 15.4L14.85 19.25C14.05 20.05 13.05 20.5 12 20.5Z" fill="#4285F4"/>
        <path d="M16.7 14.2L12 9.5L7.3 14.2C7.75 15.15 8.5 15.95 9.45 16.5L12 13.95L14.55 16.5C15.5 15.95 16.25 15.15 16.7 14.2Z" fill="#34A853"/>
    </svg>
);

export const UserIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12ZM12 14C8.68629 14 6 16.6863 6 20H18C18 16.6863 15.3137 14 12 14Z"/>
  </svg>
);

export const SendIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
  </svg>
);

export const PlusIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
  </svg>
);

export const MenuIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
  </svg>
);
