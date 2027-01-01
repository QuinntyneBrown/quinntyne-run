import { expose } from './prototype';

const app = document.querySelector<HTMLDivElement>('#app')!;

function title(): void {
  app.innerHTML = '<main class="title"><h1>__TITLE__</h1><p>The first playable version is being built.</p></main>';
}

title();
expose({ title });
