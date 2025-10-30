import React, { useState } from "react";

const QuizApp = () => {
  const questions = [
    {
      question: "Ինչ է Browser-ի ռենդերինգ գործընթացը (rendering pipeline)?",
      options: [
        "a) Այն պրոցեսը, որի միջոցով browser-ը տեքստային ֆայլերը կարդում և ցուցադրում է որպես web page",
        "b) Այն պրոցեսը, որի ընթացքում browser-ը վերլուծում է HTML, CSS, և JS, ստեղծում DOM/ CSSOM, և նկարում էջը",
        "c) Այն մեթոդը, որով server-ը ուղարկում է HTML response browser-ին",
        "d) JS ֆունկցիաների հաջորդականություն, որոնք կանխում են UI փոփոխությունները",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է Critical Rendering Path-ը։",
      options: [
        "a) JavaScript-ի գործարկման հերթականությունը browser-ում",
        "b) Այն քայլերի հաջորդականությունը, որոնցով browser-ը վերածում է HTML, CSS և JS-ը պիքսելների էկրանին",
        "c) HTTP հարցման ուղին դեպի server",
        "d) Rendering-ի ընթացքում օգտագործվող Web API-ների ցուցակը",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է Event Loop-ը Browser-ում։",
      options: [
        "a) Ֆունկցիա, որը կրկնվում է անընդհատ JavaScript-ում՝ ստուգելով user input-ը",
        "b) Մեխանիզմ, որը browser-ին թույլ է տալիս կառավարել ասինխրոն գործողությունները՝ callback-ները, promise-ները և task queue-ն համակարգելով",
        "c) HTML-ի parsing գործընթացը",
        "d) Rendering-ի փուլ, որը պատասխանատու է DOM-ի վեր绘ման (repaint) համար",
      ],
      answer: "b",
    },
    {
      question: "Ինչ տարբերություն կա microtask և macrotask-ի միջև։",
      options: [
        "a) Microtask-ը կատարվում է rendering-ից առաջ, իսկ macrotask-ը՝ հետո",
        "b) Microtask-ը կատարվում է նախքան stack-ի դատարկվելը, իսկ macrotask-ը կատարվում է event loop-ի հաջորդ փուլում",
        "c) Macrotask-ը միայն setInterval-ի համար է, իսկ microtask-ը՝ Promise-ի",
        "d) Տարբերություն չկա, դրանք նույն հասկացությունն են",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է Web API-ն։",
      options: [
        "a) JavaScript-ի ներքին ֆունկցիաների հավաքածու",
        "b) Browser-ի կողմից տրամադրված ինտերֆեյսների հավաքածու, որոնք թույլ են տալիս JavaScript-ին աշխատել արտաքին համակարգերի և բրաուզերի ֆունկցիոնալի հետ",
        "c) Սերվերի վրա աշխատող backend API",
        "d) Ֆայլերի համակարգ, որը պահում է JavaScript կոդը",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է repaint, reflow և compositing։",
      options: [
        "a) CSS-ի property-ների տեսակներ են, որոնք փոխում են էլեմենտի դիրքը",
        "b) Browser-ի rendering-ի տարբեր փուլեր են, որոնք վերաբերում են layout-ի հաշվարկին և էջի վերանկարմանը",
        "c) JavaScript-ի performance optimization տեխնիկաներ են",
        "d) DOM-ի event handling մեխանիզմներ են",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է HTTP և HTTPS տարբերությունը։",
      options: [
        "a) HTTP-ն օգտագործվում է միայն API-ների համար, իսկ HTTPS-ը՝ վեբ կայքերի համար",
        "b) HTTPS-ը HTTP-ի անվտանգ տարբերակն է, որը օգտագործում է SSL/TLS շифրում տվյալների փոխանցման ժամանակ",
        "c) HTTP-ն աշխատում է միայն բրաուզերում, իսկ HTTPS-ը՝ սերվերներում",
        "d) Տարբերություն չկա՝ երկուսն էլ նույնն են",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է Cookie, LocalStorage, SessionStorage տարբերությունը։",
      options: [
        "a) Բոլորը նույնն են և պահում են տվյալները RAM-ում մինչև browser-ի փակվելը",
        "b) Cookie-ն պահվում է server-ի վրա, LocalStorage-ը՝ browser-ում, SessionStorage-ը՝ cache-ում",
        "c) Cookie-ն հիմնականում օգտագործվում է server-ի հետ հաղորդակցության համար, LocalStorage-ը պահում է տվյալները մշտապես, իսկ SessionStorage-ը՝ միայն browser-ի session-ի ընթացքում",
        "d) Cookie և LocalStorage-ը նույնն են, SessionStorage-ը՝ այլ բան",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է CORS և ինչու է անհրաժեշտ։",
      options: [
        "a) Մեթոդ է, որը թույլ է տալիս browser-ին cache անել API հարցումները",
        "b) Անվտանգության մեխանիզմ է, որը սահմանում է, թե որ domain-ները կարող են մուտք գործել server-ի ռեսուրսներին այլ domain-ից",
        "c) Server-ի response-ի կոմպրեսիայի տեսակ է",
        "d) Տեխնոլոգիա է, որը արագացնում է rendering-ը browser-ում",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է Service Worker-ը և ինչու է օգտագործվում։",
      options: [
        "a) JavaScript ֆունկցիա է, որը վերլուծում է HTML ֆայլերը",
        "b) Browser-ի ֆոնային սկրիպտ է, որը կարող է միջամտել ցանցային հարցումներին, cache անել ռեսուրսներ և ապահովել offline աշխատանք",
        "c) Server-ի վրա աշխատող cron job է",
        "d) CSS ֆրեյմվորք է, որը կառավարում է էջի ոճավորումը",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է browser cache-ը։",
      options: [
        "a) Տվյալների բազա է, որտեղ պահվում են cookies և localStorage տվյալները",
        "b) Browser-ի հիշողության մեխանիզմ է, որը պահպանում է կայքի ռեսուրսները (օր.՝ HTML, CSS, JS, պատկերներ), որպեսզի հաջորդ բեռնումը լինի ավելի արագ",
        "c) Server-ի վրա գտնվող ժամանակավոր ֆայլերի պահոց է",
        "d) Թույլտվությունների համակարգ է, որը կառավարում է user-ի մուտքը տարբեր կայքեր",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է prefetch / preload և ինչ տարբերություն ունեն։",
      options: [
        "a) Preload-ը ասում է browser-ին բեռնել ռեսուրսը **միջին ժամկետում**, մինչդեռ prefetch-ը բեռնում է այն **առաջիկա օգտագործման համար**, բայց ոչ անմիջապես",
        "b) Երկուսն էլ նույնն են և նույն պահին բեռնում են ռեսուրսները",
        "c) Preload-ը օգտագործվում է միայն JS ֆայլերի համար, իսկ prefetch-ը՝ CSS-ի համար",
        "d) Preload-ը cache է, prefetch-ը՝ sessionStorage",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է throttling-ը network-ում։",
      options: [
        "a) Ցանցային արագության սահմանափակում՝ purpose-ով, օրինակ, slow 3G emulate անել development-ում",
        "b) Network request-ների անսահմանափակ ուղարկման մեխանիզմ է",
        "c) Server-ի response cache անջատելու մեթոդ է",
        "d) Fetch API-ի խնդիրների լուծման մեթոդ է",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է Content Security Policy (CSP)։",
      options: [
        "a) JavaScript-ի runtime error handling մեխանիզմ",
        "b) CSS property, որը սահմանում է կայքի layout-ն",
        "c) Server response header, որը կառավարում է caching քաղաքականությունը",
        "d) Security mechanism, որը սահմանում է, թե որ resources կարելի է բեռնել և գործարկել webpage-ում",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է Same-Origin Policy-ը։",
      options: [
        "a) JavaScript-ի function, որը թույլ է տալիս աշխատել միայն նույն սերվերի վրա",
        "b) CSS property, որը սահմանում է iframe-ի աղբյուրները",
        "c) Server-side security մեխանիզմ, որը վերահսկում է session-ի ժամկետը",
        "d) Browser security mechanism, որը սահմանափակում է, թե ինչպես կարելի է DOM-ին մուտք գործել և տվյալներ ստանալ այլ domain-ից",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է semantic HTML-ը։",
      options: [
        "a) HTML կոդ, որը ավելի արագ է բեռնվում browser-ում",
        "b) HTML markup, որը կրում է իմաստ, այսինքն՝ համարժեք tag-երը օգտագործվում են ըստ իրենց նշանակության (օր. `<header>`, `<article>`, `<footer>`)",
        "c) CSS framework, որը օգնում է style-ավորել էջը",
        "d) JavaScript library, որը փոխում է DOM-ի կառուցվածքը",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է <meta> tag-ը և ինչ դեր ունի։",
      options: [
        "a) HTML tag, որը ցույց է տալիս էջի տեսողական բովանդակությունը",
        "b) HTML tag, որը պարունակում է metadata՝ էջի մասին տեղեկություններ (օր. charset, viewport, description, keywords)",
        "c) CSS property, որը սահմանում է էջի margins",
        "d) JavaScript ֆունկցիա, որը փոխում է DOM-ի attributes",
      ],
      answer: "b",
    },
    {
      question: "Ինչու է կարևոր ճիշտ օգտագործել headings (<h1>...<h6>)։",
      options: [
        "a) Որովհետև դրանք փոխում են միայն էջի ֆոնային գույնը",
        "b) Որովհետև դրանք թույլ են տալիս ավելացնել JavaScript event listeners",
        "c) Որովհետև ճիշտ կիրառված headings բարելավում են accessibility, SEO և էջի կառուցվածքի տեսանելիությունը",
        "d) Որովհետև դրանք պահում են localStorage-ում տեքստը",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է <main>, <section>, <article>, <aside> տարբերությունը։",
      options: [
        "a) Նրանք բոլորն օգտագործվում են միայն CSS styling-ի համար",
        "b) Նրանք նույնն են և interchangeable են ցանկացած էջի համար",
        "c) Semantic HTML tags են՝ ունեն տարբեր նշանակություններ. <main>՝ էջի հիմնական կոնտենտ, <section>՝ թեմատիկ բաժին, <article>՝ ինքնուրույն բովանդակություն, <aside>՝ ancillary կամ կողային բովանդակություն",
        "d) JavaScript hooks են, որոնք փոխում են DOM-ի կառուցվածքը",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է <form> տարրի նպատակը։",
      options: [
        "a) Տվյալներ հավաքել և ուղարկել server-ին user input-ից",
        "b) Փոփոխել էջի layout-ը CSS-ի միջոցով",
        "c) Տեսողական անիմացիաներ ավելացնել webpage-ին",
        "d) JavaScript-ի ֆունկցիաներ ստեղծել",
      ],
      answer: "a",
    },
    {
      question:
        "Ինչ է <input> ատրիբուտների դերը (օր. type, name, placeholder, required)։",
      options: [
        "a) Նրանք միայն CSS styling-ին են ազդում",
        "b) Նրանք JavaScript event-ներին կապ չեն ունենում",
        "c) Նրանք կառավարում են input field-ի վարքագիծը և տվյալների հավաքման կանոնները. type՝ դաշտի տեսակ, name՝ ուղարկվող անունը, placeholder՝ hint տեքստը, required՝ պարտադիր դաշտ",
        "d) Նրանք միայն պահում են տվյալները localStorage-ում",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է difference defer և async script attribute-ների միջև։",
      options: [
        "a) Երկուսն էլ script-ը նույն պահին բեռնում են, տարբերություն չկա",
        "b) async-ը թույլ է տալիս script-ի execution-ը առանց parsing կոդը դանդաղեցնելու, իսկ defer-ը ստիպում է script-ին սպասել մինչ HTML parsing-ը կավարտվի, ապա կատարում է հերթականությամբ",
        "c) defer-ը օգտագործվում է միայն external scripts-ի համար, async-ը՝ inline scripts-ի համար",
        "d) async-ը կանգնեցնում է rendering-ը, իսկ defer-ը՝ ոչ, բայց execution order-ը միշտ նույնն է",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է <iframe>։",
      options: [
        "a) HTML tag, որը ստեղծում է ֆորմալ input field",
        "b) CSS container, որը օգտագործվում է layout-ի համար",
        "c) HTML tag, որը թույլ է տալիս մտցնել մեկ webpage այլ webpage-ի մեջ",
        "d) JavaScript ֆունկցիա, որը փոխում է DOM-ի կառուցվածքը",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է difference block, inline, inline-block տարրերի միջև։",
      options: [
        "a) Բոլորն ունեն նույն rendering վարքը, տարբերություն չկա",
        "b) Inline և inline-block տարրերը չեն կարող ունենալ width/height, իսկ block տարրերը կարող են",
        "c) Block տարրերը սկսվում են նոր տողից և զբաղեցնում ամբողջ լայնությունը, Inline տարրերը շարքում են և չեն ընդունում width/height, Inline-block-ը կոմբինացիա է՝ inline դիրք և block չափեր",
        "d) Inline-block-ը block տարր է, որը միշտ թաքնված է",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է ARIA attributes-ը։",
      options: [
        "a) Accessibility attributes, որոնք օգտագործվում են այն տարրերի համար, որոնք սովորաբար հասանելի չեն screen readers-ին, օրինակ՝ roles, states, properties",
        "b) CSS attributes, որոնք բարելավում են էջի տեսողական դիզայնը",
        "c) JavaScript functions, որոնք կառավարում են DOM events",
        "d) Server-side security headers",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է tabindex-ը և ինչպես է օգնում accessibility-ին։",
      options: [
        "a) HTML attribute, որը սահմանում է տարրի հերթականությունը keyboard navigation-ի ժամանակ. օգտագործվում է accessibility բարելավելու համար",
        "b) CSS property, որը փոփոխում է տարրի z-index-ը",
        "c) JavaScript event, որը վերահսկում է click-ի ակտիվությունը",
        "d) Server-side attribute, որը սահմանում է resource loading order-ը",
      ],
      answer: "a",
    },
    {
      question:
        "Ինչ է <picture> և <source> տարբերությունը responsive images-ի համար։",
      options: [
        "a) Երկուսն էլ նույնն են և interchangeable են ցանկացած էջի համար",
        "b) <source> օգտագործվում է միայն CSS-ում, <picture>՝ JavaScript-ում",
        "c) <picture> container է, որը պարունակում է մեկ կամ մի քանի <source> տարրեր՝ տարբեր screen sizes կամ resolutions-ի համար, իսկ <img> tag-ը ցուցադրում է fallback image-ը",
        "d) <picture> և <source> օգտագործվում են միայն video embedding-ի համար",
      ],
      answer: "c",
    },
    {
      question: "Ինչու է պետք օգտագործել <label>։",
      options: [
        "a) Որովհետև այն փոխում է input field-ի գույնը",
        "b) Որովհետև այն ավելացնում է CSS animation",
        "c) Որովհետև այն թույլ է տալիս JavaScript-ում գտնել input-ը",
        "d) Որովհետև այն կապում է input field-ի հետ, բարելավում accessibility-ն ու մեծացնում clickable area-ը",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է canonical link-ը։",
      options: [
        "a) HTML tag, որը ցույց է տալիս էջի վերնագրի գույնը",
        "b) CSS property, որը սահմանում է layout-ի hierarchy",
        "c) JavaScript function, որը փոխում է DOM-ի order-ը",
        "d) `<link>` tag, որը ցույց է տալիս search engines-ին, թե որ URL-ը է հիմնական/օրիգինալ ռեսուրսը",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է <noscript> տարրը։",
      options: [
        "a) CSS container, որը կիրառվում է styling-ի համար",
        "b) JavaScript function, որը փոխում է DOM-ը",
        "c) HTML tag, որը պարունակում է լրացուցիչ scripts",
        "d) HTML tag, որը ցուցադրվում է միայն այն դեպքում, երբ browser-ում JavaScript-ը անջատված է կամ չի աշխատում",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է CSS specificity և ինչպես է հաշվարկվում։",
      options: [
        "a) CSS property, որը սահմանում է element-ի գույնը",
        "b) CSS selectors-ի կարևորության արժեք, որը որոշում է, թե որ style-ը հաղթելու է conflict-ի դեպքում. Հաշվում է ըստ inline styles, IDs, classes, attributes, և element selectors",
        "c) JavaScript function, որը փոփոխում է CSS rules-ը runtime-ում",
        "d) Browser-ի cache mechanism, որը պահում է CSS ֆայլերը",
      ],
      answer: "b",
    },
    {
      question: "Ինչ տարբերություն կա reset.css և normalize.css միջև։",
      options: [
        "a) Երկուսն էլ նույնն են և interchangeable են ցանկացած պրոյեկտի համար",
        "b) Reset.css-ը ամբողջովին հանում է browser-ի default styles, իսկ normalize.css-ը պահպանում է օգտակար styles ու միայն համահարթեցնում տարբեր բրաուզերների inconsistencies-ը",
        "c) Normalize.css-ը ավելացնում է animation-ներ, reset.css-ը՝ ոչ",
        "d) Reset.css-ը CSS framework է, normalize.css-ը JavaScript library է",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է CSS box model-ը։",
      options: [
        "a) Բացատրություն է, թե ինչպես է յուրաքանչյուր HTML element ներկայացվում որպես rektangle՝ content, padding, border և margin շերտերով",
        "b) CSS property, որը փոխում է element-ի position-ը",
        "c) JavaScript object, որը պարունակում է element-ի styles",
        "d) CSS framework, որը օգնում է responsive layout ստեղծել",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է box-sizing: border-box; նշանակում։",
      options: [
        "a) Element-ի total width/height հաշվարկվում է այնպես, որ ներառի content, padding և border, առանց margin-ի",
        "b) Այն նույնն է, ինչ default box-sizing: content-box;",
        "c) Այն փոխում է element-ի display property-ը block-ի վրա",
        "d) Այն օգտագործվում է միայն responsive layouts-ի համար",
      ],
      answer: "a",
    },
    {
      question:
        "Ինչ է Flexbox-ի հիմնական property-ները (justify-content, align-items, flex-direction)։",
      options: [
        "a) CSS properties, որոնք միայն փոփոխում են element-ի width/height",
        "b) JavaScript properties, որոնք կառավարում են DOM-ի rendering-ը",
        "c) CSS properties, որոնք վերահսկում են flex container-ի children-ի դասավորությունը, ուղղությունը և տեղավորումը",
        "d) CSS framework classes, որոնք օգտագործվում են responsive layout-ի համար",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է CSS Grid-ը և ինչով է տարբերվում Flexbox-ից։",
      options: [
        "a) Grid framework է, որը պարտադիր օգտագործվում է responsive layouts-ի համար",
        "b) JavaScript library է, որը փոխում է DOM-ի դասավորությունը",
        "c) CSS layout system է, որը թույլ է տալիս ստեղծել երկչափային (rows և columns) դիզայն, մինչդեռ Flexbox-ը հիմնականում մեկ ուղղության (row կամ column) վրա է կենտրոնացած",
        "d) CSS property, որը միայն փոփոխում է element-ի color/size",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է z-index-ը և stacking context-ը։",
      options: [
        "a) z-index-ը սահմանում է element-ի շերտային մակարդակը, stacking context-ը՝ համեմատական coordinate space, որի ներսում z-index-ը գործում է",
        "b) z-index-ը փոխում է element-ի width, stacking context-ը՝ height",
        "c) z-index-ը JavaScript function է, stacking context-ը CSS property է",
        "d) z-index-ը օգտագործվում է միայն Flexbox-ում, stacking context-ը՝ Grid-ում",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է difference visibility:hidden և display:none։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) visibility:hidden փոխում է element-ի color-ը, display:none՝ width/height-ը",
        "c) display:none պահպանում է space-ը, իսկ visibility:hidden՝ ոչ",
        "d) visibility:hidden թաքցնում է element-ը բայց պահպանում է իր տեղը layout-ում, display:none completely հանում է element-ը layout-ից",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է responsive design-ը։",
      options: [
        "a) Դիզայն, որը օգտագործում է միայն fixed-width layouts",
        "b) Վեբ դիզայնի մոտեցում, որը ապահովում է, որ կայքը լավ ցուցադրվի տարբեր սարքերում և էկրանի չափերով",
        "c) CSS framework, որը փոխում է colors ու fonts ըստ device-ի",
        "d) JavaScript library, որը դինամիկ փոխում է layout-ը runtime-ում",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է media query։",
      options: [
        "a) JavaScript function, որը փոխում է CSS styles runtime-ում",
        "b) HTML tag, որը պարունակում է responsive images",
        "c) CSS technique, որը թույլ է տալիս կիրառել տարբեր styles ըստ device-ի width, height, resolution կամ orientation",
        "d) CSS framework class, որը օգտագործվում է responsive layouts-ի համար",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է CSS transition և animation տարբերությունը։",
      options: [
        "a) Transition-ը սահմանում է style changes-ի smooth effect միայն **state change** ժամանակ, իսկ animation-ը թույլ է տալիս ստեղծել **keyframes-ի** հիման վրա անիմացիաներ, որոնք կարող են կրկնվել և ավտոմատ աշխատել",
        "b) Transition-ը օգտագործվում է JavaScript-ում, animation-ը՝ միայն CSS-ում",
        "c) Transition-ը փոխում է միայն colors, animation-ը՝ positions",
        "d) Նրանք նույնն են, տարբերություն չկա",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է CSS variables (--color)։",
      options: [
        "a) CSS variables (custom properties) թույլ են տալիս պահել արժեքներ, որոնք կարող են կրկնապատվել տարբեր selectors-ում և հեշտությամբ փոփոխվել",
        "b) CSS property, որը փոխում է element-ի width/height",
        "c) JavaScript object, որը պարունակում է CSS rules",
        "d) CSS framework class, որը ստեղծում է responsive colors",
      ],
      answer: "a",
    },
    {
      question:
        "Ինչ է pseudo-class (:hover, :focus) և pseudo-element (::before, ::after)։",
      options: [
        "a) Pseudo-classes օգտագործվում են JavaScript event handling-ի համար, pseudo-elements՝ DOM-ի փոփոխության համար",
        "b) Երկուսն էլ օգտագործվում են միայն CSS variables-ին փոխելու համար",
        "c) Pseudo-classes ընտրում են element-ի state (օր. :hover, :focus), pseudo-elements ստեղծում են/ստիլավորում են virtual parts element-ի մեջ (::before, ::after)",
        "d) Pseudo-classes և pseudo-elements նույնն են, տարբերություն չկա",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է BEM մեթոդոլոգիան։",
      options: [
        "a) CSS framework, որը ստեղծում է responsive layouts",
        "b) JavaScript library, որը կառավարում է DOM-ի events",
        "c) CSS naming convention, որը օգնում է կազմակերպել class-ները block-element-modifier սկզբունքով",
        "d) HTML tag, որը օգտագործվում է accessibility-ի համար",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է critical CSS-ը։",
      options: [
        "a) CSS code, որը պարունակում է բոլոր կայքի styles-ը՝ ամբողջ էջի համար",
        "b) JavaScript function, որը inject է անում CSS runtime-ում",
        "c) CSS framework class, որը ստեղծում է responsive layout",
        "d) Փոքր subset CSS-ի, որը անհրաժեշտ է **above-the-fold content**-ը արագ ցուցադրելու համար, նախքան ամբողջ stylesheet-ը բեռնվի",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է object-fit property-ն։",
      options: [
        "a) CSS property, որը սահմանում է, թե ինչպես պետք է բեռնված image կամ video հարմարվի իր container-ի չափերին",
        "b) JavaScript function, որը փոխում է image source runtime-ում",
        "c) CSS variable, որը պահում է image dimensions",
        "d) HTML attribute, որը սահմանում է video playback options",
      ],
      answer: "a",
    },
    {
      question:
        "Ինչ է difference relative, absolute, fixed, sticky position-ների միջև։",
      options: [
        "a) Նրանք բոլորը նույնն են, տարբերություն չկա",
        "b) Նրանք միայն փոխում են element-ի width/height",
        "c) CSS position properties, որոնք վերահսկում են element-ի դիրքը՝ relative՝ ըստ սովորական flow, absolute՝ ըստ nearest positioned ancestor, fixed՝ viewport-ի նկատմամբ, sticky՝ scroll-ի ընթացքում փոխվում է",
        "d) JavaScript functions, որոնք կառավարում են DOM-ի rendering-ը",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է CSS cascade-ը։",
      options: [
        "a) CSS mechanism, որը որոշում է, թե conflict ունեցող style rules-ից որն է կիրառվելու element-ի վրա, հիմնված selector specificity, importance (!important) և order վրա",
        "b) CSS property, որը փոխում է element-ի color gradient",
        "c) JavaScript function, որը inject է անում CSS runtime-ում",
        "d) CSS framework, որը ստեղծում է responsive layout",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է CSS specificity hierarchy-ի կարգը։",
      options: [
        "a) CSS properties-ի priority ըստ alphabetic order",
        "b) CSS selectors-ի priority՝ որոշում է, թե conflict ունեցող rules-ից որն է կիրառվելու element-ի վրա",
        "c) JavaScript object, որը պահում է CSS rules order-ը",
        "d) CSS framework class-ների hierarchy",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է difference rem և em units-ի միջև։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) em-ն միշտ կախված է viewport-ի չափից, rem-ը՝ parent element-ից",
        "c) em-ը հարաբերական է **parent element**-ի font-size-ին, իսկ rem-ը հարաբերական է **root (html) element**-ի font-size-ին",
        "d) em-ը օգտագործվում է միայն margins-ի համար, rem-ը՝ padding-ի համար",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է hoisting-ը JavaScript-ում։",
      options: [
        "a) JavaScript մեխանիզմ, որի միջոցով **variable** և **function declarations** տեղափոխվում են իրենց scope-ի վերևում compile time-ի ընթացքում",
        "b) JavaScript function, որը փոխում է DOM-ի rendering order-ը",
        "c) CSS property, որը փոխում է element-ի z-index",
        "d) JavaScript framework, որը օգտագործվում է asynchronous operations-ի համար",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է difference == և === JavaScript-ում։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) == կատարում է **type coercion**-ով համեմատություն, === կատարում է **strict comparison** առանց type conversion",
        "c) == օգտագործվում է objects-ի համար, ===՝ numbers-ի համար",
        "d) == փոխում է variable-ը type, ===՝ չի փոխում",
      ],
      answer: "b",
    },
    {
      question:
        "Ինչ է scope-ը և ինչ տարբերություն կա function scope և block scope միջև։",
      options: [
        "a) Scope-ը JavaScript object է, որը պահում է variable values",
        "b) Scope-ը տվյալների հասանելիության տիրույթն է, function scope-ը սահմանվում է function-ի ներսում, block scope-ը՝ `{}` block-ի ներսում, let/const variables-ի համար",
        "c) Function scope-ը օգտագործվում է միայն var-ի համար, block scope-ը՝ միայն functions-ի համար",
        "d) Scope-ը CSS property է, որը սահմանում է visibility-ը",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է closure-ը և որտեղ է օգտագործվում JavaScript-ում։",
      options: [
        "a) Closure-ը JavaScript object է, որը պահում է DOM nodes",
        "b) Closure-ը ֆունկցիա է, որը կարող է հիշել և հասանելի լինել իր ստեղծման scope-ի variables-ին, նույնիսկ երբ այն execution context-ը ավարտվել է",
        "c) Closure-ը CSS property է, որը սահմանում է element-ի visibility",
        "d) Closure-ը JavaScript framework է asynchronous operations-ի համար",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է lexical environment-ը JavaScript-ում։",
      options: [
        "a) JavaScript object է, որը պահում է միայն DOM elements",
        "b) Լոկացիան, որտեղ ֆունկցիան ստեղծվել է, և այն պահում է variable bindings ու parent environment-ի հասանելիությունը",
        "c) CSS property, որը սահմանում է element-ի layout",
        "d) JavaScript framework asynchronous code-ի համար",
      ],
      answer: "b",
    },
    {
      question:
        "Ինչ է IIFE (Immediately Invoked Function Expression) JavaScript-ում։",
      options: [
        "a) Ֆունկցիա, որը ստեղծվում է և անմիջապես կոչվում է հենց ստեղծման պահին՝ առանց լրացուցիչ invocation-ի",
        "b) JavaScript object, որը պահում է DOM nodes",
        "c) CSS property, որը փոխում է element-ի display",
        "d) JavaScript framework asynchronous operations-ի համար",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է callback function-ը JavaScript-ում։",
      options: [
        "a) Ֆունկցիա, որը պահվում է object-ի մեջ, բայց երբեք չի կատարվում",
        "b) Ֆունկցիա, որը փոխանցվում է որպես argument մեկ այլ ֆունկցիայի մեջ և **կատարվում է** որոշակի ժամանակ կամ իրադարձության ժամանակ",
        "c) CSS property, որը փոխում է element-ի color",
        "d) JavaScript framework method asynchronous operations-ի համար",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է Promise-ը JavaScript-ում։",
      options: [
        "a) JavaScript object, որը պահում է CSS rules",
        "b) Ֆունկցիա, որը փոխում է DOM layout",
        "c) CSS framework, որը օգտագործվում է responsive layouts-ի համար",
        "d) Object, որը ներկայացնում է asynchronous operation-ի ավարտման կամ failure-ի արժեքը, և թույլ է տալիս chaining օգտագործելով then/catch/finally",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է async/await JavaScript-ում և ինչպես է աշխատում։",
      options: [
        "a) CSS properties, որոնք փոփոխում են animation timing",
        "b) JavaScript functions, որոնք փոխում են DOM layout",
        "c) JavaScript framework asynchronous operations-ի համար",
        "d) Async/await սինթաքսը թույլ է տալիս գրել asynchronous code այնպես, կարծես այն synchronous է, օգտագործելով async function և await operator",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է Event Loop-ը JavaScript-ում։",
      options: [
        "a) CSS property, որը փոխում է animation timing",
        "b) JavaScript object, որը պահում է DOM nodes",
        "c) Mechanism, որը վերահսկում է execution stack-ն ու message queue-ն, և ապահովում է asynchronous callbacks-ի կարգավորումը",
        "d) JavaScript framework asynchronous operations-ի համար",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է difference between call, apply, bind JavaScript-ում։",
      options: [
        "a) Նրանք նույնն են, տարբերություն չկա",
        "b) call-ը և apply-ը օգտագործվում են միայն arrays-ի համար, bind-ը՝ objects-ի համար",
        "c) call-ը վերագրում է context-ին ու անմիջապես կանչում ֆունկցիան, apply-ը նույնն է, բայց arguments-ը տալիս է որպես array, bind-ը ստեղծում է նոր ֆունկցիա տվյալ context-ով առանց անմիջապես կանչելու",
        "d) call-ը և bind-ը փոխում են DOM-ը, apply-ը փոխում է CSS-ը",
      ],
      answer: "c",
    },
    {
      question:
        "Ինչ է this keyword-ը JavaScript-ում և ինչպես է գործում տարբեր context-ներում։",
      options: [
        "a) this-ը ցույց է տալիս այն object-ը, որի կոնտեքստում ֆունկցիան կամ method-ը կանչվում է",
        "b) this-ը պահում է բոլոր global variables-ը",
        "c) this-ը CSS property է, որը փոխում է element-ի position",
        "d) this-ը JavaScript framework method է asynchronous code-ի համար",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է prototype chain-ը JavaScript-ում։",
      options: [
        "a) JavaScript function, որը պահում է CSS rules",
        "b) Mekhanizm, որը թույլ է տալիս objects-ին ժառանգել properties և methods այլ objects-ից, հետևելով chain-ի վերադաս object-ներին",
        "c) CSS property, որը փոխում է element-ի layout",
        "d) JavaScript framework asynchronous code-ի համար",
      ],
      answer: "b",
    },
    {
      question:
        "Ինչ է difference shallow copy և deep copy միջև JavaScript-ում։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) Shallow copy-ն ստեղծում է copy միայն primitive values-ի համար, deep copy-ն՝ միայն objects-ի համար",
        "c) Shallow copy-ն ստեղծում է նոր object-ի առաջին մակարդակը, բայց nested objects-ը դեռ reference է պահում, deep copy-ն ստեղծում է **completely independent copy** բոլոր nested objects-ով",
        "d) Shallow copy-ը օգտագործվում է arrays-ի համար, deep copy-ը՝ strings-ի համար",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է destructuring-ը JavaScript-ում։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) JavaScript mechanism, որը թույլ է տալիս **հասանել array կամ object values** և assign անել փոփոխականներին հարմար ձևով",
        "c) JavaScript function, որը պահում է DOM nodes",
        "d) JavaScript framework method asynchronous operations-ի համար",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է spread operator-ը JavaScript-ում։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) JavaScript operator (...), որը թույլ է տալիս **expand անել array կամ object values** նոր array/object ստեղծելիս",
        "c) JavaScript function, որը պահում է DOM nodes",
        "d) JavaScript framework method asynchronous operations-ի համար",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է pure function-ը JavaScript-ում։",
      options: [
        "a) Ֆունկցիա, որը փոխում է DOM-ը",
        "b) Ֆունկցիա, որը օգտագործվում է միայն asynchronous operations-ի համար",
        "c) Ֆունկցիա, որը փոխում է global variables",
        "d) Ֆունկցիա, որը միշտ վերադարձնում է նույն output-ը նույն input-ի համար և չունի side effects",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է debounce և throttle JavaScript-ում։",
      options: [
        "a) CSS properties, որոնք սահմանում են animation timing",
        "b) JavaScript functions, որոնք ստեղծում են DOM nodes",
        "c) Async functions, որոնք օգտագործվում են fetch API-ի հետ",
        "d) Techniques, որոնք վերահսկում են function execution frequency-ն՝ ըստ events-ի, որպեսզի performance-ը բարելավվի: Debounce՝ միացնում է function-ը **հետաձգված**՝ վերջին event-ի վրա, Throttle՝ սահմանում է **interval** execution-ի միջև",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է JSON.stringify և JSON.parse JavaScript-ում։",
      options: [
        "a) CSS properties, որոնք փոփոխում են element-ի colors",
        "b) JavaScript functions, որոնք փոխում են DOM layout",
        "c) JavaScript methods, որոնք ստեղծում են asynchronous requests",
        "d) JSON.stringify-ը object-ը վերածում է string-ի, JSON.parse-ը string-ը վերածում է object-ի",
      ],
      answer: "d",
    },
    {
      question:
        "Ինչ է typeof և instanceof JavaScript-ում, և ինչ տարբերություն կա։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) typeof վերադարձնում է variable-ի primitive type-ը որպես string, instanceof ստուգում է object-ի prototype chain-ն՝ որոշելու համար, թե այն կոնկրետ constructor-ի instance է",
        "c) typeof օգտագործվում է միայն objects-ի համար, instanceof՝ միայն strings-ի համար",
        "d) typeof փոխում է variable-ի type, instanceof՝ չի փոխում",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է NaN և ինչպես ստուգել JavaScript-ում։",
      options: [
        "a) CSS property, որը սահմանում է element-ի visibility",
        "b) JavaScript object, որը պահում է DOM nodes",
        "c) JavaScript function, որը փոխում է array values",
        "d) NaN (Not-a-Number) ներկայացնում է ոչ համարվող թվային արժեք, ստուգվում է isNaN() կամ Number.isNaN() մեթոդներով",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է typeof null JavaScript-ում։",
      options: ["a) number", "b) string", "c) boolean", "d) object"],
      answer: "d",
    },
    {
      question: "Ինչ է event delegation-ը JavaScript-ում։",
      options: [
        "a) Տեխնիկա, երբ event listener-ը ավելացվում է parent element-ին և պատահած events-ը handle- արվում է համապատասխան child elements-ի վրա",
        "b) Ֆունկցիա, որը ստեղծում է նոր DOM element",
        "c) CSS property, որը փոխում է element-ի hover state",
        "d) JavaScript framework asynchronous operations-ի համար",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է DOM traversal-ը JavaScript-ում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) JavaScript mechanism, որը թույլ է տալիս **գնալ DOM-ի մեկ element-ից մյուսը**, գտնել parent, child, sibling nodes և փոխազդել նրանց հետ",
        "c) JavaScript function, որը պահում է DOM nodes",
        "d) JavaScript framework asynchronous operations-ի համար",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է difference between for...of և for...in JavaScript-ում։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) for...in օգտագործվում է միայն numbers-ի համար, for...of՝ միայն strings-ի համար",
        "c) for...in iterates over **object keys**, for...of iterates over **iterable values** (arrays, strings, maps, sets)",
        "d) for...in փոխում է array, for...of՝ չի փոխում",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է JSX-ը React-ում։",
      options: [
        "a) JavaScript extension, որը թույլ է տալիս գրել HTML-like syntax JS code-ի ներսում",
        "b) CSS framework, որը օգտագործվում է React components-ի համար",
        "c) JavaScript object, որը պահում է DOM nodes",
        "d) React method asynchronous operations-ի համար",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է Virtual DOM-ը React-ում։",
      options: [
        "a) Բրաուզերի DOM-ի իրական copy",
        "b) CSS property, որը փոխում է element-ի layout",
        "c) Lightweight in-memory representation of the real DOM, որը React-ը օգտագործում է performance optimization-ի համար",
        "d) JavaScript function asynchronous operations-ի համար",
      ],
      answer: "c",
    },
    {
      question:
        "Ինչ է difference between controlled և uncontrolled components React-ում։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) Controlled components օգտագործվում են միայն class components-ում, uncontrolled՝ միայն functional components-ում",
        "c) Controlled components-ի value-ը կառավարում է React state-ը, uncontrolled components-ը վերահսկվում է DOM-ի կողմից",
        "d) Controlled components փոփոխում են CSS-ը, uncontrolled՝ չեն փոխում",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է props drilling-ը React-ում և ինչպես կարելի է խուսափել։",
      options: [
        "a) CSS property, որը սահմանում է element-ի visibility",
        "b) Ֆունկցիա, որը փոխում է DOM layout",
        "c) Պապից երեխա components-ներին props-երի փոխանցման բազմաթիվ մակարդակների արդյունքում տվյալների անցումը, որը դժվարացնում է maintenance-ը. Խուսափելու համար օգտագործվում է Context API կամ state management libraries",
        "d) JavaScript framework asynchronous operations-ի մեթոդ",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է lifting state up React-ում։",
      options: [
        "a) State-ը փոխանցել child component-ից sibling component-ին",
        "b) State-ը տեղափոխել **սովորաբար parent component**-ին, որպեսզի այն համացանցային լինի մի քանի child components-ի համար",
        "c) State-ը պահել միայն local storage-ում",
        "d) State-ը փոխել CSS properties-ի միջոցով",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է difference between useState և useRef React-ում։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) useState օգտագործվում է միայն class components-ում, useRef՝ միայն functional components-ում",
        "c) useState պահում է DOM nodes, useRef՝ պահում է CSS properties",
        "d) useState պահում է state և trigger անում է re-render, useRef պահում է mutable value առանց re-render-ի",
      ],
      answer: "d",
    },
    {
      question:
        "Ինչ է useEffect hook-ը React-ում և ինչու է dependency array-ը կարևոր։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) useEffect միայն DOM references պահելու hook է",
        "c) useEffect asynchronous function է, որը պահում է state variables",
        "d) useEffect hook-ը թույլ է տալիս իրականացնել side effects (fetch, subscriptions, DOM updates) functional components-ում, իսկ dependency array-ը որոշում է, երբ effect-ը պետք է կատարվի",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է cleanup function-ը useEffect hook-ում React-ում։",
      options: [
        "a) Ֆունկցիա, որը կատարվում է **effect-ի unmount** կամ նախորդ execution-ից առաջ, որպեսզի ազատի resources կամ չեղարկի subscriptions",
        "b) CSS property, որը վերականգնում է element-ի layout",
        "c) JavaScript function, որը պահում է DOM nodes",
        "d) Hook, որը պահում է state variables",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է React Context API-ն և ինչու է օգտագործվում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) JavaScript function, որը պահում է DOM nodes",
        "c) React hook, որը միայն պահում է local state",
        "d) Mechanism, որը թույլ է տալիս share անել data-ը components-ի միջև առանց props drilling",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է React.memo և ինչ է անում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Higher-order component, որը предотвращает unnecessary re-renders, եթե props չեն փոխվել",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է useCallback hook-ը React-ում և երբ է պետք օգտագործել։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Hook, որը պահպանում է ֆունկցիայի instance-ը, որպեսզի **մինչև dependencies-ը փոխվի** այն նույնը մնա և կանխի unnecessary re-renders",
      ],
      answer: "d",
    },
    {
      question:
        "Ինչ է useMemo hook-ը React-ում և ինչ տարբերություն ունի useCallback hook-ից։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահպանում է state variables",
        "c) Hook, որը memoizes **computed value**, մինչդեռ useCallback memoizes **function instance**",
        "d) Hook, որը ստեղծում է DOM nodes",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է reconciliation process-ը React-ում։",
      options: [
        "a) React-ի գործընթացը, որի միջոցով այն համեմատում է Virtual DOM-ի նոր և հին states-ը և որոշում, թե ինչ փոփոխություններ պետք է իրական DOM-ում անել",
        "b) CSS property, որը փոխում է element-ի layout",
        "c) JavaScript function, որը պահում է DOM nodes",
        "d) Hook, որը պահում է state variables",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է key prop-ի դերը React-ում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) Դիմում է React-ին նույնացնելու list items-ը, որպեսզի re-render-ները լինեն արդյունավետ և predictable",
        "d) JavaScript function, որը ստեղծում է DOM nodes",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է lazy loading React-ում և ինչու է օգտագործվում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Տեխնիկա, որը թույլ է տալիս **հետաձգել component-ի load-ը**, մինչև այն իրականում անհրաժեշտ լինի, բարելավելով performance",
        "c) Hook, որը պահում է state variables",
        "d) JavaScript function, որը ստեղծում է DOM nodes",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է React Suspense և ինչի համար է օգտագործվում։",
      options: [
        "a) Component, որը թույլ է տալիս handle անել loading states asynchronous components-ի համար, օրինակ՝ lazy-loaded components",
        "b) CSS property, որը փոխում է element-ի visibility",
        "c) Hook, որը պահում է state variables",
        "d) JavaScript function, որը ստեղծում է DOM nodes",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է React Error Boundary և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Component, որը բռնում է runtime errors իր child components-ում և թույլ է տալիս gracefully handle անել դրանք, առանց ամբողջ app-ը crash անելու",
      ],
      answer: "d",
    },
    {
      question:
        "Ինչ է difference between class component lifecycle methods և hooks equivalents React-ում։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) Lifecycle methods օգտագործվում են միայն functional components-ում, hooks՝ միայն class components-ում",
        "c) Lifecycle methods օգտագործվում են class components-ում (componentDidMount, componentDidUpdate, componentWillUnmount), hooks equivalents (useEffect, useLayoutEffect) օգտագործվում են functional components-ում և կատարում են նման side effects",
        "d) Lifecycle methods փոփոխում են CSS properties, hooks փոփոխում են DOM nodes",
      ],
      answer: "c",
    },
    {
      question:
        "Ինչ է HOC (Higher-Order Component) React-ում և ինչու է օգտագործվում։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Function, որը ընդունում է component և վերադարձնում enhanced component, որը կարող է ունենալ լրացուցիչ props կամ behavior",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է React portal և ինչու է օգտագործվում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Mechanism, որը թույլ է տալիս render անել child component-ի content այլ DOM node-ի մեջ, տարբեր parent hierarchy-ից",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է Redux-ը և ինչ խնդիր է լուծում React հավելվածում։",
      options: [
        "a) CSS framework, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է local state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) State management library, որը թույլ է տալիս centralized, predictable state պահել և հեշտացնել data flow-ը components-ի միջև",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է Redux store-ը և ինչի համար է օգտագործվում։",
      options: [
        "a) Centralized object, որը պահում է ամբողջ application state-ը և տրամադրում access այն components-ին",
        "b) Hook, որը պահում է local state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) CSS property, որը փոխում է element-ի layout",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է Redux reducer-ը և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է local state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Pure function, որը ստանում է current state և action, և վերադարձնում նոր state ըստ action-ի",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է Redux action-ը և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) Object, որը նկարագրում է state-ում կատարելիք փոփոխությունը և ունի `type` property",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Hook, որը պահում է local state variables",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է Redux dispatch և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է local state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Function, որը ուղարկում է action-ը store-ին, որպեսզի reducer-ը փոփոխի state-ը",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է Redux combineReducers և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է local state variables",
        "c) Function, որը միավորում է մի քանի reducers-ը մեկ root reducer-ի մեջ, որպեսզի store-ը կարողանա նրանց միաժամանակ կառավարել",
        "d) JavaScript function, որը ստեղծում է DOM nodes",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է Redux middleware և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է local state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Function, որը intercepts actions πριν դրանք հասնեն reducer-ին և թույլ է տալիս ավելացնել լրացուցիչ behavior, օրինակ՝ logging, async operations կամ error handling",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է Redux Thunk և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) Hook, որը պահում է local state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Redux middleware, որը թույլ է տալիս գրել action creators, որոնք վերադառնում են ֆունկցիա՝ async operations կատարելու համար, ոչ միայն plain objects",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է Redux Saga և ինչի համար է օգտագործվում։",
      options: [
        "a) Redux middleware, որը օգտագործում է generator functions՝ side effects (async operations, API calls) կառավարելու համար",
        "b) CSS property, որը փոխում է element-ի layout",
        "c) Hook, որը պահում է local state variables",
        "d) JavaScript function, որը ստեղծում է DOM nodes",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է difference between React Context API և Redux։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) Context API օգտագործվում է **small-scale state sharing**-ի համար, իսկ Redux նախատեսված է **large-scale, complex state management**-ի համար, ունի middleware, devtools և predictable state flow",
        "c) Context API միայն class components-ում է, Redux միայն functional components-ում",
        "d) Context API պահում է DOM nodes, Redux փոխում է CSS properties",
      ],
      answer: "b",
    },
    {
      question:
        "Ինչ է useSelector և useDispatch hooks-երի դերը React-Redux-ում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hooks, որոնք պահում են local state variables",
        "c) useSelector է ընտրում state slice-ը store-ից, useDispatch ուղարկում է actions store-ին",
        "d) JavaScript functions, որոնք ստեղծում են DOM nodes",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է immutable data և ինչու է կարևոր Redux-ում։",
      options: [
        "a) Data, որը կարող է փոփոխվել ցանկացած ժամանակ առանց խնդիրների",
        "b) CSS property, որը փոխում է element-ի layout",
        "c) Data, որը չի փոփոխվում առկա state-ի վրա, ամեն փոփոխություն վերադարձնում է նոր object/array, ինչը կարևոր է predictable state և proper re-rendering-ի համար",
        "d) Hook, որը պահում է local state variables",
      ],
      answer: "c",
    },
    {
      question:
        "Ինչ է difference between synchronous և asynchronous action creators Redux-ում։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) Synchronous action creators օգտագործվում են DOM updates-ի համար, asynchronous՝ CSS changes-ի համար",
        "c) Synchronous action creators անմիջապես վերադարձնում են action object, իսկ asynchronous action creators կարող են վերադարձնել function (thunk) կամ օգտագործել saga՝ async operations կատարելու համար",
        "d) Synchronous action creators ստեղծում են DOM nodes, asynchronous՝ պահում state variables",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է Redux DevTools և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է local state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Browser extension և library, որը թույլ է տալիս visualize անել state changes, time-travel debugging, inspect actions և store state",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է selector-ը Redux-ում և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոխում է element-ի layout",
        "b) Hook, որը պահում է local state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Function, որը վերցնում է store state-ը և վերադարձնում միայն անհրաժեշտ slice կամ derived data, որպեսզի components-ը կարողանա subscribe անել",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է TypeScript-ի առավելությունը JavaScript-ի համեմատ։",
      options: [
        "a) CSS framework, որը փոփոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) Typed superset of JavaScript, որը ավելացնում է **static type checking**, IntelliSense, և օգնում է catch անել errors compile time-ին",
        "d) JavaScript function, որը ստեղծում է DOM nodes",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է TypeScript type inference և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) TypeScript-ը ինքնուրույն որոշում է variable-ի կամ expression-ի type, առանց explicit type-ի սահմանման",
        "d) JavaScript function, որը ստեղծում է DOM nodes",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է TypeScript interface և ինչի համար է օգտագործվում։",
      options: [
        "a) Blueprint, որը նկարագրում է object-ի structure, այն կարող է սահմանել properties, methods և օգտագործվում է type safety ապահովելու համար",
        "b) Hook, որը պահում է state variables",
        "c) CSS property, որը փոխում է element-ի layout",
        "d) JavaScript function, որը ստեղծում է DOM nodes",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է TypeScript type alias և ինչի համար է օգտագործվում։",
      options: [
        "a) Blueprint, որը նկարագրում է object-ի structure",
        "b) CSS property, որը փոխում է element-ի layout",
        "c) Hook, որը պահում է state variables",
        "d) Custom type name, որը կարող է represent անել primitive types, object types, union types կամ tuples և օգտագործվում է type safety ապահովելու համար",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է difference between TypeScript type և interface։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) Interface-ն օգտագործվում է միայն class components-ում, type-ը միայն functional components-ում",
        "c) Type կարող է represent անել primitive types, unions, tuples, ενώ interface միայն objects և classes-ի structures",
        "d) TypeScript type-ը պահում է DOM nodes, interface-ը պահում է CSS properties",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է TypeScript enum և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Special type, որը թույլ է տալիս ստեղծել named constants, որոնցով կարող ենք ավելի readable և maintainable code ունենալ",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է TypeScript union type և ինչի համար է օգտագործվում։",
      options: [
        "a) Type, որը ներկայացնում է միայն object structure",
        "b) Type, որը կարող է represent անել մի քանի types, օրինակ՝ number | string, որպեսզի value կարող է լինել այս types-ից որևէ մեկը",
        "c) CSS property, որը փոխում է element-ի layout",
        "d) Hook, որը պահում է state variables",
      ],
      answer: "b",
    },
    {
      question:
        "Ինչ է TypeScript intersection type և ինչի համար է օգտագործվում։",
      options: [
        "a) Type, որը ներկայացնում է միայն object structure",
        "b) Hook, որը պահում է state variables",
        "c) CSS property, որը փոխում է element-ի layout",
        "d) Type, որը միավորում է մի քանի types և ստացվում է type, որը ունենում է բոլոր combined types-ի properties",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է TypeScript keyof օպերատորը և ինչի համար է օգտագործվում։",
      options: [
        "a) Օպերատոր, որը վերադարձնում է object-ի keys-ների union type",
        "b) Hook, որը պահում է state variables",
        "c) CSS property, որը փոխում է element-ի layout",
        "d) JavaScript function, որը ստեղծում է DOM nodes",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է TypeScript generic type և ինչի համար է օգտագործվում։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) JavaScript function, որը ստեղծում է DOM nodes",
        "d) Type, որը թույլ է տալիս գրել reusable code, որը աշխատում է տարբեր types-ի հետ՝ type-safe եղանակով",
      ],
      answer: "d",
    },
    {
      question:
        "Ինչ է TypeScript optional property և ինչի համար է օգտագործվում։",
      options: [
        "a) Object property, որը պարտադիր չէ օբյեկտում, նշվում է '?' հետ, օգտագործվում է ավելի ճկուն type definitions-ի համար",
        "b) Hook, որը պահում է state variables",
        "c) CSS property, որը փոփոխում է element-ի layout",
        "d) JavaScript function, որը ստեղծում է DOM nodes",
      ],
      answer: "a",
    },
    {
      question:
        "Ինչ է TypeScript readonly property և ինչի համար է օգտագործվում։",
      options: [
        "a) Object property, որը միայն կարդալու է, փոփոխել հնարավոր չէ, օգտագործվում է immutable data ստեղծելու համար",
        "b) Hook, որը պահում է state variables",
        "c) CSS property, որը փոփոխում է element-ի layout",
        "d) TypeScript operator, որը վերադարձնում է object-ի keys",
      ],
      answer: "a",
    },
    {
      question:
        "Ինչ են TypeScript-ի any, unknown, never type-երը և ինչի համար են օգտագործվում։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) JS/TypeScript construct, որը կարող է represent անել տարբեր արժեքներ կամ exceptional cases",
        "d) Special types՝ any՝ allows any value, unknown՝ type-safe any, never՝ represents values that never occur",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է difference between null և undefined TypeScript-ում։",
      options: [
        "a) Երկուսն էլ նույնն են, տարբերություն չկա",
        "b) null՝ ցուցադրում է մի deliberately empty value, իսկ undefined՝ նշանակում է, որ variable-ը չի որոշվել կամ չի ստանա արժեք",
        "c) null օգտագործվում է միայն string types-ի համար, undefined միայն number types-ի համար",
        "d) null և undefined օգտագործվում են CSS properties-ի համար",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է JavaScript strict mode և ինչի համար է օգտագործվում։",
      options: [
        "a) Mode, որը ստիպում է JavaScript engine-ին enforce stricter parsing և error checking, կանխարգելելով որոշ սխալների ստեղծումը",
        "b) Hook, որը պահում է state variables",
        "c) CSS property, որը փոփոխում է element-ի layout",
        "d) JS function, որը ստեղծում է DOM nodes",
      ],
      answer: "a",
    },
    {
      question: "Ինչպե՞ս կարելի է օպտիմալացնել React հավելվածը։",
      options: [
        "a) Օգտագործելով React hooks, context և state",
        "b) Օգտագործելով code splitting, React.memo, useMemo, useCallback, lazy loading, virtualization, և անպետք re-render-ները նվազեցնելով",
        "c) Լրացնելով բոլոր components-ները CSS-ով",
        "d) Հավելվածը տեղափոխելով server-side",
      ],
      answer: "b",
    },
    {
      question:
        "Ինչ է lazy loading և code splitting React-ում և ինչի համար են օգտագործվում։",
      options: [
        "a) CSS properties, որոնք փոխում են element-ի layout",
        "b) Hooks, որոնք պահում են state variables",
        "c) JS/React construct կամ value",
        "d) Techniques, որոնք թույլ են տալիս components կամ modules-ի կոդը բեռնել միայն այն ժամանակ, երբ դա անհրաժեշտ է, նվազեցնելով initial bundle size և արագացնելով հավելվածի loading-ը",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է memoization և ինչի համար է օգտագործվում։",
      options: [
        "a) Hook, որը պահում է state variables",
        "b) CSS property, որը փոփոխում է element-ի layout",
        "c) JS/React construct կամ value",
        "d) JS/React technique, որը պահպանում է function-ի կամ calculation-ի արդյունքը cache-ում, որպեսզի հաջորդ անգամ այն նույն input-ով ավելի արագ վերադարձվի",
      ],
      answer: "d",
    },
    {
      question:
        "Ինչ է React.memo, useMemo, useCallback դերը և երբ են օգտագործվում։",
      options: [
        "a) CSS properties, որոնք փոխում են element-ի layout",
        "b) Hooks, որոնք պահում են local state variables",
        "c) Techniques/hooks, որոնք օգնում են performance optimization անել՝ re-renders նվազեցնելով և expensive calculations կամ functions cache անելով",
        "d) JS/React construct կամ value",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է bundle size և ինչպես կարելի է նվազեցնել այն React-ում։",
      options: [
        "a) CSS property, որը փոփոխում է element-ի layout",
        "b) Hook, որը պահում է state variables",
        "c) JS/React construct կամ value",
        "d) Կոդի ընդհանուր չափը, որը բեռնվում է browser-ում, որը կարելի է նվազեցնել՝ օգտագործելով code splitting, lazy loading, tree shaking, և unused dependencies հեռացնելով",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է tree-shaking և ինչի համար է օգտագործվում։",
      options: [
        "a) Technique, որը հեռացնում է ոչ օգտագործվող code-ը final bundle-ից, նվազեցնելով bundle size և բարելավելով performance",
        "b) Hook, որը պահում է state variables",
        "c) CSS property, որը փոփոխում է element-ի layout",
        "d) JS/React construct կամ value",
      ],
      answer: "a",
    },
    {
      question: "Ինչ է virtual scrolling և ինչի համար է օգտագործվում։",
      options: [
        "a) Hook, որը պահում է state variables",
        "b) CSS property, որը փոփոխում է element-ի layout",
        "c) JS/React construct կամ value",
        "d) Technique, որը ցուցադրում է միայն viewport-ում գտնվող elements, մեծ lists-ի performance բարելավելու համար",
      ],
      answer: "d",
    },
    {
      question: "Ինչ է prefetch / preload և ինչ տարբերություն ունեն։",
      options: [
        "a) Techniques, որոնք օգտագործվում են միայն CSS բեռնումը օպտիմալացնելու համար",
        "b) JS/React construct, որը նախատեսված է resource management-ի համար",
        "c) Network optimization technique, որը օգնում է loading time նվազեցնել",
        "d) Techniques, որոնք բեռնում են resources. preload-ը բեռնում է assets-ը անմիջապես օգտագործման համար, prefetch-ը բեռնում է հաջորդ navigation-ի կամ πιθαν future use-ի համար",
      ],
      answer: "d",
    },
    {
      question:
        "Ինչ է SSR (Server Side Rendering) և ինչի համար է օգտագործվում։",
      options: [
        "a) Hook, որը պահում է state variables",
        "b) Technique, որի ընթացքում React components-ը render-վում է server-ի կողմից և արդեն HTML-ով ուղարկվում browser-ին, բարելավելով SEO և initial load performance",
        "c) CSS property, որը փոխում է element-ի layout",
        "d) JS/React construct կամ value",
      ],
      answer: "b",
    },
    {
      question: "Ինչ է hydration-ը React-ում և ինչի համար է օգտագործվում։",
      options: [
        "a) JS/React construct կամ value",
        "b) Web technique կամ concept",
        "c) JS/React construct կամ value",
        "d) React process, որի ընթացքում browser-ը վերցնում է server-side rendered HTML-ը և կապում այն React-ի event listeners-ների հետ, որպեսզի page-ը դառնա interactive",
      ],
      answer: "d",
    },
    {
      question:
        "Ինչ է accessibility (վեբ մատչելիություն) և ինչի համար է օգտագործվում։",
      options: [
        "a) JS/React construct կամ value",
        "b) Web technique կամ concept",
        "c) Techniques, կանոններ և practices, որոնք ապահովում են, որ web հավելվածը հասանելի լինի բոլոր օգտատերերի, ներառյալ այն, ովքեր ունեն տեսողական, լսողական կամ շարժողական սահմանափակումներ",
        "d) CSS property, որը փոփոխում է element-ի layout",
      ],
      answer: "c",
    },
    {
      question:
        "Ինչ է ARIA role-ը և ինչի համար է օգտագործվում web accessibility-ում։",
      options: [
        "a) JS/React construct կամ value",
        "b) Web technique կամ concept",
        "c) CSS property, որը փոփոխում է element-ի layout",
        "d) Attribute, որը սահմանում է element-ի semantic role-ը accessibility tools-ի համար, օգնելով screen readers և assistive technologies-ը ճիշտ կարդալ ու interpret անել content-ը",
      ],
      answer: "d",
    },
    {
      question:
        "Ինչ է tabindex և focus management-ը, և ինչի համար են օգտագործվում accessibility-ում։",
      options: [
        "a) JS/React construct կամ value",
        "b) CSS property, որը փոփոխում է element-ի layout",
        "c) Attribute և technique, որոնք կառավարում են elements-ի keyboard focus հերթականությունը, ապահովելով, որ օգտատերերը կարողանան նավարկել կայքը միայն ստեղնաշարի միջոցով",
        "d) Hook, որը պահում է state variables",
      ],
      answer: "c",
    },
    {
      question:
        "Ինչու է պետք օգտագործել semantic tags և ինչի համար են դրանք օգտակար։",
      options: [
        "a) JS/React construct կամ value",
        "b) CSS property, որը փոփոխում է element-ի layout",
        "c) Tags, որոնք ունեն իմաստ, ինչպիսիք են <header>, <main>, <footer>, <article>, <section>, օգնում են browser-ին, search engines-ին և accessibility tools-ին հասկանալ page-ի structure-ը",
        "d) Hook, որը պահում է state variables",
      ],
      answer: "c",
    },
    {
      question: "Ինչ է screen reader-ը և ինչի համար է օգտագործվում։",
      options: [
        "a) JS/React construct կամ value",
        "b) Web technique կամ concept",
        "c) CSS property, որը փոփոխում է element-ի layout",
        "d) Software, որը կարդում է web page-ի content-ը բարձրաձայն՝ visually impaired օգտատերերի համար, օգնելով նրանց նավարկել և հասկանալ էջի կառուցվածքը",
      ],
      answer: "d",
    },
    {
      question:
        "Ինչ է keyboard navigation և ինչի համար է օգտագործվում web accessibility-ում։",
      options: [
        "a) JS/React construct կամ value",
        "b) CSS property, որը փոփոխում է element-ի layout",
        "c) Technique, որը թույլ է տալիս օգտատերերին նավարկել web page-ը միայն ստեղնաշարի (keyboard) միջոցով, առանց մկնիկի օգտագործման",
        "d) Hook, որը պահում է state variables",
      ],
      answer: "c",
    },
    {
      question:
        "Ինչ են skip links և ինչի համար են օգտագործվում web accessibility-ում։",
      options: [
        "a) JS/React construct կամ value",
        "b) CSS property, որը փոխում է element-ի layout",
        "c) Links, որոնք թույլ են տալիս օգտատերերին անմիջապես թռնել դեպի main content, ձախողելով navigation menus-ը, հատկապես օգտակար screen reader և keyboard users-ի համար",
        "d) Hook, որը պահում է state variables",
      ],
      answer: "c",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (option) => {
    if (option[0] === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {showScore ? (
        <div>
          <h2>Արդյունք</h2>
          <p>
            Ձեր միավորը: {score} / {questions.length}
          </p>
        </div>
      ) : (
        <div>
          <h2>{questions[currentQuestion].question}</h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {questions[currentQuestion].options.map((option, index) => (
              <li key={index} style={{ margin: "10px 0" }}>
                <button
                  onClick={() => handleAnswer(option)}
                  style={{ padding: "10px 20px", cursor: "pointer" }}
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default QuizApp;
