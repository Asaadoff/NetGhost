# NetGhost

**Motion between server updates.**

NetGhost is a B2B game networking concept for multiplayer games. Its proposed *Inertial Netcode* approach uses the last known position, velocity, acceleration and direction to estimate short-term movement while a new server update is in transit. When reliable data arrives, the game would need to reconcile that estimate with the server position.

**[Explore the live site](https://netghost.vercel.app/)** · [Discuss a test on LinkedIn](https://www.linkedin.com/in/umid-asadov/)

![A runner and an orange trace representing the last received position](assets/runner.jpg)

## The problem

Late, unevenly spaced or missing packets can leave a remote player at an outdated position on screen. The next server update may then produce a visible snap or teleport. NetGhost explores whether a short motion estimate could make the gap between updates appear more continuous.

Prediction does not reduce actual ping or packet loss. Sudden turns and collisions can make an estimate wrong. **This is a concept, with no published performance measurements, production SDK or customer results.**

## Explore the comparison

The **How it works** section shows the same looping path with and without a motion estimate.

| View | What the illustration shows |
| --- | --- |
| Without NetGhost | The orange marker holds its last received position, then jumps when a simulated update arrives. Faded markers show earlier positions. |
| With NetGhost | The white marker continues along the path between simulated updates. Its orange trail shows the estimated motion. |

Change the delay slider to compare both views immediately. At **0 ms**, their positions coincide. The path assumes steady circular motion. The numbers are illustration controls, **not network measurements or a performance benchmark**. The animation pauses when it leaves the viewport and becomes a still frame when reduced motion is requested.

The site also explains the proposed update → gap → prediction → reconciliation sequence and suggests three scenarios a game studio could test. Content is available in English and Azerbaijani.

## Run locally

No dependencies, package manager or build step are required. From the project directory, run

```powershell
python -m http.server 8061 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8061/](http://127.0.0.1:8061/). You can also open `index.html` directly.

## Project files

| Path | Purpose |
| --- | --- |
| `index.html` | Page content, semantic structure and English/Azerbaijani text |
| `styles.css` | Layout, responsive design, focus styles and reduced-motion styling |
| `main.js` | Language switch, mobile navigation and conceptual animation |
| `assets/` | Original mark and artwork, local Inter font and its license |

The site is static and deploys from the repository's `main` branch on Vercel. It uses no analytics, tracking scripts or contact form.

## Credits

Created by **Umid Asadov**. The NetGhost mark and SVG illustrations were made for this project. The runner artwork was generated for this project with ImageGen. The local [Inter font](https://github.com/google/fonts/tree/main/ofl/inter) is distributed under the [SIL Open Font License](assets/OFL.txt).

For a concrete multiplayer test case or technical discussion, [connect on LinkedIn](https://www.linkedin.com/in/umid-asadov/).
