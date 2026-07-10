<template>
  
  <div class="flex h-screen bg-slate-50">
    <aside class="w-64 bg-slate-900 text-white flex flex-col shadow-xl">
      <div class="p-6 text-2xl font-bold text-indigo-400">Hastane Paneli</div>
      <nav class="mt-6 px-4 space-y-2">
        <router-link to="/dashboard" class="block py-3 px-4 rounded hover:bg-slate-800 transition" active-class="bg-indigo-600">
           Takvim
        </router-link>
      </nav>
    </aside>
 
    <div class="flex-1 flex flex-col overflow-hidden">
      <header class="h-16 bg-white shadow-sm flex items-center px-8">
        <h2 class="text-slate-700 font-semibold text-lg">Yönetim Paneli</h2>
      </header>
      <main class="flex-1 overflow-y-auto p-8">
        <router-view />
    </main>
    </div>
    
  </div>
</template>