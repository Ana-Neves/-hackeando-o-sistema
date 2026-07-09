import { useState } from 'react';
import { Users } from 'lucide-react';

export function Logo({ className = "w-8 h-8" }: { className?: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      {!imgError ? (
        <img 
          src="/logo.png" 
          alt="Hackeando o Sistema Logo" 
          className="w-full h-full object-contain rounded-full shadow-sm"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="w-full h-full rounded-full bg-[#F4F0E6] border-2 border-[#D75C44] flex items-center justify-center shadow-sm overflow-hidden relative">
           <div className="absolute top-0 left-0 w-full h-1/3 bg-[#DCB24A] opacity-80" />
           <div className="absolute bottom-0 left-0 w-full h-1/3 bg-[#4E7896] opacity-80" />
           <Users className="w-1/2 h-1/2 text-[#2B2A29] relative z-10" />
        </div>
      )}
    </div>
  );
}
