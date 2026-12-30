/* Real product photos sourced 2026-12-29 (see docs/product-image-sources.md).
   Merged into NASIMI_CONFIG.productImages; a photo in the Google Sheet always
   wins (core.js only uses this map when the Sheet image is empty), and ids
   already present in config.js (embedded photos) are not overridden.
   Images are served from their manufacturer/retailer source URLs (verified
   cross-origin loadable); replace with supplier-hosted photos when available. */
(function () {
  var cfg = window.NASIMI_CONFIG = window.NASIMI_CONFIG || {};
  var map = cfg.productImages = cfg.productImages || {};
  var photos = {
  "25": [
    "https://blink.bg/image/cache/catalog/products_2026/adore-lenses-giorno-aqua-800x800.webp"
  ],
  "26": [
    "https://metrolly.com/wp-content/uploads/2023/09/Adore-Giorno-Green.jpg"
  ],
  "27": [
    "https://ecombe.nahdionline.com/media/catalog/product/1/0/103441319_a15fd7d22dcbd31e6_70632.png"
  ],
  "28": [
    "https://blink.bg/image/cache/catalog/products_2026/adore-color-lenses-giorno-yellow-800x800.webp"
  ],
  "29": [
    "https://img.innovapharmacy.com/media/catalog/product/1/0/1000807_1.jpg"
  ],
  "30": [
    "https://www.stylelenses.it/wp-content/uploads/2023/05/greenCRY_103_11zon.jpg"
  ],
  "31": [
    "https://blink.bg/image/cache/catalog/products_2026/adore-crystal-colored-contact-lenses-grey-2-400x400.webp"
  ],
  "32": [
    "https://ecombe.nahdionline.com/media/catalog/product/1/0/102243791_633d3ed418e852978_16552.png"
  ],
  "33": [
    "https://www.stylelenses.it/wp-content/uploads/2023/05/L-greyCRY_113_11zon-1200x777.jpg"
  ],
  "34": [
    "https://www.stylelenses.it/wp-content/uploads/2023/05/whiteCRY_119_11zon.jpg"
  ],
  "35": [
    "https://cdn.my-lenses.com/mylenses/en/ADORE-BI-AQUA-1.png"
  ],
  "36": [
    "https://www.stylelenses.it/wp-content/uploads/2023/05/bi-blue_90_11zon.jpg"
  ],
  "37": [
    "https://meslentillesdecouleur.com/cdn/shop/files/adore-bi-tone-green.jpg?v=1710409421&width=460"
  ],
  "38": [
    "https://cdn.my-lenses.com/2023/04/en/N846air5-ADORE-BI-GREY-654.jpg"
  ],
  "39": [
    "https://cdn.my-lenses.com/mylenses/ADORE-BI-HAZEL-all-large.jpg"
  ],
  "40": [
    "https://cdn.my-lenses.com/mylenses/ADORE-BI-YELLOW-1.png"
  ],
  "41": [
    "https://ecombe.nahdionline.com/media/catalog/product/1/0/100466422_a8cc51a8f9397c0cf_13744.png?width=1050&height=1050&canvas=1050,1050&optimize=high&bg-color=255,255,255&fit=bounds"
  ],
  "42": [
    "https://sp-ao.shortpixel.ai/client/to_webp,q_lossy,ret_img,w_700/https://mylensesegy.com/wp-content/uploads/2022/05/ADORE-DARE-HAZEL-3-1.jpg"
  ],
  "43": [
    "https://eyeneedoptic.com/wp-content/uploads/2024/07/Lentilles-Adore-TRI-GREY-1536x1536.jpg"
  ],
  "44": [
    "https://metrolly.com/wp-content/uploads/2023/09/Tri-hazel.jpg"
  ],
  "45": [
    "https://lenzy.co/cdn/shop/products/contact-lens-light-grey_900x.jpg?v=1627425638"
  ],
  "46": [
    "https://blink.bg/image/cache/catalog/products_2026/Adore-Pearl-Blue-lenses-400x400.webp"
  ],
  "47": [
    "https://meslentillesdecouleur.com/cdn/shop/files/lentilles-adore-verte.jpg?v=1710421276&width=500"
  ],
  "48": [
    "https://ezdanbeauty.com/wp-content/uploads/2023/03/grey-4.jpg"
  ],
  "49": [
    "http://www.alsultanpharmacy.com/cdn/shop/files/64e1b0ff7b7018d979b622f5_adore-pearl-hazel-contact-lenses.webp?v=1746979517"
  ],
  "50": [
    "https://ecombe.nahdionline.com/media/catalog/product/1/0/102243759_af0717662f086d373_57577.png"
  ],
  "51": [
    "https://siamcenters.com/wp-content/uploads/2022/05/ADORE-PEARL-WHITE-3.jpg"
  ],
  "109": [
    "https://cdn.my-lenses.com/mylenses/AQUA-GREY-4.jpg"
  ],
  "110": [
    "https://www.aldaroptics.com/cdn/shop/files/CELENA_ONE_DAY_BASIL_GREY.jpg?v=1792247566&width=1600"
  ],
  "111": [
    "https://www.aldaroptics.com/cdn/shop/files/CELENA_ONE_DAY_DEEP_BLUE.jpg?v=1792242309&width=1600"
  ],
  "112": [
    "https://cdn.my-lenses.com/mylenses/en/celena-olive-green-daily-1.jpg"
  ],
  "113": [
    "https://media.icn.com/media/storage/uploads/all/6a834fc6e4d97.webp"
  ],
  "114": [
    "https://cdn.my-lenses.com/mylenses/celena-one-day-stylish-hazel-1.jpg"
  ],
  "115": [
    "https://cdn.adasat.online/product/additional/product21718097973.jpg"
  ],
  "116": [
    "https://www.aldaroptics.com/cdn/shop/files/CELENA_ONE_DAY_WILD_GREEN.jpg?v=1792242309&width=1600"
  ],
  "117": [
    "https://cdn.my-lenses.com/mylenses/celena-azzure-blue-2.jpg"
  ],
  "118": [
    "https://cdn.my-lenses.com/mylenses/MyLenses-lenses-Celena-Bluel-gray-2-large.webp"
  ],
  "119": [
    "https://cdn.my-lenses.com/mylenses/ar/celena-desrt-gray-2.jpg"
  ],
  "120": [
    "http://cdn.my-lenses.com/mylenses/celena-forest-green-2.jpg"
  ],
  "121": [
    "https://cdn.my-lenses.com/mylenses/celena-frozen-gray-1-large.jpg"
  ],
  "122": [
    "https://cdn.my-lenses.com/mylenses/celena-glam-green-1.jpg"
  ],
  "123": [
    "https://cdn.my-lenses.com/mylenses/en/celena-glam-hony-1-large.jpg"
  ],
  "124": [
    "https://cdn.adasat.online/product/additional/product21707639704.jpg"
  ],
  "125": [
    "https://cdn.my-lenses.com/mylenses/celena-hazel-green-1-large.jpg"
  ],
  "126": [
    "https://cdn.my-lenses.com/mylenses/celena-hazel-wood-3.jpg"
  ],
  "127": [
    "https://hvoptics.com/cdn/shop/products/Light-Grey_NtYqV19ACe.jpg?v=1715682136&width=2500"
  ],
  "128": [
    "https://cdn.adasat.online/product/additional/product21707639290.jpg"
  ],
  "129": [
    "https://mcdn.magrabi.com/image/upload/c_limit,w_1920/f_auto/q_95/v1/p/prod/i/182344011/cl_product_image/en_US/magrabi_ecommerce/1823440_0.jpg?_a=BAVAUaDW0"
  ],
  "130": [
    "https://cdn.my-lenses.com/mylenses/celena-shadidd-pearly-gray-12-1536x1536.webp"
  ],
  "131": [
    "https://ewink.shop/wp-content/uploads/2023/10/Celena-Real-Shade-2-450x450.jpg"
  ],
  "132": [
    "https://cdn.adasat.online/product/additional/product21718093904.jpg"
  ],
  "133": [
    "https://cdn.my-lenses.com/mylenses/celena-walnut-brown-1.jpg"
  ],
  "52": [
    "https://mehbooboptics.com/wp-content/uploads/2024/10/Bella-Contour-Blue.jpg"
  ],
  "53": [
    "https://harethoptics.com/cdn/shop/files/product_9433006145771_2.jpg?v=1785514569&width=720"
  ],
  "54": [
    "https://mehbooboptics.com/wp-content/uploads/2024/10/Green_contour-green-700x700.jpeg"
  ],
  "55": [
    "https://hvoptics.com/cdn/shop/files/Contour-Hazel_a3b89dde-cd75-4428-9039-bd9e0ca604d7.jpg?v=1751276827&width=2500"
  ],
  "56": [
    "https://cdn.eyewa.com/cdn-cgi/image/width=900,height=900,quality=100/media/catalog/product/b/e/bella-diamonds-almond-gray-2022-eye-image.jpg"
  ],
  "57": [
    "https://punjaboptics.com.pk/cdn/shop/products/AmberGrey.jpg?v=1699950792&width=823"
  ],
  "58": [
    "https://harethoptics.com/cdn/shop/files/product-9433037668587-2.jpg?v=1792363446&width=1080"
  ],
  "59": [
    "https://punjaboptics.com.pk/cdn/shop/files/po-bella-cmp-elite-cloud-grey-hazel.jpg?v=1796886295&width=1024"
  ],
  "60": [
    "https://daringeyes.com/cdn/shop/files/Elite_on_hazel_Eye_Crystal_N.jpg?v=1781084253&width=1296"
  ],
  "61": [
    "https://contactlens.pk/images/products/bella-elite-emerald-green/main.jpg"
  ],
  "62": [
    "https://lenzzberry.com/wp-content/uploads/2026/01/BellaEliteGreyBeige-800x800.jpg"
  ],
  "63": [
    "https://www.lens.me/media/catalog/product/3/-/3-bella-elite-gray-olive-colored-contacts-on-dark-complexion.jpg?quality=100&fit=bounds&height=363&width=450"
  ],
  "64": [
    "https://punjaboptics.com.pk/cdn/shop/products/C_defd6397-7712-48b9-9f89-8b69f702a95d.jpg?v=1690369705&width=713"
  ],
  "65": [
    "https://punjaboptics.com.pk/cdn/shop/files/po-bella-cmp-elite-mint-grey-brown.jpg?v=1796886185&width=1024"
  ],
  "66": [
    "https://contactlens.pk/images/products/bella-elite-sandy-brown/main.jpg"
  ],
  "67": [
    "https://dev.spirit.com.kw/cache/medium/product/11880/Sandy_Gray.webp"
  ],
  "68": [
    "https://www.selection-lenses.com/gcs-images/products/bella-elite-silky-gold/main.webp"
  ],
  "69": [
    "https://www.lens.me/media/catalog/product/3/-/3-bella-elite-silky-green-colored-contacts-on-dark-complexion.jpg?quality=100&fit=bounds&height=363&width=450"
  ],
  "70": [
    "https://fame-lenses.com/images/product_images/popup_images/bella-elite-silky-gray-eye.jpg"
  ],
  "71": [
    "https://daringeyes.com/cdn/shop/files/Elite_On_Dark_Brown_Eye_Wild_Honey.jpg?crop=center&height=1346&v=1781083049&width=1346"
  ],
  "72": [
    "https://harethoptics.com/cdn/shop/files/product-9433051463915-2.jpg?v=1792367105&width=1080"
  ],
  "73": [
    "https://www.lens.me/media/catalog/product/3/-/3-bella-glow-husky-gray-green-colored-contacts-on-dark-complexion.jpg?quality=100&fit=bounds&height=363&width=450"
  ],
  "74": [
    "https://firstlens.in/cdn/shop/files/Bella-Glow-Luminous-Pearl-Monthly-2.png?v=1755275001&width=1080"
  ],
  "75": [
    "https://www.lens.me/media/catalog/product/b/e/bella-glow-navygray-dark.jpg?quality=100&fit=bounds&height=363&width=450"
  ],
  "76": [
    "https://harethoptics.com/cdn/shop/files/product-9433052184811-2.jpg?v=1792367113&width=1080"
  ],
  "77": [
    "https://www.lens.me/media/catalog/product/1/-/1-bella-glow-radiant-hazelnut-colored-contacts-on-medium-complexion.jpg?quality=100&fit=bounds&height=363&width=450"
  ],
  "78": [
    "https://ainakstore.com/wp-content/uploads/2023/03/Bella-Cool-Blue.jpg"
  ],
  "79": [
    "https://harethoptics.com/cdn/shop/files/product-9433053692139-2.jpg?v=1792370655&width=1000"
  ],
  "80": [
    "https://www.opticsonline.ae/wp-content/uploads/2026/07/cool-hazel-1.jpg"
  ],
  "81": [
    "https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/1080x1080/9df78eab33525d08d6e5fb8d27136e95//b/i/bella-natural-gray-powered-2-lens-box_natural-gray.jpg"
  ],
  "82": [
    "https://eyelens.pk/cdn/shop/files/BellaNaturalGreen001.jpg?v=1704275854&width=1946"
  ],
  "83": [
    "https://lenzzberry.com/wp-content/uploads/2026/02/BellaNaturalHazel-800x800.jpg"
  ],
  "84": [
    "https://harethoptics.com/cdn/shop/files/product-9433057624299-2.jpg?v=1792370684&width=1080"
  ],
  "85": [
    "https://daringeyes.com/cdn/shop/files/Diamond_on_hazel_Eye_Allure_Blonde.jpg?crop=center&height=1346&v=1781084117&width=1346"
  ],
  "86": [
    "https://harethoptics.com/cdn/shop/files/product-9433026167019-2.jpg?v=1792356319&width=720"
  ],
  "87": [
    "https://kefan-optics.com/wp-content/uploads/2022/12/Bella-One-day-Almond-Brown-1-min-430x430.jpg"
  ],
  "88": [
    "https://www.opticsonline.ae/wp-content/uploads/2026/07/Bella-One-Day-Citrine-Crystal.jpg"
  ],
  "89": [
    "https://tapcom-live.ams3.cdn.digitaloceanspaces.com/media/cure-pharmacy/products/1138063-bella_oneday_hazel_beige2295.png"
  ],
  "90": [
    "https://alfouadpharmacies.com/cdn/shop/files/Bella-One-Day-Lenses-Hazel-Honey.webp?v=1754297476&width=1980"
  ],
  "91": [
    "https://daringeyes.com/cdn/shop/files/Daily_on_hazel_Eye_Ocean_Blue.jpg?v=1781086473&width=1296"
  ],
  "92": [
    "https://daringeyes.com/cdn/shop/files/Daily_on_hazel_Eye_Platinum_Gray.jpg?v=1781086475&width=1296"
  ],
  "93": [
    "https://kefan-optics.com/wp-content/uploads/2022/12/Bella-One-day-Radiant-Hazelnut-1-min-430x430.jpg"
  ],
  "94": [
    "https://kefan-optics.com/wp-content/uploads/2022/12/Bella-One-day-Bluish-Gray-1-min-430x430.jpg"
  ],
  "95": [
    "https://punjaboptics.com.pk/cdn/shop/products/AgateBrown_21a32579-2e0a-45ed-8ddd-f448d07f16b9.jpg?v=1683065767&width=823"
  ],
  "96": [
    "https://www.lens.me/media/catalog/product/3/-/3-bella-diamond-breeze-colored-contacts-on-4dark-complexion.jpg?quality=100&fit=bounds&height=363&width=450"
  ],
  "97": [
    "https://pharmazone.com/cdn/shop/files/47887-Bella_Diamond_Color_Monthly_Lenses_-_Diamond_Brown2.webp?v=1746715020&width=1080"
  ],
  "98": [
    "https://soukare.com/image/catalog/Color%20lenses/Bella/bellagreenolive.jpg"
  ],
  "99": [
    "https://harethoptics.com/cdn/shop/files/product-9433026953451-2.jpg?v=1792356325&width=1080"
  ],
  "100": [
    "https://bellalense.com/cdn/shop/files/marengo_a2e5e6fa-424d-49a1-9b5e-7a872baf5ec5.png?v=1757085955&width=3840"
  ],
  "101": [
    "https://hvoptics.com/cdn/shop/files/matt-olive1.jpg?v=1792006642&width=2048"
  ],
  "102": [
    "https://cdn.eyewacdn.com/cdn-cgi/image/width=900,height=900,quality=100/media/catalog/product/b/e/bella-diamond-2022-moon-stone-eye-image.jpg"
  ],
  "103": [
    "https://www.lens.me/media/catalog/product/1/-/1-bella-diamond-mysterious-colored-contacts-on-medium-complexion.jpg?quality=100&fit=bounds&height=363&width=450"
  ],
  "104": [
    "https://media.icn.com/media/storage/uploads/all/6a8314c4af40f.webp"
  ],
  "105": [
    "https://www.lens.me/media/catalog/product/3/-/3-bella-diamond-oak-colored-contacts-on-dark-complexion.jpg?quality=100&fit=bounds&height=363&width=450"
  ],
  "106": [
    "https://daringeyes.com/cdn/shop/files/Diamond_On_Brown_Eye_-_Silver_Mist.jpg?v=1781083701&width=1296"
  ],
  "107": [
    "https://punjaboptics.com.pk/cdn/shop/products/WOODLEAF.jpg?v=1667648610&width=533"
  ],
  "108": [
    "https://cdn.eyewa.com/cdn-cgi/image/width=900,height=900,quality=100/media/catalog/product/b/e/bella-diamond-2022-wood-stone-eye-image.jpg"
  ],
  "1": [
    "https://www.1000lenti.it/media/b5/f4/ce/1705101055/acuvue-oasys-1-day-with-hydraluxe.jpg"
  ],
  "2": [
    "https://lentematic.com/cdn/shop/products/acuvue-2-miopia-hipermetropia-lentes-de-contacto-mexico_448468b8-20f9-4680-9b25-f98754b45c2a.jpg?v=1668764511&width=600"
  ],
  "3": [
    "https://cdn.dresden.vision/images/contact-lenses/johnsonjohnson/acuvue-moist-30-pack.jpg"
  ],
  "4": [
    "https://doctor-portal.s3.amazonaws.com/uploads/product/image/110/Acuvue-Oasys-Hydraclear-Plus-12pk.png"
  ],
  "5": [
    "https://d1311wbk6unapo.cloudfront.net/NushopCatalogue/tr:f-webp,w-600,fo-auto/Oasys_Toric_Monthly_Disposable_Contact_Lenses_For_Astigmatism_135UJ20SFH_2023-11-23_3.jpg"
  ],
  "6": [
    "https://www.lens.me/media/catalog/product/m/l/ml-co-avaira-6.jpg?quality=100&fit=bounds&height=323&width=400"
  ],
  "19": [
    "https://sp-ao.shortpixel.ai/client/to_webp,q_lossy,ret_img,w_1080/https://mylensesegy.com/wp-content/uploads/2026/01/Clear-vision-yearly-1.webp"
  ],
  "21": [
    "https://cocyta.com/cdn/shop/files/WhatsAppImage2023-07-25at2.04.09PM_2_1024x1024.jpg?v=1690287298"
  ],
  "313": [
    "https://cdn.salla.sa/EZOBYK/32cd9821-4846-46da-99d5-70a1a708e861-500x500-GPojlYsO6BxxENgzX8Oksmf3WMNJSL5gAT7BsYgB.png"
  ],
  "314": [
    "https://www.bausch.co.id:443/-/m/BL/Indonesia/Images/General/15-03-2023/Biotrue MPS Bottle n Pack.jpg"
  ],
  "315": [
    "https://f.nooncdn.com/p/pzsku/Z7AC6C3A524798D044DA1Z/45/1746615434/f1a18a75-1b44-4cda-ae34-34ee3f81b886.jpg?width=800"
  ],
  "317": [
    "https://desiolens.com/cdn/shop/files/multipurpose-solution-8570449.jpg?v=1776205503"
  ],
  "167": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/irresistible-blue-one-day-5738755.jpg?v=1776205576"
  ],
  "168": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/charming-green-one-day-8669442.jpg?v=1776205678"
  ],
  "169": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/precious-grey-one-day-5887185.jpg?v=1776205678"
  ],
  "170": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/tender-hazel-realistic-eye-effect-1.jpg?v=1776772031"
  ],
  "171": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/delicious-honey-one-day-5155928.jpg?v=1776205576"
  ],
  "172": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/rebel-grey-one-day-1127261.jpg?v=1776205576"
  ],
  "173": [
    "https://desiolens.com/cdn/shop/files/Romantic_blue_7c22d64d-c16c-46ec-9d56-04f292d01179.jpg?v=1741181177&width=1080"
  ],
  "174": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/wild-green-one-day-5153742.jpg?v=1776205576"
  ],
  "175": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/angelic-blue-7835256.jpg?v=1776205340"
  ],
  "176": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/lush-green-1598128.jpg?v=1776205324"
  ],
  "177": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/shameless-hazel-2588381.jpg?v=1776205331"
  ],
  "178": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/sublime-grey-9383976.jpg?v=1776205318"
  ],
  "179": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/delicious-honey-one-day-5155928.jpg?v=1776205576"
  ],
  "180": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/rebel-grey-one-day-1127261.jpg?v=1776205576"
  ],
  "181": [
    "https://desiolens.com/cdn/shop/files/Romantic_blue_7c22d64d-c16c-46ec-9d56-04f292d01179.jpg?v=1741181177&width=1080"
  ],
  "182": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/wild-green-one-day-5153742.jpg?v=1776205576"
  ],
  "183": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/charming-green-one-day-8669442.jpg?v=1776205678"
  ],
  "184": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/irresistible-blue-one-day-5738755.jpg?v=1776205576"
  ],
  "185": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/precious-grey-one-day-5887185.jpg?v=1776205678"
  ],
  "186": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/tender-hazel-realistic-eye-effect-1.jpg?v=1776772031"
  ],
  "187": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/desert-dream-3061762.jpg?v=1776205260"
  ],
  "188": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/forest-green-6841448.jpg?v=1776205267"
  ],
  "189": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/icy-blue-1460374.jpg?v=1776205242"
  ],
  "190": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/innocent-white-7513465.jpg?v=1776205229"
  ],
  "191": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/black-coffee-8052510.jpg?v=1776205521"
  ],
  "192": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/cherry-coffee-5934222.jpg?v=1776205369"
  ],
  "193": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/cappuccino-3690203.jpg?v=1776205353"
  ],
  "194": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/espresso-4311040.jpg?v=1776205359"
  ],
  "195": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/caramel-brown-6331676.jpg?v=1776205274"
  ],
  "196": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/creamy-beige-7178584.jpg?v=1776205236"
  ],
  "197": [
    "https://desiolens.com/cdn/shop/files/Jungle_Fever.jpg?crop=center&height=960&v=1725013098&width=960"
  ],
  "198": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/mint-touch-9869002.jpg?v=1776205251"
  ],
  "199": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/darker-6438845.jpg?v=1776205376"
  ],
  "200": [
    "https://cdn.shopify.com/s/files/1/0830/4905/4548/files/lighter-2369893.jpg?v=1776205384"
  ],
  "201": [
    "https://trivisionoptical.com/cdn/shop/files/Freshlook_OneDay_Blue_With_Box.png?v=1757577187&width=2048"
  ],
  "202": [
    "https://cityoptics.com.au/cdn/shop/t/21/assets/city-colour-freshlook-one-day-gray-consistent-v1.png?v=60652314654167355991787892873"
  ],
  "203": [
    "https://trivisionoptical.com/cdn/shop/files/Freshlook_One_Day_Green_With_Box.png?v=1757577349&width=2048"
  ],
  "204": [
    "https://trivisionoptical.com/cdn/shop/files/Freshlook_One_Day_Pure_Hazel_With_Box.png?v=1757577349&width=2048"
  ],
  "205": [
    "https://freshlook.myalcon.com/in/sites/g/files/rbvwei2666/files/2022-09/AMETHYST.jpeg"
  ],
  "206": [
    "https://freshlook.myalcon.com/in/sites/g/files/rbvwei2666/files/2022-09/BLUE_0.jpeg"
  ],
  "207": [
    "https://freshlook.myalcon.com/in/sites/g/files/rbvwei2666/files/2022-09/BRILLANT.jpeg"
  ],
  "208": [
    "https://freshlook.myalcon.com/in/sites/g/files/rbvwei2666/files/2022-09/GEMSTONE%20GREEN.jpeg"
  ],
  "209": [
    "https://freshlook.myalcon.com/in/sites/g/files/rbvwei2666/files/2022-09/Gray_0.jpeg"
  ],
  "210": [
    "https://freshlook.myalcon.com/in/sites/g/files/rbvwei2666/files/2022-09/HONEY.jpeg"
  ],
  "211": [
    "https://freshlook.myalcon.com/in/sites/g/files/rbvwei2666/files/2022-09/PURE_0.jpeg"
  ],
  "212": [
    "https://freshlook.myalcon.com/in/sites/g/files/rbvwei2666/files/2022-09/TRUE.jpeg"
  ],
  "213": [
    "https://freshlook.myalcon.com/in/sites/g/files/rbvwei2666/files/2022-09/TORQUI.jpeg"
  ],
  "214": [
    "https://cdn.idealo.com/folder/Product/201546/8/201546829/s1_produktbild_max/alcon-freshlook-colors-green-2-00-2-stk.jpg"
  ],
  "215": [
    "https://lensati.com/wp-content/uploads/2023/05/freshlook_colors_hazel-1000x1000.jpg"
  ],
  "216": [
    "https://nqa.com.sa/wp-content/uploads/2024/05/MistyGray-scaled-600x501.jpg"
  ],
  "217": [
    "https://cdn.adasat.online/product/additional/product21708327124.jpg"
  ],
  "218": [
    "https://mcdn.magrabi.com/image/upload/c_limit,w_3840/f_webp/q_auto/v1/p/prod/i/59306001/cl_product_image/en_US/magrabi_ecommerce/593060_0.jpg?_a=BAVMn6DW0"
  ],
  "219": [
    "https://ewink.shop/wp-content/uploads/2023/04/Lazord-Monthly-Azure-2-450x450.jpg"
  ],
  "220": [
    "https://cdn.adasat.online/product/additional/product21709190663.jpg"
  ],
  "221": [
    "https://cdn.optipic.io/site-106862/image/cache/catalog/lens-urunler/gri-renkli-lensler/markalar/lazord/Lazord-Lazorde-Gri-Renk-1-yillik-700x700.jpg"
  ],
  "222": [
    "https://lenzy.co/cdn/shop/products/Magic_gray_55dd688b-fe6e-47c5-981b-e28774d36afb_900x.jpg?v=1627425813"
  ],
  "223": [
    "https://eyez.com.eg/cdn/shop/products/WhatsAppImage2020-05-09at10.09.16PM_a5502222-a064-4a39-b1c8-82c0245a385b_1024x1024@2x.jpg?v=1680010380"
  ],
  "224": [
    "https://eyez.com.eg/cdn/shop/products/WhatsAppImage2020-05-09at10.09.23PM_cb966130-770c-4e7a-a43e-81e351a94e67_720x.jpg?v=1680010154"
  ],
  "225": [
    "https://ewink.shop/wp-content/uploads/2023/04/Magic-Pearl-2.jpg"
  ],
  "226": [
    "https://lenzy.co/cdn/shop/products/WhatsAppImage2020-05-09at10.12.31PM_540x_5a81390e-ea6f-4c91-8145-77659aa9b9b0_900x.jpg?v=1627425821"
  ],
  "227": [
    "https://lenzy.co/cdn/shop/products/Pure_Blue_16faf8a5-15ee-4ccd-9517-ee9e2530e517_900x.jpg?v=1627425823"
  ],
  "228": [
    "http://lenzy.co/cdn/shop/products/Pure_Gray_8013ab41-6dd7-48c6-adaa-976223a3f1fe_1200x1200.jpg?v=1627425825"
  ],
  "229": [
    "https://ewink.shop/wp-content/uploads/2023/04/Lazord-Pure-Green-Monthly-2.jpg"
  ],
  "230": [
    "https://lenzy.co/cdn/shop/products/Smokey_Gray_58d3b346-344a-49d6-8f7b-1033d347347c_900x.jpg?v=1627425830"
  ],
  "231": [
    "https://lenzy.co/cdn/shop/products/White_Smoke_6b38f0d4-fac0-4e68-9828-89d8f167d9d4_900x.jpg?v=1627425834"
  ],
  "232": [
    "https://ewink.shop/wp-content/uploads/2023/04/Lazord-Monthly-Azure-2-450x450.jpg"
  ],
  "233": [
    "https://cdn.adasat.online/product/additional/product21709190663.jpg"
  ],
  "234": [
    "https://cdn.optipic.io/site-106862/image/cache/catalog/lens-urunler/gri-renkli-lensler/markalar/lazord/Lazord-Lazorde-Gri-Renk-1-yillik-700x700.jpg"
  ],
  "235": [
    "https://lenzy.co/cdn/shop/products/Magic_gray_55dd688b-fe6e-47c5-981b-e28774d36afb_900x.jpg?v=1627425813"
  ],
  "236": [
    "https://eyez.com.eg/cdn/shop/products/WhatsAppImage2020-05-09at10.09.23PM_cb966130-770c-4e7a-a43e-81e351a94e67_720x.jpg?v=1680010154"
  ],
  "237": [
    "https://ewink.shop/wp-content/uploads/2023/04/Magic-Pearl-2.jpg"
  ],
  "238": [
    "https://lenzy.co/cdn/shop/products/WhatsAppImage2020-05-09at10.12.31PM_540x_5a81390e-ea6f-4c91-8145-77659aa9b9b0_900x.jpg?v=1627425821"
  ],
  "239": [
    "https://lenzy.co/cdn/shop/products/Pure_Blue_16faf8a5-15ee-4ccd-9517-ee9e2530e517_900x.jpg?v=1627425823"
  ],
  "240": [
    "http://lenzy.co/cdn/shop/products/Pure_Gray_8013ab41-6dd7-48c6-adaa-976223a3f1fe_1200x1200.jpg?v=1627425825"
  ],
  "241": [
    "https://lenzy.co/cdn/shop/products/Smokey_Gray_58d3b346-344a-49d6-8f7b-1033d347347c_900x.jpg?v=1627425830"
  ],
  "242": [
    "https://lenzy.co/cdn/shop/products/White_Smoke_6b38f0d4-fac0-4e68-9828-89d8f167d9d4_900x.jpg?v=1627425834"
  ],
  "280": [
    "https://eyecareeg.com/uploads/products/core-blue--2--jsWomfTn-r.webp"
  ],
  "281": [
    "https://eyez.com.eg/cdn/shop/products/WhatsAppImage2020-05-03at12.29.54AM_720x.jpg?v=1588786353"
  ],
  "282": [
    "https://siamcenters.com/wp-content/uploads/2022/05/%D9%83%D9%88%D8%B1-%D8%A7%D9%8A%D9%81%D9%88%D8%B1%D9%89-700x525.png"
  ],
  "283": [
    "https://adasat.com/cdn/shop/files/Monthly-color-lens_0003_Naturel-Color-Lens_0003_core-jade_png_jpg_1cbcf5ed-b87a-4541-8cd7-9cec938cd682.jpg?v=1704696142&width=1214"
  ],
  "284": [
    "https://www.focuslenses-eg.com/cdn/shop/files/image-vmake_70.jpg?v=1770408787&width=832"
  ],
  "285": [
    "https://nainsukh.com/cdn/shop/files/NaturelCoreZircon.png?v=1719474937&width=4320"
  ],
  "286": [
    "https://eyez.com.eg/cdn/shop/products/WhatsAppImage2020-05-03at12.24.58AM_b3236c4f-368b-4cc6-ba6a-29f43fc5b867_720x.jpg?v=1679571990"
  ],
  "287": [
    "https://cdn.eyewa.com/cdn-cgi/image/width=750,quality=85,format=auto/media/catalog/product/n/a/naturel-limit-la-green.png"
  ],
  "288": [
    "https://stylishcosmetic.com/cdn/shop/products/WhatsAppImage2022-04-24at9.29.33AM_1024x1024.jpg?v=1650801458"
  ],
  "289": [
    "https://nainsukh.com/cdn/shop/files/NaturelLimitLaMocha.png?v=1719475364&width=533"
  ],
  "290": [
    "https://eyecareeg.com/uploads/products/core-blue--2--jsWomfTn-r.webp"
  ],
  "291": [
    "https://eyez.com.eg/cdn/shop/products/WhatsAppImage2020-05-03at12.29.54AM_720x.jpg?v=1588786353"
  ],
  "292": [
    "https://cdn.adasat.online/product/additional/product21750245645.jpg"
  ],
  "293": [
    "https://siamcenters.com/wp-content/uploads/2022/05/%D9%83%D9%88%D8%B1-%D8%A7%D9%8A%D9%81%D9%88%D8%B1%D9%89-700x525.png"
  ],
  "294": [
    "https://adasat.com/cdn/shop/files/Monthly-color-lens_0003_Naturel-Color-Lens_0003_core-jade_png_jpg_1cbcf5ed-b87a-4541-8cd7-9cec938cd682.jpg?v=1704696142&width=1214"
  ],
  "295": [
    "https://www.focuslenses-eg.com/cdn/shop/files/image-vmake_70.jpg?v=1770408787&width=832"
  ],
  "296": [
    "https://nainsukh.com/cdn/shop/files/NaturelCoreZircon.png?v=1719474937&width=4320"
  ],
  "297": [
    "https://adasat.com/cdn/shop/files/Monthly-color-lens_0006_Naturel-Color-Lens_0006_la-agate_png_jpg_48f126dd-c72e-4301-b217-d182bc84b3c5.jpg?v=1704696141&width=460"
  ],
  "298": [
    "https://180lenses.com/wp-content/uploads/2025/04/LA-GRAY-2-595x448.png"
  ],
  "299": [
    "https://siamcenters.com/wp-content/uploads/2022/05/%D9%84%D8%A7-%D8%AC%D8%B1%D9%8A%D9%86-700x525.png"
  ],
  "300": [
    "https://adasat.com/cdn/shop/files/Monthly-color-lens_0008_Naturel-Color-Lens_0008_la-hazel_png_jpg_7c3754d6-8c1e-4682-9e2d-cdc24e91c665.jpg?v=1704696141&width=460"
  ],
  "301": [
    "https://adasat.com/cdn/shop/files/Monthly-color-lens_0009_Naturel-Color-Lens_0009_la-loliet_png_jpg_776f399d-ae63-42c9-b079-14459346987f.jpg?v=1704696141&width=460"
  ],
  "302": [
    "https://nainsukh.com/cdn/shop/files/NaturelLimitLaAgate.png?v=1719475603&width=4320"
  ],
  "303": [
    "https://cocyta.com/cdn/shop/products/resized-image-Promo-80_702x_63d47e79-d26d-474e-9326-ab5e02059575_1024x1024.webp?v=1660160544"
  ],
  "134": [
    "https://lenzy.co/cdn/shop/products/bluef_900x.png?v=1627425727"
  ],
  "135": [
    "https://sp-ao.shortpixel.ai/client/to_webp,q_lossy,ret_img,w_674,h_534/https://mylensesegy.com/wp-content/uploads/2026/01/Clear-Vision-Brown.webp"
  ],
  "136": [
    "https://lenzy.co/cdn/shop/products/emmagrayf_900x.png?v=1627425729"
  ],
  "137": [
    "https://lenzy.co/cdn/shop/products/galaxygrayf_900x.png?v=1627425730"
  ],
  "138": [
    "https://lenzy.co/cdn/shop/products/goldenyellowf_900x.png?v=1627425731"
  ],
  "139": [
    "https://lenzy.co/cdn/shop/products/gray3tf_900x.png?v=1627425732"
  ],
  "140": [
    "https://lenzy.co/cdn/shop/products/green3tf_900x.png?v=1627425734"
  ],
  "141": [
    "https://lenzy.co/cdn/shop/products/hazelf_900x.png?v=1627425734"
  ],
  "142": [
    "https://sp-ao.shortpixel.ai/client/to_webp,q_lossy,ret_img,w_674,h_534/https://mylensesegy.com/wp-content/uploads/2026/01/Clear-Vision-Jewel-Brown.webp"
  ],
  "143": [
    "https://lenzy.co/cdn/shop/products/marinf_900x.png?v=1627425736"
  ],
  "144": [
    "https://lenzy.co/cdn/shop/products/mistygrayf_900x.png?v=1627425737"
  ],
  "145": [
    "https://ghazalyeg.com/cdn/shop/files/oceangrayf_540x.png?v=1750251051"
  ],
  "146": [
    "https://lenzy.co/cdn/shop/products/pistachiof_900x.png?v=1627425739"
  ],
  "147": [
    "https://lenzy.co/cdn/shop/products/burehaezlf_900x.png?v=1627425740"
  ],
  "148": [
    "https://ghazalyeg.com/cdn/shop/files/rachelgrayf_540x.png?v=1750251045"
  ],
  "149": [
    "https://lenzy.co/cdn/shop/products/selenagrayf_900x.png?v=1627425742"
  ],
  "150": [
    "https://lenzy.co/cdn/shop/products/sunsetf_900x.png?v=1627425743"
  ],
  "151": [
    "https://sp-ao.shortpixel.ai/client/to_webp,q_lossy,ret_img,w_700,h_512/https://mylensesegy.com/wp-content/uploads/2026/01/Clear-Vision-True-Sapphire.jpg"
  ],
  "152": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Argan-28-1-scaled.jpeg"
  ],
  "153": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Natural-Blue.jpg"
  ],
  "154": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Cat-Eye-14-1-scaled.jpeg"
  ],
  "155": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Natural-Gray-33-1-scaled.jpeg"
  ],
  "156": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Natural-Green-34-2-1-scaled.jpeg"
  ],
  "157": [
    "https://lenstore.ae/media/catalog/product/cache/fb3452299703343d3af6cfb226b4b33c/h/a/hazel_32_1.jpg"
  ],
  "158": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Honey-36-1-scaled.jpeg"
  ],
  "159": [
    "https://dahablenses.ae/cdn/shop/files/kaf.webp?v=1759499986&width=1024"
  ],
  "160": [
    "https://mylensesegy.com/wp-content/uploads/2025/01/Lumirere-Blue-1-scaled.jpeg"
  ],
  "161": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Lumriere-Gray-3-scaled.jpeg"
  ],
  "162": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Lumiere-Hazel-2-1-scaled.jpeg"
  ],
  "163": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Olive-44-scaled.jpeg"
  ],
  "164": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Sky-13-1-scaled.jpeg"
  ],
  "165": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Smokey-42-scaled.jpeg"
  ],
  "166": [
    "https://mylensesegy.com/wp-content/uploads/2024/12/Solitaire-4-scaled.jpeg"
  ],
  "243": [
    "https://adasat.com/cdn/shop/files/GRAY_29546b87-d465-4db5-b6b5-cc83e9632b30.jpg?v=1729858642&width=900"
  ],
  "244": [
    "https://adasat.com/cdn/shop/files/ALOEBLUE.jpg?v=1729858458&width=900"
  ],
  "245": [
    "https://adasat.com/cdn/shop/files/ALOEGRAY.jpg?v=1729858561&width=1214"
  ],
  "246": [
    "https://adasat.com/cdn/shop/files/PIXIEBROWN.jpg?v=1729858362&width=900"
  ],
  "247": [
    "https://ewink.shop/wp-content/uploads/2023/10/Lorans-Kadet-Blue-1--450x450.webp"
  ],
  "248": [
    "https://armellaegypt.com/cdn/shop/files/lorans-kadet-gray-2.webp?v=1796572055&width=750"
  ],
  "249": [
    "https://api.cezma.cloud/storage/thumbnails/products/web/1739564389temp8200708041028806711.png"
  ],
  "250": [
    "https://www.eyecareeg.com/uploads/products/blue--2--mq57Qc3XOV.webp"
  ],
  "251": [
    "https://adasat.com/cdn/shop/products/luminous-crystal.jpg?v=1691671338&width=675"
  ],
  "252": [
    "https://www.eyecareeg.com/uploads/products/dazzling-green--2--3_DXYgzBwF.webp"
  ],
  "253": [
    "https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/12/960442/1.jpg?2310"
  ],
  "254": [
    "https://www.eyecareeg.com/uploads/products/green--2---ej4Zb3CF9.webp"
  ],
  "255": [
    "https://adasat.com/cdn/shop/products/luminous-hazel_7ee2af86-2fbb-4b2e-998d-4c37c11a81ed.jpg?v=1691672006&width=900"
  ],
  "256": [
    "https://cdn.salla.sa/njwpa/yIuNKWIeQy5uFpRfpYRn5FxxsZlNURqfukeP5SU2.png"
  ],
  "257": [
    "https://adasat.com/cdn/shop/products/luminous-latin-gray_875c58d4-ce9b-4007-84dc-3d1e01aaf3e8.jpg?v=1691672029&width=900"
  ],
  "258": [
    "https://luminous.ma/wp-content/uploads/2026/09/lazord-02.png"
  ],
  "259": [
    "https://adasat.com/cdn/shop/products/luminous-lemon.jpg?v=1691671416&width=1214"
  ],
  "260": [
    "https://lenzy.co/cdn/shop/files/5-almond-green_900x.jpg?v=1698060312"
  ],
  "261": [
    "https://seelightoptics.com/wp-content/uploads/2025/03/Blue-Paradise-w.png"
  ],
  "262": [
    "https://ewink.shop/wp-content/uploads/2023/09/307691774_495111959297161_8919935408802410165_n.jpg"
  ],
  "263": [
    "https://lenzy.co/cdn/shop/files/2-eden-blue_900x.jpg?v=1698060017"
  ],
  "264": [
    "https://i0.wp.com/mylensesegy.com/wp-content/uploads/2022/05/Lydia-Green-Jad1.jpg?fit=700%2C700&ssl=1"
  ],
  "265": [
    "https://hvoptics.com/cdn/shop/products/Lydia-GRIS-PARIS2_uY4jCrlBC.jpg?v=1715682153&width=2500"
  ],
  "266": [
    "https://mylensesegy.com/wp-content/uploads/2022/05/Lydia-GRIS-PERLE2.jpg"
  ],
  "267": [
    "https://hvoptics.com/cdn/shop/products/Lydia-Hazel2_I7hAIUX4l_f9b38613-3aae-4e84-8c83-d3a2b2d6758a.jpg?v=1715682343&width=2500"
  ],
  "268": [
    "https://lenzy.co/cdn/shop/files/1-ocean-grey_900x.jpg?v=1698059787"
  ],
  "269": [
    "https://lenzy.co/cdn/shop/files/sm_900x.jpg?v=1698059713"
  ],
  "270": [
    "https://ewink.shop/wp-content/uploads/2023/09/8-vert-amazone.jpg"
  ],
  "271": [
    "https://i0.wp.com/mylensesegy.com/wp-content/uploads/2022/05/1vert-pistache.jpg?fit=700%2C700&ssl=1"
  ],
  "272": [
    "https://seelightoptics.com/wp-content/uploads/2025/03/Accio-Hazel-03-700x841.jpg"
  ],
  "273": [
    "https://www.lensauraeg.com/cdn/shop/files/Magic-Color-Charm-Grey-0.jpg?v=1782992635&width=600"
  ],
  "274": [
    "https://www.lensauraeg.com/cdn/shop/files/Magic-Color-Golden-Brown-1.jpg?v=1782992636&width=600"
  ],
  "275": [
    "https://siamcenters.com/wp-content/uploads/2022/05/Magic-Color-HARRY-BLUE-3.jpg"
  ],
  "276": [
    "https://www.lensauraeg.com/cdn/shop/files/Magic-Color-Hermoine-Green.jpg?v=1782992639&width=416"
  ],
  "277": [
    "https://seelightoptics.com/wp-content/uploads/2025/03/Oblivion-Gray-03.jpg"
  ],
  "278": [
    "https://seelightoptics.com/wp-content/uploads/2025/03/Tirquoise-03.jpg"
  ],
  "279": [
    "https://seelightoptics.com/wp-content/uploads/2025/03/Ultra-Violet-01-800x800.jpg"
  ],
  "304": [
    "https://pharmazone.com/cdn/shop/files/59786-Tri-Kolor_Monthly_Colored_Soft_Lenses_2pcs_-_Blue_b0c716b9-c88a-4bdd-b89c-4245e097e648.webp?v=1788951234&width=1080"
  ],
  "305": [
    "https://pharmazone.com/cdn/shop/files/59785-Tri-Kolor_Monthly_Colored_Soft_Lenses_2pcs_-_Blue_Gray_012c5345-a61b-41ea-9923-68867ffa0fe3.webp?v=1788951235&width=1080"
  ],
  "306": [
    "https://pharmazone.com/cdn/shop/files/59787-Tri-Kolor_Monthly_Colored_Soft_Lenses_2pcs_-_Dark_Green_d317dadf-af6a-4012-95bc-aada4bdae7fe.webp?v=1788951235&width=1080"
  ],
  "307": [
    "https://pharmazone.com/cdn/shop/files/59789-Tri-Kolor_Monthly_Colored_Soft_Lenses_2pcs_-_Gray_05c212d7-6858-4378-9b9f-3bcdda9d5e36.webp?v=1788951235&width=1080"
  ],
  "308": [
    "https://pharmazone.com/cdn/shop/files/59788-Tri-Kolor_Monthly_Colored_Soft_Lenses_2pcs_-_Green_ea3fa2b6-6210-4e42-8f5b-f1e948955615.webp?v=1788951234&width=1080"
  ],
  "309": [
    "https://pharmazone.com/cdn/shop/files/59790-Tri-Kolor_Monthly_Colored_Soft_Lenses_2pcs_-_Hazel_d8b4ae0b-4e98-4f98-bd32-690f007aa046.webp?v=1788951234&width=1080"
  ],
  "310": [
    "https://pharmazone.com/cdn/shop/files/59792-Tri-Kolor_Monthly_Colored_Soft_Lenses_2pcs_-_Stylish_Brown_131e01db-8b92-4079-9efa-36debea7376e.webp?v=1788951234&width=1080"
  ],
  "311": [
    "https://pharmazone.com/cdn/shop/files/59791-Tri-Kolor_Monthly_Colored_Soft_Lenses_2pcs_-_Stylish_Gray_bec79967-eeab-4d39-b4b6-4384d66ca228.webp?v=1788951234&width=1080"
  ]
};
  Object.keys(photos).forEach(function (id) {
    if (!map[id]) map[id] = photos[id];
  });
})();
