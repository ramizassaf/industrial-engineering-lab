/* Catalog of practice tools. Add a page to tools/ and an entry here to list it. */
window.IE_TOPICS=[
 {
  "id": "lp",
  "en": "Linear programming",
  "ar": "البرمجة الخطية"
 },
 {
  "id": "transport",
  "en": "Transportation and routing",
  "ar": "النقل والمسارات"
 },
 {
  "id": "inventory",
  "en": "Inventory and supply chain",
  "ar": "المخزون وسلاسل الإمداد"
 },
 {
  "id": "sim",
  "en": "Simulation and probability",
  "ar": "المحاكاة والاحتمالات"
 },
 {
  "id": "work",
  "en": "Work measurement and cost estimation",
  "ar": "قياس العمل وتقدير التكاليف"
 },
 {
  "id": "quality",
  "en": "Quality",
  "ar": "الجودة"
 },
 {
  "id": "econ",
  "en": "Engineering economics",
  "ar": "الاقتصاد الهندسي"
 },
 {
  "id": "apps",
  "en": "Computer applications",
  "ar": "تطبيقات الحاسوب"
 }
];
window.IE_TYPES=[
 {
  "id": "tool",
  "en": "Tool",
  "ar": "أداة"
 },
 {
  "id": "game",
  "en": "Game",
  "ar": "لعبة"
 },
 {
  "id": "tutorial",
  "en": "Tutorial",
  "ar": "درس"
 },
 {
  "id": "practice",
  "en": "Practice set",
  "ar": "تمارين"
 }
];
window.IE_CATALOG=[
 {
  "id": "lp-graphical-solver",
  "file": "tools/lp-graphical-solver.html",
  "topic": "lp",
  "type": "tool",
  "modules": [
   "lp"
  ],
  "ar": false,
  "k": "linear programming graph feasible region corner optimum",
  "L": {
   "en": {
    "t": "LP graphical solver",
    "d": "Two decision variables, up to four constraints. Change any number and the graph redraws. Built-in examples cover a unique optimum, multiple optima, an unbounded problem, an infeasible problem, and an equality constraint."
   },
   "ar": {
    "t": "الحل البياني للبرمجة الخطية",
    "d": "متغيران وحتى أربعة قيود. غيّر أي رقم ويُعاد رسم الشكل. تشمل الأمثلة الجاهزة حلاً أمثل وحيداً وحلولاً مثلى متعددة ومسألة غير محدودة ومسألة غير ممكنة وقيد مساواة."
   }
  }
 },
 {
  "id": "lp-special-cases",
  "file": "tools/lp-special-cases.html",
  "topic": "lp",
  "type": "practice",
  "modules": [
   "lp"
  ],
  "ar": false,
  "k": "unbounded infeasible degenerate alternate optima",
  "L": {
   "en": {
    "t": "LP special cases: practice",
    "d": "Spot multiple optimal solutions, degeneracy, unbounded problems and infeasible problems. Three levels, a streak counter, and a graph for every question."
   },
   "ar": {
    "t": "الحالات الخاصة في البرمجة الخطية",
    "d": "تعرّف على الحلول المثلى المتعددة والانحلال (Degeneracy) وعدم المحدودية وعدم الإمكان. ثلاثة مستويات وعداد للإجابات المتتالية ورسم لكل سؤال."
   }
  }
 },
 {
  "id": "sensitivity-analysis",
  "file": "tools/sensitivity-analysis.html",
  "topic": "lp",
  "type": "tutorial",
  "modules": [
   "lp"
  ],
  "ar": false,
  "k": "shadow price what-if range rhs",
  "L": {
   "en": {
    "t": "Sensitivity analysis, graphical approach",
    "d": "What if the numbers change? Answer five questions from one graph: which machine to extend first, whether an extra hour is worth its price, and the new objective value after a change."
   },
   "ar": {
    "t": "تحليل الحساسية بالطريقة البيانية",
    "d": "ماذا لو تغيّرت الأرقام؟ أجب عن خمسة أسئلة من رسم واحد: أي آلة نزيد ساعاتها أولاً، وهل تستحق الساعة الإضافية سعرها، وكم تصبح قيمة الهدف بعد التغيير."
   }
  }
 },
 {
  "id": "degeneracy",
  "file": "tools/degeneracy.html",
  "topic": "lp",
  "type": "tutorial",
  "modules": [
   "lp"
  ],
  "ar": false,
  "k": "simplex tableau pivot tie ratio test",
  "L": {
   "en": {
    "t": "Degeneracy: when the simplex stalls",
    "d": "Follow a simplex run where the objective value stalls for one iteration before it rises. Compare degeneracy with cycling."
   },
   "ar": {
    "t": "الانحلال: عندما يتوقف السمبلكس",
    "d": "تابع تشغيلاً للسمبلكس يتوقف فيه ارتفاع قيمة الهدف لتكرار واحد ثم يعاود الارتفاع. قارن بين الانحلال (Degeneracy) والدوران (Cycling)."
   }
  }
 },
 {
  "id": "big-m-two-phase",
  "file": "tools/big-m-two-phase.html",
  "topic": "lp",
  "type": "tutorial",
  "modules": [
   "lp"
  ],
  "ar": false,
  "k": "simplex tableau pivot artificial variables",
  "L": {
   "en": {
    "t": "Big M, two-phase and cycling, cell by cell",
    "d": "Worked simplex problems for the Big M method, the two-phase method, and cycling with Bland's rule. Every step names the entering column, the leaving row, and the pivot."
   },
   "ar": {
    "t": "طريقة M الكبيرة والمرحلتين والدوران",
    "d": "مسائل محلولة بالسمبلكس: طريقة M الكبيرة وطريقة المرحلتين والدوران مع قاعدة بلاند. تحدد كل خطوة العمود الداخل والصف الخارج وعنصر الارتكاز."
   }
  }
 },
 {
  "id": "simplex-sudoku",
  "file": "tools/simplex-sudoku.html",
  "topic": "lp",
  "type": "game",
  "modules": [
   "lp"
  ],
  "ar": false,
  "k": "simplex tableau pivot puzzle",
  "L": {
   "en": {
    "t": "Simplex Sudoku",
    "d": "Fill the missing cell, pick the pivot, read the tableau. Ten levels: easy levels guide you, medium levels allow five mistakes, and hard levels lock the grid after three."
   },
   "ar": {
    "t": "سيمبلكس سودوكو",
    "d": "املأ الخلية الناقصة، واختر عنصر الارتكاز، واقرأ الجدول. عشرة مستويات: المستويات السهلة موجَّهة، والمتوسطة تسمح بخمسة أخطاء، والصعبة تُقفل بعد ثلاثة أخطاء."
   }
  }
 },
 {
  "id": "lp-blocks-graph-quest",
  "file": "tools/lp-blocks-graph-quest.html",
  "topic": "lp",
  "type": "game",
  "modules": [
   "lp"
  ],
  "ar": true,
  "k": "graphical method feasible region corner points",
  "L": {
   "en": {
    "t": "LP Blocks: Graph Quest",
    "d": "A level-map game on the graphical method. Each level gives a model and asks for the feasible region and the best corner. Hints shrink as you progress: guided, free hints, fewer hints, none."
   },
   "ar": {
    "t": "كتل البرمجة الخطية: رحلة الرسم البياني",
    "d": "لعبة بخريطة مستويات عن الطريقة البيانية. في كل مستوى نموذج تحدد فيه منطقة الحل الممكن وأفضل زاوية. تقل التلميحات تدريجياً: إرشاد كامل، تلميحات مجانية، تلميحات أقل، بلا تلميحات."
   }
  }
 },
 {
  "id": "lp-quest-build-the-model",
  "file": "tools/lp-quest-build-the-model.html",
  "topic": "lp",
  "type": "game",
  "modules": [
   "lp"
  ],
  "ar": true,
  "k": "formulation modeling decision variables constraints word problem",
  "L": {
   "en": {
    "t": "LP Quest: Build the Model",
    "d": "Turn a story into a linear program. Thirty stars across a level map: pick the decision variables, the objective, and the constraints from a short word problem."
   },
   "ar": {
    "t": "مهمة البرمجة الخطية: ابنِ النموذج",
    "d": "حوّل القصة إلى نموذج برمجة خطية. ثلاثون نجمة على خريطة مستويات: حدد متغيرات القرار ودالة الهدف والقيود من مسألة لفظية قصيرة."
   }
  }
 },
 {
  "id": "lp-ip-quiz",
  "file": "tools/lp-ip-quiz.html",
  "topic": "lp",
  "type": "practice",
  "modules": [
   "lp"
  ],
  "ar": false,
  "k": "integer programming formulation quiz",
  "L": {
   "en": {
    "t": "LP and integer programming practice",
    "d": "Formulate each problem, solve it, and enter the optimal solution. Problems come from Taylor (Chapters 4 and 5) and Winston (Chapter 9). Choose one or more chapters."
   },
   "ar": {
    "t": "تمارين البرمجة الخطية والصحيحة",
    "d": "صغ كل مسألة ثم حلها وأدخل الحل الأمثل. المسائل من كتاب Taylor (الفصلان 4 و5) وكتاب Winston (الفصل 9). اختر فصلاً أو أكثر."
   }
  }
 },
 {
  "id": "transportation-assignment",
  "file": "tools/transportation-assignment.html",
  "topic": "transport",
  "type": "tutorial",
  "modules": [
   "transport"
  ],
  "ar": true,
  "k": "transportation assignment transshipment northwest corner vogel modi hungarian",
  "L": {
   "en": {
    "t": "Transportation, assignment and transshipment",
    "d": "Operations Research I, Chapter 7. Interactive slides with live solvers, step-through labs and scored checks. Includes an Arabic toggle and a terms list."
   },
   "ar": {
    "t": "النقل والتخصيص وإعادة الشحن",
    "d": "بحوث العمليات 1، الفصل السابع. شرائح تفاعلية فيها حلّالات حية وتجارب خطوة بخطوة وأسئلة تحقق بدرجات. تتضمن زر العربية وقائمة مصطلحات."
   }
  }
 },
 {
  "id": "bread-route",
  "file": "tools/bread-route.html",
  "topic": "transport",
  "type": "game",
  "modules": [
   "transport"
  ],
  "ar": true,
  "k": "tsp travelling salesman routing vehicle route",
  "L": {
   "en": {
    "t": "Bread Route",
    "d": "A travelling salesman game. A bread truck must visit every store once and return home. Click stores to build the route, drag to reorder, and earn stars for getting close to the optimal route."
   },
   "ar": {
    "t": "مسار الخبز",
    "d": "لعبة البائع المتجول. على شاحنة الخبز زيارة كل متجر مرة واحدة ثم العودة. انقر على المتاجر لبناء المسار واسحب لإعادة الترتيب، واكسب نجوماً كلما اقتربت من المسار الأمثل."
   }
  }
 },
 {
  "id": "ddmrp-flow-master",
  "file": "tools/ddmrp-flow-master.html",
  "topic": "inventory",
  "type": "game",
  "modules": [
   "inventory"
  ],
  "ar": false,
  "k": "inventory reorder buffer service level supply chain demand driven",
  "L": {
   "en": {
    "t": "DDMRP Flow Master",
    "d": "Plan three products over 30 days. Place orders, set buffer factors and qualify big customer orders. Every order costs $60 and every unit on the shelf costs money each night, so balance profit against service level."
   },
   "ar": {
    "t": "سيد التدفق في DDMRP",
    "d": "خطط لثلاثة منتجات على مدى 30 يوماً. ضع الطلبات وحدد عوامل المخزون الاحتياطي وأهّل طلبات العملاء الكبيرة. كل طلب يكلف 60 دولاراً وكل وحدة على الرف تكلف كل ليلة، فوازن بين الربح ومستوى الخدمة."
   }
  }
 },
 {
  "id": "dump-truck-dispatch",
  "file": "tools/dump-truck-dispatch.html",
  "topic": "sim",
  "type": "tutorial",
  "modules": [
   "queue"
  ],
  "ar": true,
  "k": "queue queueing waiting line discrete-event simulation طوابير انتظار محاكاة",
  "L": {
   "en": {
    "t": "Dump Truck Dispatch",
    "d": "Learn discrete-event simulation by hand. Seven short lessons walk through a dump-truck example, then four test problems check you on new mines with different trucks and loaders."
   },
   "ar": {
    "t": "إرسال الشاحنات القلّابة",
    "d": "تعلّم المحاكاة بالأحداث المتقطعة يدوياً. سبعة دروس قصيرة تشرح مثال الشاحنات القلّابة، ثم أربع مسائل اختبار على مناجم جديدة بشاحنات ومحمّلات مختلفة."
   }
  }
 },
 {
  "id": "monte-carlo-business",
  "file": "tools/monte-carlo-business.html",
  "topic": "sim",
  "type": "tutorial",
  "modules": [
   "inventory",
   "forecast"
  ],
  "ar": true,
  "k": "simulation random risk forecast uncertainty محاكاة",
  "L": {
   "en": {
    "t": "Monte Carlo for business",
    "d": "From dice and coins to product launches, growth, market share and price wars. Four live models, with Excel formulas and KNIME workflows."
   },
   "ar": {
    "t": "محاكاة مونت كارلو للأعمال",
    "d": "من النرد والعملة إلى إطلاق المنتجات والنمو والحصة السوقية وحروب الأسعار. أربعة نماذج حية مع صيغ Excel ومسارات KNIME."
   }
  }
 },
 {
  "id": "probability-distributions",
  "file": "tools/probability-distributions.html",
  "topic": "sim",
  "type": "tutorial",
  "modules": [
   "queue",
   "forecast"
  ],
  "ar": true,
  "k": "random variables normal exponential poisson uniform arrival service queue forecast",
  "L": {
   "en": {
    "t": "Probability distributions for business simulation",
    "d": "Describe uncertainty with a few numbers, check it against data, and turn it into random numbers that simulate a plant. Arabic text accompanies the English."
   },
   "ar": {
    "t": "التوزيعات الاحتمالية لمحاكاة الأعمال",
    "d": "صِف عدم اليقين بأرقام قليلة، وقارنه بالبيانات، وحوّله إلى أرقام عشوائية تحاكي مصنعاً. مع نص عربي مرافق للنص الإنجليزي."
   }
  }
 },
 {
  "id": "work-sampling-lab",
  "file": "tools/work-sampling-lab.html",
  "topic": "work",
  "type": "tool",
  "modules": [],
  "ar": true,
  "k": "work measurement sampling observations",
  "L": {
   "en": {
    "t": "Work Sampling Lab",
    "d": "Estimate how workers spend their time from short random looks. Count idle observations, compute the observed proportion, and click underlined terms for Arabic meanings."
   },
   "ar": {
    "t": "مختبر أخذ العينات في العمل",
    "d": "قدّر كيف يقضي العمال وقتهم من نظرات عشوائية قصيرة. عُدّ مرات الخمول واحسب النسبة المرصودة، وانقر على المصطلحات المسطّرة لمعناها بالعربية."
   }
  }
 },
 {
  "id": "shift-planner-time-study",
  "file": "tools/shift-planner-time-study.html",
  "topic": "work",
  "type": "game",
  "modules": [],
  "ar": true,
  "k": "time study stopwatch standard time allowances",
  "L": {
   "en": {
    "t": "Shift Planner: time study game",
    "d": "A time study on an electronics board line. Read stopwatch data, compute observed and standard times, and set the allowances from plant-floor notes."
   },
   "ar": {
    "t": "مخطط الوردية: لعبة دراسة الزمن",
    "d": "دراسة زمن على خط لوحات إلكترونية. اقرأ قراءات ساعة الإيقاف، واحسب الزمن المرصود والزمن القياسي، وحدد السماحيات من ملاحظات أرض المصنع."
   }
  }
 },
 {
  "id": "labor-analysis-lab",
  "file": "tools/labor-analysis-lab.html",
  "topic": "work",
  "type": "practice",
  "modules": [],
  "ar": true,
  "k": "wage fringe benefits labor cost work sampling",
  "L": {
   "en": {
    "t": "Labor Analysis Lab",
    "d": "Practice work sampling and wage and fringe rates, with a built-in calculator and formula sheet."
   },
   "ar": {
    "t": "مختبر تحليل العمالة",
    "d": "تمرّن على أخذ العينات في العمل وعلى معدلات الأجور والمزايا، مع آلة حاسبة وورقة قوانين مدمجتين."
   }
  }
 },
 {
  "id": "cost-detective",
  "file": "tools/cost-detective.html",
  "topic": "work",
  "type": "game",
  "modules": [],
  "ar": false,
  "k": "cost classification direct indirect",
  "L": {
   "en": {
    "t": "Cost Detective",
    "d": "Break a product's cost into materials, labor and overhead, across products from different industries. Team scores compare across rounds."
   },
   "ar": {
    "t": "محقق التكاليف",
    "d": "قسّم تكلفة المنتج إلى مواد وعمالة وأعباء غير مباشرة، عبر منتجات من صناعات مختلفة. تُقارَن نتائج الفرق عبر الجولات."
   }
  }
 },
 {
  "id": "plant-shift-material-cost",
  "file": "tools/plant-shift-material-cost.html",
  "topic": "work",
  "type": "game",
  "modules": [],
  "ar": true,
  "k": "direct indirect material bill of materials cost estimating",
  "L": {
   "en": {
    "t": "Plant Shift: material cost estimating",
    "d": "Walk the plant and close work orders. Sort materials into direct, indirect, component and subcontract items, then price the bill of materials. Cost estimation, Chapter 3."
   },
   "ar": {
    "t": "وردية المصنع: تقدير تكلفة المواد",
    "d": "تجوّل في المصنع وأغلق أوامر العمل. صنّف المواد إلى مباشرة وغير مباشرة ومكوّنات وأعمال مقاولة من الباطن، ثم سعّر قائمة المواد. تقدير التكاليف، الفصل الثالث."
   }
  }
 },
 {
  "id": "material-cost-lab",
  "file": "tools/material-cost-lab.html",
  "topic": "work",
  "type": "game",
  "modules": [],
  "ar": true,
  "k": "direct indirect material bill of materials cost estimating",
  "L": {
   "en": {
    "t": "Material Cost Lab",
    "d": "The Chapter 3 material cost problems inside a statistics-package style data editor. Classify materials and cost a soap batch. Sections unlock as you finish them."
   },
   "ar": {
    "t": "مختبر تكلفة المواد",
    "d": "مسائل تكلفة المواد (الفصل الثالث) داخل واجهة تشبه برامج التحليل الإحصائي. صنّف المواد واحسب تكلفة دفعة صابون. تُفتح الأقسام تباعاً."
   }
  }
 },
 {
  "id": "ledger-quest",
  "file": "tools/ledger-quest.html",
  "topic": "work",
  "type": "game",
  "modules": [],
  "ar": true,
  "k": "accounting debit credit t-account",
  "L": {
   "en": {
    "t": "Ledger Quest: accounting analysis",
    "d": "Learn T-accounts, debits and credits, and the five account types with a Hebron glass workshop. Cost estimating, Chapter 4. Arabic glosses for key terms."
   },
   "ar": {
    "t": "مهمة دفتر الأستاذ: التحليل المحاسبي",
    "d": "تعلّم حسابات T والمدين والدائن وأنواع الحسابات الخمسة عبر ورشة زجاج في الخليل. تقدير التكاليف، الفصل الرابع. مع شروح عربية للمصطلحات."
   }
  }
 },
 {
  "id": "scrap-vs-rework",
  "file": "tools/scrap-vs-rework.html",
  "topic": "quality",
  "type": "tutorial",
  "modules": [],
  "ar": false,
  "k": "process capability specification limits cp cpk",
  "L": {
   "en": {
    "t": "Scrap or rework: where to center the process",
    "d": "A worked tutorial on capability ratios, out-of-spec fractions, and a cost-based process target when one side of the specification means scrap and the other means rework."
   },
   "ar": {
    "t": "خردة أم إعادة تشغيل: أين نمركز العملية؟",
    "d": "درس محلول عن نسب القدرة وكسور الخروج عن المواصفات والهدف الأمثل للعملية بحسب التكلفة، حين يعني أحد حدّي المواصفة خردة والآخر إعادة تشغيل."
   }
  }
 },
 {
  "id": "financial-decisions-lab",
  "file": "tools/financial-decisions-lab.html",
  "topic": "econ",
  "type": "game",
  "modules": [],
  "ar": true,
  "k": "engineering economics money time value",
  "L": {
   "en": {
    "t": "Financial Decisions Lab",
    "d": "Timed engineering economics questions on fictional companies, with points and streaks. Click dotted terms for Arabic translations. Based on Contemporary Engineering Economics, Chapters 1 and 2."
   },
   "ar": {
    "t": "مختبر القرارات المالية",
    "d": "أسئلة اقتصاد هندسي بوقت محدد على شركات خيالية، مع نقاط وسلاسل إجابات متتالية. انقر على المصطلحات المنقّطة لترجمتها إلى العربية. مبني على كتاب Contemporary Engineering Economics، الفصلان 1 و2."
   }
  }
 },
 {
  "id": "break-even-location",
  "file": "tools/break-even-location.html",
  "topic": "econ",
  "type": "tool",
  "modules": [],
  "ar": true,
  "k": "plant location facility fixed variable cost",
  "L": {
   "en": {
    "t": "Break-even location finder",
    "d": "Enter the fixed and variable cost of each alternative. The tool finds the cheapest alternative at every volume and the break-even quantities between them. Bilingual."
   },
   "ar": {
    "t": "أداة نقطة التعادل لاختيار الموقع",
    "d": "أدخل التكلفة الثابتة والمتغيرة لكل بديل. تحدد الأداة البديل الأقل تكلفة عند كل حجم، وكميات التعادل بين البدائل. بواجهة ثنائية اللغة."
   }
  }
 },
 {
  "id": "calie-2026",
  "file": "https://ramizassaf.github.io/calie-2026/",
  "topic": "apps",
  "type": "tutorial",
  "modules": [],
  "ar": false,
  "k": "calie computer applications lab manual forecasting monte carlo cpm pert power bi dax tableau python pandas references excel google sheets power query pivot sql sqlite solver statistics doe engineering economy resume presentation generative ai notion moodle gift cloze test bank solutions تطبيقات الحاسوب",
  "L": {
   "en": {
    "t": "CALIE 2026: Computer Applications Lab for Industrial Engineers",
    "d": "The full 19-lab course: Excel, Power Query, PivotTables, SQLite, Solver, statistics and DOE, engineering economy, forecasting, Monte Carlo risk, CPM/PERT, Power BI and Tableau, Python, plus career and AI skills. Every lab has annotated academic references. Each lab has datasets, an assessment and a rubric. Includes a 40-question quiz, 8 analytical CLOZE questions and worked solutions."
   },
   "ar": {
    "t": "CALIE 2026: مختبر تطبيقات الحاسوب للمهندسين الصناعيين",
    "d": "المقرر الكامل في 19 مختبراً: Excel وPower Query والجداول المحورية وSQLite وSolver والإحصاء وتصميم التجارب والاقتصاد الهندسي والتنبؤ بالطلب ومحاكاة مونت كارلو وCPM/PERT وPower BI وTableau وPython، مع مراجع أكاديمية لكل مختبر، إضافة إلى المهارات المهنية والذكاء الاصطناعي. لكل مختبر بيانات ومهمة تقييم وسلّم تصحيح. يتضمن اختباراً من 40 سؤالاً و8 أسئلة CLOZE تحليلية وحلولاً مفصلة. المحتوى باللغة الإنجليزية."
   }
  }
 }
];
