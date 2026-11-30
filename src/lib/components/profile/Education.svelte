<script lang="ts">
  import Icon from '@iconify/svelte';
  import CollapsibleSection from '../common/CollapsibleSection.svelte';
  import { education } from '$lib/data/education';

  let activeIndex = $state<number | null>(null);

  function toggleEducation(index: number) {
    activeIndex = activeIndex === index ? null : index;
  }
</script>

<CollapsibleSection title="Education" count={education.length}>
  <div>
    {#each education as item, index (item.institution)}
      <article class="border-t border-gray-300 px-7 py-7">
        <div class="flex items-center gap-5">
          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xs font-semibold text-gray-500"
          >
            <img
              src={item.logo}
              alt={item.institution}
              width="40"
              height="40"
              decoding="async"
              class="max-h-10 max-w-10 rounded-xl object-contain mix-blend-multiply"
            />
          </div>
          <div class="min-w-0 flex-1">
            <h3 class="text-xl font-semibold tracking-tight text-black">{item.institution}</h3>
            <p class="mt-2 text-lg font-medium text-black">{item.degree}</p>
            {#if item.gpa || item.period}
              <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-gray-500">
                {#if item.gpa}
                  <span>{item.gpa}</span>
                {/if}
                {#if item.gpa && item.period}
                  <span class="text-gray-300">|</span>
                {/if}
                {#if item.period}
                  <span>{item.period}</span>
                {/if}
              </div>
            {/if}

            {#if item.description?.length}
              <button
                type="button"
                class="mt-4 flex w-full items-center gap-3 text-left"
                onclick={() => toggleEducation(index)}
                aria-expanded={activeIndex === index}
              >
                <span class="text-base font-medium text-gray-700">Description</span>
                <Icon
                  icon="lucide:chevron-down"
                  width={20}
                  height={20}
                  class={`ml-auto shrink-0 text-gray-500 transition-transform duration-300 ${
                    activeIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                class="grid transition-[grid-template-rows] duration-500 ease-in-out"
                class:grid-rows-1={activeIndex === index}
                class:grid-rows-0={activeIndex !== index}
              >
                <div class="overflow-hidden">
                  <div class="pt-4">
                    <ul
                      class="max-w-2xl list-disc space-y-3 pl-5 text-base leading-7 text-gray-600 marker:text-gray-400"
                    >
                      {#each item.description as point}
                        <li class="pl-1">{point}</li>
                      {/each}
                    </ul>
                  </div>
                </div>
              </div>
            {/if}
          </div>
        </div>
      </article>
    {/each}
  </div>
</CollapsibleSection>

<style>
  .grid-rows-0 {
    grid-template-rows: 0fr;
  }

  .grid-rows-1 {
    grid-template-rows: 1fr;
  }
</style>
