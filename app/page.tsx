"use client";

export default function Page() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `
      <!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>V-DOUBLE | Officiel</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;900&display=swap');
        body { background-color: #0A0A0B; font-family: 'Inter', sans-serif; color: white; overflow-x: hidden; }
        .gold-text { color: #D4AF37; }
        .gold-border { border-color: #D4AF37; }
    </style>
</head>
<body>

    <section class="h-screen flex flex-col items-center justify-center text-center px-6 relative bg-[#0A0A0B]">
        <h1 class="gold-text text-7xl md:text-9xl font-black tracking-tighter italic mb-2 uppercase">
            V-Double
        </h1>
        <p class="text-white text-lg tracking-[10px] my-2">STREETWEAR</p>
        <p class="text-white text-xs md:text-sm tracking-[0.5em] uppercase opacity-50 mb-12">
            Le succès ne se divise pas, il se multiplie
        </p>
        
        <a href="https://forms.gle/Myz3soTyDy48NKDb6" target="_blank" class="inline-block">
          <button class="px-8 py-4 bg-[#D4AF37] text-black font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform cursor-pointer">
            REJOINDRE LE MOUVEMENT
          </button>
        </a>

        <div class="absolute bottom-10 w-full text-center animate-bounce">
            <p class="text-[#D4AF37] text-2xl font-bold italic">SCROLLEZ ↓</p>
        </div>
    </section>

    <section class="min-h-screen flex items-center justify-center bg-black py-20 px-6">
        <div class="max-w-4xl mx-auto text-left border-l-2 border-[#D4AF37] pl-8 space-y-12">
            <h2 class="text-white text-5xl md:text-7xl font-black italic uppercase leading-none">
                Notre force est <span class="text-[#D4AF37]">commune</span>,<br/>
                notre ambition est <span class="text-[#D4AF37]">double.</span>
            </h2>

            <div class="space-y-6 text-white text-xl md:text-2xl font-light leading-relaxed">
                <p>Dans la rue, le succès ne se divise pas, il se multiplie.</p>
                <p>V-double, c'est le signe de ceux qui savent d'où ils viennent et où ils vont.</p>
                <p class="font-bold italic">Un 'V' pour la Vision. Un 'V' pour la Victoire.</p>
                <p>On ne court pas après la gloire en solitaire, on redouble d'effort pour élever tout le crew.</p>
            </div>

            <p class="text-gray-500 text-sm md:text-base uppercase tracking-[3px] leading-loose pt-10">
                V-DOUBLE n'est pas qu'une marque de textile, c'est un rappel quotidien. On travaille deux fois plus dur. La victoire n'a de sens que si elle est partagée.
            </p>
        </div>
    </section>

</body>
</html> 
      ` }} />
  );
}