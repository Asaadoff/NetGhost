# NetGhost

Bir səhifəlik statik EN/AZ təqdimat saytıdır. Paket meneceri, build və xarici servis tələb etmir.

## Lokal baxış

`index.html` faylını brauzerdə açın və ya layihə qovluğunda bu əmri işlədin.

```powershell
python -m http.server 8061 --bind 127.0.0.1
```

[Saytı açın](http://127.0.0.1:8061/). Serveri dayandırmaq üçün həmin terminalda Ctrl+C basın.

## Fayllar

- `index.html` bölmələr, keçidlər və iki dildə mətnləri saxlayır. İngilis mətni HTML-də, Azərbaycan mətni `data-az` və `data-label` atributlarındadır.
- `styles.css` görünüşü, adaptiv tərtibatı və azaldılmış hərəkət rejimini idarə edir.
- `main.js` menyu, dil yaddaşı, illüstrasiya və animasiyaları idarə edir. Dil seçimi yalnız brauzerin lokal yaddaşında saxlanır.
- Canlı serverə yerləşdirmək üçün bu üç faylı və `assets/` qovluğunu eyni quruluşda köçürmək kifayətdir. Əlaqə bölməsində [LinkedIn](https://www.linkedin.com/in/umid-asadov/) və [GitHub](https://github.com/Asaadoff) profilləri var.

## İnteraktiv nümunə

Sürgü son yeniləmədən keçən şərti vaxtı dəyişir. Narıncı ox son məlum mövqeyi, ağ ox isə proqnozu göstərir. Vaxt artdıqca oxlar eyni trayektoriya boyunca mərkəzdən uzaqlaşır. 0 ms-də işarələr üst-üstə düşür. Bu, konseptual illüstrasiyadır. Şəbəkəyə sorğu göndərilmir, gecikmə və performans ölçülmür.

## Vizual mənbələr

- NetGhost işarəsi (`assets/mark.svg`), SVG qrafikləri və mövqe işarələri layihə üçün hazırlanıb.
- [Inter](https://github.com/google/fonts/tree/main/ofl/inter) dəyişən şrifti yerli WOFF2 faylına çevrilib. SIL Open Font License 1.1 lisenziyası [assets/OFL.txt](assets/OFL.txt) faylındadır.
- [Əsas səhnə](assets/runner.jpg) daxili ImageGen aləti ilə bu layihə üçün yaradılıb və JPEG kimi kodlaşdırılıb. TikTok videosu yalnız kompozisiya istinadı kimi istifadə edilib.

<details>
<summary>ImageGen üçün son mətn</summary>

```text
Use case: stylized-concept
Asset type: full-bleed cinematic videogame key art, horizontal landscape 3:2 image. ONLY the artwork, no text, no user interface.
Primary request: A striking double-exposure action photograph of a single mysterious futuristic armored parkour athlete in a powerful full sprint to the RIGHT, with ONE trailing burnt orange digital ghost of himself displaced to his LEFT. Two distinct readable running silhouettes, staggered horizontally, partially overlapping. A premium AAA sci-fi game launch campaign with brutal realism and immaculate couture industrial design.
Composition: low camera almost perfectly side-on with slight three-quarter view of the sprinter's chest, full figure. The main real sprinter dominates the RIGHT half, head at 73 percent across and 22 percent down, torso lunging forward, one forearm punching forward, other arm sweeping way back, bent front knee high, other leg stretching back, powerful dynamic silhouette. Athlete entirely visible from helmet to boots in frame. The head of the trailing echo is 43 percent across, a little lower, same scale and similar sprinting pose from an instant earlier, clearly readable helmet and shoulders. The leftmost quarter is empty black negative space with fine fading horizontal trails. Generous near-black space above the heads and beneath the boots. 
Subject: ultra-detailed stealth matte black carbon and dark gunmetal sleek biomechanical armor on an athletic human body with articulated hard surface plates over ribbed technical fabric and joints, elegant faceted full-face black racing helmet with sliver of fiery luminous vermilion orange eye visor, a few tiny bright orange running light seams on suit. Razor sharp glints of silver edge light defining every contour. No weapons. Entirely original design. The afterimage on the LEFT is translucent dark and rendered in intricately fine glowing ORANGE point-cloud mesh particles with thin orange illuminated contours, dissolving in a stream of sparse horizontal data streaks and embers trailing behind to left. This hologram must feel ethereal, with a very distinct head and leg shape. 
Backdrop: night, minimal charcoal smoky atmosphere over wet uneven obsidian rocky ground near bottom with slight glistening orange reflections of the digital ghost, dust and shards kicked up off the ground. Concentrated cloudy silver-gray mist backlighting behind the main figure so his black shape reads powerfully, tapering to pure black in corners, top and left. Chiaroscuro, rich crushed blacks, fine film grain. High contrast, nearly monochrome grayscale except for the controlled hot vermilion orange accents. No blue. Cinematic live action VFX, hyperreal, crisp focus. 
Avoid typography, letters, numbers, interface, logos, framing, border, watermarks, graphic labels, arcs, overly busy background, buildings, flat illustration, cartoon, capes, weapons, extra people or duplicate heads beyond these two.
```

</details>
