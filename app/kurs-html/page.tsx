export default function HtmlCoursePage() {
    
  return (
    <main className="min-h-screen bg-zinc-950 text-white p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-7xl font-bold mb-6">
          Kurs HTML
        </h1>

        <p className="text-zinc-400 text-2xl mb-16 max-w-4xl leading-10">
          Kompleksowy kurs języka HTML5
          wykorzystywanego do budowy
          nowoczesnych stron internetowych.
        </p>

        <div className="space-y-10">

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-6">
              1. Co to jest HTML?
            </h2>

            <p className="text-zinc-300 leading-9 text-lg">
              HTML (HyperText Markup Language)
              jest podstawowym językiem
              wykorzystywanym do tworzenia
              struktury stron internetowych.
            </p>

            <p className="text-zinc-300 leading-9 text-lg mt-6">
              HTML definiuje elementy strony,
              takie jak nagłówki, tekst,
              obrazy, linki, formularze,
              sekcje oraz multimedia.
            </p>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-6">
              2. Podstawowa struktura dokumentu HTML
            </h2>

            <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />

    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0"
    />

    <title>My Website</title>
  </head>

  <body>
    <h1>Hello World</h1>
  </body>
</html>`}
            </pre>

            <ul className="mt-8 space-y-4 text-zinc-300 text-lg">
              <li>• DOCTYPE definiuje wersję HTML5</li>
              <li>• html jest głównym kontenerem strony</li>
              <li>• head zawiera metadata strony</li>
              <li>• body zawiera widoczną zawartość</li>
            </ul>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-6">
              3. Nagłówki HTML
            </h2>

            <p className="text-zinc-300 leading-9 text-lg mb-6">
              HTML posiada sześć poziomów
              nagłówków od h1 do h6.
            </p>

            <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<h1>Main heading</h1>
<h2>Section heading</h2>
<h3>Subsection heading</h3>`}
            </pre>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-6">
              4. Tekst i paragrafy
            </h2>

            <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<p>This is paragraph</p>

<strong>Important text</strong>

<em>Italic text</em>`}
            </pre>

            <p className="text-zinc-300 leading-9 text-lg mt-6">
              Element p służy do tworzenia
              paragrafów tekstowych.
            </p>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-6">
              5. Linki i obrazy
            </h2>

            <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<a href="https://example.com">
  Visit website
</a>

<img
  src="image.jpg"
  alt="Description"
/>`}
            </pre>

            <ul className="mt-8 space-y-4 text-zinc-300 text-lg">
              <li>• a tworzy link</li>
              <li>• href określa adres URL</li>
              <li>• img wyświetla obraz</li>
              <li>• alt poprawia accessibility</li>
            </ul>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-6">
              6. Listy HTML
            </h2>

            <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<ul>
  <li>Apple</li>
  <li>Orange</li>
</ul>

<ol>
  <li>Step one</li>
  <li>Step two</li>
</ol>`}
            </pre>

            <p className="text-zinc-300 leading-9 text-lg mt-6">
              HTML obsługuje listy numerowane
              oraz nienumerowane.
            </p>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-6">
              7. Formularze HTML
            </h2>

            <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<form>
  <input
    type="email"
    placeholder="Email"
  />

  <input
    type="password"
    placeholder="Password"
  />

  <button>
    Login
  </button>
</form>`}
            </pre>

            <ul className="mt-8 space-y-4 text-zinc-300 text-lg">
              <li>• form tworzy formularz</li>
              <li>• input pobiera dane użytkownika</li>
              <li>• button wysyła formularz</li>
            </ul>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-6">
              8. Semantic HTML
            </h2>

            <p className="text-zinc-300 leading-9 text-lg mb-6">
              Semantic HTML poprawia SEO,
              accessibility oraz strukturę strony.
            </p>

            <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<header></header>

<nav></nav>

<main></main>

<section></section>

<article></article>

<footer></footer>`}
            </pre>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-6">
              9. Multimedia
            </h2>

            <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<video controls>
  <source src="movie.mp4" />
</video>

<audio controls>
  <source src="music.mp3" />
</audio>`}
            </pre>

            <p className="text-zinc-300 leading-9 text-lg mt-6">
              HTML5 umożliwia osadzanie
              video oraz audio bez dodatkowych pluginów.
            </p>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-6">
              10. SEO i accessibility
            </h2>

            <ul className="space-y-4 text-zinc-300 text-lg">
              <li>• używanie semantic HTML</li>
              <li>• poprawne heading hierarchy</li>
              <li>• stosowanie alt dla obrazów</li>
              <li>• używanie aria-label</li>
              <li>• optymalizacja title i meta tags</li>
            </ul>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    11. Tabele HTML
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    HTML umożliwia tworzenie tabel
    służących do prezentacji danych.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
  </tr>

  <tr>
    <td>John</td>
    <td>25</td>
  </tr>
</table>`}
  </pre>

  <ul className="mt-8 space-y-4 text-zinc-300 text-lg">
    <li>• table tworzy tabelę</li>
    <li>• tr oznacza row</li>
    <li>• th oznacza heading</li>
    <li>• td oznacza dane tabeli</li>
  </ul>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    12. HTML Attributes
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Attributes dostarczają dodatkowych
    informacji o elementach HTML.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<input
  type="text"
  placeholder="Your name"
  disabled
/>`}
  </pre>

  <ul className="mt-8 space-y-4 text-zinc-300 text-lg">
    <li>• class definiuje klasy CSS</li>
    <li>• id identyfikuje element</li>
    <li>• disabled blokuje input</li>
    <li>• placeholder wyświetla hint</li>
  </ul>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    13. HTML5 API
  </h2>

  <p className="text-zinc-300 leading-9 text-lg">
    HTML5 wprowadził nowoczesne API,
    takie jak:
  </p>

  <ul className="mt-8 space-y-4 text-zinc-300 text-lg">
    <li>• Geolocation API</li>
    <li>• Drag and Drop API</li>
    <li>• Canvas API</li>
    <li>• Local Storage</li>
    <li>• Web Workers</li>
  </ul>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    14. Responsive Web Design
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Responsive design umożliwia
    poprawne wyświetlanie strony
    na różnych urządzeniach.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0"
/>`}
  </pre>

  <p className="text-zinc-300 leading-9 text-lg mt-6">
    Meta viewport jest podstawą
    mobile responsive websites.
  </p>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    15. Best Practices
  </h2>

  <ul className="space-y-4 text-zinc-300 text-lg">
    <li>• używanie semantic HTML</li>
    <li>• poprawna struktura headingów</li>
    <li>• accessibility first</li>
    <li>• unikanie inline styles</li>
    <li>• optymalizacja obrazów</li>
    <li>• poprawne indentowanie kodu</li>
    <li>• używanie alt dla img</li>
    <li>• clean code structure</li>
  </ul>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    16. HTML Entities
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Entities pozwalają wyświetlać
    specjalne symbole HTML.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`&lt; = <
&gt; = >
&amp; = &
&nbsp; = space`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    17. HTML Semantic Layout
  </h2>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<header>
  <nav></nav>
</header>

<main>
  <section>
    <article></article>
  </section>

  <aside></aside>
</main>

<footer></footer>`}
  </pre>

  <p className="text-zinc-300 leading-9 text-lg mt-6">
    Semantic layout poprawia SEO
    oraz czytelność strony.
  </p>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    18. Accessibility (a11y)
  </h2>

  <ul className="space-y-4 text-zinc-300 text-lg">
    <li>• aria-label</li>
    <li>• semantic tags</li>
    <li>• keyboard navigation</li>
    <li>• kontrast kolorów</li>
    <li>• screen reader support</li>
    <li>• focus states</li>
  </ul>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm mt-6">
{`<button
  aria-label="Close modal"
>
  X
</button>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    19. HTML SEO Optimization
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    SEO optimization poprawia
    pozycjonowanie strony w Google.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<meta
  name="description"
  content="Frontend course"
/>

<title>
  Smart Frontend Academy
</title>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    20. Podstawy HTML5
  </h2>

  <ul className="space-y-4 text-zinc-300 text-lg">
    <li>• semantic elements</li>
    <li>• multimedia support</li>
    <li>• accessibility</li>
    <li>• responsive design</li>
    <li>• modern APIs</li>
    <li>• forms validation</li>
  </ul>

  <p className="text-zinc-300 leading-9 text-lg mt-6">
    HTML5 jest fundamentem
    nowoczesnego web developmentu.
  </p>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    21. Iframe
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    iframe umożliwia osadzanie
    innych stron internetowych
    wewnątrz strony.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<iframe
  src="https://example.com"
  width="600"
  height="400"
></iframe>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    22. Canvas API
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Canvas pozwala tworzyć
    dynamiczną grafikę 2D
    przy użyciu JavaScript.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<canvas
  id="myCanvas"
  width="400"
  height="200"
></canvas>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    23. SVG Graphics
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    SVG umożliwia tworzenie
    skalowalnej grafiki wektorowej.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<svg width="100" height="100">
  <circle
    cx="50"
    cy="50"
    r="40"
    fill="blue"
  />
</svg>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    24. Input Types
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    HTML5 obsługuje wiele typów inputów.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<input type="email" />

<input type="password" />

<input type="date" />

<input type="color" />

<input type="range" />`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    25. Formularze i walidacja
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    HTML5 posiada wbudowaną walidację formularzy.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<input
  type="email"
  required
/>

<input
  minlength="6"
/>`}
  </pre>

  <ul className="mt-8 space-y-4 text-zinc-300 text-lg">
    <li>• required wymaga pola</li>
    <li>• minlength określa długość</li>
    <li>• pattern definiuje regex</li>
  </ul>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    26. Meta Tags
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Meta tags dostarczają informacji
    o stronie internetowej.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<meta charset="UTF-8" />

<meta
  name="description"
  content="Frontend course"
/>

<meta
  name="keywords"
  content="HTML, CSS, React"
/>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    27. Favicon
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Favicon jest ikoną strony
    wyświetlaną w zakładce przeglądarki.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<link
  rel="icon"
  href="/favicon.ico"
/>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    28. Lazy Loading
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Lazy loading poprawia performance
    poprzez opóźnione ładowanie obrazów.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<img
  src="photo.jpg"
  loading="lazy"
/>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    29. Data Attributes
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Data attributes przechowują
    custom dane w elementach HTML.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<button
  data-id="123"
>
  Click
</button>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    30. Browser Compatibility
  </h2>

  <p className="text-zinc-300 leading-9 text-lg">
    Nowoczesne strony internetowe
    powinny działać poprawnie
    w różnych przeglądarkach:
  </p>

  <ul className="mt-8 space-y-4 text-zinc-300 text-lg">
    <li>• Chrome</li>
    <li>• Firefox</li>
    <li>• Safari</li>
    <li>• Edge</li>
  </ul>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    31. Open Graph
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Open Graph odpowiada za preview linków
    w social media.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-green-400 text-sm">
{`<meta
  property="og:title"
  content="Frontend Academy"
/>

<meta
  property="og:image"
  content="image.jpg"
/>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    32. Deprecated Tags
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Niektóre stare tagi HTML
    są deprecated i nie powinny być używane.
  </p>

  <pre className="bg-black p-8 rounded-2xl overflow-auto text-red-400 text-sm">
{`<font>
<center>
<marquee>`}
  </pre>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    33. Progressive Enhancement
  </h2>

  <p className="text-zinc-300 leading-9 text-lg">
    Progressive enhancement polega
    na budowaniu stron działających
    nawet bez JavaScript.
  </p>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    34. Developer Tools
  </h2>

  <p className="text-zinc-300 leading-9 text-lg mb-6">
    Browser DevTools umożliwia:
  </p>

  <ul className="space-y-4 text-zinc-300 text-lg">
    <li>• debugowanie HTML</li>
    <li>• analizę DOM</li>
    <li>• testowanie responsive design</li>
    <li>• performance analysis</li>
    <li>• accessibility audit</li>
  </ul>
</section>

<section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
  <h2 className="text-4xl font-bold mb-6">
    35. Web Standards
  </h2>

  <p className="text-zinc-300 leading-9 text-lg">
    HTML jest rozwijany zgodnie
    ze standardami organizacji W3C
    oraz WHATWG.
  </p>
</section>

          <section className="bg-blue-500 rounded-3xl p-10 text-white">
            <h2 className="text-4xl font-bold mb-6">
              Podsumowanie
            </h2>



            <p className="leading-9 text-lg">
              HTML5 stanowi podstawę
              nowoczesnego frontend developmentu
              i jest niezbędny do tworzenia
              aplikacji internetowych.
            </p>
          </section>

        </div>
      </div>
    </main>
  )
}