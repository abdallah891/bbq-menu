/* منيو باربيكيو بيتزا — عدّل الأسعار والأصناف من هون فقط
   p = الأسعار بالترتيب حسب sizes تبع القسم (بالشيكل) */
window.MENU = {
  brand: { ar: "باربيكيو بيتزا", en: "Barbeque Pizza" },
  phone: "1700170170",
  phoneLabel: "1700 170 170",
  shortNumber: "#99",
  serviceNote: { ar: "خدمة 10%", en: "Service 10%" },
  currency: { ar: "₪", en: "₪" },
  branches: [
    { ar: "فرع بيرزيت - الشارع الرئيسي", en: "Birzeit – Main St." },
    { ar: "فرع الطيرة - الشارع الرئيسي", en: "Al-Tireh – Main St." },
    { ar: "فرع البيرة - شارع القدس", en: "Al-Bireh – Jerusalem St." },
    { ar: "فرع أريحا - شارع المنتزهات", en: "Jericho – Al-Muntazahat St." }
  ],
  social: {
    facebook: "",
    instagram: ""
  },
  categories: [
    {
      id: "pizza", ar: "بيتزا", en: "Pizza", icon: "🍕", img: "cat-pizza.webp",
      sizes: ["S", "M", "L", "XL"],
      extras: [
        { ar: "إضافة جبنة", en: "Extra cheese", p: [5, 8, 10, 12] },
        { ar: "إضافة مكونات", en: "Extra toppings", p: [5, 5, 5, 5] }
      ],
      groups: [
        { ar: "بيتزا الدجاج والخضار", en: "Chicken & Vegetable Pizza", items: [
          { ar: "بيتزا باربيكيو", en: "Barbeque Pizza", dAr: "صلصة الباربيكيو وصدر الدجاج", dEn: "Barbeque sauce & chicken breast", p: [32, 59, 69, 80], tag: "signature" },
          { ar: "بيتزا باربيكيو مع خضار", en: "Barbeque Pizza & Vegetables", dAr: "صلصة الباربيكيو، صدر الدجاج، زيتون أسود، زيتون أخضر، ماشروم، فلفل حلو، ذرة", dEn: "Barbeque sauce, chicken breast, black olives, green olives, mushroom, sweet pepper, corn", p: [37, 64, 74, 90] },
          { ar: "بيتزا ألفريدو", en: "Alfredo Pizza", dAr: "صوص الكريمة، صدر دجاج، ماشروم", dEn: "Cream sauce, chicken breast, mushroom", p: [32, 59, 69, 80] },
          { ar: "بيتزا هالبينو", en: "Jalapeno Pizza", dAr: "صلصة البيتزا، صدر دجاج مشوي، فلفل هالبينو حار", dEn: "Pizza sauce, grilled chicken, hot jalapeno pepper", p: [32, 59, 69, 80], hot: true },
          { ar: "بيتزا المكسيكي الحارة", en: "Hot Mexican Pizza", dAr: "صوص مكسيكي حار، صدر دجاج، فلفل حار، فلفل حلو، زيتون أسود", dEn: "Mexican sauce, chicken, hot pepper, black olives, sweet pepper", p: [32, 59, 69, 80], hot: true },
          { ar: "بيتزا الفصول الأربعة", en: "Four Seasons Pizza", dAr: "دجاج باربيكيو - بيبروني - سلامي - خضار", dEn: "BBQ chicken - pepperoni - salami - vegetable", p: [32, 59, 69, 80] }
        ]},
        { ar: "بيتزا اللحوم والخضار", en: "Meat & Vegetable Pizza", items: [
          { ar: "بيتزا الخضار", en: "Vegetable Pizza", dAr: "صلصة البيتزا، ماشروم، فلفل حلو، زيتون أسود، زيتون أخضر، ذرة", dEn: "Pizza sauce, mushroom, sweet pepper, black/green olives, corn", p: [30, 49, 59, 75] },
          { ar: "بيتزا اللحوم والخضار", en: "Meat & Vegetable Pizza", dAr: "صلصة البيتزا، لحمة عجل ناعمة، بصل، ماشروم، فلفل حلو", dEn: "Pizza sauce, soft veal, onions, mushrooms, sweet pepper", p: [32, 59, 69, 80] },
          { ar: "بيتزا سجق", en: "Sausage Pizza", dAr: "صلصة البيتزا، سجق", dEn: "Pizza sauce, sausage", p: [35, 65, 75, 85] },
          { ar: "بيتزا سجق مع خضار", en: "Sausage & Vegetables Pizza", dAr: "صلصة البيتزا، سجق، ماشروم، فلفل حلو، بصل", dEn: "Pizza sauce, sausage, mushroom, sweet pepper, onion", p: [40, 70, 80, 90] },
          { ar: "بيتزا مكس اللحوم", en: "Mix Meat Pizza", dAr: "صلصة البيتزا، لحم عجل مفروم، سلامي، نقانق", dEn: "Pizza sauce, salami, beef meat, hot dog", p: [30, 59, 69, 80] },
          { ar: "بيتزا مكس اللحوم والخضار", en: "Mix Meat & Vegetables Pizza", dAr: "صلصة البيتزا، لحم عجل مفروم، سلامي، نقانق، فلفل حلو، بصل، ماشروم", dEn: "Pizza sauce, salami, beef meat, hot dog, sweet pepper, onion, mushroom", p: [35, 65, 75, 85] },
          { ar: "بيتزا روست بيف", en: "Roast Beef Pizza", dAr: "صلصة البيتزا، شرائح روست بيف", dEn: "Pizza sauce, roast beef slices", p: [35, 65, 75, 85] },
          { ar: "بيتزا روست بيف مع خضار", en: "Roast Beef & Vegetables Pizza", dAr: "صلصة البيتزا، شرائح روست بيف، ماشروم، فلفل حلو، زيتون، ذرة", dEn: "Pizza sauce, roast beef slices, mushroom, sweet pepper, olives, corn", p: [40, 70, 80, 90] },
          { ar: "بيتزا سلامي", en: "Salami Pizza", dAr: "صلصة البيتزا، سلامي إيطالي عجل", dEn: "Pizza sauce, salami", p: [30, 55, 65, 75] },
          { ar: "بيتزا سلامي مع خضار", en: "Salami & Vegetables Pizza", dAr: "صلصة البيتزا، سلامي، ماشروم، زيتون، فلفل حلو، ذرة", dEn: "Pizza sauce, salami, mushroom, olives, sweet pepper, corn", p: [32, 59, 69, 80] },
          { ar: "بيتزا بيبروني", en: "Pepperoni Pizza", dAr: "صلصة البيتزا، بيبروني إيطالي عجل", dEn: "Pizza sauce, pepperoni", p: [30, 55, 65, 75] },
          { ar: "بيتزا بيبروني مع خضار", en: "Pepperoni & Vegetable Pizza", dAr: "صلصة البيتزا، بيبروني إيطالي عجل، ماشروم، زيتون، فلفل حلو، ذرة", dEn: "Pizza sauce, pepperoni, black/green olives, sweet pepper, mushroom, corn", p: [32, 59, 69, 80] },
          { ar: "بيتزا سلامي مكس", en: "Mix Salami Pizza", dAr: "صلصة البيتزا، سلامي، بيبروني", dEn: "Pizza sauce, salami, pepperoni", p: [30, 55, 65, 75] },
          { ar: "مكس بيتزا", en: "Mix Pizza", dAr: "صلصة البيتزا، بيبروني، سلامي، ماشروم، فلفل حلو، زيتون، ذرة", dEn: "Pizza sauce, salami, pepperoni, mushroom, black/green olives, sweet pepper, corn", p: [32, 59, 69, 80] },
          { ar: "بيتزا الأناناس", en: "Pineapple Pizza", dAr: "صلصة البيتزا، أناناس، سلامي إيطالي عجل، فلفل حار، بصل", dEn: "Pizza sauce, pineapple, salami, hot pepper, onion", p: [32, 59, 69, 80] },
          { ar: "بيتزا باذنجان", en: "Eggplant Pizza", dAr: "صلصة البيتزا، باذنجان مقلي، فلفل حلو، ماشروم، بصل", dEn: "Pizza sauce, fried eggplant, sweet pepper, mushroom, onion", p: [32, 49, 59, 75] },
          { ar: "بيتزا النقانق", en: "Hot Dog Pizza", dAr: "صلصة البيتزا، نقانق", dEn: "Pizza sauce, hot dog", p: [30, 50, 60, 70] },
          { ar: "بيتزا نقانق مع خضار", en: "Vegetables Hot Dog Pizza", dAr: "صلصة البيتزا، نقانق، ماشروم، فلفل حلو، زيتون، ذرة", dEn: "Pizza sauce, hot dog, mushroom, olives, sweet pepper, corn", p: [32, 55, 65, 75] }
        ]},
        { ar: "بيتزا الأجبان", en: "Cheese Pizza", items: [
          { ar: "بيتزا مكس الأجبان", en: "Mix Cheese Pizza", dAr: "صلصة البيتزا، جبنة موتزريلا، جبنة صفراء، جبنة بيضاء", dEn: "Pizza sauce, mozzarella, yellow cheese, white cheese", p: [35, 59, 69, 80] },
          { ar: "بيتزا الثوم والجبنة", en: "Garlic & Cheese Pizza", dAr: "عجينة خاصة، صلصة الثوم المميزة، جبنة صفراء، جبنة موزاريلا", dEn: "Special dough, special garlic sauce, yellow cheese, mozzarella", p: [28, 45, 55, 70] },
          { ar: "بيتزا مرجريتا", en: "Margarita Pizza", dAr: "صلصة البيتزا، جبنة صفراء، جبنة موزاريلا", dEn: "Pizza sauce, yellow cheese, mozzarella", p: [28, 45, 55, 70] },
          { ar: "بيتزا مدترينيا", en: "Mediterranean Pizza", dAr: "زيت زيتون، جبنة بيضاء، زعتر بلدي، شرائح بندورة، أوريجانو", dEn: "Olive oil, white cheese, zaatar, tomato slices, oregano", p: [30, 49, 59, 75] },
          { ar: "بيتزا جبنة بيضاء", en: "White Cheese Pizza", dAr: "صلصة البيتزا، جبنة بيضاء، فلفل حلو، زيتون أسود، شرائح بندورة", dEn: "Pizza sauce, white cheese, sweet pepper, black olives, tomato slices", p: [32, 55, 65, 75] }
        ]},
        { ar: "بيتزا بحرية", en: "Sea Food Pizza", items: [
          { ar: "بيتزا فواكه البحر", en: "Seafruit Pizza", dAr: "صوص البيتزا، فواكه البحر، فلفل حار، بصل", dEn: "Pizza sauce, seafruit, hot pepper, onion", p: [45, 70, 80, 90] },
          { ar: "بيتزا شرمز", en: "Shrimps Pizza", dAr: "صلصة البيتزا، شرمز، فلفل حار، بصل", dEn: "Pizza sauce, shrimps, hot pepper, onion", p: [35, 60, 70, 80] },
          { ar: "بيتزا التونا", en: "Tuna Pizza", dAr: "صلصة البيتزا، تونا، زيتون أسود، ذرة، بصل", dEn: "Pizza sauce, tuna, black olive, corn, onion", p: [35, 60, 70, 80] },
          { ar: "بيتزا أنشوفي", en: "Anchovy Pizza", dAr: "صلصة البيتزا، سمك أنشوفي، فلفل حار، زيتون أسود، بصل", dEn: "Pizza sauce, anchovy fish, hot pepper, black olive, onion", p: [35, 60, 70, 80] }
        ]}
      ]
    },
    {
      id: "pasta", ar: "باستا ولازانيا", en: "Pasta & Lasagna", icon: "🍝", img: "cat-pasta.webp",
      sizes: [""],
      extras: [{ ar: "إضافة دجاج (للفيتوتشيني)", en: "Add chicken (Fettuccine)", p: [5] }],
      groups: [{ items: [
        { ar: "فيتوتشيني", en: "Fettuccine", p: [30], extraNote: { ar: "إضافة دجاج +5", en: "Add chicken +5" } },
        { ar: "لازانيا باللحمة", en: "Meat Lasagna", p: [45] },
        { ar: "لازانيا بالخضار", en: "Vegetables Lasagna", p: [35] }
      ]}]
    },
    {
      id: "sandwiches", ar: "ساندويشات", en: "Sandwiches", icon: "🍔", img: "cat-sandwiches.webp",
      sizes: [""],
      note: { ar: "جميع الساندويشات تقدم مع بطاطا مقلية", en: "All sandwiches served with french fries" },
      extras: [{ ar: "إضافة جبنة", en: "Extra cheese", p: [3] }],
      groups: [{ items: [
        { ar: "ستيك فيلادلفيا بالجبنة", en: "Philadelphia Cheese Steak", dAr: "لحم عجل فيليه، جبنة، بصل، فلفل حلو، خس، بندورة، مخلل، مايونيز، كاتشب", dEn: "Beef fillet, cheese, onion, sweet pepper, lettuce, tomato, pickle, mayonnaise, ketchup", p: [34] },
        { ar: "برغر لحمة", en: "Beef Burger", dAr: "لحم عجل طازج، مايونيز، كاتشب، خس، بندورة، مخلل، بصل", dEn: "Beef meat, mayonnaise, ketchup, lettuce, tomato, pickle, onion", p: [25] },
        { ar: "دبل برغر لحمة", en: "Double Beef Burger", dAr: "لحم عجل طازج، مايونيز، كاتشب، خس، بندورة، مخلل، بصل", dEn: "Beef meat, mayonnaise, ketchup, lettuce, tomato, pickle, onion", p: [37] },
        { ar: "برغر دجاج", en: "Chicken Burger", dAr: "لحم دجاج طازج، مايونيز، كاتشب، خس، بندورة، مخلل، بصل", dEn: "Chicken meat, mayonnaise, ketchup, lettuce, tomato, pickle, onion", p: [22] },
        { ar: "دبل برغر دجاج", en: "Double Chicken Burger", dAr: "لحم دجاج طازج، مايونيز، كاتشب، خس، بندورة، مخلل، بصل", dEn: "Chicken meat, mayonnaise, ketchup, lettuce, tomato, pickle, onion", p: [32] },
        { ar: "دجاج مسحب", en: "Boneless Chicken", dAr: "صدر دجاج، مايونيز، كاتشب، فلفل حلو، خس، بندورة، مخلل، بصل", dEn: "Chicken meat, mayonnaise, ketchup, lettuce, tomato, pickle, onion, sweet pepper", p: [22] },
        { ar: "ساندويش سجق", en: "Sausage Sandwich", dAr: "سجق عجل، بندورة، مخلل، خس، كاتشب، مايونيز", dEn: "Veal sausage, tomatoes, pickles, lettuce, ketchup, mayonnaise", p: [32] },
        { ar: "ساندويش الدجاج المقرمش (كرسبي)", en: "Crispy Chicken Sandwich", dAr: "صدر دجاج، تتبيلة خاصة، خس، بندورة، مخلل، مايونيز", dEn: "Chicken breast, special spices, lettuce, tomato, pickle, mayonnaise", p: [22] },
        { ar: "ساندويش مكسيكي", en: "Mexican Sandwich", dAr: "صدر دجاج، صوص مكسيكي، زيتون أسود، فلفل حلو، هالبينو، جبنة", dEn: "Chicken breast, Mexican sauce, black olives, sweet pepper, jalapeno, cheese", p: [27], hot: true },
        { ar: "ساندويش باربيكيو", en: "Barbeque Sandwich", dAr: "صدر دجاج، صوص باربيكيو، جبنة", dEn: "Chicken breast, barbeque sauce, cheese", p: [27] },
        { ar: "ساندويش سلامي مكس", en: "Salami Mix Sandwich", dAr: "صوص بيتزا، سلامي، بيبروني، جبنة", dEn: "Salami, pepperoni, olives, cheese", p: [25] },
        { ar: "ساندويش روست بيف", en: "Roast Beef Sandwich", dAr: "شرائح روست بيف، مخلل، خس، بندورة، كاتشب، مايونيز", dEn: "Roast beef slices, pickles, lettuce, tomatoes, ketchup, mayonnaise", p: [25] },
        { ar: "ساندويش نقانق", en: "Hot Dog Sandwich", dAr: "نقانق، خس، بندورة، مخلل، مايونيز، كاتشب", dEn: "Hot dog, lettuce, tomato, pickle, mayonnaise, ketchup", p: [18] }
      ]}]
    },
    {
      id: "appetizers", ar: "مقبلات", en: "Appetizers", icon: "🍗", img: "cat-appetizers.webp",
      sizes: [""],
      groups: [{ items: [
        { ar: "أجنحة دجاج", en: "Chicken Wings", dAr: "8 قطع", dEn: "8 pcs", p: [18] },
        { ar: "أصابع دجاج", en: "Chicken Fingers", dAr: "8 قطع، تقدم مع بطاطا", dEn: "8 pcs, served with fries", p: [18] },
        { ar: "أصابع جبنة", en: "Cheese Sticks", dAr: "6 قطع", dEn: "6 pcs", p: [18] },
        { ar: "حلقات البصل", en: "Onion Rings", dAr: "10 قطع", dEn: "10 pcs", p: [18] },
        { ar: "خبز بالثوم", en: "Garlic Bread", dAr: "8 قطع", dEn: "8 pcs", p: [12] },
        { ar: "خبز بالثوم والجبنة", en: "Cheesy Garlic Bread", dAr: "8 قطع", dEn: "8 pcs", p: [15] }
      ]}]
    },
    {
      id: "potato", ar: "بطاطا", en: "Potato", icon: "🍟", img: "cat-potato.webp",
      sizes: ["S", "L"],
      extras: [{ ar: "إضافة جبنة", en: "Extra cheese", p: [5, 8] }],
      groups: [{ items: [
        { ar: "بطاطا ودجيز", en: "Potato Wedges", p: [15, 25] },
        { ar: "بطاطا كيرلي", en: "Curly Potatoes", p: [18, 25] },
        { ar: "بطاطا مقلية", en: "French Fries", p: [12, 18] },
        { ar: "كرات البطاطا", en: "Potato Balls", p: [15, 25] }
      ]}]
    },
    {
      id: "salads", ar: "سلطات", en: "Salads", icon: "🥗", img: "cat-salads.webp",
      sizes: [""],
      groups: [{ items: [
        { ar: "سلطة سيزر مع دجاج", en: "Caesar Salad with Chicken", p: [30] },
        { ar: "سلطة سيزر", en: "Caesar Salad", p: [25] },
        { ar: "سلطة يونانية", en: "Greek Salad", p: [25] },
        { ar: "تبولة", en: "Tabouleh", p: [25] },
        { ar: "فتوش", en: "Fattoush", p: [25] },
        { ar: "سلطة خضراء", en: "Green Salad", p: [18] },
        { ar: "سلطة جرجير", en: "Arugula Salad", p: [18] }
      ]}]
    },
    {
      id: "drinks", ar: "مشروبات باردة", en: "Cold Drinks", icon: "🥤", img: "cat-drinks.webp",
      sizes: ["S", "L"],
      groups: [{ items: [
        { ar: "كولا بأنواعها", en: "All Kinds of Cola", p: [3, 5] },
        { ar: "عصائر مشكلة", en: "Juices", p: [3, 5] },
        { ar: "مياه معدنية", en: "Mineral Water", p: [3, 5] },
        { ar: "إكس إل", en: "XL", p: [null, 5] },
        { ar: "مياه غازية", en: "Soda Water", p: [null, 5] }
      ]}]
    },
    {
      id: "sweets", ar: "حلويات", en: "Sweets", icon: "🍰", img: "cat-sweets.webp",
      sizes: [""],
      message: { ar: "اسأل النادل عن الحلويات المتوفرة", en: "Ask the waiter about the available sweets" },
      groups: []
    }
  ]
};
