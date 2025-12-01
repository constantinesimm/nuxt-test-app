<template>
  <header class="border-b bg-white sticky top-0 z-50 backdrop-blur-sm bg-opacity-90">
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">

      <NuxtLink to="/" class="flex items-center gap-2 group">
        <div class="bg-indigo-600 text-white font-bold px-2 py-1 rounded text-sm group-hover:bg-indigo-700 transition">
          TS
        </div>
        <span class="font-bold text-xl text-slate-800">Junior<span class="text-indigo-600">Task</span></span>
      </NuxtLink>

      <nav class="flex gap-1 bg-slate-100 p-1 rounded-lg">
        <NuxtLink
            to="/"
            active-class="bg-white text-indigo-600 shadow-sm"
            class="px-4 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:text-indigo-600 transition"
        >
          📄 Завдання
        </NuxtLink>
        <NuxtLink
            to="/catalog"
            active-class="bg-white text-indigo-600 shadow-sm"
            class="px-4 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:text-indigo-600 transition flex items-center gap-2"
        >
          💻 Робоча зона
        </NuxtLink>
      </nav>

    </div>
  </header>
</template>