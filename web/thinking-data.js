/* VectorSpace Thinking-Based Pedagogical Curriculum (Parts A–G for all 13 Chapters)
   Philosophy: PROBLEM -> QUESTION -> THINKING -> DISCOVERY -> CORE KNOWLEDGE -> APPLICATION
   Preserves 100% of original slide definitions/formulas in study-data.js while transforming
   how students discover, reason about, and apply every single Linear Algebra concept. */
(function (global) {
  'use strict';

  const THINKING_DATA = {
    'course-1': {
      sourceRef: 'Giáo trình gốc Chương 01 (study-data.js): I. Véc tơ & II. Ma trận và các phép toán',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Bạn đang đứng tại điểm A và muốn đi đến điểm B. Nếu một người nói bạn cần di chuyển đúng 5 mét, thông tin đó đã đủ để xác định chính xác vị trí bạn sẽ đến chưa?',
        followUps: [
          'Nếu hai người cùng đi 5 mét nhưng theo hai hướng khác nhau, vị trí đích có trùng nhau không?',
          'Vậy cần tối thiểu những yếu tố nào để mô tả trọn vẹn một sự dịch chuyển?',
          'Nếu muốn lập trình robot di chuyển trong nhà kho 3D, bạn sẽ lưu thông tin dịch chuyển đó bằng cách nào?'
        ],
        hint: 'Hãy tưởng tượng bạn vẽ một vòng tròn bán kính 5m quanh điểm A: có vô số điểm cách A đúng 5m! Điều gì giúp chọn ra duy nhất điểm B?',
        discovery: 'Chỉ biết độ lớn (5m) là chưa đủ — ta cần thêm hướng dịch chuyển. Khi gắn hệ trục tọa độ, một độ dịch chuyển được gói gọn thành bộ số có thứ tự như $(3, 4)$ hay $(x, y, z)$. Chính nhu cầu mô tả đồng thời độ lớn và hướng (và mở rộng thành nhiều đặc trưng dữ liệu) đã khai sinh ra khái niệm **vectơ** và **ma trận**.'
      },
      thinkingProcess: {
        problem: 'Làm thế nào biểu diễn chính xác sự dịch chuyển của một vật (hoặc đặc trưng dữ liệu) và thực hiện ghép nối nhiều bước dịch chuyển bằng toán học?',
        steps: [
          { title: '1. Xác định vấn đề', detail: 'Một con số vô hướng (như 5m) chỉ mô tả độ lớn, không phân biệt được hướng đi.' },
          { title: '2. Dữ kiện đã biết', detail: 'Vị trí xuất phát $A$ và đích đến $B$ nằm trong cùng một không gian có thể đo khoảng cách.' },
          { title: '3. Thông tin còn thiếu', detail: 'Cần mô tả phương, chiều và quy tắc cộng gộp hai bước đi liên tiếp.' },
          { title: '4. Tìm mối liên hệ', detail: 'Tách độ dịch chuyển thành từng thành phần độc lập dọc theo trục $Ox, Oy, Oz$ giúp cộng gộp chỉ bằng phép cộng số học từng tọa độ.' },
          { title: '5. Hình thành đối tượng toán học', detail: 'Định nghĩa vectơ $u = (u_1, u_2, \\dots, u_n)$ và gom nhiều vectơ lại thành bảng số gọi là ma trận $A_{m\\times n}$.' },
          { title: '6. Kiểm tra tính hợp lý', detail: 'Đi $u=(3,0)$ rồi $v=(0,4)$ cho tổng $(3,4)$ với độ dài $\\sqrt{3^2+4^2}=5$ — khớp hoàn toàn với định lý Pytago!' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          'Cộng/trừ vectơ thực hiện theo từng tọa độ; nhân vô hướng $k\\mathbf{u}$ phóng đại độ dài $|k|$ lần và đảo hướng khi $k < 0$.',
          'Tích vô hướng $\\mathbf{u}\\cdot\\mathbf{v} = \\sum u_i v_i = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$; hai vectơ khác $0$ vuông góc $\\Leftrightarrow \\mathbf{u}\\cdot\\mathbf{v} = 0$.',
          'Tích ma trận $C = AB$ chỉ tồn tại khi số cột của $A$ bằng số hàng của $B$, và nói chung $AB \\neq BA$.'
        ],
        mustUnderstand: 'Mỗi cột của tích $AB$ thực chất là một tổ hợp tuyến tính các cột của $A$ với hệ số lấy từ cột tương ứng của $B$. Phép nhân ma trận là cách ghép nối các phép biến đổi không gian.',
        formulas: [
          {
            latex: '$$\\mathbf{u} \\cdot \\mathbf{v} = \\sum_{i=1}^{n} u_i v_i = \\|\\mathbf{u}\\| \\|\\mathbf{v}\\| \\cos\\theta$$',
            condition: 'Áp dụng cho hai vectơ $\\mathbf{u}, \\mathbf{v} \\in \\mathbb{R}^n$ có cùng số chiều $n$.',
            symbols: [
              ['$u_i, v_i$', 'Tọa độ thứ $i$ của hai vectơ'],
              ['$\\|\\mathbf{u}\\| = \\sqrt{\\sum u_i^2}$', 'Độ dài Euclid (chuẩn bậc 2) của vectơ $\\mathbf{u}$'],
              ['$\\theta \\in [0, \\pi]$', 'Góc tạo bởi hai vectơ khi đặt chung gốc $O$']
            ],
            intuition: 'Tích vô hướng đo mức độ "cùng hướng" giữa hai vectơ: dương khi góc nhọn, bằng $0$ khi vuông góc, âm khi góc tù.'
          },
          {
            latex: '$$c_{ij} = \\sum_{k=1}^{p} a_{ik} b_{kj} \\quad (A \\in \\mathbb{R}^{m\\times p},\\; B \\in \\mathbb{R}^{p\\times n})$$',
            condition: 'Số cột của $A$ ($p$) bắt buộc phải bằng số hàng của $B$ ($p$).',
            symbols: [
              ['$c_{ij}$', 'Phần tử ở hàng $i$, cột $j$ của ma trận tích $AB$'],
              ['$a_{ik}$', 'Các phần tử dọc theo hàng $i$ của ma trận $A$'],
              ['$b_{kj}$', 'Các phần tử dọc theo cột $j$ của ma trận $B$']
            ],
            intuition: 'Mỗi ô $c_{ij}$ là tích vô hướng của hàng $i$ (ma trận $A$) với cột $j$ (ma trận $B$).'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Khám phá góc và độ tương đồng giữa hai vectơ đặc trưng',
          problem: 'Cho hai vectơ đặc trưng văn bản $\\mathbf{u} = (1, 2, -1)$ và $\\mathbf{v} = (2, 0, 2)$. Hãy xác định góc giữa chúng và kiểm tra tính vuông góc.',
          given: '$\\mathbf{u} = (1, 2, -1) \\in \\mathbb{R}^3$, $\\mathbf{v} = (2, 0, 2) \\in \\mathbb{R}^3$.',
          guidingQuestion: 'Trước khi bấm máy tính $\\arccos$, đại lượng nào có thể cho ta biết ngay góc là nhọn, vuông hay tù?',
          methodChoice: 'Tính tích vô hướng $\\mathbf{u}\\cdot\\mathbf{v}$ trước — nếu bằng $0$ và cả hai vectơ khác $0$, ta kết luận ngay $\\theta = 90^\\circ$ mà không cần tính độ dài!',
          steps: [
            { label: 'Bước 1: Kiểm tra số chiều', action: 'Cả $\\mathbf{u}$ và $\\mathbf{v}$ đều thuộc $\\mathbb{R}^3$ (3 tọa độ).', why: 'Tích vô hướng chỉ xác định khi hai vectơ có cùng số chiều.' },
            { label: 'Bước 2: Tính tích vô hướng', action: '$\\mathbf{u}\\cdot\\mathbf{v} = 1\\cdot 2 + 2\\cdot 0 + (-1)\\cdot 2 = 2 + 0 - 2 = 0$.', why: 'Tổng tích từng cặp tọa độ tương ứng đo độ cùng phương.' },
            { label: 'Bước 3: Kiểm tra vectơ khác 0', action: '$\\|\\mathbf{u}\\| = \\sqrt{6} \\neq 0$, $\\|\\mathbf{v}\\| = \\sqrt{8} \\neq 0$.', why: 'Cần xác nhận cả hai khác vectơ $0$ để góc $\\theta$ được xác định.' },
            { label: 'Bước 4: Kết luận góc', action: '$\\cos\\theta = \\frac{0}{\\sqrt{6}\\sqrt{8}} = 0 \\Rightarrow \\theta = 90^\\circ$ ($\\mathbf{u} \\perp \\mathbf{v}$).', why: 'Góc giữa hai vectơ nằm trong $[0^\\circ, 180^\\circ]$ nên $\\cos\\theta = 0$ cho duy nhất $90^\\circ$.' }
          ],
          verification: 'Thử định lý Pytago: $\\|\\mathbf{u}+\\mathbf{v}\\|^2 = \\|(3,2,1)\\|^2 = 14 = 6 + 8 = \\|\\mathbf{u}\\|^2 + \\|\\mathbf{v}\\|^2$ — khớp hoàn toàn!',
          commonPitfalls: 'Lỗi phổ biến: Nhầm tích vô hướng là một vectơ (nhân từng phần tử — đó là tích Hadamard, không phải tích vô hướng!).',
          alternativeMethod: 'Có thể kiểm tra định lý Pytago $\\|\\mathbf{u}+\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + \\|\\mathbf{v}\\|^2$, tuy nhiên tính $\\mathbf{u}\\cdot\\mathbf{v}$ nhanh và tổng quát hơn cho mọi góc.'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Trí tuệ nhân tạo & Tìm kiếm ngữ nghĩa (Embedding)',
          title: 'Đo độ tương đồng văn bản bằng Cosine Similarity',
          explanation: 'Các mô hình LLM biến mỗi câu chữ thành một vectơ trong $\\mathbb{R}^{1536}$. Để tìm đoạn tài liệu gần nghĩa nhất với câu hỏi của bạn, hệ thống RAG tính $\\cos\\theta = \\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$: góc càng nhỏ ($\\cos\\theta \\to 1$), hai đoạn văn càng cùng ý nghĩa — không bị ảnh hưởng bởi độ dài văn bản.'
        },
        {
          domain: 'Đồ họa 3D & Học sâu (GPU Tensor Core)',
          title: 'Biến đổi khung hình & Lan truyền tiến mạng nơ-ron',
          explanation: 'Mỗi tầng trong mạng nơ-ron thực hiện phép nhân ma trận $\\mathbf{y} = W\\mathbf{x} + \\mathbf{b}$: toàn bộ trọng số là ma trận $W$ và dữ liệu đầu vào là vectơ $\\mathbf{x}$. GPU được thiết kế tối ưu để tính hàng tỷ tích vô hướng $c_{ij}$ song song mỗi giây.'
        }
      ],
      simGuide: {
        watch: 'Hai vectơ $\\mathbf{u}, k\\mathbf{v}$ và đường chéo tổng $\\mathbf{u} + k\\mathbf{v}$ cùng các đường chiếu nét đứt.',
        tryAction: 'Kéo thanh trượt $k$ từ dương sang âm (ví dụ $k = 1 \\to -1$).',
        resultChange: 'Khi $k$ đổi dấu, vectơ $k\\mathbf{v}$ quay ngược $180^\\circ$, làm đường chéo hình bình hành dịch chuyển sang góc phần tư khác.',
        proves: 'Phép cộng vectơ tuân theo quy tắc hình bình hành và nhân vô hướng chỉ thay đổi độ lớn hoặc đảo chiều trên cùng một đường thẳng.'
      },
      thinkingChecks: [
        {
          level: 'Mức 1 · Nhận biết',
          question: 'Khi nào phép nhân hai ma trận $AB$ thực hiện được?',
          options: ['Khi $A$ và $B$ có cùng kích thước $m\\times n$', 'Khi số cột của $A$ bằng số hàng của $B$', 'Khi cả $A$ và $B$ đều là ma trận vuông'],
          answer: 1,
          feedback: 'Chính xác! Tích $AB$ lấy từng hàng của $A$ (có $p$ phần tử) nhân vô hướng với từng cột của $B$ (cũng phải có $p$ phần tử), do đó số cột của $A$ phải bằng số hàng của $B$.'
        },
        {
          level: 'Mức 2 · Giải thích',
          question: 'Tại sao tích vô hướng $\\mathbf{u}\\cdot\\mathbf{v} = 0$ (với $\\mathbf{u}, \\mathbf{v} \\neq \\mathbf{0}$) lại khẳng định hai vectơ vuông góc?',
          options: ['Vì tọa độ của chúng đều bằng $0$', 'Vì $\\|\\mathbf{u}\\|\\|\\mathbf{v}\\| > 0$ nên bắt buộc $\\cos\\theta = 0 \\Rightarrow \\theta = 90^\\circ$', 'Vì hai vectơ có độ dài bằng nhau'],
          answer: 1,
          feedback: 'Từ $\\mathbf{u}\\cdot\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta = 0$, do hai độ dài đều dương nên chỉ có thể $\\cos\\theta = 0$, tức $\\theta = 90^\\circ$.'
        },
        {
          level: 'Mức 3 · Phân tích',
          question: 'Điều gì xảy ra nếu ta nhân hai ma trận theo thứ tự ngược lại ($BA$ thay vì $AB$)?',
          options: ['Luôn cho cùng kết quả như nhân số thực', 'Có thể không tồn tại hoặc cho kết quả khác hẳn ($AB \\neq BA$)', 'Chỉ đổi dấu toàn bộ phần tử'],
          answer: 1,
          feedback: 'Đúng về bản chất! Vì ma trận biểu diễn phép biến đổi không gian: xoay rồi kéo giãn nhìn chung khác với kéo giãn rồi mới xoay — thứ tự áp dụng rất quan trọng.'
        },
        {
          level: 'Mức 4 · Vận dụng',
          question: 'Một hệ thống gợi ý cần tính điểm phù hợp của 500 người dùng với 20 sản phẩm dựa trên 8 đặc trưng chung. Ma trận người dùng $U_{500\\times 8}$ và ma trận sản phẩm $P_{20\\times 8}$ nên nhân thế nào?',
          options: ['$U \\cdot P$', '$U \\cdot P^T$ (cỡ $500\\times 20$)', '$P \\cdot U$'],
          answer: 1,
          feedback: 'Rất chuẩn! Chuyển vị $P^T$ có cỡ $8\\times 20$, khớp với số cột $8$ của $U$. Kết quả $U P^T$ cỡ $500\\times 20$ mà mỗi ô $(i,j)$ là tích vô hướng giữa người dùng $i$ và sản phẩm $j$.'
        },
        {
          level: 'Mức 5 · Tư duy mở rộng',
          question: 'Nếu biết $AB = O$ (ma trận không) với $A \\neq O$, ta có chắc chắn suy ra được $B = O$ không?',
          options: ['Có, giống quy tắc tích bằng 0 của số thực', 'Không! Hai ma trận khác 0 vẫn có thể nhân nhau ra ma trận không', 'Chỉ đúng khi $A$ và $B$ là ma trận chữ nhật'],
          answer: 1,
          feedback: 'Tư duy phản biện xuất sắc! Ví dụ $A=\\begin{bmatrix}1&0\\\\0&0\\end{bmatrix}, B=\\begin{bmatrix}0&0\\\\0&1\\end{bmatrix}$ đều khác $O$ nhưng $AB=O$: $B$ chiếu vào trục $y$, sau đó $A$ triệt tiêu trục $y$ nên mọi vectơ đều về $0$!'
        }
      ],
      summaryDeep: {
        coreTakeaway: 'Vectơ đóng gói độ lớn + hướng (hoặc tập đặc trưng); tích vô hướng đo góc/độ tương đồng; ma trận mã hóa dữ liệu bảng và phép biến đổi không gian.',
        keyFormulas: ['$\\mathbf{u}\\cdot\\mathbf{v} = \\sum u_i v_i = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$', '$c_{ij} = \\sum_k a_{ik}b_{kj}$', '$(AB)^T = B^T A^T$'],
        commonMistakes: ['Tưởng nhầm $AB = BA$ hoặc $AB = O \\Rightarrow A = O$ hay $B = O$.', 'Quên đảo thứ tự khi chuyển vị tích: $(AB)^T = B^T A^T$, không phải $A^T B^T$.'],
        conceptChain: ['Độ dịch chuyển có hướng', 'Vectơ tọa độ $\\mathbb{R}^n$', 'Tích vô hướng & Góc', 'Ma trận & Phép nhân $AB$', 'Hệ phương trình $Ax = b$ (Chương 2)'],
        nextChapterLink: 'Ở Chương 2, ta sẽ dùng ngôn ngữ $Ax = b$ vừa học để giải quyết câu hỏi ngược: biết phép biến đổi $A$ và kết quả $b$, làm sao tìm lại đầu vào $x$?'
      }
    },

    'course-2': {
      sourceRef: 'Giáo trình gốc Chương 02 (study-data.js): Hệ phương trình tuyến tính, Phép khử Gauss & Ma trận nghịch đảo',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Bạn biết hai đường thẳng trên mặt phẳng có thể cắt nhau tại 1 điểm, song song hoặc trùng nhau. Nếu có 100 phương trình với 100 ẩn trong bài toán mạng điện hoặc AI, làm sao máy tính giải có hệ thống mà không "thử mò" thế từng biến?',
        followUps: [
          'Khi ta cộng một bội của phương trình (1) vào phương trình (2), tập nghiệm chung có bị thay đổi không?',
          'Tại sao dạng "tam giác bậc thang" lại giúp tìm ngay nghiệm từ dưới lên?',
          'Khi nào một quá trình biến đổi $Ax = b$ có thể "quay ngược thời gian" để tìm $x = A^{-1}b$?'
        ],
        hint: 'Hãy nghĩ đến cách bạn giải hệ 2 ẩn hồi phổ thông: bạn luôn triệt tiêu ẩn $x$ ở phương trình dưới để chỉ còn ẩn $y$. Khử Gauss tổng quát hóa chính xác thao tác đó cho $n$ ẩn!',
        discovery: 'Thay vì giải rời rạc từng phương trình, ta gom hệ số vào ma trận mở rộng $[A\\mid b]$ và chỉ dùng 3 phép biến đổi sơ cấp bảo toàn nghiệm để tạo bậc thang (khử Gauss). Nếu giải được mọi $b$ duy nhất, ta thu được ma trận nghịch đảo $A^{-1}$ — phép biến đổi "hoàn tác" $A$.'
      },
      thinkingProcess: {
        problem: 'Thiết kế thuật toán tổng quát để giải mọi hệ $Ax = b$ và xác định ma trận nghịch đảo $A^{-1}$.',
        steps: [
          { title: '1. Chuẩn hóa dữ kiện', detail: 'Tách phần số liệu khỏi tên biến bằng ma trận mở rộng $[A \\mid b]$.' },
          { title: '2. Chọn phép biến đổi an toàn', detail: 'Chỉ dùng 3 phép biến đổi sơ cấp trên hàng (đổi hàng, nhân hàng với $c\\neq 0$, cộng bội hàng) vì chúng khả nghịch nên không làm mất hay thêm nghiệm.' },
          { title: '3. Khử theo cột từ trái sang phải', detail: 'Chọn phần tử trụ (pivot) khác $0$ để khử toàn bộ hệ số phía dưới nó về $0$.' },
          { title: '4. Đọc trạng thái nghiệm từ dạng bậc thang', detail: 'Xuất hiện hàng $[0\\;\\dots\\;0 \\mid c\\neq 0] \\Rightarrow$ vô nghiệm; thiếu trụ $\\Rightarrow$ vô số nghiệm; đủ trụ $\\Rightarrow$ nghiệm duy nhất.' },
          { title: '5. Thế ngược / Khử ngược (Gauss–Jordan)', detail: 'Khử tiếp lên trên để đưa $A \\to I$, khi đó $[A \\mid I] \\to [I \\mid A^{-1}]$.' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          'Ba phép biến đổi sơ cấp trên hàng bảo toàn tập nghiệm của hệ $Ax = b$.',
          'Hệ tuyến tính chỉ có đúng 3 khả năng: nghiệm duy nhất, vô số nghiệm, hoặc vô nghiệm (không bao giờ có đúng 2 nghiệm!).',
          'Ma trận vuông $A$ khả nghịch $\\Leftrightarrow$ khử Gauss–Jordan đưa $[A\\mid I] \\to [I\\mid A^{-1}]$.'
        ],
        mustUnderstand: 'Về mặt cột, $Ax = b$ hỏi: cần trộn các cột của $A$ theo tỷ lệ nào để tạo ra $b$? Về mặt hàng, nghiệm là giao điểm chung của các siêu phẳng.',
        formulas: [
          {
            latex: '$$A\\mathbf{x} = \\mathbf{b} \\iff x_1 \\mathbf{a}_1 + x_2 \\mathbf{a}_2 + \\dots + x_n \\mathbf{a}_n = \\mathbf{b}$$',
            condition: '$A \\in \\mathbb{R}^{m\\times n},\\; \\mathbf{x} \\in \\mathbb{R}^n,\\; \\mathbf{b} \\in \\mathbb{R}^m$.',
            symbols: [
              ['$\\mathbf{a}_j$', 'Cột thứ $j$ của ma trận hệ số $A$'],
              ['$x_j$', 'Ẩn số thứ $j$ đóng vai trò hệ số trộn cột $\\mathbf{a}_j$'],
              ['$\\mathbf{b}$', 'Vectơ đích ở vế phải']
            ],
            intuition: 'Nhìn theo cột giúp kết nối trực tiếp hệ phương trình với không gian sinh ở Chương 4 & 6.'
          },
          {
            latex: '$$[A \\mid I] \\xrightarrow{\\text{biến đổi sơ cấp hàng}} [I \\mid A^{-1}]$$',
            condition: '$A$ là ma trận vuông cấp $n$ có đủ $n$ phần tử trụ khác $0$.',
            symbols: [
              ['$I$', 'Ma trận đơn vị cấp $n$'],
              ['$A^{-1}$', 'Ma trận nghịch đảo thỏa $AA^{-1} = A^{-1}A = I$']
            ],
            intuition: 'Mỗi phép biến đổi hàng tương đương nhân bên trái với một ma trận sơ cấp $E_k$; khi $E_m\\cdots E_1 A = I$ thì tích đó chính là $A^{-1}$.'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Khử Gauss giải hệ 2×2 và phát hiện vai trò phần tử trụ',
          problem: 'Giải hệ $\\begin{cases} 2x + y = 5 \\\\ x + y = 3 \\end{cases}$ và tìm $A^{-1}$ của $A = \\begin{bmatrix}2&1\\\\1&1\\end{bmatrix}$.',
          given: '$A = \\begin{bmatrix}2&1\\\\1&1\\end{bmatrix}$, $\\mathbf{b} = \\begin{bmatrix}5\\\\3\\end{bmatrix}$.',
          guidingQuestion: 'Làm sao khử hệ số cột 1 ở hàng 2 về $0$ mà tránh phân số rườm rà?',
          methodChoice: 'Hoán đổi hàng 1 và hàng 2 trước để phần tử trụ bằng $1$, giúp tính nhẩm cực gọn và giảm sai sót dấu.',
          steps: [
            { label: 'Bước 1: Đổi hàng lấy trụ đẹp', action: '$R_1 \\leftrightarrow R_2$: $\\begin{bmatrix}1&1\\mid 3\\\\2&1\\mid 5\\end{bmatrix}$.', why: 'Phần tử trụ bằng $1$ giúp bước khử không cần chia phân số.' },
            { label: 'Bước 2: Khử dưới trụ cột 1', action: '$R_2 \\leftarrow R_2 - 2R_1$: $\\begin{bmatrix}1&1\\mid 3\\\\0&-1\\mid -1\\end{bmatrix}$.', why: 'Triệt tiêu ẩn $x$ ở hàng 2 để đọc trực tiếp ẩn $y$.' },
            { label: 'Bước 3: Thế ngược tìm nghiệm', action: '$-y = -1 \\Rightarrow y = 1$; thay lên $x + 1 = 3 \\Rightarrow x = 2$.', why: 'Hệ tam giác giải ngược từ hàng cuối lên đầu luôn duy nhất khi đủ trụ.' },
            { label: 'Bước 4: Tìm $A^{-1}$', action: 'Với $2\\times 2$, $ad-bc = 2\\cdot 1 - 1\\cdot 1 = 1 \\Rightarrow A^{-1} = \\begin{bmatrix}1&-1\\\\-1&2\\end{bmatrix}$.', why: 'Kiểm tra $A^{-1}\\mathbf{b} = (5-3, -5+6)^T = (2,1)^T$ trùng khớp nghiệm!' }
          ],
          verification: 'Thay $(2, 1)$ vào hệ gốc: $2(2)+1 = 5$ và $2+1 = 3$ — đúng tuyệt đối.',
          commonPitfalls: 'Quên thực hiện phép biến đổi hàng lên cả cột vế phải $\\mathbf{b}$ hoặc quên đổi dấu khi nhân hàng với $-1$.',
          alternativeMethod: 'Dùng quy tắc Cramer (Chương 3) cho hệ $2\\times 2$, nhưng với $n \\ge 4$, khử Gauss nhanh hơn theo cấp số nhân ($O(n^3)$ so với $O(n!)$).'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Kỹ thuật mạch điện & Mô phỏng giao thông',
          title: 'Giải mạng nút theo định luật bảo toàn (Kirchhoff)',
          explanation: 'Mỗi nút giao thông hay mạch điện tạo ra một phương trình tuyến tính "tổng vào = tổng ra". Ghép tất cả nút tạo thành hệ $Ax = b$ hàng nghìn ẩn, được giải trong vài mili-giây bằng phân tích LU (dạng ma trận của khử Gauss).'
        },
        {
          domain: 'Robotics & Đồ họa 3D',
          title: 'Động học ngược và đổi hệ tọa độ Camera',
          explanation: 'Khi camera chiếu một điểm 3D lên màn hình bằng ma trận $A$, để xác định lại tia nhìn từ điểm chạm chuột trên màn hình ngược ra không gian 3D, engine game tính ma trận nghịch đảo $A^{-1}$.'
        }
      ],
      simGuide: {
        watch: 'Hai đường thẳng (2D) hoặc hai mặt phẳng (3D) tương ứng với hai phương trình $y = x+1$ và $y = mx+b$.',
        tryAction: 'Đặt hệ số góc $m = 1$, rồi đổi $b$ giữa $1$ và $2$.',
        resultChange: 'Khi $m=1, b=2$ hai đường song song (vô nghiệm); khi $m=1, b=1$ chúng trùng nhau (vô số nghiệm); khi $m\\neq 1$ cắt nhau tại đúng 1 điểm $P$.',
        proves: 'Ba trạng thái nghiệm đại số của hệ tuyến tính phản ánh chính xác 3 vị trí tương đối hình học.'
      },
      thinkingChecks: [
        {
          level: 'Mức 1 · Nhận biết',
          question: 'Phép biến đổi nào sau đây KHÔNG phải là phép biến đổi sơ cấp hợp lệ trên hàng?',
          options: ['Đổi chỗ hai hàng cho nhau', 'Nhân một hàng với số $0$', 'Cộng $3$ lần hàng 1 vào hàng 2'],
          answer: 1,
          feedback: 'Nhân một hàng với $0$ xóa sạch thông tin phương trình đó và không thể đảo ngược lại — làm sai lệch tập nghiệm!'
        },
        {
          level: 'Mức 2 · Giải thích',
          question: 'Vì sao một hệ phương trình tuyến tính KHÔNG BAO GIỜ có đúng 2 nghiệm phân biệt?',
          options: ['Vì máy tính chỉ tìm được 1 nghiệm', 'Vì nếu $\\mathbf{x}_1, \\mathbf{x}_2$ là nghiệm thì mọi điểm trên đường thẳng $(1-t)\\mathbf{x}_1 + t\\mathbf{x}_2$ cũng là nghiệm', 'Vì định thức luôn khác 0'],
          answer: 1,
          feedback: 'Quá hay! Tính tuyến tính khiến $A((1-t)\\mathbf{x}_1 + t\\mathbf{x}_2) = (1-t)\\mathbf{b} + t\\mathbf{b} = \\mathbf{b}$ với mọi $t\\in\\mathbb{R}$, nên đã có 2 nghiệm thì lập tức có vô số nghiệm!'
        },
        {
          level: 'Mức 3 · Phân tích',
          question: 'Sau khử Gauss, hàng cuối của $[A\\mid b]$ là $[0\\; 0\\; 0 \\mid 5]$. Kết luận nào đúng?',
          options: ['Hệ có vô số nghiệm vì có hàng toàn 0', 'Hệ vô nghiệm vì $0x_1 + 0x_2 + 0x_3 = 5$ vô lý', 'Hệ có nghiệm $x_3 = 5$'],
          answer: 1,
          feedback: 'Đúng! Hàng $[0\\;0\\;0 \\mid 5]$ biểu diễn phương trình mâu thuẫn $0 = 5$, chứng tỏ không tồn tại vectơ $\\mathbf{x}$ nào thỏa hệ.'
        },
        {
          level: 'Mức 4 · Vận dụng',
          question: 'Trong tính toán thực tế với ma trận $A$ cỡ $1000\\times 1000$ khả nghịch, muốn giải $Ax = b$ cho 1 vectơ $b$, cách nào hiệu quả hơn?',
          options: ['Tính tường minh $A^{-1}$ rồi nhân $A^{-1}b$', 'Khử Gauss trực tiếp trên $[A\\mid b]$ (hoặc phân tích LU)', 'Dùng định thức Cramer'],
          answer: 1,
          feedback: 'Chính xác! Trong lập trình khoa học (NumPy `linalg.solve`), khử Gauss / LU nhanh hơn khoảng 3 lần và ít sai số làm tròn hơn so với tính tường minh $A^{-1}$.'
        },
        {
          level: 'Mức 5 · Tư duy mở rộng',
          question: 'Nếu $A$ và $B$ khả nghịch thì nghịch đảo của tích $AB$ là gì? Hãy nghĩ đến việc đi tất ($B$) rồi đi giày ($A$).',
          options: ['$A^{-1} B^{-1}$', '$B^{-1} A^{-1}$ (cởi giày trước rồi mới cởi tất)', '$(A+B)^{-1}$'],
          answer: 1,
          feedback: 'Ví dụ "đi tất – đi giày" kinh điển! Muốn hoàn tác $AB$, ta phải hoàn tác bước sau ($A^{-1}$) trước rồi mới hoàn tác bước đầu ($B^{-1}$): $(AB)(B^{-1}A^{-1}) = I$.'
        }
      ],
      summaryDeep: {
        coreTakeaway: 'Khử Gauss biến mọi hệ tuyến tính về dạng tam giác bằng 3 phép biến đổi sơ cấp bảo toàn nghiệm; khả nghịch nghĩa là phép biến đổi có thể đảo ngược duy nhất.',
        keyFormulas: ['$Ax = b$', '$[A\\mid I] \\to [I\\mid A^{-1}]$', '$(AB)^{-1} = B^{-1}A^{-1}$'],
        commonMistakes: ['Quên biến đổi cột $b$ cùng lúc với $A$.', 'Viết nhầm $(AB)^{-1} = A^{-1}B^{-1}$.'],
        conceptChain: ['Hệ tuyến tính $Ax=b$', '3 phép biến đổi hàng', 'Khử Gauss / Bậc thang', 'Ma trận nghịch đảo $A^{-1}$', 'Định thức $\\det(A)$ (Chương 3)'],
        nextChapterLink: 'Làm sao có một con số duy nhất kiểm tra nhanh xem ma trận vuông $A$ có khả nghịch hay không và đo độ co giãn không gian? Đó là **Định thức** ở Chương 3!'
      }
    },

    'course-3': {
      sourceRef: 'Giáo trình gốc Chương 03 (study-data.js): Định thức, tính chất và khai triển Laplace',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Khi một ma trận $2\\times 2$ biến đổi một hình vuông đơn vị có diện tích $1$ thành một hình bình hành mới, làm sao đo được diện tích đã giãn ra bao nhiêu lần — và khi nào cả mặt phẳng bị "ép bẹp" thành một đường thẳng khiến ta không thể quay ngược lại được nữa?',
        followUps: [
          'Nếu diện tích sau biến đổi bằng $0$, liệu có tồn tại ma trận nghịch đảo để "phồng" đường thẳng trở lại thành mặt phẳng không?',
          'Khi ta lật ngược mặt phẳng (như soi gương), đại lượng đo diện tích có nên mang dấu âm để ghi nhận sự đổi hướng không?'
        ],
        hint: 'Xét ma trận đường chéo $\\begin{bmatrix}a&0\\\\0&d\\end{bmatrix}$: chiều ngang giãn $a$ lần, chiều dọc giãn $d$ lần nên diện tích nhân với $a\\cdot d$!',
        discovery: 'Con số đo hệ số co giãn diện tích (2D) hoặc thể tích (3D) có dấu của phép biến đổi $A$ chính là **định thức $\\det(A)$**. Khi $\\det(A) = 0$, không gian bị ép giảm chiều nên mất thông tin và $A$ không thể khả nghịch.'
      },
      thinkingProcess: {
        problem: 'Xây dựng hàm số $\\det(A)$ gắn với mỗi ma trận vuông đo độ co giãn thể tích và kiểm tra tính khả nghịch.',
        steps: [
          { title: '1. Khởi đầu từ chuẩn mực', detail: 'Ma trận đơn vị $I$ không làm thay đổi hình vuông/khối lập phương nên $\\det(I) = 1$.' },
          { title: '2. Quan sát tác động của 3 phép biến đổi hàng', detail: 'Nhân 1 hàng với $k$ làm thể tích nhân $k$; cộng bội hàng này vào hàng khác (trượt/shear) giữ nguyên diện tích; đổi hai hàng làm lật hướng (đổi dấu).' },
          { title: '3. Rút ra cách tính nhanh', detail: 'Đưa $A$ về ma trận tam giác bằng khử Gauss, khi đó $\\det(A) = \\pm$ tích các phần tử đường chéo chính.' },
          { title: '4. Mở rộng công thức đệ quy', detail: 'Khai triển Laplace theo hàng/cột có nhiều số $0$ nhất để giảm cấp ma trận.' },
          { title: '5. Kiểm tra ý nghĩa hình học', detail: 'Nếu có hai hàng tỉ lệ, hình bình hành suy biến thành đoạn thẳng $\\Rightarrow \\det(A) = 0$.' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          '$\\det\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix} = ad - bc$; định thức ma trận tam giác bằng tích các phần tử trên đường chéo chính.',
          '$A$ khả nghịch $\\Leftrightarrow \\det(A) \\neq 0$.',
          '$\\det(AB) = \\det(A)\\det(B)$, $\\det(A^T) = \\det(A)$, $\\det(kA) = k^n \\det(A)$ (với cấp $n$).'
        ],
        mustUnderstand: '$|\\det(A)|$ là hệ số nhân diện tích (2D) / thể tích (3D); dấu của $\\det(A)$ cho biết phép biến đổi giữ nguyên hay đảo ngược định hướng không gian.',
        formulas: [
          {
            latex: '$$\\det(A) = \\sum_{j=1}^{n} (-1)^{i+j} a_{ij} \\det(M_{ij})$$',
            condition: 'Áp dụng cho mọi ma trận vuông $A \\in \\mathbb{R}^{n\\times n}$ (khai triển theo hàng $i$ bất kỳ).',
            symbols: [
              ['$a_{ij}$', 'Phần tử ở hàng $i$, cột $j$'],
              ['$M_{ij}$', 'Ma trận con cỡ $(n-1)\\times(n-1)$ thu được khi xóa hàng $i$ và cột $j$'],
              ['$(-1)^{i+j}$', 'Dấu bàn cờ của phần phụ đại số']
            ],
            intuition: 'Luôn chọn hàng hoặc cột chứa nhiều số $0$ nhất để triệt tiêu phần lớn số hạng.'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'So sánh Khử Gauss vs Khai triển Laplace khi tính định thức cấp 3',
          problem: 'Tính $\\det(A)$ với $A = \\begin{bmatrix}2&1&0\\\\4&3&1\\\\0&2&5\\end{bmatrix}$.',
          given: 'Ma trận vuông $3\\times 3$ có sẵn hai số $0$ ở $(1,3)$ và $(3,1)$.',
          guidingQuestion: 'Ta nên chọn hàng/cột nào hay khử phần tử nào để tính ít phép nhân nhất?',
          methodChoice: 'Khử $R_2 \\leftarrow R_2 - 2R_1$ tạo thêm số $0$ ở cột 1, rồi khai triển ngay theo cột 1 (chỉ còn 1 số hạng!).',
          steps: [
            { label: 'Bước 1: Khử tạo 0 ở cột 1', action: '$R_2 \\leftarrow R_2 - 2R_1 \\Rightarrow \\begin{bmatrix}2&1&0\\\\0&1&1\\\\0&2&5\\end{bmatrix}$.', why: 'Phép cộng bội hàng không làm thay đổi định thức.' },
            { label: 'Bước 2: Khai triển theo cột 1', action: '$\\det(A) = 2 \\cdot \\det\\begin{bmatrix}1&1\\\\2&5\\end{bmatrix}$.', why: 'Cột 1 chỉ có duy nhất một phần tử khác $0$ là $a_{11}=2$.' },
            { label: 'Bước 3: Tính định thức 2×2', action: '$\\det(A) = 2(1\\cdot 5 - 1\\cdot 2) = 2\\cdot 3 = 6$.', why: 'Áp dụng $ad - bc$.' }
          ],
          verification: '$\\det(A) = 6 \\neq 0$, chứng tỏ $A$ khả nghịch và phóng đại thể tích khối lập phương lên $6$ lần.',
          commonPitfalls: 'Nhầm lẫn $\\det(kA) = k\\det(A)$ (sai! Phải là $k^n\\det(A)$ vì mỗi hàng đều nhân $k$), hoặc tưởng $\\det(A+B) = \\det(A) + \\det(B)$.',
          alternativeMethod: 'Có thể khử thêm $R_3 \\leftarrow R_3 - 2R_2$ về dạng tam giác trên với đường chéo $(2, 1, 3) \\Rightarrow 2\\cdot 1\\cdot 3 = 6$.'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Deep Learning (Normalizing Flows & Generative AI)',
          title: 'Định thức Jacobian trong biến đổi phân phối xác suất',
          explanation: 'Khi mạng sinh ảnh biến đổi nhiễu chuẩn $z$ thành ảnh $x = f(z)$, mật độ xác suất thay đổi tỷ lệ nghịch với $|\\det(J_f)|$ — vì thể tích vùng không gian bị co giãn đúng bằng $|\\det(J_f)|$.'
        },
        {
          domain: 'Đồ họa máy tính & Hình học tính toán',
          title: 'Kiểm tra hướng mặt đa giác (Back-face Culling)',
          explanation: 'Dấu của định thức $2\\times 2$ / $3\\times 3$ cho biết tam giác 3D đang hướng về phía camera hay quay lưng lại, giúp engine game bỏ qua 50% mặt khuất để tăng tốc khung hình.'
        }
      ],
      simGuide: {
        watch: 'Hình vuông/khối lập phương đơn vị biến đổi theo $A = \\mathrm{diag}(1, s, 1)$.',
        tryAction: 'Kéo $s$ về đúng $0$, rồi kéo sang giá trị âm ($s = -1.2$).',
        resultChange: 'Tại $s=0$ khối bị ép bẹp mất thể tích ($\\det = 0$); khi $s<0$ hình bị lật ngược hướng nhưng diện tích vẫn là $|s|$.',
        proves: 'Trị tuyệt đối $|\\det(A)|$ là hệ số thể tích, còn dấu $\\det(A)$ biểu thị định hướng không gian.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Với ma trận vuông cấp $n = 3$ có $\\det(A) = 4$, giá trị của $\\det(2A)$ bằng bao nhiêu?', options: ['$8$', '$16$', '$32$'], answer: 2, feedback: 'Chuẩn! Mỗi cạnh không gian 3D giãn $2$ lần nên thể tích tăng $2^3 = 8$ lần: $\\det(2A) = 2^3\\cdot 4 = 32$.' },
        { level: 'Mức 2 · Giải thích', question: 'Tại sao nếu $A$ có hai hàng giống hệt nhau thì $\\det(A) = 0$?', options: ['Vì đổi chỗ hai hàng đó ma trận không đổi nhưng định thức phải đổi dấu ($d = -d \\Rightarrow d = 0$)', 'Vì tổng các phần tử bằng 0', 'Vì ma trận không đối xứng'], answer: 0, feedback: 'Lập luận đại số tuyệt đẹp: đổi hai hàng giống nhau cho $d = -d \\Rightarrow d = 0$; về hình học hai cạnh trùng nhau nên diện tích/thể tích bằng $0$.' },
        { level: 'Mức 3 · Phân tích', question: 'Cho $\\det(A) = 3$ và $\\det(B) = -2$. Khẳng định nào đúng về $AB$?', options: ['$AB$ không khả nghịch', '$\\det(AB) = -6$, $AB$ khả nghịch và đảo hướng không gian', '$\\det(A+B) = 1$'], answer: 1, feedback: 'Đúng! $\\det(AB) = \\det(A)\\det(B) = -6 \\neq 0$, dấu âm cho thấy hướng không gian bị lật. Lưu ý $\\det(A+B) \\neq \\det(A)+\\det(B)$.' },
        { level: 'Mức 4 · Vận dụng', question: 'Một ảnh 2D diện tích $10\\,\\text{cm}^2$ được biến đổi qua ma trận $A = \\begin{bmatrix}3&1\\\\1&2\\end{bmatrix}$. Diện tích ảnh mới là bao nhiêu?', options: ['$50\\,\\text{cm}^2$', '$60\\,\\text{cm}^2$', '$70\\,\\text{cm}^2$'], answer: 0, feedback: '$\\det(A) = 3\\cdot 2 - 1\\cdot 1 = 5$, nên diện tích mới là $10 \\times |5| = 50\\,\\text{cm}^2$.' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Có thể dùng $\\det(A)$ để kiểm tra tính khả nghịch của một ma trận chữ nhật cỡ $3\\times 4$ không?', options: ['Có, dùng khai triển Laplace', 'Không, định thức chỉ định nghĩa cho ma trận vuông $n\\times n$', 'Có, nếu bổ sung 1 hàng toàn 0'], answer: 1, feedback: 'Rất tỉnh táo! Định thức chỉ tồn tại với ma trận vuông. Với ma trận chữ nhật, ta dùng khái niệm **hạng ma trận** (Chương 5) và **SVD / giả nghịch đảo** (Chương 11 & 13).' }
      ],
      summaryDeep: {
        coreTakeaway: 'Định thức là thước đo thể tích có dấu của phép biến đổi vuông và là "cổng kiểm tra" khả nghịch nhanh nhất.',
        keyFormulas: ['$\\det(AB) = \\det(A)\\det(B)$', '$\\det(kA) = k^n \\det(A)$', '$\\det(A^{-1}) = 1/\\det(A)$'],
        commonMistakes: ['Quên lũy thừa $k^n$ khi đưa hằng số ra ngoài định thức.', 'Giả định sai rằng $\\det(A+B) = \\det(A) + \\det(B)$.'],
        conceptChain: ['Hệ số diện tích/thể tích', 'Tính chất đổi hàng/trượt', 'Khử Gauss & Laplace', 'Tiêu chuẩn khả nghịch $\\det\\neq 0$', 'Không gian vectơ (Chương 4)'],
        nextChapterLink: 'Khi $\\det(A) = 0$, đầu ra của $A$ bị ép vào một đường thẳng hay mặt phẳng qua gốc — những tập hợp đặc biệt đó chính là **Không gian con** ở Chương 4!'
      }
    },

    'course-4': {
      sourceRef: 'Giáo trình gốc Chương 04 (study-data.js): Không gian vectơ, Không gian con, C(A) và N(A)',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Tại sao đường thẳng $y = 2x$ (đi qua gốc $O$) lại có thể đóng vai trò như một "vũ trụ thu nhỏ" khép kín cho phép cộng và nhân vectơ, còn đường thẳng $y = 2x + 1$ thì lại "vỡ cấu trúc" ngay khi bạn cộng hai điểm trên nó?',
        followUps: [
          'Lấy hai điểm $(0,1)$ và $(1,3)$ trên $y = 2x+1$ rồi cộng lại: điểm $(1,4)$ có còn nằm trên đường thẳng đó không?',
          'Nếu nhân một vectơ bất kỳ trong tập với $0$, ta luôn thu được vectơ nào?'
        ],
        hint: 'Thử thay $(0, 0)$ vào hai phương trình $y = 2x$ và $y = 2x + 1$.',
        discovery: 'Để một tập con $W$ hoạt động như một không gian vectơ độc lập, mọi tổ hợp tuyến tính $c\\mathbf{u} + d\\mathbf{v}$ phải không bao giờ "thoát" ra ngoài $W$. Điều đó buộc $W$ phải chứa gốc $\\mathbf{0}$ — đó chính là bản chất của **không gian con**.'
      },
      thinkingProcess: {
        problem: 'Xác định điều kiện tối thiểu để một tập hợp các đối tượng (vectơ, đa thức, hàm số) tạo thành một không gian con tuyến tính.',
        steps: [
          { title: '1. Kiểm tra nhanh điều kiện cần', detail: 'Kiểm tra vectơ không $\\mathbf{0}$ có thuộc tập $W$ không (nếu không $\\Rightarrow$ loại ngay!).' },
          { title: '2. Kiểm tra tính đóng với phép cộng', detail: 'Lấy hai phần tử bất kỳ $\\mathbf{u}, \\mathbf{v} \\in W$, kiểm tra $\\mathbf{u} + \\mathbf{v}$ có vẫn thỏa điều kiện của $W$ không.' },
          { title: '3. Kiểm tra tính đóng với nhân vô hướng', detail: 'Với mọi $c \\in \\mathbb{R}$, kiểm tra $c\\mathbf{u} \\in W$.' },
          { title: '4. Liên hệ với ma trận $A$', detail: 'Mọi không gian cột $C(A)$ và hạt nhân $N(A) = \\{\\mathbf{x} \\mid A\\mathbf{x}=\\mathbf{0}\\}$ đều tự động là không gian con.' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          'Tập con $W \\neq \\emptyset$ là không gian con $\\Leftrightarrow \\forall \\mathbf{u}, \\mathbf{v} \\in W,\\; \\forall c, d \\in \\mathbb{R}: c\\mathbf{u} + d\\mathbf{v} \\in W$.',
          'Không gian cột $C(A) = \\{A\\mathbf{x}\\}$ là tập tất cả các kết quả đầu ra khả dĩ của $A$.',
          'Hạt nhân (Nullspace) $N(A) = \\{\\mathbf{x} \\mid A\\mathbf{x} = \\mathbf{0}\\}$ là tập các đầu vào bị $A$ triệt tiêu về $0$.'
        ],
        mustUnderstand: 'Không gian vectơ không chỉ gồm mũi tên trong $\\mathbb{R}^3$ — tập đa thức, ảnh số hay tín hiệu âm thanh cũng là không gian vectơ vì ta cộng và nhân chúng với số thực được.',
        formulas: [
          {
            latex: '$$W \\le V \\iff \\mathbf{0} \\in W \\;\\land\\; (\\mathbf{u}, \\mathbf{v} \\in W \\Rightarrow c\\mathbf{u} + d\\mathbf{v} \\in W)$$',
            condition: 'Kiểm tra tính không gian con của tập con $W \\subseteq V$.',
            symbols: [
              ['$\\mathbf{0}$', 'Vectơ không của không gian $V$'],
              ['$c\\mathbf{u} + d\\mathbf{v}$', 'Tổ hợp tuyến tính bất kỳ với $c, d \\in \\mathbb{R}$']
            ],
            intuition: 'Bắt buộc phẳng và đi qua gốc tọa độ $O$.'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Kiểm tra tập con và tìm hạt nhân $N(A)$',
          problem: 'Cho $A = \\begin{bmatrix}1 & -2 & 1\\\\ 2 & -4 & 2\\end{bmatrix}$. Hãy tìm không gian hạt nhân $N(A)$ và giải thích hình học.',
          given: 'Ma trận $A$ cỡ $2\\times 3$, hệ thuần nhất $A\\mathbf{x} = \\mathbf{0}$.',
          guidingQuestion: 'Quan sát hai hàng của $A$: chúng có độc lập không, và có bao nhiêu biến tự do?',
          methodChoice: 'Khử Gauss đưa $A$ về bậc thang, biểu diễn biến trụ theo các biến tự do.',
          steps: [
            { label: 'Bước 1: Khử hàng 2', action: '$R_2 \\leftarrow R_2 - 2R_1 \\Rightarrow \\begin{bmatrix}1&-2&1\\\\0&0&0\\end{bmatrix}$.', why: 'Hàng 2 gấp đôi hàng 1 nên dư thừa, chỉ còn 1 phương trình $x_1 - 2x_2 + x_3 = 0$.' },
            { label: 'Bước 2: Xác định biến tự do', action: 'Đặt $x_2 = s,\\; x_3 = t \\Rightarrow x_1 = 2s - t$.', why: 'Cột 1 là cột trụ; cột 2 và cột 3 không có trụ nên là biến tự do.' },
            { label: 'Bước 3: Viết dạng tổ hợp tuyến tính', action: '$\\mathbf{x} = s\\begin{bmatrix}2\\\\1\\\\0\\end{bmatrix} + t\\begin{bmatrix}-1\\\\0\\\\1\\end{bmatrix}$.', why: 'Tách rõ các vectơ sinh ra toàn bộ hạt nhân $N(A)$.' }
          ],
          verification: 'Nhân $A$ với cả hai vectơ sinh $(2,1,0)^T$ và $(-1,0,1)^T$ đều cho $(0,0)^T$.',
          commonPitfalls: 'Nhầm $N(A)$ nằm trong $\\mathbb{R}^2$ (sai! $N(A) \\subseteq \\mathbb{R}^3$ vì $\\mathbf{x}$ có 3 tọa độ; còn $C(A) \\subseteq \\mathbb{R}^2$).',
          alternativeMethod: 'Nhìn nhanh: $x_1 - 2x_2 + x_3 = 0$ chính là phương trình một mặt phẳng đi qua gốc tọa độ trong $\\mathbb{R}^3$ có pháp tuyến $(1,-2,1)$.'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Computer Vision & Nén dữ liệu (Eigenfaces)',
          title: 'Biểu diễn ảnh khuôn mặt trong không gian con chiều thấp',
          explanation: 'Một ảnh $100\\times 100$ sống trong $\\mathbb{R}^{10000}$, nhưng tập ảnh khuôn mặt thực tế chỉ tập trung gần một không gian con khoảng 50–100 chiều. Chiếu ảnh vào không gian con này giúp nhận diện và nén dữ liệu cực nhanh.'
        },
        {
          domain: 'Viễn thông & An toàn dữ liệu',
          title: 'Mã sửa lỗi tuyến tính (Linear Error-Correcting Codes)',
          explanation: 'Mọi gói tin hợp lệ đều thuộc hạt nhân $N(H)$ của ma trận kiểm tra chẵn lẻ $H$ ($H\\mathbf{c} = \\mathbf{0}$). Nếu đường truyền gây nhiễu làm $H\\mathbf{c} \\neq \\mathbf{0}$, bộ thu lập tức phát hiện và sửa bit lỗi!'
        }
      ],
      simGuide: {
        watch: 'Mặt phẳng $y - x = h$ cùng vectơ $\\mathbf{v}$ và $t\\mathbf{v}$.',
        tryAction: 'Đặt $h = 1$ (rời khỏi gốc $O$), rồi kéo $t = 2$.',
        resultChange: 'Điểm đầu mút $t\\mathbf{v}$ bật văng ra khỏi mặt phẳng $y - x = 1$ vì $y-x$ trở thành $2\\neq 1$.',
        proves: 'Chỉ khi $h = 0$ (đi qua gốc $O$) tập hợp mới đóng với phép nhân vô hướng và là không gian con.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Tập hợp nào trong $\\mathbb{R}^2$ sau đây là một không gian con?', options: ['Đường tròn $x^2 + y^2 = 1$', 'Góc phần tư thứ nhất $x \\ge 0, y \\ge 0$', 'Đường thẳng $3x - 5y = 0$'], answer: 2, feedback: 'Chính xác! Đường thẳng $3x - 5y = 0$ qua gốc và đóng với mọi tổ hợp tuyến tính. Góc phần tư thứ nhất không đóng khi nhân với $c = -1$.' },
        { level: 'Mức 2 · Giải thích', question: 'Vì sao hợp $U \\cup W$ của hai không gian con thường KHÔNG phải là không gian con?', options: ['Vì không chứa gốc $0$', 'Vì tổng một vectơ thuộc $U$ và một vectơ thuộc $W$ có thể rơi ra ngoài cả $U$ lẫn $W$', 'Vì $U \\cup W$ vô hạn'], answer: 1, feedback: 'Chuẩn! Trục $Ox$ và trục $Oy$ đều là không gian con, nhưng $(1,0) + (0,1) = (1,1)$ không nằm trên trục nào cả!' },
        { level: 'Mức 3 · Phân tích', question: 'Nếu $A$ có cỡ $4\\times 6$, thì $C(A)$ và $N(A)$ lần lượt nằm trong không gian nào?', options: ['$C(A) \\subseteq \\mathbb{R}^6$, $N(A) \\subseteq \\mathbb{R}^4$', '$C(A) \\subseteq \\mathbb{R}^4$, $N(A) \\subseteq \\mathbb{R}^6$', 'Cả hai đều trong $\\mathbb{R}^4$'], answer: 1, feedback: 'Đúng! Mỗi cột của $A$ có $4$ phần tử nên $C(A)\\subseteq\\mathbb{R}^4$, còn đầu vào $\\mathbf{x}$ có $6$ phần tử nên $N(A)\\subseteq\\mathbb{R}^6$.' },
        { level: 'Mức 4 · Vận dụng', question: 'Khi nào hệ $A\\mathbf{x} = \\mathbf{b}$ có nghiệm?', options: ['Khi và chỉ khi $\\mathbf{b} \\in N(A)$', 'Khi và chỉ khi $\\mathbf{b} \\in C(A)$', 'Khi $A$ là ma trận vuông'], answer: 1, feedback: 'Cốt lõi của Chương 4! Vì $A\\mathbf{x}$ là tổ hợp các cột của $A$, nên $A\\mathbf{x}=\\mathbf{b}$ có nghiệm khi và chỉ khi $\\mathbf{b}$ nằm trong không gian cột $C(A)$.' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Tập các đa thức bậc ĐÚNG bằng $2$ có phải không gian con của tập đa thức bậc $\\le 2$ không?', options: ['Có, vì cộng hai đa thức bậc 2 vẫn bậc 2', 'Không! Không chứa đa thức $0$, và $(x^2+x) + (-x^2) = x$ bị tụt xuống bậc 1', 'Có, nếu hệ số thực khác 0'], answer: 1, feedback: 'Tuyệt vời! Hai phần tử bậc 2 có thể triệt tiêu hệ số $x^2$ khi cộng lại, phá vỡ tính đóng.' }
      ],
      summaryDeep: {
        coreTakeaway: 'Không gian con là tập "phẳng qua gốc" đóng kín với mọi tổ hợp tuyến tính; hai không gian quan trọng nhất của $A$ là không gian đầu ra $C(A)$ và không gian triệt tiêu $N(A)$.',
        keyFormulas: ['$C(A) = \\{A\\mathbf{x} \\mid \\mathbf{x}\\in\\mathbb{R}^n\\}$', '$N(A) = \\{\\mathbf{x}\\in\\mathbb{R}^n \\mid A\\mathbf{x}=\\mathbf{0}\\}$'],
        commonMistakes: ['Quên kiểm tra nhân với số âm ($c < 0$) ở các tập có bất đẳng thức $x \\ge 0$.', 'Nhầm không gian chứa $C(A)$ và $N(A)$ của ma trận chữ nhật.'],
        conceptChain: ['Đóng với $c\\mathbf{u}+d\\mathbf{v}$', 'Không gian con $W$', 'Không gian cột $C(A)$ & Hạt nhân $N(A)$', 'Hạng ma trận & Số biến tự do (Chương 5)'],
        nextChapterLink: 'Một không gian cột $C(A)$ và hạt nhân $N(A)$ "rộng" bao nhiêu chiều, và tổng kích thước của chúng liên hệ gì với số cột $n$? Hãy khám phá ở Chương 5!'
      }
    },

    'course-5': {
      sourceRef: 'Giáo trình gốc Chương 05 (study-data.js): Hạng ma trận, Dạng bậc thang rút gọn và Nghiệm tổng quát',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Một cảm biến IoT thu thập 50 cột dữ liệu nhiệt độ, nhưng có 45 cảm biến chỉ đo lặp lại hoặc tính từ 5 cảm biến gốc. Thực chất dữ liệu của bạn chứa bao nhiêu "chiều thông tin độc lập"?',
        followUps: [
          'Nếu thêm một hàng bằng tổng hai hàng cũ vào ma trận, lượng thông tin thực sự có tăng thêm không?',
          'Khi số ẩn $n$ lớn hơn số thông tin độc lập $r$, phần dư thừa $n - r$ xuất hiện ở đâu trong nghiệm của $A\\mathbf{x}=\\mathbf{b}$?'
        ],
        hint: 'Đếm số lượng cột trụ thực sự còn lại sau khi khử hết các hàng lặp thừa bằng khử Gauss!',
        discovery: 'Số lượng thông tin độc lập thực sự trong ma trận chính là **hạng ma trận $\\mathrm{rank}(A) = r$**. Phần chênh lệch $n - r$ chính là số chiều tự do của hạt nhân $N(A)$ — tạo nên Định lý Hạng–Số chiều hạt nhân nổi tiếng: $r + \\dim N(A) = n$.'
      },
      thinkingProcess: {
        problem: 'Đo "lượng thông tin thực" của ma trận $A$ và viết công thức nghiệm tổng quát cho mọi hệ $A\\mathbf{x} = \\mathbf{b}$.',
        steps: [
          { title: '1. Loại bỏ dữ liệu trùng lặp', detail: 'Đưa $A$ về dạng bậc thang rút gọn (RREF) $R$.' },
          { title: '2. Đếm phần tử trụ', detail: 'Số phần tử trụ $r = \\mathrm{rank}(A)$ chính là số hàng và số cột độc lập thực sự.' },
          { title: '3. Phân chia ẩn', detail: '$r$ biến trụ bị ràng buộc hoàn toàn; $n - r$ biến còn lại là biến tự do.' },
          { title: '4. Cấu trúc nghiệm tổng quát', detail: 'Mọi nghiệm có dạng $\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_n$ (một nghiệm riêng + toàn bộ hạt nhân $N(A)$).' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          '$\\mathrm{rank}(A) = r$ = số phần tử trụ = $\\dim C(A) = \\dim C(A^T) \\le \\min(m, n)$.',
          'Định lý Hạng – Hạt nhân: $\\mathrm{rank}(A) + \\dim N(A) = n$ (số cột của $A$).',
          'Nghiệm tổng quát của $A\\mathbf{x} = \\mathbf{b}$ là $\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_n$ với $A\\mathbf{x}_p = \\mathbf{b}$ và $\\mathbf{x}_n \\in N(A)$.'
        ],
        mustUnderstand: 'Hạng ma trận là "băng thông" của phép biến đổi $A$: đầu vào $n$ chiều bị chia làm 2 phần — $r$ chiều đi qua thành đầu ra $C(A)$, còn $n - r$ chiều bị ép sụp về gốc trong $N(A)$.',
        formulas: [
          {
            latex: '$$\\mathrm{rank}(A) + \\dim N(A) = n, \\qquad \\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_n$$',
            condition: 'Đúng với mọi ma trận $A \\in \\mathbb{R}^{m\\times n}$.',
            symbols: [
              ['$\\mathrm{rank}(A)$', 'Số cột trụ (chiều không gian cột)'],
              ['$\\dim N(A)$', 'Số cột tự do (chiều hạt nhân)'],
              ['$\\mathbf{x}_p, \\mathbf{x}_n$', 'Một nghiệm riêng của $A\\mathbf{x}=\\mathbf{b}$ và nghiệm bất kỳ của $A\\mathbf{x}=\\mathbf{0}$']
            ],
            intuition: 'Tập nghiệm của $A\\mathbf{x}=\\mathbf{b}$ chính là không gian hạt nhân $N(A)$ được tịnh tiến đi một đoạn $\\mathbf{x}_p$.'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Tìm hạng và viết nghiệm tổng quát $\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_n$',
          problem: 'Cho hệ $\\begin{cases} x_1 + 2x_2 + x_3 = 4 \\\\ 2x_1 + 4x_2 + 2x_3 = 8 \\end{cases}$. Tìm $\\mathrm{rank}(A)$, $\\dim N(A)$ và nghiệm tổng quát.',
          given: '$A = \\begin{bmatrix}1&2&1\\\\2&4&2\\end{bmatrix}$, $\\mathbf{b} = \\begin{bmatrix}4\\\\8\\end{bmatrix}$.',
          guidingQuestion: 'Tại sao đặt biến tự do bằng $0$ lại cho ta ngay một nghiệm riêng $\\mathbf{x}_p$ cực dễ?',
          methodChoice: 'Đưa $[A\\mid b]$ về RREF, đặt các biến tự do bằng $0$ để lấy $\\mathbf{x}_p$, rồi lần lượt gán $(1,0)$ và $(0,1)$ để lấy cơ sở của $N(A)$.',
          steps: [
            { label: 'Bước 1: Khử Gauss', action: '$R_2 \\leftarrow R_2 - 2R_1 \\Rightarrow \\begin{bmatrix}1&2&1\\mid 4\\\\0&0&0\\mid 0\\end{bmatrix}$.', why: 'Chỉ có 1 hàng khác $0$ nên $\\mathrm{rank}(A) = \\mathrm{rank}([A\\mid b]) = 1$.' },
            { label: 'Bước 2: Tìm $\\mathbf{x}_p$', action: 'Cho $x_2 = 0, x_3 = 0 \\Rightarrow x_1 = 4 \\Rightarrow \\mathbf{x}_p = (4, 0, 0)^T$.', why: 'Cách nhanh nhất để tạo một điểm thỏa phương trình $x_1 + 2x_2 + x_3 = 4$.' },
            { label: 'Bước 3: Tìm $N(A)$', action: '$x_1 = -2x_2 - x_3 \\Rightarrow \\mathbf{x}_n = s(-2,1,0)^T + t(-1,0,1)^T$.', why: 'Số biến tự do $= 3 - 1 = 2 = \\dim N(A)$.' },
            { label: 'Bước 4: Ghép nghiệm tổng quát', action: '$\\mathbf{x} = (4,0,0)^T + s(-2,1,0)^T + t(-1,0,1)^T$.', why: 'Mặt phẳng nghiệm song song với $N(A)$ và đi qua $(4,0,0)$.' }
          ],
          verification: 'Với mọi $s, t$: $A(\\mathbf{x}_p + \\mathbf{x}_n) = A\\mathbf{x}_p + \\mathbf{0} = (4, 8)^T$.',
          commonPitfalls: 'Nghĩ rằng $\\mathbf{x}_p$ phải duy nhất (không! Bất kỳ nghiệm riêng nào cộng $N(A)$ đều tạo ra đúng cùng một tập nghiệm).'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Hệ thống gợi ý (Netflix / Spotify)',
          title: 'Ma trận hạng thấp (Low-Rank Matrix Completion)',
          explanation: 'Ma trận đánh giá phim của 1 triệu người dùng × 10.000 phim thực tế chỉ có hạng xấp xỉ $r \\approx 20$ (vì sở thích người dùng xoay quanh khoảng 20 yếu tố ẩn như thể loại, đạo diễn). Ràng buộc hạng thấp giúp dự đoán chính xác ô bị khuyết!'
        },
        {
          domain: 'Tinh chỉnh LLM (LoRA – Low-Rank Adaptation)',
          title: 'Giảm 99% tham số huấn luyện AI nhờ phân rã hạng thấp',
          explanation: 'Thay vì cập nhật toàn bộ ma trận trọng số khổng lồ $\\Delta W_{4096\\times 4096}$, kỹ thuật LoRA biểu diễn $\\Delta W = B_{4096\\times r} A_{r\\times 4096}$ với hạng rất nhỏ $r=8$ — giữ nguyên sức mạnh học nhưng giảm hàng trăm lần VRAM!'
        }
      ],
      simGuide: {
        watch: 'Hình biến đổi của khối lập phương dưới $A = \\mathrm{diag}(1, t, 1)$ và các vectơ cột $Ae_1, Ae_2, Ae_3$.',
        tryAction: 'Kéo $t$ về đúng $0$.',
        resultChange: 'Cột $Ae_2$ sụp về gốc, $\\mathrm{rank}(A)$ giảm đi $1$ và $\\dim\\ker(A)$ tăng thêm $1$ (trục $Oy$ rơi vào hạt nhân).',
        proves: 'Mỗi chiều bị ép mất trên ảnh đầu ra sẽ sinh ra đúng $1$ chiều tương ứng trong hạt nhân: $\\mathrm{rank} + \\dim\\ker = n$.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Một ma trận $A$ cỡ $5\\times 8$ có hạng $r = 3$. Chiều của không gian hạt nhân $\\dim N(A)$ bằng bao nhiêu?', options: ['$2$', '$5$', '$3$'], answer: 1, feedback: 'Chuẩn! $\\dim N(A) = n - r = 8 - 3 = 5$ (chú ý lấy số cột $n=8$, không phải số hàng $m=5$!).' },
        { level: 'Mức 2 · Giải thích', question: 'Vì sao $\\mathrm{rank}(A)$ luôn nhỏ hơn hoặc bằng cả số hàng $m$ và số cột $n$?', options: ['Vì mỗi hàng và mỗi cột chứa tối đa 1 phần tử trụ', 'Vì ma trận chỉ có phần tử nguyên', 'Vì $m$ luôn bằng $n$'], answer: 0, feedback: 'Chính xác! Trong dạng bậc thang, mỗi phần tử trụ chiếm riêng 1 hàng và 1 cột, nên số trụ $r \\le \\min(m, n)$.' },
        { level: 'Mức 3 · Phân tích', question: 'Nếu hệ thuần nhất $A\\mathbf{x} = \\mathbf{0}$ có số ẩn $n > m$ (ít phương trình hơn số ẩn), kết luận nào luôn đúng?', options: ['Hệ chỉ có nghiệm tầm thường $\\mathbf{x} = \\mathbf{0}$', 'Hệ luôn có vô số nghiệm (ít nhất $n - m$ biến tự do)', 'Hệ vô nghiệm'], answer: 1, feedback: 'Đúng! Vì $r \\le m < n \\Rightarrow \\dim N(A) = n - r \\ge n - m \\ge 1$, chắc chắn tồn tại nghiệm khác $0$.' },
        { level: 'Mức 4 · Vận dụng', question: 'Điều kiện cần và đủ để hệ $A\\mathbf{x} = \\mathbf{b}$ có nghiệm (tương thích) là gì?', options: ['$\\mathrm{rank}(A) = \\mathrm{rank}([A \\mid \\mathbf{b}])$', '$\\mathrm{rank}(A) = n$', '$\\mathbf{b} = \\mathbf{0}$'], answer: 0, feedback: 'Định lý Kronecker–Capelli! Thêm cột $\\mathbf{b}$ không làm tăng hạng nghĩa là $\\mathbf{b}$ đã là tổ hợp tuyến tính của các cột $A$.' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Nếu ma trận $A_{3\\times 5}$ có hạng đầy đủ theo hàng ($r = 3$), hệ $A\\mathbf{x} = \\mathbf{b}$ có nghiệm với MỌI $\\mathbf{b} \\in \\mathbb{R}^3$ không?', options: ['Có, và luôn có vô số nghiệm (2 biến tự do)', 'Có, và nghiệm duy nhất', 'Không thể biết'], answer: 0, feedback: 'Rất sắc! $r = m = 3$ nên $C(A) = \\mathbb{R}^3$ (luôn có nghiệm với mọi $\\mathbf{b}$), đồng thời $\\dim N(A) = 5 - 3 = 2$ nên có vô số nghiệm.' }
      ],
      summaryDeep: {
        coreTakeaway: 'Hạng $r$ là số chiều thông tin thực sự của ma trận, luôn thỏa bảo toàn chiều $r + \\dim N(A) = n$.',
        keyFormulas: ['$\\mathrm{rank}(A) + \\dim N(A) = n$', '$\\mathrm{rank}(A) = \\mathrm{rank}(A^T)$', '$\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_n$'],
        commonMistakes: ['Lấy số hàng $m$ thay vì số cột $n$ khi tính số biến tự do $n - r$.', 'Đếm số hàng khác 0 trước khi khử Gauss về bậc thang.'],
        conceptChain: ['Khử Gauss RREF', 'Số trụ $r = \\mathrm{rank}(A)$', 'Định lý $r + \\dim N(A) = n$', 'Nghiệm $\\mathbf{x}_p + \\mathbf{x}_n$', 'Cơ sở & Số chiều (Chương 6)'],
        nextChapterLink: 'Ta đã nói đến "số chiều" của không gian con — Chương 6 sẽ định nghĩa chặt chẽ bộ "khung xương tối giản" tạo nên không gian đó: **Độc lập tuyến tính, Cơ sở và Số chiều**!'
      }
    },

    'course-6': {
      sourceRef: 'Giáo trình gốc Chương 06 (study-data.js): Độc lập tuyến tính, Tập sinh, Cơ sở và Số chiều',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Để chỉ đường đến MỌI điểm trên mặt phẳng thành phố, bạn cần tối thiểu bao nhiêu hướng đi khác nhau — và nếu ai đó cho bạn 3 hướng đi trên cùng mặt phẳng, hướng thứ 3 có thật sự mang lại khả năng đi tới điểm mới nào không?',
        followUps: [
          'Điều gì xảy ra nếu 2 hướng được cho lại trùng nằm trên cùng một đường thẳng?',
          'Tại sao bộ vectơ "vừa đủ sinh cả không gian, vừa không thừa vectơ nào" lại giúp mỗi điểm có đúng một bộ tọa độ duy nhất?'
        ],
        hint: 'Trên mặt phẳng 2D: 1 vectơ thì thiếu (chỉ đi được trên đường thẳng); 3 vectơ thì dư (vectơ thứ 3 luôn đi lại được bằng tổ hợp 2 vectơ kia).',
        discovery: 'Hệ vectơ không thừa (độc lập tuyến tính) và không thiếu (sinh toàn không gian) chính là một **cơ sở**. Số vectơ trong cơ sở là hằng số bất biến gọi là **số chiều $\\dim(V)$**.'
      },
      thinkingProcess: {
        problem: 'Kiểm tra một hệ vectơ có dư thừa không và rút gọn thành một cơ sở chuẩn để gán tọa độ duy nhất.',
        steps: [
          { title: '1. Kiểm tra dư thừa (Độc lập tuyến tính)', detail: 'Xét $c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0}$: chỉ có nghiệm $c_i = 0$ mới là độc lập.' },
          { title: '2. Kiểm tra bao phủ (Tập sinh)', detail: 'Kiểm tra mọi vectơ trong $V$ có viết được dưới dạng tổ hợp tuyến tính của hệ hay không.' },
          { title: '3. Trích cơ sở từ ma trận', detail: 'Xếp các vectơ thành cột của $A$, khử Gauss: các cột GỐC tương ứng với vị trí cột trụ lập thành cơ sở của $C(A)$.' },
          { title: '4. Đọc tọa độ theo cơ sở mới', detail: 'Giải $[\\mathbf{b}_1\\;\\dots\\;\\mathbf{b}_n][\\mathbf{v}]_B = \\mathbf{v}$ để chuyển đổi góc nhìn tọa độ.' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          'Hệ $\\{\\mathbf{v}_1,\\dots,\\mathbf{v}_k\\}$ độc lập tuyến tính $\\Leftrightarrow c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0}$ chỉ có nghiệm $c_1=\\dots=c_k=0$.',
          'Cơ sở = Độc lập tuyến tính + Sinh ra toàn bộ $V$. Mọi cơ sở của $V$ đều có đúng $\\dim(V)$ vectơ.',
          'Mọi $\\mathbf{v} \\in V$ biểu diễn DUY NHẤT theo cơ sở $B = \\{\\mathbf{b}_1,\\dots,\\mathbf{b}_n\\}$ qua tọa độ $[\\mathbf{v}]_B$.'
        ],
        mustUnderstand: 'Đổi cơ sở không hề làm thay đổi bản thân vectơ trong không gian — nó chỉ thay đổi "hệ lưới đo" mà ta dùng để mô tả vectơ đó.',
        formulas: [
          {
            latex: '$$\\mathbf{v} = c_1 \\mathbf{b}_1 + c_2 \\mathbf{b}_2 + \\dots + c_n \\mathbf{b}_n \\iff [\\mathbf{v}]_B = \\begin{bmatrix}c_1\\\\\\vdots\\\\c_n\\end{bmatrix}$$',
            condition: '$B = \\{\\mathbf{b}_1,\\dots,\\mathbf{b}_n\\}$ là một cơ sở có thứ tự của $V$.',
            symbols: [
              ['$\\mathbf{b}_i$', 'Các vectơ cơ sở'],
              ['$[\\mathbf{v}]_B$', 'Vectơ tọa độ của $\\mathbf{v}$ đối với cơ sở $B$']
            ],
            intuition: 'Tọa độ quen thuộc $(3, 4)$ thực chất là tọa độ theo cơ sở chính tắc $\\{\\mathbf{e}_1, \\mathbf{e}_2\\}$.'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Tìm tọa độ vectơ trong một cơ sở nghiêng',
          problem: 'Cho cơ sở $B = \\{\\mathbf{b}_1=(1,1),\\; \\mathbf{b}_2=(1,-1)\\}$ của $\\mathbb{R}^2$. Tìm tọa độ $[\\mathbf{v}]_B$ của $\\mathbf{v} = (5, 1)$.',
          given: '$\\mathbf{b}_1 = (1,1)^T$, $\\mathbf{b}_2 = (1,-1)^T$, $\\mathbf{v} = (5,1)^T$.',
          guidingQuestion: 'Viết $\\mathbf{v} = c_1\\mathbf{b}_1 + c_2\\mathbf{b}_2$ đưa ta về bài toán quen thuộc nào của Chương 2?',
          methodChoice: 'Giải hệ $P[\\mathbf{v}]_B = \\mathbf{v}$ với $P = [\\mathbf{b}_1\\;\\mathbf{b}_2]$.',
          steps: [
            { label: 'Bước 1: Kiểm tra $B$ là cơ sở', action: '$\\det\\begin{bmatrix}1&1\\\\1&-1\\end{bmatrix} = -2 \\neq 0 \\Rightarrow B$ độc lập và là cơ sở của $\\mathbb{R}^2$.', why: 'Hai vectơ độc lập trong $\\mathbb{R}^2$ luôn tạo thành cơ sở.' },
            { label: 'Bước 2: Lập hệ phương trình', action: '$\\begin{cases}c_1 + c_2 = 5 \\\\ c_1 - c_2 = 1\\end{cases}$.', why: 'Cân bằng từng tọa độ của $c_1(1,1) + c_2(1,-1) = (5,1)$.' },
            { label: 'Bước 3: Giải lấy tọa độ', action: 'Cộng hai phương trình: $2c_1 = 6 \\Rightarrow c_1 = 3,\\; c_2 = 2 \\Rightarrow [\\mathbf{v}]_B = (3, 2)^T$.', why: 'Tọa độ biểu diễn là duy nhất.' }
          ],
          verification: '$3(1,1) + 2(1,-1) = (3+2, 3-2) = (5, 1) = \\mathbf{v}$.',
          commonPitfalls: 'Lấy các cột của ma trận sau khi khử Gauss làm cơ sở cho $C(A)$ (sai! Phải quay lại lấy các cột tương ứng của ma trận $A$ BAN ĐẦU).'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Nén ảnh JPEG & Xử lý tín hiệu (DCT / Wavelet)',
          title: 'Đổi từ cơ sở điểm ảnh sang cơ sở tần số',
          explanation: 'Một khối ảnh $8\\times 8$ gồm 64 điểm ảnh. Khi đổi tọa độ sang cơ sở Cosine rời rạc (DCT), phần lớn năng lượng tập trung vào 10 hệ số đầu — 54 tọa độ tần số cao xấp xỉ $0$ được bỏ đi giúp nén ảnh nhỏ hơn 10 lần mà mắt người khó nhận ra!'
        },
        {
          domain: 'Đồ họa 3D & Game Engine',
          title: 'Không gian cục bộ (Local Space vs World Space)',
          explanation: 'Mỗi nhân vật 3D có một cơ sở riêng gồm 3 trục (Right, Up, Forward). Chuyển đổi giữa cơ sở nhân vật và cơ sở thế giới chính là phép nhân ma trận đổi cơ sở $P$.'
        }
      ],
      simGuide: {
        watch: 'Không gian sinh $\\mathrm{span}\\{\\mathbf{u}, \\mathbf{v}\\}$ và tổ hợp $a\\mathbf{u} + b\\mathbf{v}$.',
        tryAction: 'Đưa độ lệch phương $s$ về $0$, sau đó kéo $a, b$ tùy ý.',
        resultChange: 'Mặt phẳng sinh sụp thành 1 đường thẳng ($\\dim = 1$) vì $\\mathbf{u}, \\mathbf{v}$ trở nên phụ thuộc tuyến tính.',
        proves: 'Số chiều không gian sinh chỉ bằng số vectơ độc lập tuyến tính thực sự, không phụ thuộc số lượng vectơ liệt kê.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Một tập gồm $4$ vectơ trong $\\mathbb{R}^3$ có thể độc lập tuyến tính không?', options: ['Có, nếu cả 4 đều khác 0', 'Không bao giờ — tối đa chỉ có $3$ vectơ độc lập trong $\\mathbb{R}^3$', 'Chỉ khi có một vectơ bằng 0'], answer: 1, feedback: 'Chuẩn xác! Trong $\\mathbb{R}^n$, bất kỳ hệ nào có nhiều hơn $n$ vectơ đều chắc chắn phụ thuộc tuyến tính.' },
        { level: 'Mức 2 · Giải thích', question: 'Tại sao khi tìm cơ sở của không gian cột $C(A)$ ta phải chọn cột của $A$ gốc thay vì cột của dạng bậc thang $R$?', options: ['Vì khử hàng thay đổi không gian cột $C(A)$, chỉ bảo toàn quan hệ phụ thuộc giữa các cột', 'Vì $R$ có nhiều số 0 hơn', 'Vì hai cách thực ra giống nhau'], answer: 0, feedback: 'Hiểu bản chất cực sâu! Phép biến đổi hàng bảo toàn hạt nhân $N(A)$ (tức giữ nguyên quan hệ phụ thuộc giữa các cột), nhưng thay đổi chính các vectơ cột.' },
        { level: 'Mức 3 · Phân tích', question: 'Nếu $B$ là cơ sở của $V$ gồm $n$ vectơ và ta bỏ đi $1$ vectơ, hệ mới có tính chất gì?', options: ['Vẫn sinh ra $V$ nhưng phụ thuộc', 'Vẫn độc lập tuyến tính nhưng không còn sinh đủ toàn bộ $V$', 'Trở thành tập rỗng'], answer: 1, feedback: 'Đúng! Cơ sở là tập sinh nhỏ nhất và là tập độc lập lớn nhất: bớt 1 thì thiếu (không sinh đủ), thêm 1 thì thừa (phụ thuộc).' },
        { level: 'Mức 4 · Vận dụng', question: 'Điều kiện nhanh nhất để kiểm tra $3$ vectơ trong $\\mathbb{R}^3$ có lập thành cơ sở hay không?', options: ['Xếp thành ma trận $3\\times 3$ và kiểm tra $\\det(A) \\neq 0$', 'Kiểm tra tích vô hướng từng cặp bằng 0', 'Kiểm tra độ dài đều bằng 1'], answer: 0, feedback: 'Nhanh và chính xác! $3$ vectơ trong $\\mathbb{R}^3$ độc lập tuyến tính $\\Leftrightarrow \\det(A) \\neq 0$ (không cần vuông góc mới là cơ sở).' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Cơ sở của không gian con $W = \\{\\mathbf{0}\\}$ (chỉ chứa duy nhất vectơ không) có bao nhiêu phần tử?', options: ['$1$ phần tử là $\\mathbf{0}$', '$0$ phần tử (tập rỗng $\\emptyset$, nên $\\dim(\\{\\mathbf{0}\\}) = 0$)', 'Vô số phần tử'], answer: 1, feedback: 'Rất tinh tế! Bản thân $\\{\\mathbf{0}\\}$ phụ thuộc tuyến tính (vì $5\\cdot\\mathbf{0} = \\mathbf{0}$), nên cơ sở là tập rỗng và $\\dim = 0$.' }
      ],
      summaryDeep: {
        coreTakeaway: 'Cơ sở là bộ khung xương không thừa không thiếu của không gian vectơ; số chiều là số lượng tọa độ tối thiểu để định danh duy nhất mọi điểm.',
        keyFormulas: ['$c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0} \\Rightarrow c_i = 0$', '$\\dim C(A) = \\mathrm{rank}(A)$'],
        commonMistakes: ['Lấy cột của ma trận bậc thang $R$ làm cơ sở của $C(A)$.', 'Nghĩ rằng cơ sở bắt buộc phải gồm các vectơ vuông góc.'],
        conceptChain: ['Tổ hợp tuyến tính', 'Độc lập tuyến tính', 'Cơ sở & Số chiều $\\dim(V)$', 'Tọa độ $[\\mathbf{v}]_B$', 'Trị riêng & Vectơ riêng (Chương 7)'],
        nextChapterLink: 'Trong vô số cơ sở của không gian, liệu có một "cơ sở tự nhiên" khiến phép biến đổi phức tạp $A$ trở thành phép co giãn cực đơn giản dọc theo từng trục? Đó là **Trị riêng và Vectơ riêng** (Chương 7)!'
      }
    },

    'course-7': {
      sourceRef: 'Giáo trình gốc Chương 07 (study-data.js): Trị riêng, Vectơ riêng và Đa thức đặc trưng',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Khi bạn quay một quả địa cầu trong tay, hầu hết mọi điểm trên bề mặt đều di chuyển vòng quanh — duy chỉ có các điểm nằm trên trục Bắc–Nam là không hề đổi hướng! Với một ma trận biến đổi $A$ bất kỳ, làm sao tìm ra những "trục bất biến" đặc biệt như vậy?',
        followUps: [
          'Nếu một vectơ $\\mathbf{v}$ giữ nguyên phương sau khi bị $A$ tác động, mối quan hệ giữa $A\\mathbf{v}$ và $\\mathbf{v}$ viết bằng công thức gì?',
          'Tại sao việc biết hướng bất biến giúp ta tính $A^{100}\\mathbf{v}$ trong tích tắc mà không cần nhân ma trận 100 lần?'
        ],
        hint: 'Giữ nguyên phương (chỉ co giãn hoặc đảo chiều) có nghĩa là vectơ mới $A\\mathbf{v}$ chỉ là một bội số $\\lambda\\mathbf{v}$ của vectơ ban đầu!',
        discovery: 'Những hướng đặc biệt chỉ bị co giãn theo hệ số $\\lambda$ mà không bị xoay lệch phương thỏa $A\\mathbf{v} = \\lambda\\mathbf{v}$ ($\\mathbf{v}\\neq\\mathbf{0}$) chính là **vectơ riêng** và **trị riêng** — "DNA" quyết định hành vi dài hạn của mọi phép biến đổi tuyến tính.'
      },
      thinkingProcess: {
        problem: 'Tìm tất cả các cặp $(\\lambda, \\mathbf{v})$ với $\\mathbf{v} \\neq \\mathbf{0}$ sao cho $A\\mathbf{v} = \\lambda\\mathbf{v}$.',
        steps: [
          { title: '1. Gom hai vế về dạng thuần nhất', detail: '$A\\mathbf{v} = \\lambda\\mathbf{v} \\iff (A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ (chú ý phải viết $\\lambda I$, không được viết $A - \\lambda$!).' },
          { title: '2. Dùng điều kiện có nghiệm khác 0', detail: 'Để tồn tại $\\mathbf{v} \\neq \\mathbf{0}$, ma trận $(A - \\lambda I)$ bắt buộc phải suy biến: $\\det(A - \\lambda I) = 0$.' },
          { title: '3. Giải đa thức đặc trưng', detail: 'Tìm các nghiệm $\\lambda_1, \\lambda_2, \\dots$ — đó là các trị riêng.' },
          { title: '4. Tìm không gian riêng', detail: 'Với từng $\\lambda$, giải hệ thuần nhất $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ để tìm cơ sở vectơ riêng.' },
          { title: '5. Kiểm tra nhanh bằng Vết & Định thức', detail: 'Luôn kiểm tra $\\sum \\lambda_i = \\mathrm{tr}(A)$ và $\\prod \\lambda_i = \\det(A)$!' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          '$A\\mathbf{v} = \\lambda\\mathbf{v}$ ($\\mathbf{v} \\neq \\mathbf{0}$); tìm $\\lambda$ từ $\\det(A - \\lambda I) = 0$, sau đó tìm $\\mathbf{v} \\in N(A - \\lambda I)$.',
          '$\\sum \\lambda_i = \\mathrm{tr}(A)$ (tổng đường chéo chính) và $\\prod \\lambda_i = \\det(A)$.',
          'Với ma trận tam giác/đường chéo, các trị riêng nằm ngay trên đường chéo chính.'
        ],
        mustUnderstand: 'Trị riêng $\\lambda$ cho biết hệ số phóng đại theo phương riêng $\\mathbf{v}$: áp dụng $A$ lặp $k$ lần chỉ đơn giản nhân với $\\lambda^k$ ($A^k\\mathbf{v} = \\lambda^k\\mathbf{v}$).',
        formulas: [
          {
            latex: '$$A\\mathbf{v} = \\lambda\\mathbf{v} \\iff (A - \\lambda I)\\mathbf{v} = \\mathbf{0} \\implies \\det(A - \\lambda I) = 0$$',
            condition: '$A \\in \\mathbb{R}^{n\\times n}$ là ma trận vuông; $\\mathbf{v} \\neq \\mathbf{0}$.',
            symbols: [
              ['$\\lambda$', 'Trị riêng (có thể bằng $0$ hoặc âm, thậm chí phức)'],
              ['$\\mathbf{v}$', 'Vectơ riêng (bắt buộc khác $\\mathbf{0}$)'],
              ['$\\det(A - \\lambda I)$', 'Đa thức đặc trưng bậc $n$ theo biến $\\lambda$']
            ],
            intuition: 'Trị riêng $\\lambda = 0$ báo hiệu ma trận suy biến ($\\det A = 0$); vectơ riêng ứng với $\\lambda=0$ chính là hạt nhân $N(A)$!'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Tìm trị riêng & vectơ riêng của ma trận $2\\times 2$ và tự kiểm chứng',
          problem: 'Tìm các trị riêng và vectơ riêng của $A = \\begin{bmatrix}4&1\\\\2&3\\end{bmatrix}$.',
          given: 'Ma trận vuông $2\\times 2$ có $\\mathrm{tr}(A) = 7$ và $\\det(A) = 10$.',
          guidingQuestion: 'Từ $\\mathrm{tr}(A) = 7$ và $\\det(A) = 10$, bạn có nhẩm được ngay hai nghiệm mà tổng bằng 7, tích bằng 10 không?',
          methodChoice: 'Lập phương trình $\\lambda^2 - \\mathrm{tr}(A)\\lambda + \\det(A) = 0$, sau đó giải $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ cho từng $\\lambda$.',
          steps: [
            { label: 'Bước 1: Đa thức đặc trưng', action: '$\\det\\begin{bmatrix}4-\\lambda&1\\\\2&3-\\lambda\\end{bmatrix} = \\lambda^2 - 7\\lambda + 10 = (\\lambda-5)(\\lambda-2) = 0$.', why: 'Thu được $\\lambda_1 = 5,\\; \\lambda_2 = 2$.' },
            { label: 'Bước 2: Vectơ riêng của $\\lambda_1 = 5$', action: '$(A - 5I) = \\begin{bmatrix}-1&1\\\\2&-2\\end{bmatrix} \\Rightarrow -x+y=0 \\Rightarrow \\mathbf{v}_1 = (1, 1)^T$.', why: 'Hàng 2 tỉ lệ hàng 1 (đúng dấu hiệu ma trận suy biến!).' },
            { label: 'Bước 3: Vectơ riêng của $\\lambda_2 = 2$', action: '$(A - 2I) = \\begin{bmatrix}2&1\\\\2&1\\end{bmatrix} \\Rightarrow 2x+y=0 \\Rightarrow \\mathbf{v}_2 = (1, -2)^T$.', why: 'Mọi bội khác 0 của $(1,-2)^T$ đều là vectơ riêng.' }
          ],
          verification: 'Kiểm tra trực tiếp: $A(1,1)^T = (5,5)^T = 5(1,1)^T$ và $A(1,-2)^T = (2,-4)^T = 2(1,-2)^T$. Tổng $5+2=7=\\mathrm{tr}(A)$, tích $5\\cdot 2=10=\\det(A)$!',
          commonPitfalls: 'Bỏ quên kiểm tra hai hàng của $(A - \\lambda I)$ có tỉ lệ không — nếu hệ chỉ ra nghiệm $(0,0)$, chắc chắn bạn tính sai $\\lambda$!'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Công cụ tìm kiếm (Google PageRank)',
          title: 'Xếp hạng hàng tỷ trang web bằng vectơ riêng $\\lambda = 1$',
          explanation: 'Mạng liên kết Internet được mô hình hóa thành ma trận chuyển xác suất $M$. Trạng thái ổn định của người dùng lướt web thỏa $M\\mathbf{r} = 1\\cdot\\mathbf{r}$ — thứ hạng PageRank chính là vectơ riêng ứng với trị riêng lớn nhất $\\lambda = 1$!'
        },
        {
          domain: 'Machine Learning (PCA)',
          title: 'Trích xuất trục phương sai lớn nhất của dữ liệu',
          explanation: 'Thuật toán PCA tìm các vectơ riêng của ma trận hiệp phương sai dữ liệu. Trị riêng $\\lambda_1$ lớn nhất chỉ ra hướng dữ liệu biến thiên mạnh nhất để giảm chiều mà giữ lại tối đa thông tin.'
        }
      ],
      simGuide: {
        watch: 'Vectơ $\\mathbf{v}$ và ảnh $A\\mathbf{v}$ khi xoay góc của $\\mathbf{v}$.',
        tryAction: 'Đặt góc $\\alpha = 0^\\circ$ với $\\lambda = -1.5$, rồi thử $\\alpha = 45^\\circ$.',
        resultChange: 'Tại $0^\\circ$, $A\\mathbf{v}$ nằm ngược chiều trên đúng trục $Ox$ (là vectơ riêng); tại $45^\\circ$, $A\\mathbf{v}$ bị kéo lệch khỏi phương $\\mathbf{v}$.',
        proves: 'Chỉ các hướng riêng đặc biệt mới không bị lệch phương khi qua phép biến đổi tuyến tính.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Trị riêng $\\lambda$ có được phép bằng $0$ không?', options: ['Không, vì $\\lambda$ phải khác 0', 'Có! $\\lambda = 0$ xảy ra khi và chỉ khi $A$ suy biến ($\\det(A)=0$)', 'Chỉ khi $A = O$'], answer: 1, feedback: 'Chuẩn! Chỉ vectơ riêng $\\mathbf{v}$ mới bắt buộc khác $\\mathbf{0}$; còn $\\lambda = 0$ hoàn toàn hợp lệ và gắn với hạt nhân $N(A)$.' },
        { level: 'Mức 2 · Giải thích', question: 'Nếu $A\\mathbf{v} = 3\\mathbf{v}$, thì $A^4\\mathbf{v}$ bằng bao nhiêu và vì sao?', options: ['$12\\mathbf{v}$', '$81\\mathbf{v}$ (vì mỗi lần nhân $A$ lại nhân thêm hệ số $3$: $3^4 = 81$)', '$3\\mathbf{v}$'], answer: 1, feedback: '$A^4\\mathbf{v} = A^3(3\\mathbf{v}) = \\dots = 3^4\\mathbf{v} = 81\\mathbf{v}$. Đây là lý do vectơ riêng giúp tính lũy thừa ma trận cực nhanh!' },
        { level: 'Mức 3 · Phân tích', question: 'Trong hệ động lực $\\mathbf{x}_{k+1} = A\\mathbf{x}_k$, nếu mọi trị riêng đều thỏa $|\\lambda_i| < 1$, trạng thái $\\mathbf{x}_k$ sẽ ra sao khi $k \\to \\infty$?', options: ['Tăng vọt ra vô cực', 'Hội tụ ổn định về $\\mathbf{0}$ vì $\\lambda_i^k \\to 0$', 'Dao động mãi không tắt'], answer: 1, feedback: 'Đúng! Vì $|\\lambda_i| < 1 \\Rightarrow \\lambda_i^k \\to 0$. Nguyên lý này là nền tảng phân tích ổn định điều khiển và tránh bùng nổ gradient trong RNN.' },
        { level: 'Mức 4 · Vận dụng', question: 'Ma trận $A$ cỡ $2\\times 2$ có vết $\\mathrm{tr}(A) = 6$ và một trị riêng $\\lambda_1 = 4$. Trị riêng còn lại $\\lambda_2$ và $\\det(A)$ là bao nhiêu?', options: ['$\\lambda_2 = 2$ và $\\det(A) = 8$', '$\\lambda_2 = 10$ và $\\det(A) = 40$', 'Không đủ dữ kiện'], answer: 0, feedback: 'Rất nhanh! $\\lambda_1 + \\lambda_2 = \\mathrm{tr}(A) = 6 \\Rightarrow \\lambda_2 = 2$, suy ra $\\det(A) = 4\\cdot 2 = 8$.' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Phép quay $90^\\circ$ trên mặt phẳng thực $\\mathbb{R}^2$ có vectơ riêng thực nào không?', options: ['Có, là trục $Ox$ và $Oy$', 'Không! Vì mọi vectơ khác 0 đều bị xoay lệch $90^\\circ$, trị riêng là số phức $\\pm i$', 'Có vô số vectơ riêng thực'], answer: 1, feedback: 'Tư duy hình học xuất sắc! Không một hướng nào trên mặt phẳng đứng yên sau khi quay $90^\\circ$ — đại số phản ánh điều này qua $\\lambda^2 + 1 = 0 \\Rightarrow \\lambda = \\pm i$.' }
      ],
      summaryDeep: {
        coreTakeaway: 'Vectơ riêng là những hướng bất biến dưới $A$; trị riêng đo độ co giãn theo các hướng đó và chi phối hành vi dài hạn của $A^k$.',
        keyFormulas: ['$A\\mathbf{v} = \\lambda\\mathbf{v}$', '$\\det(A-\\lambda I)=0$', '$\\sum\\lambda_i = \\mathrm{tr}(A),\\; \\prod\\lambda_i = \\det(A)$'],
        commonMistakes: ['Chấp nhận $\\mathbf{v} = \\mathbf{0}$ làm vectơ riêng.', 'Nhầm lẫn giữa không có trị riêng thực với không có trị riêng phức.'],
        conceptChain: ['Hướng bất biến $A\\mathbf{v}=\\lambda\\mathbf{v}$', 'Đa thức đặc trưng', 'Không gian riêng $N(A-\\lambda I)$', 'Vết & Định thức', 'Trực giao & Gram–Schmidt (Chương 8)'],
        nextChapterLink: 'Khi các trục cơ sở vuông góc nhau hoàn hảo, việc tính tọa độ không cần giải hệ phương trình nữa mà chỉ cần 1 phép nhân vô hướng! Hãy khám phá **Trực giao & Gram–Schmidt** ở Chương 8.'
      }
    },

    'course-8': {
      sourceRef: 'Giáo trình gốc Chương 08 (study-data.js): Vectơ trực giao, Quy trình Gram–Schmidt và Phân tích QR',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Tại sao bản đồ địa lý luôn dùng hai trục Đông–Tây và Bắc–Nam vuông góc với nhau thay vì hai trục nghiêng $37^\\circ$? Điều gì trở nên siêu dễ khi các vectơ cơ sở vuông góc và dài bằng $1$?',
        followUps: [
          'Nếu $\\mathbf{q}_1, \\mathbf{q}_2$ trực chuẩn, để tìm tọa độ $c_1$ trong $\\mathbf{v} = c_1\\mathbf{q}_1 + c_2\\mathbf{q}_2$, bạn chỉ cần nhân vô hướng hai vế với vectơ nào?',
          'Khi được cho hai vectơ nghiêng $\\mathbf{a}_1, \\mathbf{a}_2$, làm sao "gọt bỏ" phần nghiêng để tạo ra cặp trục vuông góc mà vẫn sinh đúng cùng mặt phẳng?'
        ],
        hint: 'Lấy $\\mathbf{a}_2$ trừ đi "cái bóng" (hình chiếu) của nó rơi lên phương $\\mathbf{a}_1$ — phần còn lại chắc chắn vuông góc với $\\mathbf{a}_1$!',
        discovery: 'Cơ sở trực chuẩn giúp tính tọa độ tức thì bằng tích vô hướng ($c_i = \\mathbf{v}\\cdot\\mathbf{q}_i$) và biến ma trận nghịch đảo tốn kém thành phép chuyển vị miễn phí ($Q^{-1} = Q^T$). **Gram–Schmidt** là quy trình biến mọi cơ sở nghiêng thành cơ sở trực chuẩn.'
      },
      thinkingProcess: {
        problem: 'Biến đổi hệ vectơ độc lập $\\{\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_k\\}$ thành cơ sở trực chuẩn $\\{\\mathbf{q}_1, \\dots, \\mathbf{q}_k\\}$ và viết $A = QR$.',
        steps: [
          { title: '1. Dựng trục đầu tiên', detail: 'Giữ nguyên hướng $\\mathbf{a}_1$ và chuẩn hóa độ dài về $1$: $\\mathbf{q}_1 = \\mathbf{a}_1 / \\|\\mathbf{a}_1\\|$.' },
          { title: '2. Tách bỏ thành phần song song', detail: 'Với $\\mathbf{a}_2$, trừ phần chiếu lên $\\mathbf{q}_1$: $\\mathbf{v}_2 = \\mathbf{a}_2 - (\\mathbf{a}_2\\cdot\\mathbf{q}_1)\\mathbf{q}_1$.' },
          { title: '3. Chuẩn hóa trục thứ hai', detail: 'Chia $\\mathbf{v}_2$ cho độ dài $\\|\\mathbf{v}_2\\|$ thu được $\\mathbf{q}_2 \\perp \\mathbf{q}_1$.' },
          { title: '4. Lặp quy nạp cho mọi cột', detail: 'Trừ hết hình chiếu lên các $\\mathbf{q}_1,\\dots,\\mathbf{q}_{j-1}$ đã dựng trước đó.' },
          { title: '5. Đóng gói thành $A = QR$', detail: 'Gom $\\mathbf{q}_j$ vào ma trận trực chuẩn $Q$, các hệ số tọa độ tạo thành ma trận tam giác trên $R = Q^T A$.' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          'Trực giao: $\\mathbf{u}\\cdot\\mathbf{v}=0$; Trực chuẩn: trực giao + $\\|\\mathbf{q}_i\\|=1$.',
          'Ma trận trực giao vuông $Q$ thỏa $Q^T Q = I \\Rightarrow Q^{-1} = Q^T$ và bảo toàn độ dài $\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$.',
          'Phân tích $A = QR$ ($Q$ có các cột trực chuẩn, $R$ tam giác trên).'
        ],
        mustUnderstand: 'Phép biến đổi trực giao $Q$ chính là phép quay và phản xạ cứng — không làm méo góc hay độ dài, nên cực kỳ ổn định số trong máy tính.',
        formulas: [
          {
            latex: '$$\\mathbf{v}_k = \\mathbf{a}_k - \\sum_{j=1}^{k-1} (\\mathbf{a}_k \\cdot \\mathbf{q}_j)\\mathbf{q}_j, \\qquad \\mathbf{q}_k = \\frac{\\mathbf{v}_k}{\\|\\mathbf{v}_k\\|}$$',
            condition: 'Áp dụng cho hệ vectơ độc lập tuyến tính $\\{\\mathbf{a}_1,\\dots,\\mathbf{a}_n\\}$.',
            symbols: [
              ['$(\\mathbf{a}_k\\cdot\\mathbf{q}_j)\\mathbf{q}_j$', 'Hình chiếu của $\\mathbf{a}_k$ lên hướng trục đơn vị $\\mathbf{q}_j$'],
              ['$\\mathbf{v}_k$', 'Thành phần trực giao còn lại sau khi trừ mọi bóng chiếu'],
              ['$\\mathbf{q}_k$', 'Vectơ đơn vị thứ $k$ trong cơ sở trực chuẩn']
            ],
            intuition: 'Bỏ hết những gì đã có trong các trục cũ, chỉ giữ lại phần vuông góc hoàn toàn mới.'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Trực giao hóa Gram–Schmidt cho 2 vectơ trên mặt phẳng',
          problem: 'Áp dụng Gram–Schmidt cho $\\mathbf{a}_1 = (3, 4)$ và $\\mathbf{a}_2 = (1, 0)$ để tìm $Q$ và $R$.',
          given: '$\\mathbf{a}_1 = (3, 4)^T$, $\\mathbf{a}_2 = (1, 0)^T$.',
          guidingQuestion: 'Độ dài của $\\mathbf{a}_1$ bằng bao nhiêu, và thành phần của $\\mathbf{a}_2$ dọc theo $\\mathbf{q}_1$ là gì?',
          methodChoice: 'Chuẩn hóa $\\mathbf{a}_1$ trước thành $\\mathbf{q}_1$, sau đó trừ hình chiếu lên $\\mathbf{q}_1$ để ra $\\mathbf{q}_2$.',
          steps: [
            { label: 'Bước 1: Chuẩn hóa $\\mathbf{a}_1$', action: '$\\|\\mathbf{a}_1\\| = \\sqrt{3^2+4^2}=5 \\Rightarrow \\mathbf{q}_1 = (0.6, 0.8)^T$.', why: 'Tạo trục đơn vị đầu tiên.' },
            { label: 'Bước 2: Trừ hình chiếu của $\\mathbf{a}_2$', action: '$\\mathbf{a}_2\\cdot\\mathbf{q}_1 = 0.6 \\Rightarrow \\mathbf{v}_2 = (1,0) - 0.6(0.6, 0.8) = (0.64, -0.48)^T$.', why: 'Loại bỏ phần của $\\mathbf{a}_2$ nằm dọc theo $\\mathbf{q}_1$.' },
            { label: 'Bước 3: Chuẩn hóa $\\mathbf{v}_2$', action: '$\\|\\mathbf{v}_2\\| = 0.8 \\Rightarrow \\mathbf{q}_2 = (0.8, -0.6)^T$.', why: 'Thu được $\\mathbf{q}_2$ có chuẩn $1$ và $\\mathbf{q}_1\\cdot\\mathbf{q}_2 = 0.48 - 0.48 = 0$.' },
            { label: 'Bước 4: Lập $R = Q^T A$', action: '$R = \\begin{bmatrix}5 & 0.6\\\\0 & 0.8\\end{bmatrix}$, kiểm tra $QR = A$.', why: 'Tam giác trên vì $\\mathbf{a}_1$ không có thành phần trên $\\mathbf{q}_2$.' }
          ],
          verification: '$Q^T Q = I_2$ và $QR = \\begin{bmatrix}0.6&0.8\\\\0.8&-0.6\\end{bmatrix}\\begin{bmatrix}5&0.6\\\\0&0.8\\end{bmatrix} = \\begin{bmatrix}3&1\\\\4&0\\end{bmatrix} = A$.',
          commonPitfalls: 'Quên chia cho $\\|\\mathbf{q}_j\\|^2$ nếu chưa chuẩn hóa $\\mathbf{q}_j$ về độ dài $1$ trước khi trừ hình chiếu.'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Truyền thông 5G / Wi-Fi (OFDM)',
          title: 'Truyền hàng nghìn kênh sóng song song không gây nhiễu',
          explanation: 'Các sóng mang con trong chuẩn 5G/Wi-Fi được chọn trực giao với nhau ($\\langle s_i, s_j\\rangle = 0$). Bộ thu chỉ cần tính tích vô hướng với sóng mang thứ $k$ để tách đúng dữ liệu kênh $k$ mà các kênh khác tự triệt tiêu về $0$!'
        },
        {
          domain: 'Tính toán khoa học & Ổn định số',
          title: 'Giải hệ phương trình và tìm trị riêng bằng phân tích QR',
          explanation: 'Vì ma trận trực giao $Q$ bảo toàn độ dài ($\\|Q\\mathbf{e}\\| = \\|\\mathbf{e}\\|$), nó không khuếch đại sai số làm tròn dấu phẩy động — nên thuật toán QR là xương sống của NumPy và MATLAB.'
        }
      ],
      simGuide: {
        watch: 'Vectơ $\\mathbf{u}$, vectơ $\\mathbf{v}$ và thành phần trực giao $\\mathbf{q} = \\mathbf{v} - \\mathrm{proj}_{\\mathbf{u}}(\\mathbf{v})$.',
        tryAction: 'Kéo hoành độ $x$ và cao độ $z$ của $\\mathbf{v}$, quan sát tích vô hướng $\\mathbf{u}\\cdot\\mathbf{q}$.',
        resultChange: 'Dù $\\mathbf{v}$ thay đổi thế nào, $\\mathbf{q}$ luôn vuông góc tuyệt đối với $\\mathbf{u}$ ($\\mathbf{u}\\cdot\\mathbf{q} = 0$).',
        proves: 'Trừ đi hình chiếu lên $\\mathbf{u}$ luôn tách ra phần trực giao thuần khiết của $\\mathbf{v}$.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Điểm khác nhau giữa tập trực giao và tập trực chuẩn là gì?', options: ['Tập trực chuẩn đòi hỏi thêm độ dài mỗi vectơ bằng $1$', 'Tập trực giao có nhiều vectơ hơn', 'Hai khái niệm hoàn toàn giống nhau'], answer: 0, feedback: 'Chính xác! Trực chuẩn = đôi một vuông góc + mỗi vectơ có chuẩn $\\|\\mathbf{q}_i\\| = 1$.' },
        { level: 'Mức 2 · Giải thích', question: 'Tại sao $Q^{-1} = Q^T$ giúp tiết kiệm rất nhiều chi phí tính toán?', options: ['Vì không cần khử Gauss $O(n^3)$ mà chỉ cần đổi hàng thành cột trong $O(n^2)$', 'Vì $Q$ là ma trận tam giác', 'Vì $\\det(Q) = 0$'], answer: 0, feedback: 'Chuẩn! Đổi hàng thành cột vừa tức thì vừa không sinh sai số chia số học.' },
        { level: 'Mức 3 · Phân tích', question: 'Nếu áp dụng Gram–Schmidt cho một hệ vectơ PHỤ THUỘC tuyến tính, dấu hiệu nào sẽ xảy ra?', options: ['Tích vô hướng luôn dương', 'Sẽ xuất hiện một bước mà $\\mathbf{v}_k = \\mathbf{0}$ (không thể chia cho $\\|\\mathbf{v}_k\\|$)', 'Ma trận $R$ không tam giác'], answer: 1, feedback: 'Rất nhạy! Khi $\\mathbf{a}_k$ đã nằm trong không gian sinh của các trục trước, hình chiếu của nó chính là nó, nên phần dư $\\mathbf{v}_k = \\mathbf{0}$!' },
        { level: 'Mức 4 · Vận dụng', question: 'Với cơ sở trực chuẩn $\\{\\mathbf{q}_1, \\mathbf{q}_2\\}$ và $\\mathbf{v} = 4\\mathbf{q}_1 - 3\\mathbf{q}_2$, độ dài $\\|\\mathbf{v}\\|$ bằng bao nhiêu?', options: ['$7$', '$5$ (theo Pytago tổng quát $\\sqrt{4^2+(-3)^2}$)', '$1$'], answer: 1, feedback: 'Đúng! Trên cơ sở trực chuẩn, $\\|\\mathbf{v}\\|^2 = c_1^2 + c_2^2 = 16 + 9 = 25 \\Rightarrow \\|\\mathbf{v}\\| = 5$.' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Ma trận trực giao vuông $Q$ có thể có định thức bằng bao nhiêu?', options: ['Chỉ có thể bằng $+1$ hoặc $-1$', 'Bất kỳ số thực khác 0 nào', 'Luôn bằng $0$'], answer: 0, feedback: 'Xuất sắc! $1 = \\det(I) = \\det(Q^T Q) = (\\det Q)^2 \\Rightarrow \\det(Q) = \\pm 1$ ($+1$ là quay, $-1$ là có phản xạ).' }
      ],
      summaryDeep: {
        coreTakeaway: 'Trực giao hóa biến mọi bài toán tọa độ và nghịch đảo thành tích vô hướng và chuyển vị; $A = QR$ là công cụ nền tảng của đại số tuyến tính số.',
        keyFormulas: ['$Q^T Q = I \\Rightarrow Q^{-1} = Q^T$', '$\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$', '$A = QR$'],
        commonMistakes: ['Quên chuẩn hóa $\\mathbf{q}_i$ trước khi dùng công thức rút gọn $(\\mathbf{a}\\cdot\\mathbf{q}_i)\\mathbf{q}_i$.'],
        conceptChain: ['Tính trực giao $\\mathbf{u}\\cdot\\mathbf{v}=0$', 'Trừ hình chiếu (Gram–Schmidt)', 'Ma trận trực giao $Q$', 'Phân tích $A = QR$', 'Bình phương tối thiểu (Chương 9)'],
        nextChapterLink: 'Khi dữ liệu thực nghiệm bị nhiễu làm hệ $A\\mathbf{x}=\\mathbf{b}$ VÔ NGHIỆM, ta dùng ngay khái niệm vuông góc vừa học để tìm điểm gần đúng nhất: **Phép chiếu & Bình phương tối thiểu** (Chương 9)!'
      }
    },

    'course-9': {
      sourceRef: 'Giáo trình gốc Chương 09 (study-data.js): Phép chiếu vuông góc và Bài toán Bình phương tối thiểu',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Bạn đo 4 điểm dữ liệu thực nghiệm về diện tích nhà và giá bán, nhưng 4 điểm này KHÔNG thẳng hàng nên hệ phương trình tìm đường thẳng $y = a + bx$ bị VÔ NGHIỆM. Bạn sẽ bỏ cuộc hay tìm đường thẳng "khớp tốt nhất" — và thế nào là "tốt nhất"?',
        followUps: [
          'Về mặt hình học, điểm nào trên mặt phẳng $C(A)$ nằm gần điểm đích $\\mathbf{b}$ (nằm ngoài mặt phẳng) nhất?',
          'Đoạn nối từ $\\mathbf{b}$ xuống điểm gần nhất $\\mathbf{p} = A\\hat{\\mathbf{x}}$ phải tạo góc bao nhiêu độ với mặt phẳng $C(A)$?'
        ],
        hint: 'Từ một điểm ngoài mặt phẳng, đường ngắn nhất hạ xuống mặt phẳng luôn là đường VUÔNG GÓC!',
        discovery: 'Khi $A\\mathbf{x} = \\mathbf{b}$ vô nghiệm ($\\mathbf{b} \\notin C(A)$), ta thay $\\mathbf{b}$ bằng hình chiếu vuông góc $\\mathbf{p} = A\\hat{\\mathbf{x}}$ lên $C(A)$. Điều kiện sai số $\\mathbf{e} = \\mathbf{b} - A\\hat{\\mathbf{x}} \\perp C(A)$ lập tức sinh ra phương trình chuẩn kinh điển: **$A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}$**!'
      },
      thinkingProcess: {
        problem: 'Tìm $\\hat{\\mathbf{x}}$ cực tiểu hóa tổng bình phương sai số $\\|\\mathbf{b} - A\\mathbf{x}\\|^2$ khi hệ $A\\mathbf{x} = \\mathbf{b}$ vô nghiệm.',
        steps: [
          { title: '1. Dịch bài toán sang hình học', detail: 'Tập mọi dự đoán $A\\mathbf{x}$ chính là không gian cột $C(A)$. Ta cần tìm điểm $\\mathbf{p} = A\\hat{\\mathbf{x}} \\in C(A)$ gần $\\mathbf{b}$ nhất.' },
          { title: '2. Áp dụng nguyên lý vuông góc', detail: 'Vectơ sai số $\\mathbf{e} = \\mathbf{b} - A\\hat{\\mathbf{x}}$ phải vuông góc với MỌI cột của $A$.' },
          { title: '3. Viết bằng phép nhân ma trận', detail: 'Vuông góc mọi cột của $A$ nghĩa là $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$.' },
          { title: '4. Giải phương trình chuẩn', detail: 'Chuyển vế thu được $A^T A\\hat{\\mathbf{x}} = A^T \\mathbf{b}$. Khi các cột của $A$ độc lập, $A^T A$ khả nghịch và $\\hat{\\mathbf{x}}$ duy nhất!' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          'Hình chiếu của $\\mathbf{b}$ lên đường thẳng sinh bởi $\\mathbf{a}$: $\\mathbf{p} = \\frac{\\mathbf{a}^T\\mathbf{b}}{\\mathbf{a}^T\\mathbf{a}}\\mathbf{a}$.',
          'Phương trình chuẩn bình phương tối thiểu: $A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}$.',
          'Ma trận chiếu $P = A(A^T A)^{-1}A^T$ thỏa hai tính chất vàng: $P^2 = P$ (chiếu 2 lần vẫn thế) và $P^T = P$ (đối xứng).'
        ],
        mustUnderstand: 'Hồi quy tuyến tính (Linear Regression) trong Machine Learning chính là phép chiếu vuông góc vectơ nhãn $\\mathbf{y}$ lên không gian cột sinh bởi các đặc trưng dữ liệu.',
        formulas: [
          {
            latex: '$$A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}, \\qquad P = A(A^T A)^{-1} A^T$$',
            condition: 'Các cột của $A$ độc lập tuyến tính thì $A^T A$ khả nghịch và $\\hat{\\mathbf{x}}$ duy nhất.',
            symbols: [
              ['$\\hat{\\mathbf{x}}$', 'Nghiệm bình phương tối thiểu cực tiểu hóa $\\|\\mathbf{b} - A\\mathbf{x}\\|^2$'],
              ['$\\mathbf{p} = P\\mathbf{b} = A\\hat{\\mathbf{x}}$', 'Hình chiếu vuông góc của $\\mathbf{b}$ lên $C(A)$'],
              ['$\\mathbf{e} = \\mathbf{b} - \\mathbf{p}$', 'Vectơ phần dư (sai số) thỏa $A^T\\mathbf{e} = \\mathbf{0}$']
            ],
            intuition: 'Nhân hai vế $A\\mathbf{x}=\\mathbf{b}$ với $A^T$ ép phần dư không giải được phải rơi vào không gian vuông góc $N(A^T)$.'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Tìm đường thẳng hồi quy khớp nhất cho 3 điểm dữ liệu',
          problem: 'Tìm đường thẳng $y = c_0 + c_1 t$ khớp nhất theo bình phương tối thiểu qua 3 điểm $(0, 1),\\; (1, 2),\\; (2, 2)$.',
          given: '$A = \\begin{bmatrix}1&0\\\\1&1\\\\1&2\\end{bmatrix}$, $\\mathbf{b} = \\begin{bmatrix}1\\\\2\\\\2\\end{bmatrix}$.',
          guidingQuestion: 'Tại sao cột đầu tiên của ma trận thiết kế $A$ lại toàn số $1$?',
          methodChoice: 'Tính $A^T A$ và $A^T \\mathbf{b}$ rồi giải hệ $2\\times 2$ cực gọn.',
          steps: [
            { label: 'Bước 1: Tính $A^T A$', action: '$A^T A = \\begin{bmatrix}3&3\\\\3&5\\end{bmatrix}$.', why: 'Ma trận vuông đối xứng $2\\times 2$, $\\det = 15-9 = 6 \\neq 0$.' },
            { label: 'Bước 2: Tính $A^T \\mathbf{b}$', action: '$A^T \\mathbf{b} = \\begin{bmatrix}1+2+2\\\\0+2+4\\end{bmatrix} = \\begin{bmatrix}5\\\\6\\end{bmatrix}$.', why: 'Tổng vế phải và tổng có trọng số theo $t$.' },
            { label: 'Bước 3: Giải phương trình chuẩn', action: '$\\begin{cases}3c_0+3c_1=5\\\\3c_0+5c_1=6\\end{cases} \\Rightarrow 2c_1 = 1 \\Rightarrow c_1 = 0.5,\\; c_0 = \\frac{7}{6}$.', why: 'Thu được đường hồi quy $y = \\frac{7}{6} + 0.5t$.' }
          ],
          verification: 'Vectơ sai số $\\mathbf{e} = \\mathbf{b} - A\\hat{\\mathbf{x}} = (-\\frac{1}{6}, \\frac{2}{6}, -\\frac{1}{6})^T$ thỏa $\\mathbf{e}\\cdot(1,1,1)=0$ và $\\mathbf{e}\\cdot(0,1,2)=0$ — vuông góc hoàn hảo!',
          commonPitfalls: 'Quên bình phương độ dài $\\mathbf{a}^T\\mathbf{a}$ ở mẫu số khi chiếu lên 1 vectơ (nhầm thành $\\|\\mathbf{a}\\|$).'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Machine Learning & Khoa học Dữ liệu',
          title: 'Hồi quy tuyến tính (Ordinary Least Squares)',
          explanation: 'Khi dự báo doanh số hay giá nhà từ hàng trăm biến đầu vào, hàm mất mát MSE chính là $\\frac{1}{m}\\|\\mathbf{y} - X\\mathbf{w}\\|^2$. Nghiệm đóng của scikit-learn `LinearRegression` giải đúng $X^T X \\mathbf{w} = X^T \\mathbf{y}$ (qua QR/SVD).'
        },
        {
          domain: 'Hệ thống định vị GPS & Thiên văn',
          title: 'Xác định tọa độ từ tín hiệu vệ tinh có nhiễu',
          explanation: 'Máy thu GPS nhận tín hiệu từ 6–12 vệ tinh cùng lúc (nhiều phương trình hơn 4 ẩn $x,y,z,t$). Bình phương tối thiểu (do Gauss phát minh để tìm lại tiểu hành tinh Ceres năm 1801!) lọc nhiễu để định vị chính xác từng mét.'
        }
      ],
      simGuide: {
        watch: '4 điểm dữ liệu, đường thẳng $y = a + bx$ và các đoạn sai số thẳng đứng (nét đứt).',
        tryAction: 'Kéo $a$ và $b$ để cố làm giảm "Tổng bình phương phần dư (SSE)".',
        resultChange: 'Tổng bình phương phần dư giảm dần và chạm đáy duy nhất tại $a = 0.375,\\; b = 0.65$.',
        proves: 'Nghiệm bình phương tối thiểu tối ưu hóa toàn cục sai số dự đoán của mô hình tuyến tính.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Tính chất đặc trưng của ma trận chiếu vuông góc $P$ là gì?', options: ['$P^2 = P$ và $P^T = P$', '$P^2 = I$', '$\\det(P) = 1$'], answer: 0, feedback: 'Chuẩn! Chiếu một điểm đã nằm sẵn trong mặt phẳng lên chính mặt phẳng đó không làm nó di chuyển ($P^2=P$).' },
        { level: 'Mức 2 · Giải thích', question: 'Tại sao phương trình chuẩn $A^T A\\hat{\\mathbf{x}} = A^T \\mathbf{b}$ lại xuất hiện từ điều kiện vuông góc?', options: ['Vì ta nhân ngẫu nhiên với $A^T$', 'Vì vectơ sai số $\\mathbf{e} = \\mathbf{b} - A\\hat{\\mathbf{x}}$ vuông góc với mọi cột của $A \\iff A^T\\mathbf{e} = \\mathbf{0}$', 'Vì $A$ luôn khả nghịch'], answer: 1, feedback: 'Chính xác! Từng hàng của $A^T$ chính là từng cột của $A$, nên $A^T\\mathbf{e}=\\mathbf{0}$ phát biểu trọn vẹn điều kiện $\\mathbf{e} \\perp C(A)$.' },
        { level: 'Mức 3 · Phân tích', question: 'Nếu $\\mathbf{b}$ vốn ĐÃ nằm trong $C(A)$ (hệ có nghiệm đúng), nghiệm bình phương tối thiểu $\\hat{\\mathbf{x}}$ sẽ cho sai số $\\mathbf{e}$ bằng bao nhiêu?', options: ['$\\mathbf{e} = \\mathbf{0}$ (trùng với nghiệm đúng)', '$\\mathbf{e} = \\mathbf{b}$', 'Không xác định'], answer: 0, feedback: 'Đúng! Hình chiếu của một điểm nằm sẵn trên mặt phẳng chính là bản thân điểm đó, nên sai số bằng $0$.' },
        { level: 'Mức 4 · Vận dụng', question: 'Bạn đo cùng một đại lượng $x$ ba lần thu được $10, 12, 14$ (hệ $x=10, x=12, x=14$). Nghiệm bình phương tối thiểu $\\hat{x}$ là gì?', options: ['$12$ (trung bình cộng các phép đo!)', '$10$', '$36$'], answer: 0, feedback: 'Cực kỳ thú vị! Với $A=(1,1,1)^T$, $A^T A = 3$ và $A^T\\mathbf{b} = 36 \\Rightarrow \\hat{x} = 12$. Trung bình cộng thống kê thực chất là một hình chiếu vuông góc!' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Khi $A = QR$ (Chương 8), phương trình chuẩn $A^T A\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ rút gọn cực đẹp thành gì?', options: ['$R\\hat{\\mathbf{x}} = Q^T \\mathbf{b}$', '$Q\\hat{\\mathbf{x}} = R\\mathbf{b}$', '$\\hat{\\mathbf{x}} = Q\\mathbf{b}$'], answer: 0, feedback: 'Kết nối liên chương đỉnh cao! Vì $Q^T Q = I$, ta có $R^T R\\hat{\\mathbf{x}} = R^T Q^T\\mathbf{b} \\Rightarrow R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$ — chỉ cần thế ngược tam giác trên!' }
      ],
      summaryDeep: {
        coreTakeaway: 'Khi không có lời giải hoàn hảo, chiếu vuông góc xuống không gian cột cho nghiệm tối ưu nhất về tổng bình phương sai số.',
        keyFormulas: ['$A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}$', '$P = A(A^T A)^{-1}A^T$', '$R\\hat{\\mathbf{x}} = Q^T\\mathbf{b}$'],
        commonMistakes: ['Quên kiểm tra cột $A$ độc lập tuyến tính trước khi lấy $(A^T A)^{-1}$.'],
        conceptChain: ['Hệ vô nghiệm $\\mathbf{b}\\notin C(A)$', 'Sai số $\\mathbf{e}\\perp C(A)$', 'Phương trình chuẩn $A^T A\\hat{\\mathbf{x}}=A^T\\mathbf{b}$', 'Hồi quy tuyến tính', 'Ma trận đối xứng $A^T A$ (Chương 10)'],
        nextChapterLink: 'Bạn có nhận ra ma trận $A^T A$ ở Chương 9 luôn ĐỐI XỨNG và có tính chất cực kỳ đẹp không? Chương 10 sẽ mổ xẻ bí mật của **Ma trận đối xứng & Xác định dương**!'
      }
    },

    'course-10': {
      sourceRef: 'Giáo trình gốc Chương 10 (study-data.js): Ma trận đối xứng, Định lý Phổ, Dạng toàn phương & Xác định dương',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Khi huấn luyện mô hình AI bằng Gradient Descent để tìm điểm thấp nhất của hàm mất mát $L(\\mathbf{w})$, làm sao phân biệt được ta đang đứng ở đáy một "chiếc bát lồi" (cực tiểu thật sự) hay đang đứng trên một "yên ngựa" (đi một hướng thì xuống, hướng khác lại lên)?',
        followUps: [
          'Với hàm 1 biến $f(x) = ax^2$, dấu của $a$ quyết định đáy bát hay đỉnh úp. Với hàm nhiều biến $q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x}$, điều kiện tương đương với "$a > 0$" là gì?',
          'Tại sao ma trận đối xứng ($A = A^T$) lại luôn có toàn bộ trị riêng là số thực và các trục riêng vuông góc nhau hoàn hảo?'
        ],
        hint: 'Nếu mọi trị riêng $\\lambda_i$ theo các trục chính vuông góc đều dương, thì đi theo bất kỳ hướng nào rời khỏi gốc, độ cao $q(\\mathbf{x}) = \\sum \\lambda_i y_i^2$ đều tăng lên!',
        discovery: 'Định lý Phổ khẳng định mọi ma trận đối xứng thực $A = Q\\Lambda Q^T$ chỉ gồm phép xoay trục chính $Q$ và co giãn thực $\\Lambda$. Khi mọi $\\lambda_i > 0$, ta có **ma trận xác định dương** — chiếc bát lồi hoàn hảo của tối ưu hóa!'
      },
      thinkingProcess: {
        problem: 'Phân loại hình dáng bề mặt năng lượng $q(\\mathbf{x}) = \\mathbf{x}^T A\\mathbf{x}$ và kiểm tra tính xác định dương.',
        steps: [
          { title: '1. Kiểm tra tính đối xứng', detail: 'Đảm bảo $A = A^T$ (với dạng toàn phương $2xy$, tách đều $1$ vào $a_{12}$ và $1$ vào $a_{21}$).' },
          { title: '2. Chuyển sang trục chính trực giao', detail: 'Theo Định lý Phổ $A = Q\\Lambda Q^T$, đặt $\\mathbf{y} = Q^T\\mathbf{x}$ thì $q(\\mathbf{x}) = \\lambda_1 y_1^2 + \\dots + \\lambda_n y_n^2$ không còn số hạng chéo!' },
          { title: '3. Đọc hình dáng từ dấu $\\lambda_i$', detail: 'Tất cả $\\lambda_i > 0$: bát lồi (xác định dương); có cả âm & dương: yên ngựa (không xác định).' },
          { title: '4. Kiểm tra nhanh không cần tìm $\\lambda$', detail: 'Tiêu chuẩn Sylvester: tính các định thức con chính dẫn đầu $\\Delta_1, \\Delta_2, \\dots, \\Delta_n$ — tất cả $> 0 \\iff$ xác định dương!' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          'Định lý Phổ: Mọi ma trận đối xứng thực $A = A^T$ đều chéo hóa trực giao được: $A = Q\\Lambda Q^T$ (mọi $\\lambda_i \\in \\mathbb{R}$, các vectơ riêng trực giao).',
          '4 tiêu chuẩn tương đương của $A$ xác định dương: (1) $\\mathbf{x}^T A\\mathbf{x} > 0\\; (\\forall \\mathbf{x}\\neq 0)$; (2) mọi $\\lambda_i > 0$; (3) mọi định thức con chính $\\Delta_k > 0$; (4) mọi phần tử trụ khử Gauss (không đổi hàng) $> 0$.'
        ],
        mustUnderstand: 'Xác định dương là phiên bản ma trận của "số thực dương": bảo đảm tối ưu lồi có đáy duy nhất và năng lượng vật lý luôn dương.',
        formulas: [
          {
            latex: '$$A = Q \\Lambda Q^T, \\qquad q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x} = \\sum_{i=1}^{n} \\lambda_i y_i^2 > 0$$',
            condition: '$A \\in \\mathbb{R}^{n\\times n}$ đối xứng ($A^T = A$).',
            symbols: [
              ['$Q$', 'Ma trận trực giao gồm các vectơ riêng trực chuẩn'],
              ['$\\Lambda$', 'Ma trận đường chéo chứa các trị riêng thực $\\lambda_i$'],
              ['$q(\\mathbf{x})$', 'Dạng toàn phương (hàm bậc 2 thuần nhất nhiều biến)']
            ],
            intuition: 'Xoay hệ trục về $Q$ xóa sạch các số hạng hỗn hợp $x_i x_j$, biến mặt cong thành tổng bình phương đơn giản.'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Kiểm tra tính xác định dương bằng tiêu chuẩn Sylvester',
          problem: 'Xét dạng toàn phương $q(x, y) = 2x^2 + 2xy + 2y^2$. Ma trận $A$ tương ứng có xác định dương không?',
          given: 'Hệ số $x^2$ là $2$, hệ số $xy$ là $2$ (chia đôi thành $1$ và $1$), hệ số $y^2$ là $2$.',
          guidingQuestion: 'Tại sao phải chia đôi hệ số của $xy$ khi viết ma trận $A$?',
          methodChoice: 'Lập ma trận đối xứng $A$ rồi tính nhanh $\\Delta_1, \\Delta_2$.',
          steps: [
            { label: 'Bước 1: Lập ma trận đối xứng', action: '$A = \\begin{bmatrix}2&1\\\\1&2\\end{bmatrix}$.', why: '$\\mathbf{x}^T A\\mathbf{x} = 2x^2 + xy + yx + 2y^2 = 2x^2 + 2xy + 2y^2$.' },
            { label: 'Bước 2: Tính định thức con chính', action: '$\\Delta_1 = 2 > 0$, $\\Delta_2 = \\det(A) = 2\\cdot 2 - 1\\cdot 1 = 3 > 0$.', why: 'Áp dụng tiêu chuẩn Sylvester.' },
            { label: 'Bước 3: Kết luận', action: 'Cả $\\Delta_1, \\Delta_2 > 0 \\Rightarrow A$ xác định dương; $q(x,y)$ đạt cực tiểu duy nhất bằng $0$ tại $(0,0)$.', why: 'Mặt $z = q(x,y)$ là một chiếc bát lồi hoàn hảo.' }
          ],
          verification: 'Tách bình phương: $2x^2+2xy+2y^2 = (x+y)^2 + x^2 + y^2 > 0$ với mọi $(x,y)\\neq(0,0)$.',
          commonPitfalls: 'Chỉ kiểm tra $\\det(A) > 0$ mà quên kiểm tra $\\Delta_1 > 0$! Ví dụ $A = -I_2$ có $\\det = +1 > 0$ nhưng $\\Delta_1 = -1 < 0$ (xác định ÂM!).'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Tối ưu hóa học sâu (Hessian & Newton Method)',
          title: 'Phân biệt cực tiểu địa phương và điểm yên ngựa',
          explanation: 'Ma trận đạo hàm cấp 2 (Hessian $H$) luôn đối xứng. Tại điểm có $\\nabla L = 0$, nếu $H$ xác định dương thì đó là cực tiểu thật sự; nếu $H$ không xác định thì đó là điểm yên ngựa (rất phổ biến trong mạng nơ-ron sâu).'
        },
        {
          domain: 'Thống kê đa biến & Phân phối chuẩn',
          title: 'Ma trận hiệp phương sai $\\Sigma = \\frac{1}{m}X^T X$',
          explanation: 'Mọi ma trận dạng $X^T X$ đều tự động đối xứng nửa xác định dương vì $\\mathbf{v}^T(X^T X)\\mathbf{v} = \\|X\\mathbf{v}\\|^2 \\ge 0$ — đảm bảo phương sai theo mọi hướng chiếu không bao giờ âm.'
        }
      ],
      simGuide: {
        watch: 'Bề mặt 3D của $q(x,y) = x^2 + \\lambda y^2$ và lát cắt 2D.',
        tryAction: 'Kéo $\\lambda$ từ $+1.5$ qua $0$ xuống $-1.0$.',
        resultChange: 'Bề mặt biến hình liên tục từ chiếc bát lồi ($\\lambda>0$) → cái máng phẳng đáy ($\\lambda=0$) → yên ngựa ($\\lambda<0$).',
        proves: 'Dấu các trị riêng quyết định hoàn toàn hình học lồi hay yên ngựa của dạng toàn phương.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Hai vectơ riêng ứng với hai trị riêng KHÁC NHAU của ma trận đối xứng thực có quan hệ gì?', options: ['Song song nhau', 'Luôn vuông góc (trực giao) nhau', 'Có tổng bằng 0'], answer: 1, feedback: 'Hệ quả vàng của Định lý Phổ: nếu $A = A^T$ và $\\lambda_1 \\neq \\lambda_2$ thì $\\mathbf{v}_1\\cdot\\mathbf{v}_2 = 0$.' },
        { level: 'Mức 2 · Giải thích', question: 'Vì sao $A = \\begin{bmatrix}-2&0\\\\0&-3\\end{bmatrix}$ có $\\det(A) = 6 > 0$ nhưng KHÔNG xác định dương?', options: ['Vì không đối xứng', 'Vì định thức con chính đầu $\\Delta_1 = -2 < 0$ (cả hai trị riêng đều âm)', 'Vì đường chéo khác 1'], answer: 1, feedback: 'Chuẩn! Cần TẤT CẢ các định thức con chính $\\Delta_1, \\Delta_2,\\dots,\\Delta_n$ đều dương — chỉ nhìn $\\det(A)$ là bẫy rất phổ biến.' },
        { level: 'Mức 3 · Phân tích', question: 'Với mọi ma trận $B$ có các cột độc lập tuyến tính, ma trận $A = B^T B$ có tính chất gì?', options: ['Luôn đối xứng và xác định dương', 'Luôn suy biến', 'Có trị riêng phức'], answer: 0, feedback: 'Tuyệt vời! $\\mathbf{x}^T(B^T B)\\mathbf{x} = \\|B\\mathbf{x}\\|^2 > 0$ với mọi $\\mathbf{x}\\neq\\mathbf{0}$ (vì cột $B$ độc lập nên $B\\mathbf{x}\\neq\\mathbf{0}$).' },
        { level: 'Mức 4 · Vận dụng', question: 'Tìm giá trị của $k$ để $A = \\begin{bmatrix}3&k\\\\k&3\\end{bmatrix}$ xác định dương.', options: ['$-3 < k < 3$', '$k > 3$', '$k > 0$'], answer: 0, feedback: '$\\Delta_1 = 3 > 0$ và $\\Delta_2 = 9 - k^2 > 0 \\iff |k| < 3$.' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Chuẩn Frobenius $\\|A\\|_F = \\sqrt{\\sum_{i,j} a_{ij}^2}$ liên hệ thế nào với ma trận đối xứng $A^T A$?', options: ['$\\|A\\|_F = \\sqrt{\\mathrm{tr}(A^T A)}$', '$\\|A\\|_F = \\det(A^T A)$', 'Không liên hệ'], answer: 0, feedback: 'Rất sâu! Phần tử chéo thứ $j$ của $A^T A$ là bình phương chuẩn cột $j$ của $A$, nên tổng đường chéo $\\mathrm{tr}(A^T A)$ chính là tổng bình phương toàn bộ phần tử của $A$!' }
      ],
      summaryDeep: {
        coreTakeaway: 'Ma trận đối xứng thực có hình học lý tưởng nhất (trị riêng thực, trục riêng trực giao); xác định dương đảm bảo cực tiểu lồi duy nhất.',
        keyFormulas: ['$A = Q\\Lambda Q^T$', '$q(\\mathbf{x}) = \\mathbf{x}^T A\\mathbf{x}$', '$\\Delta_1 > 0, \\dots, \\Delta_n > 0$'],
        commonMistakes: ['Chỉ kiểm tra $\\det(A)>0$ mà bỏ qua $\\Delta_1,\\dots,\\Delta_{n-1}$.', 'Quên chia đôi hệ số chéo $2a_{12}xy$ khi lập ma trận đối xứng.'],
        conceptChain: ['Ma trận đối xứng $A^T=A$', 'Định lý Phổ $Q\\Lambda Q^T$', 'Dạng toàn phương & Xác định dương', 'Áp dụng cho $A^T A$', 'Phân tích SVD (Chương 11)'],
        nextChapterLink: 'Định lý Phổ quá đẹp nhưng chỉ áp dụng cho ma trận vuông đối xứng. Làm sao đưa sức mạnh đó sang MỌI ma trận chữ nhật $m\\times n$? Câu trả lời là **Phân tích SVD** (Chương 11)!'
      }
    },

    'course-11': {
      sourceRef: 'Giáo trình gốc Chương 11 (study-data.js): Ma trận đồng dạng và Phân tích giá trị suy biến (SVD)',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Một bức ảnh độ phân giải $1000\\times 1500$ là một ma trận CHỮ NHẬT (không hề vuông nên không có trị riêng!). Làm sao nén bức ảnh này xuống còn 1/10 dung lượng mà vẫn giữ nguyên hầu hết các chi tiết quan trọng nhất?',
        followUps: [
          'Dù $A_{m\\times n}$ không vuông, hai ma trận $A^T A$ (cỡ $n\\times n$) và $AA^T$ (cỡ $m\\times m$) có tính chất đặc biệt gì từ Chương 10?',
          'Nếu chiếu một đường tròn đơn vị qua một ma trận $A$ bất kỳ, hình thu được là hình gì và hai bán trục vuông góc của nó nói lên điều gì?'
        ],
        hint: 'Mọi phép biến đổi tuyến tính đều biến đường tròn đơn vị thành một hình elip — các bán trục của elip đó chính là độ mạnh yếu của phép biến đổi theo các hướng vuông góc!',
        discovery: '**Phân tích SVD ($A = U\\Sigma V^T$)** hoạt động trên MỌI ma trận cỡ $m\\times n$: nó tìm cặp cơ sở trực chuẩn $V$ (đầu vào) và $U$ (đầu ra) sao cho $A$ chỉ đơn thuần là **Xoay ($V^T$) → Co giãn theo các giá trị suy biến ($\\Sigma$) → Xoay ($U$)**.'
      },
      thinkingProcess: {
        problem: 'Phân rã một ma trận bất kỳ $A \\in \\mathbb{R}^{m\\times n}$ thành tổng các thành phần hạng $1$ xếp từ quan trọng nhất đến ít quan trọng nhất.',
        steps: [
          { title: '1. Biến ma trận chữ nhật thành vuông đối xứng', detail: 'Xét $A^T A$ (luôn đối xứng nửa xác định dương $\\Rightarrow$ trị riêng $\\lambda_i \\ge 0$ và vectơ riêng trực chuẩn $\\mathbf{v}_i$).' },
          { title: '2. Xác định giá trị suy biến', detail: 'Đặt $\\sigma_i = \\sqrt{\\lambda_i} \\ge 0$, sắp xếp giảm dần $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge \\sigma_r > 0$.' },
          { title: '3. Tìm trục đầu ra trực chuẩn', detail: 'Với mỗi $\\sigma_i > 0$, tính $\\mathbf{u}_i = \\frac{1}{\\sigma_i} A\\mathbf{v}_i$ (tự động đôi một trực chuẩn!).' },
          { title: '4. Khai triển hạng 1 & Nén dữ liệu', detail: '$A = \\sum_{i=1}^r \\sigma_i \\mathbf{u}_i \\mathbf{v}_i^T$: giữ lại $k$ số hạng đầu ($k \\ll r$) cho xấp xỉ hạng $k$ tốt nhất (Định lý Eckart–Young).' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          'Đồng dạng: $B = M^{-1}AM$ có cùng trị riêng, định thức, vết và hạng với $A$.',
          'SVD: Mọi ma trận $A_{m\\times n}$ đều viết được dưới dạng $A = U\\Sigma V^T$ với $U_{m\\times m}, V_{n\\times n}$ trực giao và $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge 0$.',
          'Số giá trị suy biến dương $\\sigma_i > 0$ bằng đúng $\\mathrm{rank}(A)$.'
        ],
        mustUnderstand: 'SVD là đỉnh cao của Đại số tuyến tính ứng dụng: nó thống nhất không gian 4 cơ bản, trực giao, trị riêng và nén dữ liệu trong một công thức duy nhất.',
        formulas: [
          {
            latex: '$$A = U \\Sigma V^T = \\sum_{i=1}^{r} \\sigma_i \\mathbf{u}_i \\mathbf{v}_i^T$$',
            condition: 'Đúng cho MỌI ma trận thực $A \\in \\mathbb{R}^{m\\times n}$ (vuông hay chữ nhật, khả nghịch hay suy biến).',
            symbols: [
              ['$V$', 'Cơ sở trực chuẩn đầu vào (vectơ riêng của $A^T A$)'],
              ['$\\Sigma$', 'Ma trận chéo chữ nhật chứa các giá trị suy biến $\\sigma_i = \\sqrt{\\lambda_i(A^T A)} \\ge 0$'],
              ['$U$', 'Cơ sở trực chuẩn đầu ra (vectơ riêng của $AA^T$)']
            ],
            intuition: 'Tách ma trận thành các "lớp năng lượng" giảm dần: $\\sigma_1$ giữ khung hình chính, các $\\sigma_i$ nhỏ chủ yếu là chi tiết mịn hoặc nhiễu.'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Xấp xỉ hạng 1 và hiểu ý nghĩa nén bằng SVD',
          problem: 'Cho $A = \\begin{bmatrix}3&0\\\\0&-1\\end{bmatrix}$. Tìm phân tích SVD $A = U\\Sigma V^T$ và xấp xỉ hạng 1 tốt nhất $A_1$.',
          given: 'Ma trận đường chéo có các phần tử $3$ và $-1$.',
          guidingQuestion: 'Giá trị suy biến $\\sigma_2$ là $-1$ hay $+1$? Dấu trừ sẽ đi vào đâu?',
          methodChoice: 'Vì $\\sigma_i \\ge 0$ luôn không âm, ta đưa dấu trừ vào cột thứ 2 của ma trận $U$ (hoặc $V$).',
          steps: [
            { label: 'Bước 1: Tìm $\\sigma_i$', action: '$A^T A = \\mathrm{diag}(9, 1) \\Rightarrow \\sigma_1 = 3,\\; \\sigma_2 = 1$.', why: 'Giá trị suy biến là căn bậc hai trị riêng của $A^T A$, luôn $\\ge 0$.' },
            { label: 'Bước 2: Chọn $V$ và tính $U$', action: '$V = I_2$, $\\mathbf{u}_1 = \\frac{1}{3}A\\mathbf{e}_1 = (1,0)^T$, $\\mathbf{u}_2 = \\frac{1}{1}A\\mathbf{e}_2 = (0,-1)^T$.', why: 'Dấu trừ của $-1$ chuyển sang $\\mathbf{u}_2$ (phản xạ trục $Oy$).' },
            { label: 'Bước 3: Xấp xỉ hạng 1', action: '$A_1 = \\sigma_1 \\mathbf{u}_1 \\mathbf{v}_1^T = 3\\begin{bmatrix}1\\\\0\\end{bmatrix}\\begin{bmatrix}1&0\\end{bmatrix} = \\begin{bmatrix}3&0\\\\0&0\\end{bmatrix}$.', why: 'Bỏ đi thành phần nhỏ $\\sigma_2 = 1$, sai số đúng bằng $\\sigma_2 = 1$.' }
          ],
          verification: '$U\\Sigma V^T = \\begin{bmatrix}1&0\\\\0&-1\\end{bmatrix}\\begin{bmatrix}3&0\\\\0&1\\end{bmatrix}I_2 = \\begin{bmatrix}3&0\\\\0&-1\\end{bmatrix} = A$.',
          commonPitfalls: 'Để giá trị suy biến mang dấu âm ($\\sigma_i < 0$) hoặc không sắp xếp $\\sigma_1 \\ge \\sigma_2 \\ge \\dots$ theo thứ tự giảm dần.'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Xử lý ảnh & Thị giác máy tính',
          title: 'Nén ảnh SVD & Khử nhiễu',
          explanation: 'Ảnh $1000\\times 1000$ cần $1\\,000\\,000$ số. Giữ $k=50$ thành phần SVD đầu chỉ tốn $50\\times(1000+1000+1) \\approx 100\\,000$ số (giảm 90% dung lượng!) trong khi loại bỏ luôn nhiễu hạt tần số cao.'
        },
        {
          domain: 'NLP & Tìm kiếm tài liệu (LSA)',
          title: 'Phân tích ngữ nghĩa tiềm ẩn (Latent Semantic Analysis)',
          explanation: 'Áp dụng SVD rút gọn lên ma trận Từ khóa – Tài liệu giúp gộp các từ đồng nghĩa (như "ô tô" và "xe hơi") vào cùng chiều khái niệm ẩn.'
        }
      ],
      simGuide: {
        watch: 'Đường tròn đơn vị biến hình thành elip với hai bán trục $\\sigma_1\\mathbf{u}_1$ và $\\sigma_2\\mathbf{u}_2$.',
        tryAction: 'Kéo $\\sigma_2$ về $0$ và thay đổi góc quay $U$.',
        resultChange: 'Khi $\\sigma_2 = 0$, elip xẹp xuống thành đoạn thẳng 1D ($\\mathrm{rank} = 1$); góc $U$ xoay hướng elip mà không đổi chiều dài hai bán trục.',
        proves: 'SVD tách rạch ròi phép xoay trực giao khỏi độ co giãn trục chính $\\sigma_i$.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Phân tích SVD tồn tại cho những ma trận nào?', options: ['Chỉ ma trận vuông khả nghịch', 'Chỉ ma trận đối xứng', 'MỌI ma trận thực cỡ $m\\times n$ bất kỳ'], answer: 2, feedback: 'Chuẩn! Đó là sức mạnh vượt trội của SVD so với chéo hóa trị riêng.' },
        { level: 'Mức 2 · Giải thích', question: 'Tại sao số giá trị suy biến dương ($\\sigma_i > 0$) luôn bằng đúng $\\mathrm{rank}(A)$?', options: ['Vì $U, V$ khả nghịch nên $\\mathrm{rank}(A) = \\mathrm{rank}(U\\Sigma V^T) = \\mathrm{rank}(\\Sigma)$', 'Vì $\\sigma_i$ là số nguyên', 'Vì tổng $\\sigma_i$ bằng vết'], answer: 0, feedback: 'Lập luận ngắn gọn và tuyệt đối chính xác: nhân với ma trận khả nghịch không làm thay đổi hạng.' },
        { level: 'Mức 3 · Phân tích', question: 'Cho ma trận $A$ có các giá trị suy biến là $\\sigma_1 = 10,\\; \\sigma_2 = 0.05,\\; \\sigma_3 = 0.01$. Điều này nói lên gì về dữ liệu trong $A$?', options: ['Dữ liệu phân bố đều 3 chiều', 'Gần như toàn bộ năng lượng dữ liệu nằm gần 1 hướng duy nhất (xấp xỉ tốt bằng hạng 1)', 'Ma trận bị lỗi'], answer: 1, feedback: 'Rất đúng! Năng lượng tỉ lệ với $\\sigma_i^2$ ($100$ so với $0.0025$), nên giữ riêng $\\sigma_1$ đã bảo toàn $> 99.99\\%$ thông tin!' },
        { level: 'Mức 4 · Vận dụng', question: 'Giá trị suy biến duy nhất của ma trận hạng 1 dạng $A = \\mathbf{u}\\mathbf{v}^T$ bằng bao nhiêu?', options: ['$\\|\\mathbf{u}\\| \\cdot \\|\\mathbf{v}\\|$', '$\\mathbf{u}\\cdot\\mathbf{v}$', '$\\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$'], answer: 0, feedback: 'Đúng! Viết lại $A = (\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|)\\left(\\frac{\\mathbf{u}}{\\|\\mathbf{u}\\|}\\right)\\left(\\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}\\right)^T$ cho thấy ngay $\\sigma_1 = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|$.' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Hai ma trận $A$ và $B$ đồng dạng ($B = M^{-1}AM$) có nhất thiết có cùng giá trị suy biến không?', options: ['Có, vì có cùng trị riêng', 'Không! Chỉ đồng dạng TRỰC GIAO ($Q^T A Q$) mới bảo toàn giá trị suy biến', 'Luôn có cùng $\\Sigma$'], answer: 1, feedback: 'Tư duy cực kỳ sắc bén! Trị riêng bất biến dưới mọi $M$, nhưng giá trị suy biến gắn với độ dài Euclid nên chỉ bất biến dưới phép biến đổi bảo toàn độ dài ($Q$ trực giao).' }
      ],
      summaryDeep: {
        coreTakeaway: 'SVD phân rã mọi ma trận $m\\times n$ thành Xoay – Co giãn – Xoay và cho cách nén dữ liệu hạng thấp tối ưu nhất.',
        keyFormulas: ['$A = U\\Sigma V^T$', '$\\sigma_i = \\sqrt{\\lambda_i(A^T A)} \\ge 0$', '$A_k = \\sum_{i=1}^k \\sigma_i\\mathbf{u}_i\\mathbf{v}_i^T$'],
        commonMistakes: ['Để giá trị suy biến âm.', 'Nhầm trị riêng của $A$ với giá trị suy biến khi $A$ không đối xứng dương.'],
        conceptChain: ['Đồng dạng $M^{-1}AM$', 'Trị riêng của $A^T A$', 'SVD $A = U\\Sigma V^T$', 'Xấp xỉ hạng thấp $A_k$', 'Ánh xạ tuyến tính (Chương 12)'],
        nextChapterLink: 'Từ đầu đến giờ ta luôn dùng ma trận như những bảng số. Chương 12 sẽ nâng góc nhìn lên mức trừu tượng cao hơn: **Mọi ma trận thực chất là biểu diễn tọa độ của một Ánh xạ tuyến tính**!'
      }
    },

    'course-12': {
      sourceRef: 'Giáo trình gốc Chương 12 (study-data.js): Ánh xạ tuyến tính, Hạt nhân, Ảnh và Ma trận biểu diễn',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Bạn muốn xoay toàn bộ một mô hình 3D gồm 100.000 đỉnh đi một góc $45^\\circ$. Có cần viết công thức riêng cho từng đỉnh trong 100.000 đỉnh đó không, hay chỉ cần biết 3 vectơ cơ sở $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$ rơi vào đâu là biết ngay vị trí của TẤT CẢ 100.000 đỉnh?',
        followUps: [
          'Tại sao phép tịnh tiến $T(\\mathbf{x}) = \\mathbf{x} + (2, 0)$ lại KHÔNG phải ánh xạ tuyến tính dù nó biến đường thẳng thành đường thẳng?',
          'Biết $T(\\mathbf{e}_1)$ và $T(\\mathbf{e}_2)$, làm sao ghép chúng thành ma trận biểu diễn của $T$?'
        ],
        hint: 'Nếu $T$ bảo toàn phép cộng và nhân vô hướng, thì $T(x\\mathbf{e}_1 + y\\mathbf{e}_2) = xT(\\mathbf{e}_1) + yT(\\mathbf{e}_2)$!',
        discovery: 'Tính chất kỳ diệu nhất của **ánh xạ tuyến tính** là nó được xác định HOÀN TOÀN chỉ từ ảnh của các vectơ cơ sở. Đặt ảnh các vectơ cơ sở làm từng cột, ta thu được ngay ma trận biểu diễn $A$ của $T$!'
      },
      thinkingProcess: {
        problem: 'Kiểm tra một quy tắc biến đổi có phải ánh xạ tuyến tính không và chuyển đổi nó sang ngôn ngữ ma trận.',
        steps: [
          { title: '1. Kiểm tra nhanh gốc tọa độ', detail: 'Mọi ánh xạ tuyến tính bắt buộc $T(\\mathbf{0}) = \\mathbf{0}$. Nếu $T(\\mathbf{0}) \\neq \\mathbf{0}$ (như tịnh tiến) $\\Rightarrow$ loại ngay (đó là ánh xạ affine).' },
          { title: '2. Kiểm tra 2 tiên đề tuyến tính', detail: 'Kiểm tra $T(\\mathbf{u}+\\mathbf{v}) = T(\\mathbf{u})+T(\\mathbf{v})$ và $T(c\\mathbf{u}) = cT(\\mathbf{u})$.' },
          { title: '3. Tìm ảnh của cơ sở', detail: 'Tính $T(\\mathbf{e}_1), T(\\mathbf{e}_2), \\dots, T(\\mathbf{e}_n)$.' },
          { title: '4. Lập ma trận biểu diễn', detail: 'Xếp $T(\\mathbf{e}_j)$ thành cột thứ $j$ của $A$: mọi tính toán $T(\\mathbf{x})$ biến thành $A\\mathbf{x}$!' },
          { title: '5. Ghép nhiều phép biến đổi', detail: 'Áp dụng $T_1$ trước rồi $T_2$ sau tương ứng với tích ma trận $A_2 A_1$ (từ phải sang trái).' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          '$T: V \\to W$ tuyến tính $\\Leftrightarrow T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$ (hệ quả: $T(\\mathbf{0})=\\mathbf{0}$).',
          'Cột thứ $j$ của ma trận biểu diễn $[T]$ chính là ảnh $T(\\mathbf{e}_j)$ viết theo cơ sở đích.',
          'Đổi cơ sở cho ma trận biểu diễn: $[T]_B = P^{-1} A P$.'
        ],
        mustUnderstand: 'Phép lấy đạo hàm $D(f) = f\'$ hay tích phân trên không gian hàm số cũng là ánh xạ tuyến tính! Ma trận chỉ là "bộ quần áo tọa độ" khi ta chọn một cơ sở cụ thể.',
        formulas: [
          {
            latex: '$$T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v}), \\qquad A = \\begin{bmatrix} T(\\mathbf{e}_1) & T(\\mathbf{e}_2) & \\dots & T(\\mathbf{e}_n) \\end{bmatrix}$$',
            condition: '$T: \\mathbb{R}^n \\to \\mathbb{R}^m$ là ánh xạ tuyến tính.',
            symbols: [
              ['$\\ker(T) = N(A)$', 'Hạt nhân: các vectơ bị $T$ biến thành $\\mathbf{0}$'],
              ['$\\mathrm{Im}(T) = C(A)$', 'Ảnh: tập tất cả đầu ra $T(\\mathbf{x})$'],
              ['$A \\in \\mathbb{R}^{m\\times n}$', 'Ma trận biểu diễn có $n$ cột (số chiều nguồn) và $m$ hàng (số chiều đích)']
            ],
            intuition: 'Đọc từng cột của $A$ là biết ngay các trục cơ sở đã bị xoay, kéo hay ép đi đâu!'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Dựng ma trận quay $90^\\circ$ không cần học thuộc công thức lượng giác',
          problem: 'Tìm ma trận biểu diễn phép quay $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ ngược chiều kim đồng hồ một góc $90^\\circ$ quanh gốc $O$.',
          given: 'Hai vectơ cơ sở chính tắc $\\mathbf{e}_1 = (1, 0)^T$ và $\\mathbf{e}_2 = (0, 1)^T$.',
          guidingQuestion: 'Vẽ trục $Ox, Oy$ trong đầu: khi quay $90^\\circ$ ngược chiều kim đồng hồ, mũi tên $(1,0)$ chỉ về đâu và $(0,1)$ chỉ về đâu?',
          methodChoice: 'Tìm trực tiếp ảnh của hai trục đơn vị rồi xếp thành 2 cột của ma trận!',
          steps: [
            { label: 'Bước 1: Quay $\\mathbf{e}_1 = (1,0)$', action: 'Trục $Ox$ quay $90^\\circ$ lên trùng trục $Oy \\Rightarrow T(\\mathbf{e}_1) = (0, 1)^T$.', why: 'Đây chính là cột 1 của ma trận $R_{90}$.' },
            { label: 'Bước 2: Quay $\\mathbf{e}_2 = (0,1)$', action: 'Trục $Oy$ quay $90^\\circ$ sang trái trùng $-Ox \\Rightarrow T(\\mathbf{e}_2) = (-1, 0)^T$.', why: 'Đây chính là cột 2 của ma trận $R_{90}$.' },
            { label: 'Bước 3: Ghép thành ma trận', action: '$R_{90} = \\begin{bmatrix}0 & -1\\\\1 & 0\\end{bmatrix}$.', why: 'Mọi điểm $(x,y)$ sau khi quay là $R_{90}(x,y)^T = (-y, x)^T$.' }
          ],
          verification: 'Thử quay 2 lần: $R_{90}^2 = \\begin{bmatrix}-1&0\\\\0&-1\\end{bmatrix} = -I_2$ (đúng bằng quay $180^\\circ$!).',
          commonPitfalls: 'Xếp $T(\\mathbf{e}_1), T(\\mathbf{e}_2)$ thành HÀNG thay vì CỘT (gây ra ma trận chuyển vị — quay sai chiều!).'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Deep Learning (PyTorch `nn.Linear`)',
          title: 'Tầng Affine $y = Wx + b$ & Hàm kích hoạt phi tuyến',
          explanation: 'Nếu mạng nơ-ron chỉ xếp chồng nhiều ánh xạ tuyến tính $W_3(W_2(W_1 x))$, chúng sẽ gộp lại thành đúng 1 ma trận duy nhất $W_{\\text{eff}} x$! Vì vậy mạng sâu bắt buộc phải xen thêm dịch chuyển $+b$ (affine) và hàm phi tuyến (ReLU/GELU) giữa các tầng.'
        },
        {
          domain: 'Đồ họa máy tính 3D (Tọa độ thuần nhất)',
          title: 'Mẹo biến phép tịnh tiến thành ma trận $4\\times 4$',
          explanation: 'Vì phép tịnh tiến không tuyến tính trong $\\mathbb{R}^3$, các engine 3D (OpenGL/Unity) nhúng điểm $(x,y,z)$ thành $(x,y,z,1)$ trong $\\mathbb{R}^4$ để gộp cả Xoay + Co giãn + Tịnh tiến vào chung 1 ma trận $4\\times 4$!'
        }
      ],
      simGuide: {
        watch: 'Hình biến đổi của khối đơn vị và điểm ảnh của gốc $T(\\mathbf{0})$.',
        tryAction: 'Giữ tịnh tiến $t = 0$ và xoay góc $\\alpha$, sau đó kéo $t \\neq 0$.',
        resultChange: 'Khi $t = 0$, $T(\\mathbf{0}) = (0,0,0)$ (tuyến tính thuần túy); khi $t \\neq 0$, gốc bị dịch rời nên trở thành phép affine.',
        proves: 'Gốc tọa độ đứng yên là dấu hiệu trực quan phân biệt ánh xạ tuyến tính và affine.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Ánh xạ nào sau đây là ánh xạ tuyến tính từ $\\mathbb{R}^2 \\to \\mathbb{R}^2$?', options: ['$T(x, y) = (x + 1, y)$', '$T(x, y) = (x^2, y)$', '$T(x, y) = (2x - y, 3y)$'], answer: 2, feedback: 'Chuẩn! $T(x,y)=(2x-y, 3y)$ chỉ chứa tổ hợp bậc nhất không có hằng số tự do và thỏa $T(0,0)=(0,0)$.' },
        { level: 'Mức 2 · Giải thích', question: 'Tại sao nếu xếp chồng 10 tầng tuyến tính thuần túy (không có ReLU) trong mạng nơ-ron thì cũng không mạnh hơn 1 tầng?', options: ['Vì hợp của các ánh xạ tuyến tính vẫn chỉ là 1 ánh xạ tuyến tính duy nhất ($A_{10}\\cdots A_1 = A$)', 'Vì máy tính không tính được', 'Vì đạo hàm bằng 0'], answer: 0, feedback: 'Hiểu sâu cả Toán lẫn AI! Phép nhân ma trận đóng kín trong tập ánh xạ tuyến tính nên mất khả năng học biên cong phi tuyến.' },
        { level: 'Mức 3 · Phân tích', question: 'Muốn thực hiện phép quay $R$ TRƯỚC rồi mới thực hiện phép kéo giãn $S$ SAU lên vectơ $\\mathbf{x}$, ta phải nhân ma trận theo thứ tự nào?', options: ['$R S \\mathbf{x}$', '$S R \\mathbf{x}$ (tác động $R\\mathbf{x}$ trước rồi $S(R\\mathbf{x})$ sau)', '$(S+R)\\mathbf{x}$'], answer: 1, feedback: 'Chính xác! Vì vectơ $\\mathbf{x}$ nằm bên phải nên ma trận gần $\\mathbf{x}$ nhất tác động trước.' },
        { level: 'Mức 4 · Vận dụng', question: 'Ánh xạ tuyến tính $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ có ma trận biểu diễn cỡ bao nhiêu?', options: ['$3\\times 2$', '$2\\times 3$ (2 hàng đích, 3 cột nguồn)', '$3\\times 3$'], answer: 1, feedback: 'Đúng! Để nhân được $A\\mathbf{x}$ với $\\mathbf{x}\\in\\mathbb{R}^3$ ra kết quả trong $\\mathbb{R}^2$, $A$ phải cỡ $2\\times 3$.' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Phép lấy đạo hàm $D(p) = p\'$ trên không gian đa thức bậc $\\le 2$ có hạt nhân $\\ker(D)$ là tập nào?', options: ['Chỉ đa thức $0$', 'Tập tất cả các đa thức hằng $p(x) = c$ (vì $c\' = 0$)', 'Tập đa thức bậc 1'], answer: 1, feedback: 'Tuyệt đỉnh! Phép đạo hàm là ánh xạ tuyến tính đích thực, và các hàm hằng chính là hạt nhân 1 chiều của nó.' }
      ],
      summaryDeep: {
        coreTakeaway: 'Mọi ánh xạ tuyến tính được mã hóa trọn vẹn bởi ảnh của các vectơ cơ sở; hợp hai ánh xạ là phép nhân ma trận từ phải sang trái.',
        keyFormulas: ['$T(c\\mathbf{u}+d\\mathbf{v}) = cT(\\mathbf{u})+dT(\\mathbf{v})$', '$A = [T(\\mathbf{e}_1)\\;\\dots\\;T(\\mathbf{e}_n)]$', '$[T]_B = P^{-1}AP$'],
        commonMistakes: ['Xếp ảnh $T(\\mathbf{e}_j)$ thành hàng thay vì cột.', 'Đảo ngược thứ tự nhân khi ghép hai phép biến đổi.'],
        conceptChain: ['Ánh xạ tuyến tính $T$', 'Ảnh cơ sở $\\Rightarrow$ Ma trận $A$', 'Hợp ánh xạ $A_2 A_1$', 'Đổi cơ sở $P^{-1}AP$', 'Chéo hóa & Giả nghịch đảo (Chương 13)'],
        nextChapterLink: 'Ở Chương 13 cuối cùng, ta kết hợp toàn bộ kiến thức 12 chương để chọn cơ sở chéo hóa $A = S\\Lambda S^{-1}$ và mở rộng ma trận nghịch đảo cho MỌI ma trận bằng **Giả nghịch đảo Moore–Penrose $A^+$**!'
      }
    },

    'course-13': {
      sourceRef: 'Giáo trình gốc Chương 13 (study-data.js): Chéo hóa ma trận và Giả nghịch đảo Moore–Penrose',
      thinkFirst: {
        badge: 'Tình huống mở đầu',
        question: 'Bạn cần dự báo dân số sau 50 năm bằng công thức $\\mathbf{x}_{50} = A^{50}\\mathbf{x}_0$, hoặc cần giải ngược một hệ phương trình THIẾU phương trình có vô số nghiệm (như tìm góc khớp cho cánh tay robot 7 khớp chỉ cần chạm 1 điểm 3D). Làm sao chọn ra nghiệm "tốn ít năng lượng nhất"?',
        followUps: [
          'Nếu đổi sang cơ sở gồm các vectơ riêng của $A$, ma trận $A$ biến thành dạng gì cực kỳ dễ lũy thừa?',
          'Khi $A$ không vuông hoặc suy biến nên không có $A^{-1}$, làm sao dùng SVD $A = U\\Sigma V^T$ để xây dựng một phép "nghịch đảo tốt nhất có thể"?'
        ],
        hint: 'Trong SVD $A = U\\Sigma V^T$: đảo ngược $U, V$ chỉ cần chuyển vị, còn đảo ngược $\\Sigma$ chỉ cần nghịch đảo các $\\sigma_i > 0$ và giữ nguyên $0$!',
        discovery: '**Chéo hóa ($A = S\\Lambda S^{-1}$)** biến lũy thừa ma trận thành lũy thừa từng số riêng lẻ ($A^k = S\\Lambda^k S^{-1}$). Còn **Giả nghịch đảo Moore–Penrose ($A^+ = V\\Sigma^+ U^T$)** tồn tại duy nhất cho MỌI ma trận $m\\times n$ và luôn trả về nghiệm bình phương tối thiểu có độ dài nhỏ nhất $\\mathbf{x}^+ = A^+\\mathbf{b}$!'
      },
      thinkingProcess: {
        problem: 'Tổng hợp trị riêng và SVD để tính nhanh $A^k$ và giải tối ưu mọi hệ tuyến tính bất kỳ (kể cả suy biến hoặc thiếu phương trình).',
        steps: [
          { title: '1. Kiểm tra điều kiện chéo hóa', detail: 'Ma trận $A_{n\\times n}$ chéo hóa được $\\iff$ có đủ $n$ vectơ riêng độc lập tuyến tính.' },
          { title: '2. Lập $S$ và $\\Lambda$', detail: 'Đặt $n$ vectơ riêng vào các cột của $S$ và trị riêng tương ứng vào đúng thứ tự đường chéo $\\Lambda$.' },
          { title: '3. Tính lũy thừa tức thì', detail: '$A^k = (S\\Lambda S^{-1})^k = S\\Lambda^k S^{-1}$ (với $\\Lambda^k = \\mathrm{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)$).' },
          { title: '4. Xây dựng giả nghịch đảo $A^+$ từ SVD', detail: 'Từ $A = U\\Sigma V^T$, tạo $\\Sigma^+$ bằng cách chuyển vị $\\Sigma$ và thay mỗi $\\sigma_i > 0$ thành $1/\\sigma_i$ (giữ nguyên $0$), rồi tính $A^+ = V\\Sigma^+ U^T$.' },
          { title: '5. Giải bài toán tối ưu tổng quát', detail: '$\\mathbf{x}^+ = A^+\\mathbf{b}$ đồng thời tối thiểu hóa sai số $\\|A\\mathbf{x}-\\mathbf{b}\\|$ VÀ tối thiểu hóa chuẩn $\\|\\mathbf{x}\\|$.' }
        ]
      },
      coreKnowledge: {
        mustRemember: [
          'Chéo hóa: $A = S\\Lambda S^{-1} \\Rightarrow A^k = S\\Lambda^k S^{-1}$ (tồn tại $\\iff$ đủ $n$ vectơ riêng độc lập).',
          'Giả nghịch đảo Moore–Penrose: $A^+ = V\\Sigma^+ U^T$ luôn tồn tại và duy nhất cho MỌI ma trận $A_{m\\times n}$.',
          'Nếu $A$ vuông khả nghịch thì $A^+ = A^{-1}$; nếu $A$ suy biến/chữ nhật thì $\\mathbf{x}^+ = A^+\\mathbf{b}$ là nghiệm bình phương tối thiểu chuẩn nhỏ nhất.'
        ],
        mustUnderstand: 'Chéo hóa và Giả nghịch đảo là mảnh ghép tổng kết toàn bộ hành trình 13 chương: mọi công cụ từ vectơ, khử Gauss, không gian con, trực giao, trị riêng đến SVD đều hội tụ tại đây.',
        formulas: [
          {
            latex: '$$A = S\\Lambda S^{-1} \\implies A^k = S\\Lambda^k S^{-1}, \\qquad A^+ = V \\Sigma^+ U^T$$',
            condition: 'Chéo hóa cần đủ $n$ vectơ riêng độc lập; $A^+$ luôn tồn tại với mọi $A \\in \\mathbb{R}^{m\\times n}$.',
            symbols: [
              ['$S, \\Lambda$', 'Ma trận cột vectơ riêng và ma trận đường chéo trị riêng'],
              ['$\\Sigma^+$', 'Chuyển vị của $\\Sigma$ với $1/\\sigma_i$ cho $\\sigma_i > 0$ và $0$ cho $\\sigma_i = 0$'],
              ['$\\mathbf{x}^+ = A^+\\mathbf{b}$', 'Nghiệm bình phương tối thiểu gần gốc tọa độ $O$ nhất']
            ],
            intuition: 'Bỏ qua thành phần nằm trong hạt nhân $N(A)$ (đặt bằng $0$) giúp $\\mathbf{x}^+$ đạt độ dài nhỏ nhất mà vẫn giữ nguyên đầu ra tối ưu!'
          }
        ]
      },
      guidedExamples: [
        {
          title: 'Tìm giả nghịch đảo $A^+$ và nghiệm chuẩn nhỏ nhất của ma trận suy biến',
          problem: 'Cho ma trận suy biến $A = \\begin{bmatrix}2&0\\\\0&0\\end{bmatrix}$ và $\\mathbf{b} = \\begin{bmatrix}4\\\\3\\end{bmatrix}$. Tìm $A^+$ và nghiệm chuẩn nhỏ nhất $\\mathbf{x}^+ = A^+\\mathbf{b}$.',
          given: '$A = \\mathrm{diag}(2, 0)$ (không khả nghịch vì $\\det(A) = 0$), $\\mathbf{b} = (4, 3)^T$.',
          guidingQuestion: 'Với mọi $t \\in \\mathbb{R}$, vectơ $\\mathbf{x}(t) = (2, t)^T$ đều cho $A\\mathbf{x}(t) = (4, 0)^T$ với cùng sai số $3$. Giá trị $t$ nào làm $\\|\\mathbf{x}(t)\\|$ nhỏ nhất?',
          methodChoice: 'Nghịch đảo phần tử đường chéo khác 0 ($2 \\to 1/2$) và giữ nguyên $0$ để thu được $A^+$.',
          steps: [
            { label: 'Bước 1: Lập $A^+$', action: '$A^+ = \\begin{bmatrix}1/2 & 0\\\\0 & 0\\end{bmatrix}$.', why: 'Nghịch đảo $\\sigma_1 = 2$ thành $1/2$ và giữ nguyên $\\sigma_2 = 0$ (tuyệt đối không chia cho $0$!).' },
            { label: 'Bước 2: Tính $\\mathbf{x}^+ = A^+\\mathbf{b}$', action: '$\\mathbf{x}^+ = \\begin{bmatrix}1/2&0\\\\0&0\\end{bmatrix}\\begin{bmatrix}4\\\\3\\end{bmatrix} = \\begin{bmatrix}2\\\\0\\end{bmatrix}$.', why: 'Loại bỏ hoàn toàn thành phần tự do $t$ dọc theo hạt nhân $N(A)$.' },
            { label: 'Bước 3: Đối chiếu sai số & chuẩn', action: '$\\|\\mathbf{b} - A\\mathbf{x}^+\\| = 3$ (nhỏ nhất có thể) và $\\|\\mathbf{x}^+\\| = 2 \\le \\sqrt{4+t^2}$ với mọi $t$.', why: 'Chứng minh $\\mathbf{x}^+$ là điểm duy nhất tối ưu cả hai tiêu chí.' }
          ],
          verification: 'Kiểm tra hai điều kiện Penrose: $A A^+ A = A$ và $A^+ A A^+ = A^+$ đều đúng tuyệt đối!',
          commonPitfalls: 'Nghĩ rằng $A^+ A$ luôn bằng $I$ (sai! $A^+ A$ là ma trận chiếu lên không gian hàng $C(A^T)$, chỉ bằng $I$ khi các cột của $A$ độc lập tuyến tính).'
        }
      ],
      realWorldDeep: [
        {
          domain: 'Robotics (Inverse Kinematics)',
          title: 'Điều khiển cánh tay robot thừa bậc tự do (7-DOF)',
          explanation: 'Cánh tay robot 7 khớp di chuyển đầu kẹp trong không gian 3D tạo thành hệ thiếu phương trình $J\\dot{\\mathbf{q}} = \\mathbf{v}$. Giả nghịch đảo $\\dot{\\mathbf{q}} = J^+\\mathbf{v}$ tìm vận tốc khớp mượt mà và tiết kiệm năng lượng nhất!'
        },
        {
          domain: 'Học máy hiện đại (Overparameterized Models)',
          title: 'Nghiệm chuẩn nhỏ nhất & Tổng quát hóa',
          explanation: 'Trong bài toán nhiều đặc trưng hơn số mẫu dữ liệu ($n > m$), Gradient Descent khởi tạo từ $0$ tự động hội tụ về đúng nghiệm giả nghịch đảo $\\mathbf{w}^+ = X^+\\mathbf{y}$ — giúp tránh overfitting hiệu quả.'
        }
      ],
      simGuide: {
        watch: 'Vectơ $\\mathbf{b}$, hình chiếu $A\\hat{\\mathbf{x}}$, họ nghiệm $\\mathbf{x}(t)$ và nghiệm chuẩn nhỏ nhất $A^+\\mathbf{b}$.',
        tryAction: 'Kéo thành phần tự do $t$ qua lại quanh $0$.',
        resultChange: 'Sai số $\\|\\mathbf{b}-A\\mathbf{x}\\|$ không đổi khi $t$ chạy, nhưng độ dài $\\|\\mathbf{x}(t)\\|$ đạt giá trị nhỏ nhất đúng tại $t = 0$ ($A^+\\mathbf{b}$).',
        proves: 'Giả nghịch đảo chọn ra đúng nghiệm tối ưu nằm vuông góc với hạt nhân $N(A)$.'
      },
      thinkingChecks: [
        { level: 'Mức 1 · Nhận biết', question: 'Khi ma trận vuông $A$ khả nghịch, giả nghịch đảo Moore–Penrose $A^+$ bằng gì?', options: ['$A^T$', 'Trùng khớp hoàn toàn với $A^{-1}$', 'Ma trận không $O$'], answer: 1, feedback: 'Chuẩn! $A^+$ là sự tổng quát hóa tự nhiên của $A^{-1}$: khi $A^{-1}$ tồn tại thì $A^+ = A^{-1}$.' },
        { level: 'Mức 2 · Giải thích', question: 'Vì sao không phải mọi ma trận vuông $n\\times n$ đều chéo hóa được?', options: ['Vì có thể không đủ $n$ vectơ riêng độc lập tuyến tính (bội hình học < bội đại số)', 'Vì định thức bằng 0', 'Vì ma trận có số âm'], answer: 0, feedback: 'Chính xác! Ví dụ ma trận trượt $\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}$ có $\\lambda=1$ bội 2 nhưng chỉ có 1 phương riêng duy nhất nên không chéo hóa được.' },
        { level: 'Mức 3 · Phân tích', question: 'Nếu xếp sai thứ tự cột trong $S$ so với thứ tự trị riêng trên đường chéo $\\Lambda$, kết quả $S\\Lambda S^{-1}$ sẽ ra sao?', options: ['Vẫn bằng $A$', 'Sai kết quả vì mỗi cột $\\mathbf{v}_i$ của $S$ phải khớp đúng với $\\lambda_i$ cùng vị trí', 'Chỉ đổi dấu'], answer: 1, feedback: 'Đúng! Hệ thức $AS = S\\Lambda$ đòi hỏi cột $i$ thỏa $A\\mathbf{v}_i = \\lambda_i\\mathbf{v}_i$ đúng theo từng cặp chỉ số.' },
        { level: 'Mức 4 · Vận dụng', question: 'Cho ma trận $A = \\begin{bmatrix}4&0\\\\0&0\\end{bmatrix}$. Ma trận giả nghịch đảo $A^+$ là gì?', options: ['$\\begin{bmatrix}1/4&0\\\\0&0\\end{bmatrix}$', '$\\begin{bmatrix}1/4&0\\\\0&1\\end{bmatrix}$', 'Không tồn tại'], answer: 0, feedback: 'Rất chắc! Chỉ nghịch đảo phần tử chéo khác $0$ và giữ nguyên $0$.' },
        { level: 'Mức 5 · Tư duy mở rộng', question: 'Nhìn lại toàn bộ 13 chương, công cụ nào hoạt động được trên MỌI ma trận $m\\times n$ mà không đòi hỏi điều kiện vuông hay khả nghịch?', options: ['Định thức $\\det(A)$', 'Chéo hóa $S\\Lambda S^{-1}$', 'Phân tích SVD ($U\\Sigma V^T$) và Giả nghịch đảo $A^+$'], answer: 2, feedback: 'Hoàn hảo! Chúc mừng bạn đã nắm được bức tranh thống nhất toàn bộ môn Đại số tuyến tính từ Chương 1 đến Chương 13!' }
      ],
      summaryDeep: {
        coreTakeaway: 'Chéo hóa đơn giản hóa lũy thừa $A^k$ nhờ cơ sở vectơ riêng; Giả nghịch đảo $A^+ = V\\Sigma^+ U^T$ giải quyết thống nhất mọi hệ tuyến tính tổng quát.',
        keyFormulas: ['$A^k = S\\Lambda^k S^{-1}$', '$A^+ = V\\Sigma^+ U^T$', '$\\mathbf{x}^+ = A^+\\mathbf{b}$'],
        commonMistakes: ['Lệch thứ tự giữa cột của $S$ và phần tử đường chéo của $\\Lambda$.', 'Tưởng rằng $A$ có $\\det(A)=0$ thì không chéo hóa được (sai! Ma trận $\\mathrm{diag}(2,0)$ vẫn chéo hóa sẵn đấy!).'],
        conceptChain: ['Trị riêng & Vectơ riêng', 'Chéo hóa $S\\Lambda S^{-1}$', 'SVD $U\\Sigma V^T$', 'Giả nghịch đảo $A^+$', 'Nghiệm tối ưu $\\mathbf{x}^+ = A^+\\mathbf{b}$'],
        nextChapterLink: 'Bạn đã hoàn tất toàn bộ lộ trình 13 chương tư duy Đại số tuyến tính! Hãy luyện thêm ở Phòng Lab 3D, Flashcard và hỏi AI Tutor để đào sâu các ứng dụng AI/ML.'
      }
    }
  };

  global.VSThinkingData = THINKING_DATA;
})(window);
