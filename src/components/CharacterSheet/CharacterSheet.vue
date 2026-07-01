<script setup lang="ts">
import InputText from 'primevue/inputtext';
import InputNumber from 'primevue/inputnumber';
import InputGroup from 'primevue/inputgroup';
import Button from 'primevue/button';
</script>

<template>
  <div class="mx-auto max-w-4xl px-6 py-8">
    <header class="mb-8 border-b border-slate-200 pb-4 dark:border-slate-700">
      <h1>Dungeons & Dragons Character Sheet</h1>
    </header>

    <main class="grid gap-5">
      <section aria-labelledby="character-identity-heading">
        <h2 id="character-identity-heading" class="sr-only">Character identity</h2>

        <div class="flex flex-col gap-6 md:flex-row md:items-start">
          <div class="min-w-0 flex-1">
            <label
              for="character-name"
              class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Character name
            </label>
            <InputText
              id="character-name"
              type="text"
              name="character-name"
              autocomplete="name"
              class="w-full"
            />
          </div>

          <fieldset
            class="min-w-0 flex-1 rounded-lg border border-slate-200 p-4 dark:border-slate-700"
          >
            <legend class="px-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Character metadata
            </legend>

            <div class="grid gap-4 sm:grid-cols-3">
              <div>
                <label
                  for="character-class"
                  class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Class
                </label>
                <InputText
                  id="character-class"
                  type="text"
                  name="character-class"
                  class="w-full"
                />
              </div>

              <div>
                <label
                  for="character-background"
                  class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Background
                </label>
                <InputText
                  id="character-background"
                  type="text"
                  name="character-background"
                  class="w-full"
                />
              </div>

              <div>
                <label
                  for="character-player-name"
                  class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Player Name
                </label>
                <InputText
                  id="character-player-name"
                  type="text"
                  name="character-player-name"
                  class="w-full"
                />
              </div>

              <div>
                <label
                  for="character-race"
                  class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Race
                </label>
                <InputGroup>
                  <InputText
                    id="character-race"
                    type="text"
                    name="character-race"
                    class="w-full"
                  />
                  <InputNumber
                    id="character-race-level"
                    type="number"
                    name="character-race-level"
                    class="w-full"
                  />
                </InputGroup>
              </div>

              <div>
                <label
                  for="character-alignment"
                  class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Alignment
                </label>
                <InputText
                  id="character-alignment"
                  type="text"
                  name="character-alignment"
                  class="w-full"
                />
              </div>

              <div>
                <label
                  for="character-experience-points"
                  class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Experience Points
                </label>
                <InputText
                  id="character-experience-points"
                  type="text"
                  name="character-experience-points"
                  class="w-full"
                />
              </div>
            </div>
          </fieldset>
        </div>

        <Button>Verify</Button>
      </section>
    </main>
  </div>
</template>
