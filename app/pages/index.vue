<template>
  <div class="p-8 space-y-10">

    <div class="flex flex-col sm:flex-row gap-4 sm:items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700">
      <div class="sm:text-right">
        <span class="block text-xs text-slate-400 uppercase tracking-wider font-semibold">Мета</span>
        <span class="font-medium text-slate-900 dark:text-white">Компонентний підхід, Grid Layout</span>
      </div>
    </div>

    <section  class="p-4">
      <h2 class="flex items-center text-xl font-bold text-slate-900 dark:text-white mb-4">
        1. Робота з даними
      </h2>
      <div class="pl-11 space-y-3">
        <p>
          <span class="font-semibold text-slate-900 dark:text-slate-100">Джерело даних:</span>
          Масив товарів знаходиться у файлі <code class="bg-slate-100 dark:bg-slate-900 px-1.5 py-0.5 rounded text-sm text-pink-500 border border-slate-200 dark:border-slate-700">~/data/products.ts</code>.
        </p>
        <p>
          <span class="font-semibold text-slate-900 dark:text-slate-100">Типізація:</span>
          TypeScript інтерфейс описаний у <code class="bg-slate-100 dark:bg-slate-900 px-1.5 py-0.5 rounded text-sm text-pink-500 border border-slate-200 dark:border-slate-700">~/types/index.ts</code>.
        </p>
        <p>
          <span class="font-semibold text-slate-900 dark:text-slate-100">Завдання:</span>
          Імпортувати ці дані на сторінці <code class="text-amber-700 dark:text-amber-300">/catalog</code> та підготувати їх для виводу.
        </p>
      </div>
    </section>

    <section class="p-4">
      <h2 class="flex items-center text-xl font-bold text-slate-900 dark:text-white mb-4">
        2. Логіка компонента (ProductCard)
      </h2>
      <div class="pl-11 space-y-4">
        <p>Створити компонент <code class="bg-slate-100 dark:bg-slate-900 px-1.5 py-0.5 rounded text-sm text-pink-500 border border-slate-200 dark:border-slate-700">ProductCard.vue</code>, який приймає дані через типізовані props.</p>

        <ul class="space-y-3 list-disc list-inside marker:text-indigo-400">
          <li>
            <span class="font-semibold text-slate-800 dark:text-slate-200">Наявність товару (inStock):</span>
            <ul class="pl-6 mt-1 space-y-1 text-sm text-slate-600 dark:text-slate-400 list-[circle]">
              <li>True → показати <span class="text-green-600 font-medium">зелений бейдж</span> "In Stock".</li>
              <li>False → показати <span class="text-red-500 font-medium">червоний бейдж</span> "Out of Stock".</li>
            </ul>
          </li>
          <li>
            <span class="font-semibold text-slate-800 dark:text-slate-200">Ціна:</span>
            Відформатувати число, додавши символ валюти (наприклад, $1,999).
          </li>
        </ul>
      </div>
    </section>

    <section class="p-4">
      <h2 class="flex items-center text-xl font-bold text-slate-900 dark:text-white">
        3. UI та Верстка
      </h2>
      <div class="pl-11 grid sm:grid-cols-2">
        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white mb-2">Зображення</h4>
          <p class="text-sm">Квадратне (<code class="text-pink-500 text-xs">aspect-square</code>), має заповнювати контейнер (<code class="text-pink-500 text-xs">object-cover</code>) без спотворень.</p>
        </div>
        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white mb-2">Текст</h4>
          <p class="text-sm">Жирний шрифт, обрізати текст (<code class="text-pink-500 text-xs">truncate</code>), якщо він надто довгий.</p>
        </div>
        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white mb-2">Семантика</h4>
          <p class="text-sm">Використовувати семантичні теги: <code>&lt;article&gt;</code>, <code>&lt;h3&gt;</code> тощо.</p>
        </div>
      </div>
    </section>

    <section class="p-4">
      <h2 class="flex items-center text-xl font-bold text-slate-900 dark:text-white mb-4">
        4. Адаптивна сітка (Grid System)
      </h2>
      <div class="pl-11">
        <p class="mb-4">Сітка має адаптуватися під розмір екрана:</p>
        <div class="text-center">
          <div class="flex flex-row p-3 dark:bg-slate-700 rounded shadow-sm">
            <div class="text-xs text-slate-400 uppercase font-bold">Mobile - 1 колонка</div>
          </div>
          <div class="p-3 dark:bg-slate-700 rounded shadow-sm">
            <div class="text-xs text-slate-400 uppercase font-bold mb-1">Tablet - 2–3 колонки</div>
          </div>
          <div class="p-3 dark:bg-slate-700 rounded shadow-sm">
            <div class="text-xs text-slate-400 uppercase font-bold mb-1">Desktop - 4 колонки</div>
          </div>
        </div>
      </div>
    </section>

    <section class="p-4">
      <h3 class="text-lg font-bold text-green-800 dark:text-green-400 mb-4">
        Критерії оцінки
      </h3>
      <ul class="list-disc list-inside space-y-3 text-slate-700 dark:text-slate-300">
        <li>
          <strong class="text-slate-900 dark:text-white">Семантика HTML:</strong> Відсутність "div soup", використання правильних тегів.
        </li>
        <li>
          <strong class="text-slate-900 dark:text-white">Чистота коду:</strong> Правильне використання класів Tailwind (margin, padding, gap).
        </li>
        <li>
          <strong class="text-slate-900 dark:text-white">TypeScript:</strong> Типізація вхідних параметрів (Props).
        </li>
        <li>
          <strong class="text-slate-900 dark:text-white">Архітектура:</strong> Чистота компонента, відсутність зайвої логіки в шаблоні.
        </li>
      </ul>
    </section>

    <div class="p-4">
      <span class="inline-block animate-bounce text-2xl">🚀</span>
      <p class="text-slate-500 font-medium">Успіхів!</p>
    </div>

  </div>
</template>