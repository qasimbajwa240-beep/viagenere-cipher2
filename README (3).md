# Vigenère Cipher (InfoSec Project)
Qasim Ali, Roll No 25021598-250, University of Gujrat

## Features
Encrypt, decrypt, step-by-step table, key-length analysis (index of coincidence), theory.

## Run / deploy
Keep index.html, style.css and script.js in the same folder, then open `index.html`. For GitHub Pages: upload to a repo, then Settings → Pages → Deploy from branch → main / root.

## Viva ki tayari
1. **Vigenère kya hai?** Keyword wala polyalphabetic substitution cipher.
2. **Caesar se farq?** Caesar mein ek fixed shift, Vigenère mein har key letter ka alag shift.
3. **Formula?** C = (P + K) mod 26, P = (C − K) mod 26.
4. **Example?** A + key L(11) = L.
5. **Symmetric ya asymmetric?** Symmetric: dono taraf same key.
6. **Weakness?** Key repeat hoti hai.
7. **Kasiski kya karta hai?** Repeated groups ke darmiyan distance ke common factors se key length ka andaza.
8. **Index of coincidence?** Do random letters same hone ka chance. English ~0.067, random ~0.038.
9. **Length milne ke baad?** Har column Caesar hai, frequency analysis se tor do.
10. **Unbreakable kab?** Key truly random, message jitni lambi, secret aur sirf ek dafa use ho (one-time pad).
11. **Spaces aur numbers?** Code unhein waise hi rakhta hai aur key aage nahi barhata.
12. **`i++ % key.length` kyun?** Taake key repeat ho.
