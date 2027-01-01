import { DEFAULT_HEIGHT_CM, strideFor } from '../band/step-tracker';
import { clock } from '../format';
import {
  CM_PER_INCH, HEIGHT_CM, KG_PER_LB, WEIGHT_KG,
  keepBody, keptBody, lostKg, today, weighed, within, type Body,
} from '../progress/body';
import { boost, keepLevel, keptLevel, TOP_LEVEL } from '../race/difficulty';
import { WINNER_SECONDS } from '../race/rivals';
import { html, part, type Screen } from './screen';

const NOT_KEPT = 'This browser could not keep it.';
const dayName = (day: string) => new Date(`${day}T12:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

/** How hard the field runs, and the racer's weight and height. Each change is kept at once. */
export function settingsScreen(back: () => void): Screen {
  const levels = Array.from({ length: TOP_LEVEL + 1 }, (_, i) => TOP_LEVEL - i);
  const element = html(`
    <main class="page settings">
      <h1>Settings</h1>
      <section class="card difficulty">
        <div class="thermometer">
          <div class="thermometer__tube"><i data-id="mercury"></i></div>
          <ol aria-hidden="true">${levels.map((l) => `<li>${l}</li>`).join('')}</ol>
          <input type="range" min="0" max="${TOP_LEVEL}" step="1" data-id="level" aria-label="Difficulty">
        </div>
        <div class="difficulty__text">
          <h2>Difficulty</h2>
          <p class="difficulty__level"><b data-id="number"></b> out of ${TOP_LEVEL}</p>
          <p data-id="effect"></p>
          <div class="actions">
            <button class="key" data-id="down" aria-label="Easier">−</button>
            <button class="key" data-id="up" aria-label="Harder">+</button>
          </div>
          <p class="problem" data-id="level-problem" role="status"></p>
        </div>
      </section>
      <section class="card">
        <h2>Weight and height</h2>
        <form class="body" data-id="form" novalidate>
          <fieldset class="units"><legend>Units</legend>
            <label><input type="radio" name="units" value="metric">kg and cm</label>
            <label><input type="radio" name="units" value="imperial">lb, ft and in</label>
          </fieldset>
          <label class="field"><span>Weight today, <span data-id="weight-unit"></span></span><input data-id="weight" inputmode="decimal" autocomplete="off"></label>
          <label class="field" data-id="cm-field"><span>Height, cm</span><input data-id="cm" inputmode="decimal" autocomplete="off"></label>
          <div class="field__pair" data-id="feet-field">
            <label class="field"><span>Height, ft</span><input data-id="feet" inputmode="numeric" autocomplete="off"></label>
            <label class="field"><span>in</span><input data-id="inches" inputmode="decimal" autocomplete="off"></label>
          </div>
          <p class="lost__since" data-id="stride"></p>
          <button class="main" type="submit">Save</button>
          <p class="problem" data-id="problem" role="alert"></p>
          <p class="saved" data-id="saved" role="status"></p>
        </form>
      </section>
      <section class="card" data-id="progress">
        <h2>Weight lost</h2>
        <p class="lost" data-id="lost"></p>
        <p class="lost__since" data-id="since"></p>
        <ol class="table weights" data-id="weights"></ol>
      </section>
      <p class="private">Your weight and height stay in this browser.</p>
      <button class="quiet" data-id="back">Done</button>
    </main>`);
  const $ = <T extends HTMLElement = HTMLInputElement>(id: string) => part<T>(element, id);

  // --- difficulty ---
  const showLevel = (level: number) => {
    const faster = Math.round((boost(level) - 1) * 100);
    $('level').value = String(level);
    $('level').setAttribute('aria-valuetext', `Level ${level} out of ${TOP_LEVEL}`);
    $('mercury').style.height = `${(level / TOP_LEVEL) * 100}%`;
    $('number').textContent = `Level ${level}`;
    $('effect').textContent = `${faster ? `The other runners are ${faster}% faster than at level 0.` : 'The other runners at their usual speed.'} The fastest takes about ${clock(WINNER_SECONDS / boost(level))} for a lap of Meadow Loop.`;
    $<HTMLButtonElement>('down').disabled = level === 0;
    $<HTMLButtonElement>('up').disabled = level === TOP_LEVEL;
  };
  const setLevel = (level: number) => {
    $('level-problem').textContent = keepLevel(level) ? '' : NOT_KEPT;
    showLevel(level);
  };
  $('level').oninput = () => setLevel($('level').valueAsNumber);
  $('down').onclick = () => setLevel($('level').valueAsNumber - 1);
  $('up').onclick = () => setLevel($('level').valueAsNumber + 1);
  showLevel(keptLevel());

  // --- weight and height ---
  let body: Body = keptBody();
  const imperial = () => body.units === 'imperial';
  const mass = (kg: number) => (imperial() ? `${(kg / KG_PER_LB).toFixed(1)} lb` : `${kg.toFixed(1)} kg`);
  const plain = (value: number) => String(Math.round(value * 10) / 10);
  const number = (id: string) => {
    const words = $(id).value.trim().replace(',', '.');
    return words === '' ? null : Number(words);
  };
  const keep = (next: Body) => {
    body = next;
    return keepBody(body);
  };

  const fill = () => {
    for (const radio of element.querySelectorAll<HTMLInputElement>('[name=units]')) radio.checked = radio.value === body.units;
    $('weight-unit').textContent = imperial() ? 'lb' : 'kg';
    $('cm-field').hidden = imperial();
    $('feet-field').hidden = !imperial();
    const now = body.weights.find((w) => w.day === today());
    $('weight').value = now ? plain(imperial() ? now.kg / KG_PER_LB : now.kg) : '';
    const tenths = body.heightCm === null ? null : Math.round((body.heightCm / CM_PER_INCH) * 10);
    $('cm').value = body.heightCm === null ? '' : plain(body.heightCm);
    $('feet').value = tenths === null ? '' : String(Math.floor(tenths / 120));
    $('inches').value = tenths === null ? '' : plain((tenths % 120) / 10);
  };
  const showProgress = () => {
    const { weights, heightCm } = body;
    const { walkCm, runCm } = strideFor(heightCm);
    const long = (cm: number) => (imperial() ? `${Math.round(cm / CM_PER_INCH)} in` : `${Math.round(cm)} cm`);
    $('stride').textContent = `${heightCm ? 'Your height sets' : `Your height sets your speed. Until you enter it, the app uses ${imperial() ? '5 ft 9 in' : `${DEFAULT_HEIGHT_CM} cm`} for`} the length of your steps: ${long(walkCm)} walking, ${long(runCm)} running.`;
    const last = weights.at(-1);
    const lost = lostKg(weights);
    $('progress').hidden = !last;
    if (!last) return;
    const size = lost === null ? 0 : Math.round(Math.abs(imperial() ? lost / KG_PER_LB : lost) * 10);
    $('lost').textContent = lost === null ? mass(last.kg) : !size ? 'No change' : `${mass(Math.abs(lost))} ${lost > 0 ? 'lost' : 'gained'}`;
    const bmi = heightCm ? ` BMI ${(last.kg / (heightCm / 100) ** 2).toFixed(1)}.` : '';
    $('since').textContent =
      (lost === null ? 'This is your starting weight. Enter your weight on another day to see the change.' : `From ${mass(weights[0].kg)} on ${dayName(weights[0].day)} to ${mass(last.kg)}.`) + bmi;
    $('weights').replaceChildren(
      ...[...weights].reverse().map((w) => {
        const row = html(`<li><span>${dayName(w.day)}</span><b>${mass(w.kg)}</b><button class="quiet" aria-label="Remove ${mass(w.kg)} on ${dayName(w.day)}">Remove</button></li>`);
        row.querySelector('button')!.onclick = () => {
          const kept = keep({ ...body, weights: body.weights.filter((other) => other.day !== w.day) });
          $('saved').textContent = kept ? 'Removed.' : '';
          $('problem').textContent = kept ? '' : NOT_KEPT;
          if (w.day === today()) $('weight').value = '';
          showProgress();
        };
        return row;
      }),
    );
  };

  for (const radio of element.querySelectorAll<HTMLInputElement>('[name=units]'))
    radio.onchange = () => {
      keep({ ...body, units: radio.value as Body['units'] });
      $('problem').textContent = $('saved').textContent = '';
      fill();
      showProgress();
    };
  $<HTMLFormElement>('form').onsubmit = (event) => {
    event.preventDefault();
    const weight = number('weight');
    const feet = number('feet');
    const inches = number('inches');
    const kg = weight === null ? null : imperial() ? weight * KG_PER_LB : weight;
    const typed = imperial() ? (feet === null && inches === null ? null : ((feet ?? 0) * 12 + (inches ?? 0)) * CM_PER_INCH) : number('cm');
    const badWeight = kg !== null && !within(kg, WEIGHT_KG);
    const badHeight = typed !== null && !within(typed, HEIGHT_CM);
    $('weight').setAttribute('aria-invalid', String(badWeight));
    for (const id of ['cm', 'feet', 'inches']) $(id).setAttribute('aria-invalid', String(badHeight));
    $('saved').textContent = '';
    const problem = badWeight
      ? `Enter a weight from ${mass(WEIGHT_KG.least)} to ${mass(WEIGHT_KG.most)}.`
      : badHeight
        ? `Enter a height from ${imperial() ? '3 ft to 8 ft 2 in' : `${HEIGHT_CM.least} to ${HEIGHT_CM.most} cm`}.`
        : kg === null && typed === null
          ? 'Enter your weight or your height.'
          : '';
    $('problem').textContent = problem;
    if (problem) return void $(badHeight && !badWeight ? (imperial() ? 'feet' : 'cm') : 'weight').focus();
    const kept = keep({
      ...body,
      heightCm: typed ?? body.heightCm,
      weights: kg === null ? body.weights : weighed(body.weights, { day: today(), kg }),
    });
    $('problem').textContent = kept ? '' : NOT_KEPT;
    $('saved').textContent = kept ? 'Saved.' : '';
    fill();
    showProgress();
  };
  fill();
  showProgress();
  part(element, 'back').onclick = back;
  return { element, leave: () => undefined };
}
