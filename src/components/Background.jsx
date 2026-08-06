import React from 'react';

export default function LoadingPyramid({ children }) {
  return (
    <div className="fixed inset-0 w-screen h-screen bg-slate-950 overflow-hidden select-none">
      {/* Background Pyramid Loader Layer */}
      <div className="absolute inset-0 w-full h-full flex justify-center items-center pointer-events-none z-0 overflow-hidden">
        <div className="relative w-[300px] h-[150px] block [transform-style:preserve-3d] [transform:rotateX(-20deg)]">
          <div className="relative w-full h-full [transform-style:preserve-3d] animate-[spin_4s_linear_infinite]">
            
            {/* Side 1 */}
            <span className="w-[70px] h-[70px] bg-gradient-to-br from-[#FF4500] to-[#FFA500] absolute inset-0 m-auto [transform-origin:center_top] [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateZ(-30deg)_rotateY(90deg)]" />
            
            {/* Side 2 */}
            <span className="w-[70px] h-[70px] bg-gradient-to-br from-[#FFA500] to-[#FF4500] absolute inset-0 m-auto [transform-origin:center_top] [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateZ(30deg)_rotateY(90deg)]" />
            
            {/* Side 3 */}
            <span className="w-[70px] h-[70px] bg-gradient-to-br from-[#FFA500] to-[#FF4500] absolute inset-0 m-auto [transform-origin:center_top] [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateX(30deg)]" />
            
            {/* Side 4 */}
            <span className="w-[70px] h-[70px] bg-gradient-to-br from-[#FF4500] to-[#FFA500] absolute inset-0 m-auto [transform-origin:center_top] [clip-path:polygon(50%_0%,0%_100%,100%_100%)] [transform:rotateX(-30deg)]" />
            
            {/* Shadow */}
            <span className="w-[60px] h-[60px] bg-[#FF8C00] absolute inset-0 m-auto [transform:rotateX(90deg)_translateZ(-40px)] blur-[12px]" />
            
          </div>
        </div>
      </div>

      {/* Foreground / Home Content Layer */}
      <div className="relative z-10 w-full h-full overflow-hidden">
        {children}
      </div>
    </div>
  );
}