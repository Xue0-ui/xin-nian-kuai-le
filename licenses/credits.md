# Credits

## Audio in the local 2027 adaptation

The two scenes use a music-box rendering based on page 3 of the [1806 J. Elouis edition of Auld Lang Syne](https://commons.wikimedia.org/wiki/File:Auld_Lang_Syne_-_arranged_by_J._Elouis_(IA_AuldLangSyne29577).pdf). The accompaniment is reduced for the music box. The original recording credits below describe the upstream film only.

Interactive sounds adapted from [Galaxy New Year by zwxll (Vvxxx1223)](https://github.com/zwxll/galaxy-new-year/tree/d6f19e6c6f85194862f05cbb018043138417c53e), including the interface effects in `src/audio/SoundEngine.js` and the nine samples in `public/audio/fireworks`.

## Music in the original Memory Road

Scott Buckley's [Amberlight](https://www.scottbuckley.com.au/library/amberlight/) and [Soar](https://www.scottbuckley.com.au/library/soar/) are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Keep the following credit lines on the published page and in any video description.

| Act | Pick | Credit line |
| --- | --- | --- |
| 1-2, memories | Amberlight | 'Amberlight' by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au |
| 3, new life | Soar | 'Soar' by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au |

Both complete tracks are encoded at a lower bit rate in `public/music/`. The film fades between cues during playback.

## Artwork

The horse, sheep, castle and particle scenes are original work by jingluoyun. The cover is a frame from the film.

`noodles.jpg`, `spring.jpg`, `room.jpg`, `rain.jpg`, `kitchen.jpg` and `table.jpg` in `public/photos/` are our own work, painted by `tools/photos.html` (run `node tools/make-photos.js`).

## Fonts
| Font | Use | Licence |
| --- | --- | --- |
| Cormorant Garamond, The Cormorant Project Authors | Subtitle and Latin letters of the title, dates, music credits | SIL OFL 1.1, `public/fonts/cormorantgaramond-OFL.txt` |
| Playfair Display Italic, The Playfair Display Project Authors, via `@fontsource/playfair-display` 6.0.0 (`public/fonts/numerals.woff2`, unchanged) | The particle years 2026 and 2027 | SIL OFL 1.1, `public/fonts/playfairdisplay-OFL.txt` |
| Noto Serif SC, Google and Adobe, via `@fontsource/noto-serif-sc` | Chinese text; SemiBold for the title in particles | SIL OFL 1.1, `public/fonts/notoserifsc-OFL.txt` |
| Ma Shan Zheng 马善政, The Ma Shan Zheng Project Authors, via `@fontsource/ma-shan-zheng` | Handwritten Chinese words of the finale | SIL OFL 1.1, `public/fonts/mashanzheng-OFL.txt` |
| Great Vibes, The Great Vibes Pro Project Authors, via `@fontsource/great-vibes` | "Happy New Year 2027" | SIL OFL 1.1, `public/fonts/greatvibes-OFL.txt` |
| Stroke order: Make Me a Hanzi medians, derived from Arphic fonts, as extracted for Everlight (`public/fonts/hanzi-medians.bin`, unchanged) | Order in which the brush writes the finale words | Arphic Public License, `public/licenses/arphic.txt`; notice in `public/licenses/makemeahanzi.txt` |

## Code and models

The studio and film use the libraries, font tools and hand tracking models listed in [Third-party notices](../THIRD_PARTY_NOTICES.md). See [NOTICE](../NOTICE) for attribution of the parts adapted from Everlight.

## 2027 光羊与星河本地相册

本地照片由使用者提供，未授予公开再分发权限。原作六张示例插图已由 birthday.jpg、defense.jpg、chongqing.jpg、portrait.jpg、park.jpg、water.jpg 替换。星河的图片清单在 assets/album.json，拍摄内容与程序代码的许可分开。
