/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GameScene } from './components/GameScene';
import { UI } from './components/UI';

export default function App() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#050505]">
      <GameScene />
      <UI />
    </main>
  );
}
