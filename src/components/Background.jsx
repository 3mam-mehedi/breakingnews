export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#090202]">
      
      {/* ১. স্পষ্ট এবং দৃশ্যমান রেড-হাইটেক গ্রিড প্যাটার্ন */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(circle at center, rgba(248, 113, 113, 0.4) 1.5px, transparent 1.5px),
            linear-gradient(to right, rgba(239, 68, 68, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(239, 68, 68, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px, 80px 80px, 80px 80px'
        }}
      />

      {/* ২. স্পষ্ট লাল সার্কুলার রিং বা অরবিট */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-red-500/20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full border border-rose-500/25 pointer-events-none" />

      {/* ৩. চোখের আরামদায়ক উজ্জ্বল লাল সেন্ট্রাল গ্লো */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-red-600/30 via-rose-600/20 to-transparent rounded-full pointer-events-none blur-[90px]" />
      
      {/* ৪. কর্নারের লাল হাইলাইট */}
      <div className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-rose-600/15 rounded-full pointer-events-none blur-[100px]" />
      <div className="absolute bottom-[10%] right-[10%] w-[450px] h-[450px] bg-red-700/20 rounded-full pointer-events-none blur-[100px]" />

      {/* ৫. হালকা ডেপথ ওভারলে */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-[#090202]/70 to-[#030101] opacity-85" />
    </div>
  );
}