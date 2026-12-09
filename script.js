/* =====================================================================
   LẤY TIỀN RỒI PHÁ ĐƯỜNG TÀU - script.js
   Endless Runner 3D (Three.js) + Texture lập trình (Canvas API)
   ===================================================================== */
"use strict";

/* =====================================================================
   KHU VỰC 1 - DỮ LIỆU CÂU HỎI (Quất chỉnh sửa tại đây)
   - Mỗi câu hỏi: question (chuỗi), answers (ĐÚNG 4 đáp án),
     correctAnswer (chỉ số 0..3 của đáp án đúng).
   - Thêm câu hỏi mới: thêm object vào mảng theo đúng định dạng.
   ===================================================================== */
const QUESTIONS = [
  // ---- Câu 1–16: Khái niệm & vai trò robot ----
  {
    question:
      "Robot được định nghĩa là loại máy có khả năng thực hiện công việc như thế nào?",
    answers: [
      "Chỉ khi có người điều khiển từng chuyển động",
      "Không cần chương trình điều khiển",
      "Chỉ bằng thao tác trực tiếp của con người",
      "Một cách tự động nhờ chương trình điều khiển",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Robot thực hiện công việc tự động nhờ chương trình điều khiển từ đâu?",
    answers: [
      "Các chi tiết của sản phẩm",
      "Máy tiện hoặc máy phay",
      "Máy tính hoặc các vi mạch điện tử",
      "Băng tải hoặc xe nâng",
    ],
    correctAnswer: 2,
  },
  {
    question: "Robot công nghiệp được sử dụng chủ yếu trong lĩnh vực nào?",
    answers: [
      "Hoạt động văn phòng",
      "Sản xuất công nghiệp",
      "Dịch vụ giải trí",
      "Trồng trọt thủ công",
    ],
    correctAnswer: 1,
  },
  {
    question:
      "Công việc nào sau đây được nêu là nhiệm vụ của robot công nghiệp?",
    answers: [
      "Gia công",
      "Vận hành cửa hàng",
      "Quản lí nhân sự",
      "Thiết kế quảng cáo",
    ],
    correctAnswer: 0,
  },
  {
    question: "Robot công nghiệp có thể thực hiện công việc nào sau đây?",
    answers: [
      "Lập kế hoạch kinh doanh",
      "Tuyển dụng lao động",
      "Phân phối tiền lương",
      "Lắp ráp sản phẩm",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Robot công nghiệp có thể được sử dụng để thực hiện công việc nào?",
    answers: [
      "Đào tạo nhân viên",
      "Kiểm kê tài chính",
      "Sơn sản phẩm",
      "Tư vấn khách hàng",
    ],
    correctAnswer: 2,
  },
  {
    question: "Một nhiệm vụ của robot công nghiệp trong sản xuất là gì?",
    answers: [
      "Nghiên cứu thị trường",
      "Đóng gói sản phẩm",
      "Bán sản phẩm",
      "Quảng bá sản phẩm",
    ],
    correctAnswer: 1,
  },
  {
    question: "Robot có thể thay thế con người thực hiện loại thao tác nào?",
    answers: [
      "Thao tác phức tạp, lặp đi lặp lại",
      "Chỉ công việc quản lí",
      "Chỉ thao tác sáng tạo",
      "Chỉ công việc giao tiếp",
    ],
    correctAnswer: 0,
  },
  {
    question: "Robot có thể làm việc trong môi trường nào?",
    answers: [
      "Chỉ môi trường văn phòng",
      "Chỉ môi trường ngoài trời",
      "Chỉ môi trường không có máy móc",
      "Môi trường độc hại",
    ],
    correctAnswer: 3,
  },
  {
    question: "Một đặc điểm được nêu của robot là gì?",
    answers: [
      "Chỉ làm việc trong thời gian ngắn",
      "Không thể lặp lại thao tác",
      "Có độ chính xác cao",
      "Luôn cần con người thao tác trực tiếp",
    ],
    correctAnswer: 2,
  },
  {
    question: "Việc sử dụng robot góp phần làm tăng yếu tố nào?",
    answers: [
      "Số sai sót",
      "Năng suất lao động",
      "Chi phí không đáng có",
      "Thời gian làm việc",
    ],
    correctAnswer: 1,
  },
  {
    question: "Robot giúp tiết kiệm yếu tố nào trong sản xuất?",
    answers: [
      "Thời gian làm việc",
      "Độ chính xác",
      "Nguyên công cần thiết",
      "Số lượng sản phẩm",
    ],
    correctAnswer: 0,
  },
  {
    question: "Robot góp phần hạn chế điều gì?",
    answers: ["Năng suất", "Khả năng tự động hóa", "Độ ổn định", "Sai sót"],
    correctAnswer: 3,
  },
  {
    question: "Sử dụng robot có thể giúp giảm loại chi phí nào?",
    answers: [
      "Mọi chi phí đầu tư ban đầu",
      "Toàn bộ chi phí sản xuất",
      "Chi phí không đáng có",
      "Chi phí thiết kế trong mọi trường hợp",
    ],
    correctAnswer: 2,
  },
  {
    question: "Robot góp phần đảm bảo điều gì trong sản xuất?",
    answers: [
      "Tăng thao tác thủ công",
      "An toàn sản xuất",
      "Kéo dài thời gian làm việc",
      "Tăng sai sót",
    ],
    correctAnswer: 1,
  },
  {
    question: "Một vai trò của robot đối với người lao động là gì?",
    answers: [
      "Giải phóng sức lao động",
      "Tăng các thao tác lặp lại",
      "Thay thế mọi hoạt động quản lí",
      "Loại bỏ mọi công đoạn sản xuất",
    ],
    correctAnswer: 0,
  },
  // ---- Câu 17–26: Phân loại robot theo công dụng ----
  {
    question:
      "Theo công dụng, robot trong hệ thống sản xuất tự động thường được phân loại dựa trên yếu tố nào?",
    answers: [
      "Kích thước nhà máy",
      "Màu sắc",
      "Thời gian hoạt động",
      "Công dụng",
    ],
    correctAnswer: 3,
  },
  {
    question: "Robot hàn có nhiệm vụ gì?",
    answers: [
      "Đóng gói sản phẩm",
      "Lắp các chi tiết thành thành phẩm",
      "Hàn nối các chi tiết hoặc bộ phận của sản phẩm",
      "Vận chuyển sản phẩm đến công đoạn tiếp theo",
    ],
    correctAnswer: 2,
  },
  {
    question: "Robot lắp ráp thực hiện công việc nào?",
    answers: [
      "Đóng gói sản phẩm",
      "Lắp các chi tiết khác nhau thành thành phẩm hoặc bán thành phẩm",
      "Hàn nối các chi tiết",
      "Vận chuyển sản phẩm",
    ],
    correctAnswer: 1,
  },
  {
    question: "Robot gia công có nhiệm vụ gì?",
    answers: [
      "Thực hiện các công việc gia công sản phẩm trong dây chuyền",
      "Đóng gói sản phẩm",
      "Đưa sản phẩm đến vị trí tiếp theo",
      "Cấp phôi và lấy chi tiết",
    ],
    correctAnswer: 0,
  },
  {
    question: "Robot vận chuyển thực hiện nhiệm vụ nào?",
    answers: [
      "Sơn sản phẩm",
      "Hàn nối các bộ phận",
      "Lắp ráp các chi tiết",
      "Vận chuyển chi tiết, sản phẩm đến vị trí cho nguyên công tiếp theo",
    ],
    correctAnswer: 3,
  },
  {
    question: "Robot đóng gói có nhiệm vụ gì?",
    answers: [
      "Gia công sản phẩm",
      "Hàn nối chi tiết",
      "Thực hiện nhiệm vụ đóng gói sản phẩm",
      "Cấp phôi cho máy",
    ],
    correctAnswer: 2,
  },
  {
    question: "Loại robot nào được dùng để hàn nối các bộ phận sản phẩm?",
    answers: [
      "Robot đóng gói",
      "Robot hàn",
      "Robot lắp ráp",
      "Robot vận chuyển",
    ],
    correctAnswer: 1,
  },
  {
    question: "Loại robot nào lắp các chi tiết thành bán thành phẩm?",
    answers: ["Robot lắp ráp", "Robot gia công", "Robot đóng gói", "Robot hàn"],
    correctAnswer: 0,
  },
  {
    question:
      "Loại robot nào đưa sản phẩm đến vị trí thực hiện nguyên công tiếp theo?",
    answers: [
      "Robot hàn",
      "Robot gia công",
      "Robot đóng gói",
      "Robot vận chuyển",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Loại robot nào trực tiếp thực hiện công việc gia công sản phẩm trong dây chuyền?",
    answers: [
      "Robot đóng gói",
      "Robot vận chuyển",
      "Robot gia công",
      "Robot lắp ráp",
    ],
    correctAnswer: 2,
  },
  // ---- Câu 27–32: Dây chuyền sản xuất ----
  {
    question: "Dây chuyền sản xuất được hiểu là gì?",
    answers: [
      "Một phương tiện vận chuyển sản phẩm",
      "Tập hợp các hoạt động được thiết lập để thực hiện công việc tuần tự, liên tục",
      "Một nhóm lao động làm việc không theo trình tự",
      "Một máy thực hiện duy nhất một thao tác",
    ],
    correctAnswer: 1,
  },
  {
    question:
      "Hoạt động nào là ví dụ về công việc được thực hiện theo dây chuyền?",
    answers: [
      "Lắp ráp sản phẩm",
      "Bán hàng trực tuyến",
      "Tuyển dụng nhân viên",
      "Quảng cáo sản phẩm",
    ],
    correctAnswer: 0,
  },
  {
    question:
      "Sản xuất theo dây chuyền là hình thức sản xuất có quy mô như thế nào?",
    answers: [
      "Quy mô rất nhỏ",
      "Chỉ sản xuất thử nghiệm",
      "Chỉ sản xuất thủ công",
      "Quy mô lớn",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Trong sản xuất theo dây chuyền, quá trình sản xuất được chia thành gì?",
    answers: [
      "Các hoạt động không liên quan",
      "Một công đoạn duy nhất",
      "Nhiều công đoạn",
      "Các công việc ngẫu nhiên",
    ],
    correctAnswer: 2,
  },
  {
    question: "Mỗi vị trí trên dây chuyền sản xuất thực hiện điều gì?",
    answers: [
      "Chỉ nhiệm vụ vận chuyển",
      "Một nhiệm vụ nhất định",
      "Tất cả nhiệm vụ của nhà máy",
      "Một nhiệm vụ thay đổi ngẫu nhiên",
    ],
    correctAnswer: 1,
  },
  {
    question:
      "Sản phẩm được chuyển qua các vị trí trên dây chuyền theo cách nào?",
    answers: [
      "Lần lượt",
      "Ngẫu nhiên",
      "Đồng thời qua mọi vị trí",
      "Không theo trình tự",
    ],
    correctAnswer: 0,
  },
  // ---- Câu 33–42: Thành phần dây chuyền tự động ----
  {
    question:
      "Thành phần nào của dây chuyền tự động có nhiệm vụ nhận, cung cấp phôi và lấy chi tiết?",
    answers: ["Robot chức năng", "Máy công tác", "Băng tải", "Robot hỗ trợ"],
    correctAnswer: 3,
  },
  {
    question: "Robot chức năng trực tiếp thực hiện loại công việc nào?",
    answers: [
      "Việc phân phối sản phẩm",
      "Việc lập kế hoạch tài chính",
      "Một công đoạn sản xuất",
      "Việc quản lí nhân sự",
    ],
    correctAnswer: 2,
  },
  {
    question: "Công đoạn nào có thể do robot chức năng thực hiện?",
    answers: ["Tuyển dụng", "Gia công", "Quảng cáo", "Kế toán"],
    correctAnswer: 1,
  },
  {
    question: "Robot chức năng có thể thực hiện công việc nào sau đây?",
    answers: ["Hàn", "Bán hàng", "Lập hóa đơn", "Quản lí kho bằng sổ sách"],
    correctAnswer: 0,
  },
  {
    question: "Máy công tác có nhiệm vụ gì trong dây chuyền?",
    answers: [
      "Vận chuyển chi tiết giữa các máy",
      "Nhận và cung cấp phôi",
      "Thay đổi chương trình sản xuất",
      "Thực hiện công đoạn sản xuất",
    ],
    correctAnswer: 3,
  },
  {
    question: "Máy nào được nêu làm ví dụ về máy công tác?",
    answers: ["Băng tải", "Xe tự hành", "Máy tiện", "Xe nâng"],
    correctAnswer: 2,
  },
  {
    question: "Ngoài máy tiện, máy công tác còn có ví dụ nào được nêu?",
    answers: ["Xe tự hành", "Máy phay", "Robot đóng gói", "Robot sơn"],
    correctAnswer: 1,
  },
  {
    question: "Băng tải có nhiệm vụ gì trong dây chuyền sản xuất?",
    answers: [
      "Vận chuyển chi tiết giữa các máy",
      "Lắp ráp thành phẩm",
      "Trực tiếp hàn sản phẩm",
      "Điều khiển bằng kĩ thuật số",
    ],
    correctAnswer: 0,
  },
  {
    question: "Thiết bị vận chuyển tự động có ví dụ nào sau đây?",
    answers: ["Máy tiện", "Máy phay", "Robot hàn", "Xe nâng"],
    correctAnswer: 3,
  },
  {
    question: "Một ví dụ khác về thiết bị vận chuyển tự động là gì?",
    answers: ["Robot sơn", "Máy công tác", "Xe tự hành", "Robot lắp ráp"],
    correctAnswer: 2,
  },
  // ---- Câu 43–49: Dây chuyền tự động cứng ----
  {
    question:
      "Dây chuyền sản xuất tự động cứng được thiết lập bởi những thiết bị nào?",
    answers: [
      "Các máy tính văn phòng",
      "Máy công tác, máy gia công tự động cứng",
      "Chỉ robot đóng gói",
      "Chỉ xe tự hành",
    ],
    correctAnswer: 1,
  },
  {
    question: "Dây chuyền sản xuất tự động cứng có năng suất như thế nào?",
    answers: ["Cao", "Thấp", "Không được đề cập", "Không ổn định"],
    correctAnswer: 0,
  },
  {
    question:
      "Độ ổn định của dây chuyền sản xuất tự động cứng được mô tả như thế nào?",
    answers: [
      "Không ổn định",
      "Thấp hơn tự động mềm",
      "Thay đổi liên tục",
      "Cao",
    ],
    correctAnswer: 3,
  },
  {
    question: "Chi phí đầu tư của dây chuyền tự động cứng ở mức nào?",
    answers: ["Thấp", "Không đáng kể", "Khá lớn", "Không cần đầu tư"],
    correctAnswer: 2,
  },
  {
    question:
      "Khả năng thay đổi chương trình của dây chuyền tự động cứng như thế nào?",
    answers: [
      "Không cần chương trình",
      "Khó thay đổi",
      "Tự động thay đổi không cần điều chỉnh",
      "Dễ dàng thay đổi",
    ],
    correctAnswer: 1,
  },
  {
    question: "Khi cần thay đổi dây chuyền tự động cứng, thường phải làm gì?",
    answers: [
      "Thiết kế, chế tạo lại cơ cấu điều khiển và hiệu chỉnh máy móc",
      "Không cần điều chỉnh gì",
      "Chỉ thay đổi tên sản phẩm",
      "Chỉ thay băng tải",
    ],
    correctAnswer: 0,
  },
  {
    question: "Robot có vai trò gì trong dây chuyền sản xuất tự động cứng?",
    answers: [
      "Không được sử dụng",
      "Chỉ thực hiện việc đóng gói",
      "Bắt buộc thay thế toàn bộ máy công tác",
      "Có thể hỗ trợ các hoạt động của dây chuyền",
    ],
    correctAnswer: 3,
  },
  // ---- Câu 50–64: Dây chuyền tự động mềm ----
  {
    question: "Dây chuyền sản xuất tự động mềm có khả năng nào?",
    answers: [
      "Chỉ chế tạo một loại sản phẩm cố định",
      "Chỉ vận chuyển sản phẩm",
      "Gia công, chế tạo nhiều loại sản phẩm khác nhau",
      "Chỉ thực hiện một công đoạn hàn",
    ],
    correctAnswer: 2,
  },
  {
    question:
      "Quá trình sản xuất của dây chuyền tự động mềm được thực hiện bởi loại máy nào?",
    answers: [
      "Máy gia công tự động cứng",
      "Máy tự động mềm",
      "Xe nâng",
      "Máy tiện thủ công",
    ],
    correctAnswer: 1,
  },
  {
    question: "Máy tự động mềm được điều khiển bằng cách nào?",
    answers: [
      "Kĩ thuật số thông qua máy tính",
      "Băng tải cơ học",
      "Thao tác thủ công",
      "Không cần điều khiển",
    ],
    correctAnswer: 0,
  },
  {
    question: "Năng suất của dây chuyền tự động mềm được mô tả như thế nào?",
    answers: [
      "Không có năng suất",
      "Thấp",
      "Luôn thấp hơn tự động cứng",
      "Cao",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Độ ổn định của dây chuyền tự động mềm so với tự động cứng như thế nào?",
    answers: [
      "Không phụ thuộc loại dây chuyền",
      "Bằng nhau trong mọi trường hợp",
      "Thường không cao bằng tự động cứng",
      "Luôn cao hơn tự động cứng",
    ],
    correctAnswer: 2,
  },
  {
    question: "Chi phí đầu tư của dây chuyền tự động mềm ở mức nào?",
    answers: ["Không cần đầu tư", "Cao", "Không đáng kể", "Khá thấp"],
    correctAnswer: 1,
  },
  {
    question:
      "Khả năng thay đổi chương trình của dây chuyền tự động mềm như thế nào?",
    answers: [
      "Dễ dàng thay đổi",
      "Khó thay đổi",
      "Phải chế tạo lại toàn bộ cơ cấu điều khiển",
      "Không thể thay đổi",
    ],
    correctAnswer: 0,
  },
  {
    question: "Dây chuyền tự động mềm có thể thay đổi chương trình để làm gì?",
    answers: [
      "Thay đổi số lượng công nhân",
      "Thay đổi vị trí văn phòng",
      "Chỉ tăng kích thước nhà xưởng",
      "Gia công, chế tạo các chi tiết cơ khí khác nhau",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Robot hỗ trợ trong dây chuyền tự động mềm có thể thực hiện công việc nào?",
    answers: [
      "Thiết kế sản phẩm",
      "Bán sản phẩm",
      "Cấp phôi",
      "Quản lí tài chính",
    ],
    correctAnswer: 2,
  },
  {
    question:
      "Robot hỗ trợ trong dây chuyền tự động mềm có thể làm gì ngoài cấp phôi?",
    answers: [
      "Hàn nối mọi bộ phận",
      "Lấy chi tiết",
      "Lập kế hoạch sản xuất",
      "Điều khiển máy tính văn phòng",
    ],
    correctAnswer: 1,
  },
  {
    question: "Robot hỗ trợ trong dây chuyền tự động mềm còn có nhiệm vụ nào?",
    answers: ["Vận chuyển", "Kiểm toán", "Sơn sản phẩm", "Đóng gói tài liệu"],
    correctAnswer: 0,
  },
  {
    question: "AGV được nêu trong bài là loại phương tiện nào?",
    answers: [
      "Robot hàn",
      "Máy gia công tự động cứng",
      "Máy công tác",
      "Xe tự hành dẫn đường tự động",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Robot chức năng trong dây chuyền tự động mềm có thể là loại nào?",
    answers: ["Xe nâng", "Máy tiện", "Robot hàn", "Băng tải"],
    correctAnswer: 2,
  },
  {
    question: "Ngoài robot hàn, robot chức năng còn có thể là loại nào?",
    answers: ["Xe nâng", "Robot sơn", "Xe tự hành", "Băng tải"],
    correctAnswer: 1,
  },
  {
    question:
      "Robot lắp ráp thuộc nhóm robot nào trong vai trò được nêu ở dây chuyền tự động mềm?",
    answers: [
      "Robot chức năng",
      "Robot hỗ trợ",
      "Máy công tác",
      "Thiết bị vận chuyển tự động",
    ],
    correctAnswer: 0,
  },
  // ---- Câu 65–82: Bảng so sánh & ứng dụng ----
  {
    question: "Theo bảng so sánh, năng suất của dây chuyền tự động cứng là gì?",
    answers: ["Thấp", "Không ổn định", "Không xác định", "Cao"],
    correctAnswer: 3,
  },
  {
    question: "Theo bảng so sánh, năng suất của dây chuyền tự động mềm là gì?",
    answers: ["Thấp", "Không xác định", "Cao", "Không có năng suất"],
    correctAnswer: 2,
  },
  {
    question:
      "Theo bảng so sánh, độ ổn định của dây chuyền tự động cứng như thế nào?",
    answers: ["Không ổn định", "Cao", "Thường thấp hơn tự động cứng", "Thấp"],
    correctAnswer: 1,
  },
  {
    question:
      "Theo bảng so sánh, độ ổn định của dây chuyền tự động mềm được mô tả ra sao?",
    answers: [
      "Thường thấp hơn tự động cứng",
      "Cao hơn tự động cứng",
      "Không thay đổi",
      "Cao",
    ],
    correctAnswer: 0,
  },
  {
    question:
      "Theo bảng so sánh, chi phí đầu tư của dây chuyền tự động cứng là gì?",
    answers: ["Cao", "Thấp", "Không đáng kể", "Khá lớn"],
    correctAnswer: 3,
  },
  {
    question:
      "Theo bảng so sánh, chi phí đầu tư của dây chuyền tự động mềm là gì?",
    answers: ["Không cần đầu tư", "Thấp", "Cao", "Khá lớn"],
    correctAnswer: 2,
  },
  {
    question:
      "Theo bảng so sánh, dây chuyền tự động cứng có khả năng thay đổi chương trình như thế nào?",
    answers: [
      "Dễ thay đổi chương trình",
      "Khó thay đổi chương trình",
      "Không cần chương trình",
      "Thay đổi dễ dàng bằng máy tính",
    ],
    correctAnswer: 1,
  },
  {
    question:
      "Theo bảng so sánh, dây chuyền tự động mềm có khả năng thay đổi chương trình như thế nào?",
    answers: [
      "Dễ thay đổi chương trình",
      "Không thể thay đổi",
      "Khó thay đổi chương trình",
      "Phải chế tạo lại cơ cấu điều khiển",
    ],
    correctAnswer: 0,
  },
  {
    question:
      "Dây chuyền tự động cứng phù hợp với ứng dụng nào theo bảng so sánh?",
    answers: [
      "Sản xuất nhiều loại sản phẩm",
      "Chỉ sản xuất thử nghiệm",
      "Sản xuất thay đổi liên tục",
      "Sản xuất ổn định, ít thay đổi",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Dây chuyền tự động mềm phù hợp với ứng dụng nào theo bảng so sánh?",
    answers: [
      "Sản xuất ổn định, ít thay đổi",
      "Không dùng trong sản xuất",
      "Sản xuất nhiều loại sản phẩm",
      "Chỉ sản xuất một sản phẩm",
    ],
    correctAnswer: 2,
  },
  {
    question:
      "Điểm giống nhau về năng suất giữa dây chuyền tự động cứng và mềm là gì?",
    answers: [
      "Tự động cứng cao, tự động mềm thấp",
      "Đều có năng suất cao",
      "Tự động mềm cao, tự động cứng thấp",
      "Đều có năng suất thấp",
    ],
    correctAnswer: 1,
  },
  {
    question: "Điểm khác nhau về độ ổn định giữa hai loại dây chuyền là gì?",
    answers: [
      "Tự động cứng cao, tự động mềm thường thấp hơn",
      "Cả hai đều thấp",
      "Tự động mềm cao hơn tự động cứng",
      "Cả hai đều không ổn định",
    ],
    correctAnswer: 0,
  },
  {
    question:
      "Điểm khác nhau về chi phí đầu tư giữa hai loại dây chuyền là gì?",
    answers: [
      "Tự động cứng thấp, tự động mềm khá lớn",
      "Cả hai đều thấp",
      "Cả hai đều không cần đầu tư",
      "Tự động cứng khá lớn, tự động mềm cao",
    ],
    correctAnswer: 3,
  },
  {
    question: "Điểm khác nhau về khả năng thay đổi chương trình là gì?",
    answers: [
      "Tự động cứng dễ thay đổi, tự động mềm khó thay đổi",
      "Cả hai đều dễ thay đổi",
      "Tự động cứng khó thay đổi, tự động mềm dễ thay đổi",
      "Cả hai đều không thể thay đổi",
    ],
    correctAnswer: 2,
  },
  {
    question:
      "Một nhà máy cần sản xuất ổn định, ít thay đổi. Loại dây chuyền nào phù hợp theo bảng so sánh?",
    answers: [
      "Chỉ dùng băng tải",
      "Dây chuyền tự động cứng",
      "Dây chuyền tự động mềm",
      "Chỉ dùng xe tự hành",
    ],
    correctAnswer: 1,
  },
  {
    question:
      "Một cơ sở cần sản xuất nhiều loại sản phẩm. Loại dây chuyền nào phù hợp theo bảng so sánh?",
    answers: [
      "Dây chuyền tự động mềm",
      "Dây chuyền tự động cứng",
      "Chỉ dùng máy tiện",
      "Chỉ dùng robot đóng gói",
    ],
    correctAnswer: 0,
  },
  {
    question:
      "Một dây chuyền cần dễ thay đổi chương trình để gia công nhiều loại chi tiết cơ khí. Nên chọn loại nào?",
    answers: [
      "Dây chuyền tự động cứng",
      "Dây chuyền không có máy tính",
      "Dây chuyền chỉ có băng tải",
      "Dây chuyền tự động mềm",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Một dây chuyền ưu tiên độ ổn định cao và sản xuất ít thay đổi. Đặc điểm nào phù hợp nhất?",
    answers: [
      "Thiết bị vận chuyển tự động",
      "Dây chuyền tự động mềm",
      "Dây chuyền tự động cứng",
      "Robot vận chuyển",
    ],
    correctAnswer: 2,
  },
  // ---- Câu 83–100: Tổng hợp & kết luận ----
  {
    question:
      "Trong dây chuyền tự động, bộ phận nào vận chuyển chi tiết giữa các máy?",
    answers: ["Robot đóng gói", "Băng tải", "Máy công tác", "Robot chức năng"],
    correctAnswer: 1,
  },
  {
    question: "Bộ phận nào nhận, cung cấp phôi và lấy chi tiết?",
    answers: ["Robot hỗ trợ", "Băng tải", "Robot chức năng", "Máy phay"],
    correctAnswer: 0,
  },
  {
    question:
      "Bộ phận nào trực tiếp thực hiện một công đoạn như gia công, lắp ráp, hàn hoặc sơn?",
    answers: [
      "Robot hỗ trợ",
      "Thiết bị vận chuyển tự động",
      "Băng tải",
      "Robot chức năng",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Máy tiện và máy phay thuộc thành phần nào của dây chuyền sản xuất tự động?",
    answers: [
      "Thiết bị vận chuyển tự động",
      "Robot hỗ trợ",
      "Máy công tác",
      "Băng tải",
    ],
    correctAnswer: 2,
  },
  {
    question: "Xe nâng và xe tự hành thuộc nhóm thành phần nào?",
    answers: [
      "Máy công tác",
      "Thiết bị vận chuyển tự động",
      "Robot chức năng",
      "Robot đóng gói",
    ],
    correctAnswer: 1,
  },
  {
    question:
      "Dây chuyền sản xuất được thiết lập để thực hiện công việc theo trình tự nào?",
    answers: [
      "Tuần tự, liên tục",
      "Ngẫu nhiên, gián đoạn",
      "Chỉ thực hiện đồng thời",
      "Không theo quy trình",
    ],
    correctAnswer: 0,
  },
  {
    question: "Nội dung nào mô tả đúng sản xuất theo dây chuyền?",
    answers: [
      "Sản phẩm không di chuyển giữa các vị trí",
      "Mỗi vị trí thực hiện tất cả nhiệm vụ cùng lúc",
      "Các công đoạn không có thứ tự",
      "Mỗi vị trí thực hiện một nhiệm vụ nhất định và sản phẩm chuyển lần lượt qua các vị trí",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Robot công nghiệp và dây chuyền sản xuất tự động góp phần nâng cao yếu tố nào của sản phẩm?",
    answers: [
      "Số lượng nhân viên",
      "Thời gian lưu kho",
      "Chất lượng sản phẩm",
      "Giá bán sản phẩm",
    ],
    correctAnswer: 2,
  },
  {
    question:
      "Theo phần kết luận, robot công nghiệp và dây chuyền tự động giúp tiết kiệm những gì?",
    answers: [
      "Chỉ diện tích nhà xưởng",
      "Thời gian và chi phí",
      "Chỉ số lượng máy móc",
      "Chỉ nguyên liệu",
    ],
    correctAnswer: 1,
  },
  {
    question:
      "Theo phần kết luận, việc ứng dụng robot góp phần giảm yếu tố nào?",
    answers: [
      "Sức lao động",
      "Năng suất lao động",
      "Chất lượng sản phẩm",
      "Độ chính xác",
    ],
    correctAnswer: 0,
  },
  {
    question:
      "Theo phần kết luận, robot và dây chuyền tự động giúp hạn chế điều gì?",
    answers: [
      "Khả năng tự động hóa",
      "Năng suất sản xuất",
      "Chất lượng sản phẩm",
      "Rủi ro cho con người",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Robot công nghiệp và dây chuyền sản xuất tự động là những thành phần quan trọng của nền sản xuất nào?",
    answers: [
      "Hoạt động thương mại",
      "Dịch vụ văn phòng",
      "Công nghiệp hiện đại",
      "Nông nghiệp thủ công",
    ],
    correctAnswer: 2,
  },
  {
    question: "Nội dung nào khái quát đúng vai trò của robot trong sản xuất?",
    answers: [
      "Chỉ thực hiện công việc quản lí",
      "Thay con người thực hiện nhiều công việc và phối hợp với máy móc, băng tải",
      "Chỉ hoạt động độc lập ngoài dây chuyền",
      "Chỉ vận chuyển thành phẩm",
    ],
    correctAnswer: 1,
  },
  {
    question:
      "Theo lời kết gợi ý, robot phối hợp với những thành phần nào để tạo thành dây chuyền sản xuất tự động?",
    answers: [
      "Máy móc, băng tải",
      "Kho hàng, cửa hàng bán lẻ",
      "Nhân viên văn phòng, khách hàng",
      "Xe cá nhân, máy tính bảng",
    ],
    correctAnswer: 0,
  },
  {
    question:
      "Tùy theo yêu cầu sản xuất, doanh nghiệp có thể lựa chọn những loại dây chuyền nào?",
    answers: [
      "Chỉ dây chuyền thủ công",
      "Chỉ dây chuyền tự động cứng",
      "Chỉ dây chuyền tự động mềm",
      "Tự động cứng hoặc tự động mềm",
    ],
    correctAnswer: 3,
  },
  {
    question:
      "Việc ứng dụng robot giúp nền công nghiệp ngày càng có đặc điểm nào?",
    answers: [
      "Ít tự động hóa hơn",
      "Thủ công, chậm và kém ổn định",
      "Năng suất, chính xác và hiện đại",
      "Phụ thuộc hoàn toàn vào thao tác thủ công",
    ],
    correctAnswer: 2,
  },
  {
    question:
      "Robot hàn và robot sơn được xếp vào loại robot nào trong phần vai trò của robot ở dây chuyền tự động mềm?",
    answers: [
      "Robot hỗ trợ",
      "Robot chức năng",
      "Thiết bị vận chuyển tự động",
      "Máy công tác",
    ],
    correctAnswer: 1,
  },
  {
    question: "AGV được nhắc đến cùng nhiệm vụ nào của robot hỗ trợ?",
    answers: ["Vận chuyển", "Hàn", "Lắp ráp", "Sơn"],
    correctAnswer: 0,
  },
];

/* ---- Cấu hình câu hỏi & độ khó (có thể chỉnh) ---- */
const QUESTION_SPAWN_CHANCE = 1;
const QUESTION_TIME_LIMIT = 20;
const QUESTION_INTERVAL = 20;
const QUESTION_TIME_SCALE = 0;
const QUESTION_REWARD_COINS = 10;

const CFG = {
  baseSpeed: 14,
  maxSpeed: 100,
  accel: 0.16, // tốc độ chạy (m/s) và gia tốc
  laneW: 2.6,
  gravity: -38,
  jumpV: 13.6,
  slideTime: 0.85,
  laneRate: 11,
  skateBase: 8,
  magnetBase: 6,
  magnetRadius: 7.5,
  coinScore: 25,
  questionScore: 250,
  rowGapMin: 11,
  rowGapMax: 17,
  graceDist: 60,
  invulnTime: 1.2,
  segLen: 30,
  segCount: 6,
};

/* =====================================================================
   KHU VỰC 2 - TIỆN ÍCH & TRẠNG THÁI TOÀN CỤC
   ===================================================================== */
(function () {
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const damp = (cur, tgt, rate, dt) => lerp(cur, tgt, 1 - Math.exp(-rate * dt));
  const rand = (a, b) => a + Math.random() * (b - a);
  const randi = (a, b) => Math.floor(rand(a, b + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fmt = (n) => Math.floor(n).toLocaleString("vi-VN");
  const fmtDist = (m) =>
    m >= 1000
      ? (m / 1000).toFixed(2).replace(".", ",") + " km"
      : Math.floor(m) + " m";
  const shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const nextFrame = () => new Promise((r) => requestAnimationFrame(r));

  const GS = {
    LOADING: "LOADING",
    MENU: "MENU",
    PLAYING: "PLAYING",
    QUESTION: "QUESTION",
    ANSWER_CORRECT: "ANSWER_CORRECT",
    ANSWER_WRONG: "ANSWER_WRONG",
    PAUSED: "PAUSED",
    GAME_OVER: "GAME_OVER",
    SHOP: "SHOP",
    INTRO: "INTRO",
  };
  const RUN_STATES = [
    GS.PLAYING,
    GS.QUESTION,
    GS.ANSWER_CORRECT,
    GS.ANSWER_WRONG,
  ];
  const isRun = () => RUN_STATES.includes(G.state);

  const G = {
    state: GS.LOADING,
    prevState: GS.MENU,
    timeScale: 1,
    tsTarget: 1,
    speed: CFG.baseSpeed,
    dist: 0,
    score: 0,
    runCoins: 0,
    runPhase: 0,
    questionClock: 0,
    magnetT: 0,
    magnetMax: 1,
    invuln: 0,
    trauma: 0,
    crashT: -1,
    overDelay: -1,
    overReason: "",
    camBlend: 0,
    qTimer: 0,
    qLocked: false,
    qData: null,
    cdT: 0,
    cdShown: 0,
    wrongDelay: 0,
    ambientT: 4,
    fpsEma: 60,
    fpsWarned: false,
    saveTimer: 0,
    uiT: 0,
    menuMode: true,
  };

  /* ---- Kiểm tra dữ liệu câu hỏi ---- */
  function validateQuestions(list) {
    const valid = [];
    if (!Array.isArray(list)) {
      console.error("[QUESTIONS] Dữ liệu phải là một mảng.");
      return valid;
    }
    list.forEach((q, i) => {
      const ok =
        q &&
        typeof q.question === "string" &&
        q.question.trim() &&
        Array.isArray(q.answers) &&
        q.answers.length === 4 &&
        q.answers.every((a) => typeof a === "string" && a.trim()) &&
        Number.isInteger(q.correctAnswer) &&
        q.correctAnswer >= 0 &&
        q.correctAnswer <= 3;
      if (!ok) {
        console.error(
          `[QUESTIONS] Câu hỏi #${i + 1} KHÔNG hợp lệ (cần question, đúng 4 answers, correctAnswer 0..3) - đã bỏ qua:`,
          q,
        );
        return;
      }
      valid.push(q);
    });
    if (!valid.length)
      console.error(
        "[QUESTIONS] Không có câu hỏi hợp lệ - hệ thống câu hỏi bị vô hiệu hóa, game vẫn chạy bình thường.",
      );
    return valid;
  }
  const QVALID = validateQuestions(QUESTIONS);
  /* Túi câu hỏi: xáo trộn 100 câu NGAY khi tải trang, rút dần không hoàn lại.
   Mỗi câu chỉ hỏi 1 lần; restart KHÔNG reset — chỉ refresh (F5) mới xáo lại. */
  let questionBag = shuffle(QVALID.slice());
  function drawQuestion() {
    if (!questionBag.length) return null; // đã hỏi hết 100 câu — chờ F5
    return questionBag.pop();
  }

  /* =====================================================================
     KHU VỰC 3 - LƯU TRỮ (LocalStorage)
     ===================================================================== */
  const SAVE_KEY = "ltrpd_save_v1";
  const DEFAULT_SAVE = {
    coins: 0,
    bestScore: 0,
    bestDistance: 0,
    totalDistance: 0,
    totalRuns: 0,
    purchases: {
      magnet: 0,
      skate: 0,
      score: false,
      double: false,
      trails: [],
      trail: "default",
    },
    settings: {
      sfx: true,
      music: true,
      shake: true,
      quality: matchMedia("(pointer:coarse)").matches ? "medium" : "high",
      camDist: 7.4,
    },
  };
  let S = loadSave();
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_SAVE));
      const d = JSON.parse(raw);
      const out = JSON.parse(JSON.stringify(DEFAULT_SAVE));
      Object.assign(out, {
        coins: d.coins | 0,
        bestScore: d.bestScore | 0,
        bestDistance: d.bestDistance | 0,
        totalDistance: +d.totalDistance || 0,
        totalRuns: d.totalRuns | 0,
      });
      if (d.purchases) Object.assign(out.purchases, d.purchases);
      if (d.settings) Object.assign(out.settings, d.settings);
      out.purchases.trails = Array.isArray(out.purchases.trails)
        ? out.purchases.trails
        : [];
      return out;
    } catch (e) {
      console.warn("[SAVE] Không đọc được dữ liệu, dùng mặc định.", e);
      return JSON.parse(JSON.stringify(DEFAULT_SAVE));
    }
  }
  let saveDirty = false;
  function markDirty() {
    saveDirty = true;
  }
  function flushSave() {
    if (!saveDirty) return;
    saveDirty = false;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(S));
    } catch (e) {
      console.warn("[SAVE] Không ghi được LocalStorage.", e);
    }
  }
  function saveNow() {
    saveDirty = true;
    flushSave();
  }
  const MAGNET_LEVELS = [6, 9, 12, 15],
    SKATE_LEVELS = [8, 11, 14, 17];
  const magnetDuration = () => MAGNET_LEVELS[clamp(S.purchases.magnet, 0, 3)];
  const skateDuration = () => SKATE_LEVELS[clamp(S.purchases.skate, 0, 3)];
  const scoreMult = () => (S.purchases.score ? 1.25 : 1);
  const coinValue = () => (S.purchases.double ? 2 : 1);
  const TRAIL_COLORS = { default: 0xffd166, fire: 0xff6a3c, neon: 0x35f0ff };

  /* =====================================================================
     KHU VỰC 4 - ÂM THANH (Web Audio API, tổng hợp hoàn toàn)
     ===================================================================== */
  let actx = null,
    masterGain,
    sfxGain,
    musicGain,
    musicFilter,
    noiseBuf;
  function ensureAudio() {
    if (actx) {
      if (actx.state === "suspended") actx.resume();
      return;
    }
    try {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = actx.createGain();
      masterGain.gain.value = 1;
      masterGain.connect(actx.destination);
      sfxGain = actx.createGain();
      sfxGain.gain.value = S.settings.sfx ? 0.9 : 0;
      sfxGain.connect(masterGain);
      musicFilter = actx.createBiquadFilter();
      musicFilter.type = "lowpass";
      musicFilter.frequency.value = 12000;
      musicGain = actx.createGain();
      musicGain.gain.value = S.settings.music ? 0.16 : 0;
      musicFilter.connect(musicGain);
      musicGain.connect(masterGain);
      noiseBuf = actx.createBuffer(1, actx.sampleRate, actx.sampleRate);
      const ch = noiseBuf.getChannelData(0);
      for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
      Music.start();
    } catch (e) {
      console.warn("[AUDIO] Web Audio không khả dụng.", e);
    }
  }
  function tone(o) {
    if (!actx || !S.settings.sfx) return;
    const t = actx.currentTime + (o.at || 0);
    const osc = actx.createOscillator(),
      g = actx.createGain();
    osc.type = o.type || "sine";
    osc.frequency.setValueAtTime(o.f, t);
    if (o.f2)
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), t + o.d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.v || 0.2, t + (o.a || 0.012));
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.d);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(t);
    osc.stop(t + o.d + 0.05);
  }
  function noiz(o) {
    if (!actx || !S.settings.sfx) return;
    const t = actx.currentTime + (o.at || 0);
    const src = actx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const f = actx.createBiquadFilter();
    f.type = o.ft || "lowpass";
    f.frequency.value = o.ff || 1200;
    const g = actx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.v || 0.15, t + (o.a || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.d);
    src.connect(f);
    f.connect(g);
    g.connect(sfxGain);
    src.start(t);
    src.stop(t + o.d + 0.05);
  }
  let lastCoinSfx = 0,
    lastStepSfx = 0;
  const sfx = {
    click() {
      tone({ type: "triangle", f: 660, f2: 880, d: 0.08, v: 0.1 });
    },
    jump() {
      tone({ type: "sine", f: 300, f2: 640, d: 0.2, v: 0.18 });
      noiz({ ff: 2400, d: 0.1, v: 0.05 });
    },
    slide() {
      noiz({ ff: 900, d: 0.28, v: 0.14 });
    },
    lane() {
      noiz({ ft: "bandpass", ff: 1600, d: 0.09, v: 0.07 });
    },
    land() {
      noiz({ ff: 500, d: 0.09, v: 0.08 });
    },
    coin() {
      const n = performance.now();
      if (n - lastCoinSfx < 70) return;
      lastCoinSfx = n;
      tone({ type: "square", f: 988, d: 0.07, v: 0.07 });
      tone({ type: "square", f: 1319, d: 0.14, v: 0.07, at: 0.06 });
    },
    step() {
      const n = performance.now();
      if (n - lastStepSfx < 130) return;
      lastStepSfx = n;
      noiz({ ff: 420, d: 0.045, v: 0.035 });
    },
    skateOn() {
      tone({ type: "sawtooth", f: 220, f2: 660, d: 0.3, v: 0.13 });
      tone({ type: "triangle", f: 523, d: 0.25, v: 0.1, at: 0.12 });
      tone({ type: "triangle", f: 784, d: 0.3, v: 0.1, at: 0.2 });
    },
    skateBreak() {
      noiz({ ff: 3000, d: 0.35, v: 0.28 });
      tone({ type: "sawtooth", f: 400, f2: 90, d: 0.4, v: 0.2 });
    },
    crash() {
      noiz({ ff: 700, d: 0.5, v: 0.35 });
      tone({ type: "sine", f: 130, f2: 45, d: 0.55, v: 0.35 });
    },
    correct() {
      [523, 659, 784, 1047].forEach((f, i) =>
        tone({ type: "triangle", f, d: 0.3, v: 0.14, at: i * 0.09 }),
      );
    },
    wrong() {
      tone({ type: "sawtooth", f: 220, f2: 110, d: 0.5, v: 0.18 });
      tone({ type: "sawtooth", f: 233, f2: 116, d: 0.5, v: 0.18 });
    },
    tick() {
      tone({ type: "square", f: 1200, d: 0.05, v: 0.07 });
    },
    slowmo() {
      tone({ type: "sine", f: 880, f2: 220, d: 0.6, v: 0.14 });
    },
    resume() {
      tone({ type: "sine", f: 220, f2: 880, d: 0.35, v: 0.12 });
    },
    magnet() {
      [660, 880, 1100, 1320].forEach((f, i) =>
        tone({ type: "sine", f, d: 0.18, v: 0.1, at: i * 0.05 }),
      );
    },
    horn() {
      tone({ type: "sawtooth", f: 220, d: 0.6, v: 0.1 });
      tone({ type: "sawtooth", f: 277, d: 0.6, v: 0.1 });
    },
    buy() {
      tone({ type: "triangle", f: 784, d: 0.12, v: 0.12 });
      tone({ type: "triangle", f: 1047, d: 0.22, v: 0.12, at: 0.09 });
    },
    deny() {
      tone({ type: "square", f: 180, d: 0.16, v: 0.1 });
      tone({ type: "square", f: 140, d: 0.2, v: 0.1, at: 0.12 });
    },
    over() {
      [392, 330, 262, 196].forEach((f, i) =>
        tone({ type: "triangle", f, d: 0.4, v: 0.15, at: i * 0.16 }),
      );
    },
    record() {
      [523, 659, 784, 1047, 1319].forEach((f, i) =>
        tone({ type: "square", f, d: 0.25, v: 0.08, at: 0.5 + i * 0.08 }),
      );
    },
  };
  /* Nhạc nền: sequencer chiptune nhẹ, duck khi có câu hỏi */
  const Music = {
    timer: null,
    step: 0,
    nextT: 0,
    duck: 1,
    bass: [110, 110, 87.3, 87.3, 130.8, 130.8, 98, 98],
    lead: [
      440, 0, 523, 587, 0, 659, 587, 0, 523, 0, 440, 392, 0, 440, 523, 0, 587,
      0, 659, 784, 0, 659, 587, 0, 523, 587, 0, 440, 0, 392, 440, 0,
    ],
    start() {
      if (!actx || this.timer) return;
      this.nextT = actx.currentTime + 0.1;
      this.step = 0;
      this.timer = setInterval(() => this.schedule(), 120);
    },
    schedule() {
      if (!actx) return;
      const spb = 60 / 116 / 2;
      while (this.nextT < actx.currentTime + 0.4) {
        this.playStep(this.step, this.nextT);
        this.step = (this.step + 1) % 32;
        this.nextT += spb;
      }
    },
    playStep(s, t) {
      if (!S.settings.music) return;
      const mk = (type, f, d, v) => {
        const o = actx.createOscillator(),
          g = actx.createGain();
        o.type = type;
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(v, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g);
        g.connect(musicFilter);
        o.start(t);
        o.stop(t + d + 0.05);
      };
      if (s % 4 === 0) mk("square", this.bass[(s / 4) | 0], 0.22, 0.32);
      const L = this.lead[s];
      if (L) mk("triangle", L, 0.2, 0.22);
      if (s % 8 === 0) mk("sine", 60, 0.12, 0.5);
      if (s % 2 === 1) {
        const src = actx.createBufferSource();
        src.buffer = noiseBuf;
        src.loop = true;
        const f = actx.createBiquadFilter();
        f.type = "highpass";
        f.frequency.value = 7000;
        const g = actx.createGain();
        g.gain.setValueAtTime(0.05, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
        src.connect(f);
        f.connect(g);
        g.connect(musicFilter);
        src.start(t);
        src.stop(t + 0.06);
      }
    },
    setDuck(v, cutoff) {
      if (!actx) return;
      musicGain.gain.setTargetAtTime(
        S.settings.music ? 0.16 * v : 0,
        actx.currentTime,
        0.25,
      );
      musicFilter.frequency.setTargetAtTime(cutoff, actx.currentTime, 0.25);
    },
  };
  function applyAudioSettings() {
    if (!actx) return;
    sfxGain.gain.setTargetAtTime(
      S.settings.sfx ? 0.9 : 0,
      actx.currentTime,
      0.05,
    );
    Music.setDuck(Music.duck, G.state === GS.QUESTION ? 750 : 12000);
    $("icon-sound").className =
      "fa-solid " +
      (S.settings.sfx || S.settings.music
        ? "fa-volume-high"
        : "fa-volume-xmark");
  }

  /* =====================================================================
     KHU VỰC 5 - GIAO DIỆN: màn hình, toast, popup
     ===================================================================== */
  const SCREEN_MAP = {
    LOADING: ["screen-loading"],
    MENU: ["screen-menu"],
    PLAYING: [],
    INTRO: [],
    QUESTION: [],
    ANSWER_CORRECT: [],
    ANSWER_WRONG: [],
    PAUSED: ["screen-pause"],
    GAME_OVER: ["screen-gameover"],
    SHOP: ["screen-shop"],
  };
  const ALL_SCREENS = [
    "screen-loading",
    "screen-error",
    "screen-menu",
    "screen-pause",
    "screen-gameover",
    "screen-shop",
  ];
  function setState(next) {
    G.state = next;
    document.body.dataset.state = next;
    ALL_SCREENS.forEach((id) => $(id).classList.add("hidden"));
    (SCREEN_MAP[next] || []).forEach((id) => {
      const el = $(id);
      el.classList.remove("hidden");
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    });
    $("hud").classList.toggle("hidden", !(isRun() || next === GS.PAUSED));
    const qVisible =
      next === GS.QUESTION ||
      next === GS.ANSWER_CORRECT ||
      next === GS.ANSWER_WRONG ||
      (next === GS.PAUSED &&
        [GS.QUESTION, GS.ANSWER_CORRECT, GS.ANSWER_WRONG].includes(
          G.prevState,
        ));
    $("question-overlay").classList.toggle("hidden", !qVisible);
    G.tsTarget =
      next === GS.QUESTION ||
      next === GS.ANSWER_CORRECT ||
      next === GS.ANSWER_WRONG
        ? QUESTION_TIME_SCALE
        : 1;
    Music.duck =
      next === GS.QUESTION ||
      next === GS.ANSWER_CORRECT ||
      next === GS.ANSWER_WRONG
        ? 0.4
        : next === GS.PAUSED || next === GS.GAME_OVER
          ? 0.5
          : next === GS.MENU || next === GS.SHOP
            ? 0.7
            : 1;
    Music.setDuck(
      Music.duck,
      next === GS.QUESTION ||
        next === GS.ANSWER_CORRECT ||
        next === GS.ANSWER_WRONG
        ? 750
        : 12000,
    );
    if (next === GS.MENU) refreshMenuStats();
  }
  function toast(msg, type = "info") {
    const box = $("toasts");
    while (box.children.length >= 3) box.firstChild.remove();
    const el = document.createElement("div");
    el.className = "toast " + type;
    const ic =
      type === "success"
        ? "fa-circle-check"
        : type === "error"
          ? "fa-circle-xmark"
          : "fa-circle-info";
    el.innerHTML = `<i class="fa-solid ${ic}"></i><span></span>`;
    el.querySelector("span").textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.classList.add("out");
      setTimeout(() => el.remove(), 380);
    }, 2600);
  }
  const popPool = [];
  function initPopups() {
    for (let i = 0; i < 14; i++) {
      const el = document.createElement("div");
      el.className = "coin-pop hidden";
      $("fx-layer").appendChild(el);
      popPool.push({ el, busy: false });
    }
  }
  const _projV = { x: 0, y: 0, z: 0 };
  function popup(text, wx, wy, wz, cyan) {
    const slot = popPool.find((p) => !p.busy);
    if (!slot || !camera) return;
    _proj.set(wx, wy, wz).project(camera);
    if (_proj.z > 1) return;
    const x = (_proj.x * 0.5 + 0.5) * innerWidth,
      y = (-_proj.y * 0.5 + 0.5) * innerHeight;
    slot.busy = true;
    slot.el.textContent = text;
    slot.el.className = "coin-pop" + (cyan ? " cyan" : "");
    slot.el.style.left = x + "px";
    slot.el.style.top = y + "px";
    void slot.el.offsetWidth;
    setTimeout(() => {
      slot.el.classList.add("hidden");
      slot.busy = false;
    }, 860);
  }
  function bump(el) {
    el.classList.remove("bump");
    void el.offsetWidth;
    el.classList.add("bump");
  }
  function flash(green) {
    const f = $("flash-fx");
    f.className = "";
    void f.offsetWidth;
    f.className = "on" + (green ? " green" : "");
  }

  const MENU_TIPS = [
    "Nhấn Z để dùng ván trượt - chỉ 1 lần mỗi lượt!",
    `Trả lời đúng câu hỏi để nhận ngay +${QUESTION_REWARD_COINS} xu.`,
    "Nhặt nam châm để hút xu từ cả 3 làn đường.",
    "Nhấn ↓ khi đang nhảy để rơi nhanh và trượt.",
    "Trượt dưới biển báo treo, nhảy qua rào chắn thấp.",
    "Tàu điện EXPRESS lao tới rất nhanh - nghe còi là né ngay!",
    "Xu được cộng thẳng vào ví, mua nâng cấp trong Shop.",
  ];
  let tipIdx = 0;
  function refreshMenuStats() {
    $("menu-wallet").textContent = fmt(S.coins);
    $("menu-best").textContent = fmt(S.bestScore);
    $("menu-distance").textContent = fmtDist(S.totalDistance);
  }

  /* =====================================================================
     KHU VỰC 6 - THREE.JS: renderer, scene, ánh sáng, camera
     ===================================================================== */
  let renderer, scene, camera, dirLight;
  const _proj = { set: null, project: null }; // thay bằng Vector3 khi init
  let _v3, _v3b, _m4, _q, _q2, _s3;
  const LANE_X = [-CFG.laneW, 0, CFG.laneW];

  function initThree() {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    $("canvas-wrap").appendChild(renderer.domElement);
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xe6e0d4, 45, 150);
    camera = new THREE.PerspectiveCamera(
      62,
      innerWidth / innerHeight,
      0.1,
      320,
    );
    camera.position.set(3.1, 2.05, -4.6);
    _v3 = new THREE.Vector3();
    _v3b = new THREE.Vector3();
    _m4 = new THREE.Matrix4();
    _q = new THREE.Quaternion();
    _q2 = new THREE.Quaternion();
    _s3 = new THREE.Vector3(1, 1, 1);
    _proj.set = (x, y, z) => {
      _projV.x = x;
      _projV.y = y;
      _projV.z = z;
      return _proj;
    };
    _proj.project = (cam) => {
      _v3b.set(_projV.x, _projV.y, _projV.z).project(cam);
      _projV.x = _v3b.x;
      _projV.y = _v3b.y;
      _projV.z = _v3b.z;
      return _proj;
    };
    Object.defineProperty(_proj, "x", { get: () => _projV.x });
    Object.defineProperty(_proj, "y", { get: () => _projV.y });
    Object.defineProperty(_proj, "z", { get: () => _projV.z });

    const hemi = new THREE.HemisphereLight(0xbfe3ff, 0x8a7560, 0.85);
    scene.add(hemi);
    dirLight = new THREE.DirectionalLight(0xfff1d6, 1.25);
    dirLight.position.set(18, 32, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    const sc = dirLight.shadow.camera;
    sc.left = -20;
    sc.right = 20;
    sc.top = 25;
    sc.bottom = -75;
    sc.near = 5;
    sc.far = 90;
    dirLight.target.position.set(0, 0, -22);
    scene.add(dirLight, dirLight.target);
    const fill = new THREE.DirectionalLight(0x7fd4ff, 0.3);
    fill.position.set(-14, 12, -8);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffc98a, 0.35);
    rim.position.set(0, 8, -30);
    scene.add(rim);
    applyQuality();
    onResize();
  }
  function applyQuality() {
    if (!renderer) return;
    const q = S.settings.quality;
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio || 1,
        q === "low" ? 1 : q === "medium" ? 1.5 : 2,
      ),
    );
    const shadows = q !== "low";
    if (renderer.shadowMap.enabled !== shadows) {
      renderer.shadowMap.enabled = shadows;
      scene.traverse((o) => {
        if (o.material) {
          const ms = Array.isArray(o.material) ? o.material : [o.material];
          ms.forEach((m) => (m.needsUpdate = true));
        }
      });
    }
    dirLight.castShadow = shadows;
  }
  function onResize() {
    if (!renderer) return;
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }

  /* =====================================================================
     KHU VỰC 7 - TEXTURE LẬP TRÌNH BẰNG CANVAS API
     ===================================================================== */
  const TEX = {};
  function makeCanvas(w, h, fn) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    fn(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  }
  function buildTextures() {
    TEX.sky = makeCanvas(16, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, "#2f9df0");
      gr.addColorStop(0.45, "#7cc8ff");
      gr.addColorStop(0.78, "#cfe6f2");
      gr.addColorStop(1, "#f6e3c2");
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
    });
    TEX.gravel = makeCanvas(256, 256, (g, w, h) => {
      g.fillStyle = "#8b93a8";
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 1600; i++) {
        g.fillStyle = pick([
          "#7a8298",
          "#9aa2b8",
          "#6d7590",
          "#a4abc0",
          "#848ca2",
        ]);
        const s = rand(1.5, 4.5);
        g.fillRect(rand(0, w), rand(0, h), s, s);
      }
      g.fillStyle = "rgba(60,66,88,.25)";
      for (let i = 0; i < 8; i++) {
        g.beginPath();
        g.ellipse(
          rand(0, w),
          rand(0, h),
          rand(12, 30),
          rand(6, 16),
          rand(0, 3),
          0,
          7,
        );
        g.fill();
      }
    });
    TEX.gravel.wrapS = TEX.gravel.wrapT = THREE.RepeatWrapping;
    TEX.gravel.repeat.set(2, 8);
    TEX.stripes = makeCanvas(128, 64, (g, w, h) => {
      g.fillStyle = "#ffb703";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#20242e";
      for (let x = -h; x < w + h; x += 32) {
        g.beginPath();
        g.moveTo(x, h);
        g.lineTo(x + 16, h);
        g.lineTo(x + 16 + h, 0);
        g.lineTo(x + h, 0);
        g.fill();
      }
    });
    TEX.stripes.wrapS = THREE.RepeatWrapping;
    TEX.wood = makeCanvas(128, 128, (g, w, h) => {
      g.fillStyle = "#c98d4e";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "#9a6432";
      g.lineWidth = 3;
      for (let y = 0; y <= h; y += 32) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(w, y);
        g.stroke();
      }
      g.strokeStyle = "rgba(120,74,32,.5)";
      g.lineWidth = 1.5;
      for (let i = 0; i < 22; i++) {
        const y = rand(0, h);
        g.beginPath();
        g.moveTo(rand(0, w * 0.4), y);
        g.lineTo(rand(w * 0.5, w), y + rand(-3, 3));
        g.stroke();
      }
      g.fillStyle = "#6e451e";
      for (let y = 16; y < h; y += 32) {
        g.beginPath();
        g.arc(10, y, 2.4, 0, 7);
        g.arc(w - 10, y, 2.4, 0, 7);
        g.fill();
      }
      g.strokeStyle = "#8a5a28";
      g.lineWidth = 6;
      g.strokeRect(3, 3, w - 6, h - 6);
    });
    TEX.fence = makeCanvas(256, 128, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = "#e8eef8";
      for (let x = 6; x < w; x += 26) {
        g.beginPath();
        g.moveTo(x, 22);
        g.lineTo(x + 7, 8);
        g.lineTo(x + 14, 22);
        g.lineTo(x + 14, h);
        g.lineTo(x, h);
        g.fill();
      }
      g.fillStyle = "#b9c7dd";
      g.fillRect(0, 40, w, 9);
      g.fillRect(0, 92, w, 9);
    });
    TEX.fence.wrapS = THREE.RepeatWrapping;
    TEX.fence.repeat.set(8, 1);
    const winTex = (cols, rows, lit) =>
      makeCanvas(256, 512, (g, w, h) => {
        g.fillStyle = "#f4f1ea";
        g.fillRect(0, 0, w, h);
        const cw = w / cols,
          chh = (h - 70) / rows;
        for (let r = 0; r < rows; r++)
          for (let c = 0; c < cols; c++) {
            g.fillStyle =
              Math.random() < lit
                ? pick(["#ffd98a", "#ffe9b8"])
                : pick(["#2a3550", "#3a4a6e", "#bfe3ff"]);
            g.fillRect(
              c * cw + cw * 0.2,
              r * chh + chh * 0.18,
              cw * 0.6,
              chh * 0.6,
            );
            g.fillStyle = "rgba(0,0,0,.12)";
            g.fillRect(
              c * cw + cw * 0.2,
              r * chh + chh * 0.18 + chh * 0.6,
              cw * 0.6,
              3,
            );
          }
        g.fillStyle = "#3a4a6e";
        g.fillRect(0, h - 70, w, 70);
        for (let x = 0; x < w; x += 32) {
          g.fillStyle = (x / 32) % 2 ? "#ff6a5e" : "#fff2dc";
          g.fillRect(x, h - 70, 32, 26);
        }
        g.fillStyle = "#22304e";
        g.fillRect(w * 0.35, h - 44, w * 0.3, 44);
      });
    TEX.buildingA = winTex(5, 10, 0.35);
    TEX.buildingB = winTex(4, 8, 0.5);
    TEX.coinFace = makeCanvas(128, 128, (g, w, h) => {
      const gr = g.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, 62);
      gr.addColorStop(0, "#ffe9a8");
      gr.addColorStop(0.7, "#ffc233");
      gr.addColorStop(1, "#e89b00");
      g.fillStyle = gr;
      g.beginPath();
      g.arc(64, 64, 62, 0, 7);
      g.fill();
      g.strokeStyle = "#b87700";
      g.lineWidth = 5;
      g.beginPath();
      g.arc(64, 64, 52, 0, 7);
      g.stroke();
      g.fillStyle = "#a86400";
      g.font = "800 62px 'Baloo 2', sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("₫", 64, 68);
      g.fillStyle = "#fff3c9";
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        g.beginPath();
        g.arc(64 + Math.cos(a) * 57, 64 + Math.sin(a) * 57, 3, 0, 7);
        g.fill();
      }
    });
    const trainSide = (base, stripe) =>
      makeCanvas(512, 256, (g, w, h) => {
        g.fillStyle = base;
        g.fillRect(0, 0, w, h);
        g.fillStyle = stripe;
        g.fillRect(0, 150, w, 42);
        g.fillStyle = "rgba(0,0,0,.22)";
        g.fillRect(0, h - 26, w, 26);
        for (let i = 0; i < 4; i++) {
          const x = 26 + i * 124;
          g.fillStyle = "#141d33";
          g.beginPath();
          if (g.roundRect) g.roundRect(x, 46, 92, 82, 12);
          else g.rect(x, 46, 92, 82);
          g.fill();
          g.fillStyle = "rgba(140,200,255,.35)";
          g.fillRect(x + 8, 54, 30, 66);
        }
        g.fillStyle = "rgba(0,0,0,.28)";
        g.fillRect(0, 0, 8, h);
        g.fillRect(w - 8, 0, 8, h);
        g.fillStyle = "#fff";
        g.font = "800 26px 'Baloo 2', sans-serif";
        g.fillText("TÀU ĐIỆN THÀNH PHỐ", 120, 232);
      });
    TEX.trainTeal = trainSide("#2ec4b6", "#fff2dc");
    TEX.trainOrange = trainSide("#ff8f3c", "#14224a");
    TEX.trainYellow = trainSide("#ffc233", "#20242e");
    const signTex = (bg, fg, l1, l2) =>
      makeCanvas(256, 160, (g, w, h) => {
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
        g.strokeStyle = fg;
        g.lineWidth = 8;
        g.strokeRect(8, 8, w - 16, h - 16);
        g.fillStyle = fg;
        g.textAlign = "center";
        g.font = "800 34px 'Baloo 2', sans-serif";
        g.fillText(l1, w / 2, 66);
        g.font = "700 24px 'Be Vietnam Pro', sans-serif";
        g.fillText(l2, w / 2, 112);
      });
    TEX.signStation = signTex(
      "#1d2a5e",
      "#ffd166",
      "GA TRUNG TÂM",
      "TUYẾN 05 • TÀU ĐIỆN",
    );
    TEX.signPho = signTex("#ff4d5e", "#fff4dc", "PHỞ 24/7", "NGON NHỨC NÁCH!");
    TEX.signTea = signTex("#28d7ff", "#10203f", "TRÀ SỮA 12K", "MUA 1 TẶNG 1");
    TEX.signDuck = signTex(
      "#ffb703",
      "#241300",
      "CÚI XUỐNG!",
      "▼ TRƯỢT QUA ĐÂY ▼",
    );
    TEX.signBolt = makeCanvas(128, 128, (g, w, h) => {
      g.fillStyle = "#ffb703";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "#20242e";
      g.lineWidth = 8;
      g.strokeRect(4, 4, w - 8, h - 8);
      g.fillStyle = "#20242e";
      g.beginPath();
      g.moveTo(72, 16);
      g.lineTo(40, 70);
      g.lineTo(60, 70);
      g.lineTo(52, 112);
      g.lineTo(92, 56);
      g.lineTo(68, 56);
      g.closePath();
      g.fill();
    });
    TEX.warn = makeCanvas(64, 64, (g, w, h) => {
      g.fillStyle = "#ff4d5e";
      g.beginPath();
      g.moveTo(32, 4);
      g.lineTo(60, 56);
      g.lineTo(4, 56);
      g.closePath();
      g.fill();
      g.fillStyle = "#fff";
      g.font = "800 38px 'Baloo 2', sans-serif";
      g.textAlign = "center";
      g.fillText("!", 32, 50);
    });
    TEX.glow = makeCanvas(128, 128, (g, w, h) => {
      const gr = g.createRadialGradient(64, 64, 2, 64, 64, 62);
      gr.addColorStop(0, "rgba(255,255,255,1)");
      gr.addColorStop(0.4, "rgba(255,255,255,.4)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
    });
    TEX.skyline = makeCanvas(1024, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = "#b9c7dd";
      let x = 0;
      while (x < w) {
        const bw = rand(30, 90),
          bh = rand(50, 220);
        g.fillRect(x, h - bh, bw, bh);
        if (Math.random() < 0.3) g.fillRect(x + bw / 2 - 2, h - bh - 22, 4, 22);
        x += bw + rand(4, 18);
      }
    });
  }

  /* ---- Vật liệu & hình học dùng chung ---- */
  /* ---- Vật liệu & hình học dùng chung (khởi tạo 1 lần duy nhất) ---- */
  const MAT = {},
    GEO = {};
  const std = (color, o = {}) =>
    new THREE.MeshStandardMaterial(
      Object.assign({ color, roughness: 0.8, metalness: 0.05 }, o),
    );
  function buildMaterials() {
    MAT.gravel = std(0xffffff, { map: TEX.gravel, roughness: 1 });
    MAT.rail = std(0xd8e0f0, {
      metalness: 0.8,
      roughness: 0.32,
      emissive: 0x1a2030,
    });
    MAT.tie = std(0x6b4f3a, { roughness: 1 });
    MAT.sidewalk = std(0xb9c2d4, { roughness: 1 });
    MAT.ground = std(0x4c5a78, { roughness: 1 });
    MAT.buildingA = std(0xffffff, { map: TEX.buildingA, roughness: 0.9 });
    MAT.buildingB = std(0xffffff, { map: TEX.buildingB, roughness: 0.9 });
    MAT.roof = std(0xffffff, { roughness: 0.9 });
    MAT.pole = std(0x5a6684, { metalness: 0.5, roughness: 0.5 });
    MAT.lampHead = std(0xfff2cc, {
      emissive: 0xffdf9e,
      emissiveIntensity: 1.4,
    });
    MAT.fence = new THREE.MeshStandardMaterial({
      map: TEX.fence,
      transparent: false,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
      roughness: 0.9,
    });
    MAT.trunk = std(0x7a5230, { roughness: 1 });
    MAT.leaf = std(0x5fc46a, { roughness: 0.9, flatShading: true });
    MAT.leaf2 = std(0x3fae7a, { roughness: 0.9, flatShading: true });
    MAT.stripes = std(0xffffff, { map: TEX.stripes, roughness: 0.7 });
    MAT.wood = std(0xffffff, { map: TEX.wood, roughness: 0.9 });
    MAT.cone = std(0xff7a2f, { roughness: 0.6 });
    MAT.coneBand = std(0xfff4dc, { roughness: 0.6 });
    MAT.dark = std(0x222a3e, { roughness: 0.7 });
    MAT.steel = std(0x9aa6bd, { metalness: 0.6, roughness: 0.4 });
    MAT.trainUnder = std(0x2a3248, { roughness: 0.8 });
    MAT.trainRoof = std(0xe8e2d4, { roughness: 0.7 });
    MAT.trainGlass = std(0x141d33, { metalness: 0.4, roughness: 0.2 });
    MAT.headlight = std(0xfff6d8, {
      emissive: 0xffedb0,
      emissiveIntensity: 2.2,
    });
    MAT.coinSide = std(0xffc233, {
      metalness: 0.85,
      roughness: 0.25,
      emissive: 0x6b4400,
      emissiveIntensity: 0.35,
    });
    MAT.coinFace = std(0xffffff, {
      map: TEX.coinFace,
      metalness: 0.7,
      roughness: 0.3,
      emissive: 0x5c3c00,
      emissiveIntensity: 0.3,
    });
    MAT.magnetRed = std(0xff4d5e, { metalness: 0.4, roughness: 0.4 });
    MAT.magnetTip = std(0xdfe8fa, { metalness: 0.8, roughness: 0.3 });
    MAT.skin = std(0xf2b98a, { roughness: 0.75 });
    MAT.hair = std(0x2f2a33, { roughness: 0.85 });
    MAT.shirt = std(0xfdfdf6, { roughness: 0.85 });
    MAT.vest = std(0x27407c, { roughness: 0.85 });
    MAT.shorts = std(0x27407c, { roughness: 0.85 });
    MAT.pack = std(0xff5a3c, { roughness: 0.8 });
    MAT.packPocket = std(0xffd166, { roughness: 0.8 });
    MAT.cap = std(0xff4d5e, { roughness: 0.8 });
    MAT.shoe = std(0x22d3ee, { roughness: 0.6 });
    MAT.sole = std(0xfdfdf6, { roughness: 0.7 });
    MAT.eyeW = std(0xffffff, { roughness: 0.4 });
    MAT.eyeB = std(0x1a1626, { roughness: 0.4 });
    MAT.mouth = std(0xb35a4a, { roughness: 0.7 });
    MAT.gold = std(0xffb703, { metalness: 0.6, roughness: 0.35 });
    MAT.boardDeck = std(0x28d7ff, {
      metalness: 0.3,
      roughness: 0.4,
      emissive: 0x0a4a60,
      emissiveIntensity: 0.5,
    });
    MAT.boardWheel = std(0xffb703, { roughness: 0.5 });
    MAT.cloud = std(0xffffff, {
      roughness: 1,
      emissive: 0xffffff,
      emissiveIntensity: 0.25,
    });
    MAT.sun = new THREE.MeshBasicMaterial({ color: 0xfff0c0, fog: false });
    GEO.box = new THREE.BoxGeometry(1, 1, 1);
    GEO.sphere = new THREE.SphereGeometry(0.5, 18, 14);
    GEO.ico = new THREE.IcosahedronGeometry(0.5, 0);
    GEO.cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 14);
    GEO.coneG = new THREE.CylinderGeometry(0.06, 0.5, 1, 12);
    GEO.plane = new THREE.PlaneGeometry(1, 1);
    GEO.coin = new THREE.CylinderGeometry(0.34, 0.34, 0.09, 20);
    GEO.part = new THREE.BoxGeometry(0.12, 0.12, 0.12);
  }
  /* (ghi đè vật liệu đầy đủ - tách hàm để dễ đọc) */
  function buildMaterialsFull() {
    MAT.gravel = std(0xffffff, { map: TEX.gravel, roughness: 1 });
    MAT.rail = std(0xd8e0f0, {
      metalness: 0.8,
      roughness: 0.32,
      emissive: 0x1a2030,
    });
    MAT.tie = std(0x6b4f3a, { roughness: 1 });
    MAT.sidewalk = std(0xb9c2d4, { roughness: 1 });
    MAT.ground = std(0x4c5a78, { roughness: 1 });
    MAT.buildingA = std(0xffffff, { map: TEX.buildingA, roughness: 0.9 });
    MAT.buildingB = std(0xffffff, { map: TEX.buildingB, roughness: 0.9 });
    MAT.roof = std(0xffffff, { roughness: 0.9 });
    MAT.pole = std(0x5a6684, { metalness: 0.5, roughness: 0.5 });
    MAT.lampHead = std(0xfff2cc, {
      emissive: 0xffdf9e,
      emissiveIntensity: 1.4,
    });
    MAT.fence = new THREE.MeshStandardMaterial({
      map: TEX.fence,
      transparent: false,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
      roughness: 0.9,
    });
    MAT.trunk = std(0x7a5230, { roughness: 1 });
    MAT.leaf = std(0x5fc46a, { roughness: 0.9, flatShading: true });
    MAT.leaf2 = std(0x3fae7a, { roughness: 0.9, flatShading: true });
    MAT.stripes = std(0xffffff, { map: TEX.stripes, roughness: 0.7 });
    MAT.wood = std(0xffffff, { map: TEX.wood, roughness: 0.9 });
    MAT.cone = std(0xff7a2f, { roughness: 0.6 });
    MAT.coneBand = std(0xfff4dc, { roughness: 0.6 });
    MAT.dark = std(0x222a3e, { roughness: 0.7 });
    MAT.steel = std(0x9aa6bd, { metalness: 0.6, roughness: 0.4 });
    MAT.trainUnder = std(0x2a3248, { roughness: 0.8 });
    MAT.trainRoof = std(0xe8e2d4, { roughness: 0.7 });
    MAT.trainGlass = std(0x141d33, { metalness: 0.4, roughness: 0.2 });
    MAT.headlight = std(0xfff6d8, {
      emissive: 0xffedb0,
      emissiveIntensity: 2.2,
    });
    MAT.coinSide = std(0xffc233, {
      metalness: 0.85,
      roughness: 0.25,
      emissive: 0x6b4400,
      emissiveIntensity: 0.35,
    });
    MAT.coinFace = std(0xffffff, {
      map: TEX.coinFace,
      metalness: 0.7,
      roughness: 0.3,
      emissive: 0x5c3c00,
      emissiveIntensity: 0.3,
    });
    MAT.magnetRed = std(0xff4d5e, { metalness: 0.4, roughness: 0.4 });
    MAT.magnetTip = std(0xdfe8fa, { metalness: 0.8, roughness: 0.3 });
    MAT.skin = std(0xf2b98a, { roughness: 0.75 });
    MAT.hair = std(0x2f2a33, { roughness: 0.85 });
    MAT.shirt = std(0xfdfdf6, { roughness: 0.85 });
    MAT.vest = std(0x27407c, { roughness: 0.85 });
    MAT.shorts = std(0x27407c, { roughness: 0.85 });
    MAT.pack = std(0xff5a3c, { roughness: 0.8 });
    MAT.packPocket = std(0xffd166, { roughness: 0.8 });
    MAT.cap = std(0xff4d5e, { roughness: 0.8 });
    MAT.shoe = std(0x22d3ee, { roughness: 0.6 });
    MAT.sole = std(0xfdfdf6, { roughness: 0.7 });
    MAT.eyeW = std(0xffffff, { roughness: 0.4 });
    MAT.eyeB = std(0x1a1626, { roughness: 0.4 });
    MAT.mouth = std(0xb35a4a, { roughness: 0.7 });
    MAT.gold = std(0xffb703, { metalness: 0.6, roughness: 0.35 });
    MAT.boardDeck = std(0x28d7ff, {
      metalness: 0.3,
      roughness: 0.4,
      emissive: 0x0a4a60,
      emissiveIntensity: 0.5,
    });
    MAT.boardWheel = std(0xffb703, { roughness: 0.5 });
    MAT.cloud = std(0xffffff, {
      roughness: 1,
      emissive: 0xffffff,
      emissiveIntensity: 0.25,
    });
    MAT.sun = new THREE.MeshBasicMaterial({ color: 0xfff0c0, fog: false });
    GEO.box = new THREE.BoxGeometry(1, 1, 1);
    GEO.sphere = new THREE.SphereGeometry(0.5, 18, 14);
    GEO.ico = new THREE.IcosahedronGeometry(0.5, 0);
    GEO.cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 14);
    GEO.coneG = new THREE.CylinderGeometry(0.06, 0.5, 1, 12);
    GEO.plane = new THREE.PlaneGeometry(1, 1);
    GEO.coin = new THREE.CylinderGeometry(0.34, 0.34, 0.09, 20);
    GEO.part = new THREE.BoxGeometry(0.12, 0.12, 0.12);
  }
  function mesh(geo, mat, x, y, z, sx, sy, sz, parent) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    if (parent) parent.add(m);
    return m;
  }
  function glowSprite(color, scale, parent, x, y, z) {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: TEX.glow,
        color,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
        opacity: 0.85,
      }),
    );
    sp.scale.set(scale, scale, 1);
    sp.position.set(x, y, z);
    if (parent) parent.add(sp);
    return sp;
  }
  const cast = (m) => {
    m.castShadow = true;
    return m;
  };

  /* =====================================================================
     KHU VỰC 8 - NHÂN VẬT HỌC SINH (dựng từ nhiều mesh)
     ===================================================================== */
  const player = {
    root: null,
    body: null,
    head: null,
    armL: null,
    armR: null,
    legL: null,
    legR: null,
    shinL: null,
    shinR: null,
    eyeL: null,
    eyeR: null,
    pack: null,
    x: 0,
    targetLane: 1,
    y: 0,
    vy: 0,
    grounded: true,
    sliding: false,
    slideT: 0,
    slideQueued: false,
    jumpBuffer: 0,
    blinkT: 2.5,
    lean: 0,
    lastStepPhase: 0,
  };
  const skate = {
    available: true,
    active: false,
    t: 0,
    max: 1,
    mesh: null,
    scale: 0,
  };
  function buildArm(side, body) {
    const g = new THREE.Group();
    g.position.set(0.4 * side, 1.38, 0);
    body.add(g);
    cast(mesh(GEO.box, MAT.shirt, 0, -0.16, 0, 0.17, 0.34, 0.18, g));
    // Khớp khuỷu tay mới
    const fore = new THREE.Group();
    fore.position.y = -0.32;
    g.add(fore);
    cast(mesh(GEO.box, MAT.skin, 0, -0.13, 0, 0.14, 0.3, 0.15, fore));
    // Anchor bàn tay để gắn đạo cụ
    const hand = new THREE.Group();
    hand.position.y = -0.3;
    fore.add(hand);
    mesh(GEO.sphere, MAT.skin, 0, 0, 0, 0.16, 0.16, 0.16, hand);
    if (side < 0) {
      player.foreL = fore;
      player.handL = hand;
    } else {
      player.foreR = fore;
      player.handR = hand;
    }
    return g;
  }
  function buildLeg(side, body) {
    const g = new THREE.Group();
    g.position.set(0.17 * side, 0.8, 0);
    body.add(g);
    cast(mesh(GEO.box, MAT.shorts, 0, -0.16, 0, 0.22, 0.36, 0.24, g));
    const shin = new THREE.Group();
    shin.position.y = -0.34;
    g.add(shin);
    cast(mesh(GEO.box, MAT.skin, 0, -0.16, 0, 0.17, 0.32, 0.19, shin));
    cast(mesh(GEO.box, MAT.shoe, 0, -0.36, -0.05, 0.21, 0.15, 0.34, shin));
    mesh(GEO.box, MAT.sole, 0, -0.44, -0.05, 0.23, 0.07, 0.38, shin);
    mesh(GEO.box, MAT.sole, 0, -0.31, -0.14, 0.16, 0.04, 0.1, shin);
    return { g, shin };
  }
  function buildCharacter() {
    const root = new THREE.Group();
    player.root = root;
    scene.add(root);
    const body = new THREE.Group();
    body.position.y = 0;
    root.add(body);
    player.body = body;
    // Thân: áo sơ mi trắng + vest xanh
    cast(mesh(GEO.box, MAT.shirt, 0, 1.12, 0, 0.62, 0.72, 0.38, body));
    cast(mesh(GEO.box, MAT.vest, 0, 1.1, -0.16, 0.56, 0.6, 0.1, body));
    mesh(GEO.sphere, MAT.gold, -0.1, 1.18, -0.22, 0.05, 0.05, 0.05, body);
    mesh(GEO.sphere, MAT.gold, -0.1, 1.02, -0.22, 0.05, 0.05, 0.05, body);
    mesh(GEO.box, MAT.cap, 0, 1.42, -0.18, 0.14, 0.1, 0.06, body); // khăn quàng đỏ nhỏ
    // Đầu
    const head = new THREE.Group();
    head.position.y = 1.62;
    body.add(head);
    player.head = head;
    cast(mesh(GEO.sphere, MAT.skin, 0, 0.12, 0, 0.68, 0.64, 0.64, head));
    cast(mesh(GEO.sphere, MAT.hair, 0, 0.24, 0.05, 0.72, 0.56, 0.7, head));
    mesh(GEO.box, MAT.hair, 0, 0.3, -0.28, 0.5, 0.14, 0.12, head);
    cast(mesh(GEO.cyl, MAT.cap, 0, 0.38, 0.02, 0.62, 0.16, 0.62, head));
    mesh(GEO.box, MAT.cap, 0, 0.36, 0.4, 0.34, 0.05, 0.3, head); // lưỡi mũ ngược
    mesh(GEO.sphere, MAT.gold, 0, 0.47, 0.02, 0.08, 0.06, 0.08, head);
    player.eyeL = mesh(
      GEO.sphere,
      MAT.eyeW,
      -0.14,
      0.12,
      -0.29,
      0.13,
      0.15,
      0.08,
      head,
    );
    player.eyeR = mesh(
      GEO.sphere,
      MAT.eyeW,
      0.14,
      0.12,
      -0.29,
      0.13,
      0.15,
      0.08,
      head,
    );
    player.pupilL = mesh(
      GEO.sphere,
      MAT.eyeB,
      -0.14,
      0.12,
      -0.335,
      0.06,
      0.08,
      0.04,
      head,
    );
    player.pupilR = mesh(
      GEO.sphere,
      MAT.eyeB,
      0.14,
      0.12,
      -0.335,
      0.06,
      0.08,
      0.04,
      head,
    );
    mesh(GEO.box, MAT.hair, -0.14, 0.24, -0.31, 0.14, 0.035, 0.03, head);
    mesh(GEO.box, MAT.hair, 0.14, 0.24, -0.31, 0.14, 0.035, 0.03, head);
    player.mouth = mesh(
      GEO.box,
      MAT.mouth,
      0,
      -0.06,
      -0.31,
      0.14,
      0.045,
      0.03,
      head,
    );
    mesh(GEO.sphere, MAT.skin, -0.34, 0.1, 0, 0.1, 0.14, 0.12, head);
    mesh(GEO.sphere, MAT.skin, 0.34, 0.1, 0, 0.1, 0.14, 0.12, head);
    // Tay
    player.armL = buildArm(-1, body);
    player.armR = buildArm(1, body);
    // Chân
    const L = buildLeg(-1, body),
      R = buildLeg(1, body);
    player.legL = L.g;
    player.shinL = L.shin;
    player.legR = R.g;
    player.shinR = R.shin;
    // Ba lô
    const pack = new THREE.Group();
    pack.position.set(0, 1.14, 0.3);
    body.add(pack);
    player.pack = pack;
    cast(mesh(GEO.box, MAT.pack, 0, 0, 0, 0.5, 0.56, 0.24, pack));
    cast(mesh(GEO.box, MAT.packPocket, 0, -0.1, 0.14, 0.36, 0.3, 0.1, pack));
    mesh(GEO.box, MAT.vest, -0.18, 0.24, -0.22, 0.08, 0.5, 0.05, pack);
    mesh(GEO.box, MAT.vest, 0.18, 0.24, -0.22, 0.08, 0.5, 0.05, pack);
    mesh(GEO.sphere, MAT.gold, 0.2, -0.32, 0.12, 0.09, 0.09, 0.09, pack); // móc khóa
    // Bóng đổ tròn dưới chân
    const blob = new THREE.Mesh(
      GEO.plane,
      new THREE.MeshBasicMaterial({
        map: TEX.glow,
        color: 0x000000,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
      }),
    );
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.02;
    blob.scale.set(1.4, 1.4, 1);
    root.add(blob);
    player.blob = blob;
    // Ván trượt
    const board = new THREE.Group();
    board.position.y = 0.1;
    board.visible = false;
    root.add(board);
    skate.mesh = board;
    cast(mesh(GEO.box, MAT.boardDeck, 0, 0, 0, 0.5, 0.07, 1.5, board));
    mesh(
      GEO.cyl,
      MAT.boardDeck,
      0,
      0,
      -0.75,
      0.5,
      0.07,
      0.5,
      board,
    ).rotation.x = Math.PI / 2;
    mesh(GEO.cyl, MAT.boardDeck, 0, 0, 0.75, 0.5, 0.07, 0.5, board).rotation.x =
      Math.PI / 2;
    [
      [-0.2, -0.5],
      [0.2, -0.5],
      [-0.2, 0.5],
      [0.2, 0.5],
    ].forEach((p) => {
      const w = mesh(
        GEO.cyl,
        MAT.boardWheel,
        p[0],
        -0.08,
        p[1],
        0.14,
        0.1,
        0.14,
        board,
      );
      w.rotation.z = Math.PI / 2;
    });
    glowSprite(0x28d7ff, 1.6, board, 0, -0.05, 0);
    buildMenuProps();
    root.position.set(0, 0, 0);
  }
  /* Pose mục tiêu theo trạng thái, nội suy mượt */
  const pose = {
    bodyY: 0,
    bodyRX: 0,
    bodyRZ: 0,
    headRX: 0,
    headRY: 0,
    armLX: 0,
    armRX: 0,
    armLZ: 0.08,
    armRZ: -0.08,
    legLX: 0,
    legRX: 0,
    legLZ: 0,
    legRZ: 0,
    shinLX: 0,
    shinRX: 0,
    rootRX: 0,
  };
  const poseCur = Object.assign({}, pose);
  function updateCharacter(dt, t) {
    if (dt <= 0) return;
    const p = pose,
      st = G.state;
    const crashed = G.crashT >= 0;
    // mặc định
    p.bodyY = 0;
    p.bodyRX = 0;
    p.bodyRZ = player.lean;
    p.headRX = 0;
    p.headRY = 0;
    p.armLZ = 0.08;
    p.armRZ = -0.08;
    p.legLZ = 0;
    p.legRZ = 0;
    p.rootRX = 0;
    p.foreLX = 0;
    p.foreRX = 0;
    if (crashed) {
      const k = clamp(G.crashT / 0.5, 0, 1);
      p.rootRX = -1.5 * k;
      p.bodyY = 0.3 * Math.sin(k * Math.PI);
      p.armLX = -2.7;
      p.armRX = -2.4;
      p.legLX = 0.5;
      p.legRX = 0.3;
      p.shinLX = 0.4;
      p.shinRX = 0.4;
      p.headRX = -0.4;
    } else if (
      st === GS.MENU ||
      st === GS.SHOP ||
      st === GS.LOADING ||
      st === GS.INTRO
    ) {
      Object.assign(p, cine.pose);
    } else if (player.sliding) {
      p.bodyY = -0.62;
      p.bodyRX = -1.0;
      p.headRX = 0.55;
      p.legLX = -1.25;
      p.legRX = -1.1;
      p.shinLX = 0.3;
      p.shinRX = 0.3;
      p.armLX = 0.75;
      p.armRX = 0.75;
    } else if (!player.grounded) {
      p.bodyRX = 0.06;
      p.legLX = -1.05;
      p.legRX = -0.4;
      p.shinLX = 1.35;
      p.shinRX = 1.1;
      p.armLX = -2.2;
      p.armRX = -2.2;
      p.headRX = -0.08;
    } else if (skate.active) {
      const wob = Math.sin(t * 3.2) * 0.08;
      p.bodyY = 0.14;
      p.bodyRX = 0.1;
      p.bodyRZ = player.lean + wob * 0.4;
      p.legLZ = 0.3;
      p.legRZ = -0.3;
      p.legLX = -0.22;
      p.legRX = 0.05;
      p.shinLX = 0.4;
      p.shinRX = 0.3;
      p.armLZ = 1.15 + wob;
      p.armRZ = -1.15 + wob;
      p.armLX = -0.15;
      p.armRX = -0.15;
      p.headRY = Math.sin(t * 1.1) * 0.12;
    } else {
      const ph = G.runPhase;
      p.bodyY = Math.abs(Math.cos(ph)) * 0.09;
      p.bodyRX = 0.14;
      p.legLX = Math.sin(ph) * 0.95;
      p.legRX = -Math.sin(ph) * 0.95;
      p.shinLX = Math.max(0, Math.sin(ph - 0.6)) * 1.15;
      p.shinRX = Math.max(0, -Math.sin(ph - 0.6)) * 1.15;
      p.armLX = -Math.sin(ph) * 0.85;
      p.armRX = Math.sin(ph) * 0.85;
      p.headRX = -0.06;
    }
    const rate = crashed
      ? 9
      : st === GS.MENU || st === GS.SHOP || st === GS.LOADING || st === GS.INTRO
        ? cine.rate
        : 14;
    for (const k in p) poseCur[k] = damp(poseCur[k], p[k], rate, dt);
    player.body.position.y = poseCur.bodyY;
    player.body.rotation.x = poseCur.bodyRX;
    player.body.rotation.z = poseCur.bodyRZ;
    player.head.rotation.x = poseCur.headRX;
    player.head.rotation.y = poseCur.headRY;
    player.armL.rotation.x = poseCur.armLX;
    player.armR.rotation.x = poseCur.armRX;
    player.armL.rotation.z = poseCur.armLZ;
    player.armR.rotation.z = poseCur.armRZ;
    player.legL.rotation.x = poseCur.legLX;
    player.legR.rotation.x = poseCur.legRX;
    player.legL.rotation.z = poseCur.legLZ;
    player.legR.rotation.z = poseCur.legRZ;
    player.shinL.rotation.x = poseCur.shinLX;
    player.shinR.rotation.x = poseCur.shinRX;
    player.foreL.rotation.x = poseCur.foreLX;
    player.foreR.rotation.x = poseCur.foreRX;
    player.root.rotation.x = poseCur.rootRX;
    if (
      st === GS.MENU ||
      st === GS.SHOP ||
      st === GS.LOADING ||
      st === GS.INTRO
    ) {
      player.root.rotation.y = damp(
        player.root.rotation.y,
        cine.ry,
        cine.rate,
        dt,
      );
      player.root.position.z = cine.rz;
    }
    player.root.position.x = player.x;
    player.root.position.y = player.y;
    player.blob.position.y = 0.02 - player.y;
    const bs = clamp(1.4 - player.y * 0.22, 0.5, 1.4);
    player.blob.scale.set(bs, bs, 1);
    player.blob.material.opacity = 0.35 * clamp(1 - player.y * 0.18, 0.2, 1);
    // Chớp mắt
    player.blinkT -= dt;
    if (player.blinkT < -0.12) player.blinkT = rand(2, 4.5);
    const blink = player.blinkT < 0 ? 0.12 : 1;
    const wide = cine.eyeWide;
    player.eyeL.scale.y = 0.15 * blink * wide;
    player.eyeR.scale.y = 0.15 * blink * wide;
    player.eyeL.scale.x = player.eyeR.scale.x = 0.13 * (1 + (wide - 1) * 0.5);
    if (player.pupilL) {
      const ps = 1 + (wide - 1) * 0.35;
      player.pupilL.scale.set(0.06 * ps, 0.08 * ps * blink, 0.04);
      player.pupilR.scale.set(0.06 * ps, 0.08 * ps * blink, 0.04);
    }
    if (player.mouth) {
      player.mouth.scale.y = 0.045 * (1 + cine.mouth * 1.8);
      player.mouth.scale.x = 0.14 * (1 + cine.mouth * 0.25);
      player.mouth.position.y = -0.06 - cine.mouth * 0.035;
    }
    // Nhấp nháy khi bất tử sau vỡ ván
    player.root.visible = G.invuln > 0 ? Math.floor(t * 14) % 2 === 0 : true;
    // Ván trượt scale pop
    skate.scale = damp(skate.scale, skate.active ? 1 : 0, 10, dt);
    skate.mesh.visible = skate.scale > 0.03;
    skate.mesh.scale.set(skate.scale, skate.scale, skate.scale);
  }

  /* =====================================================================
KHU VỰC 8B - MENU CINEMATIC (GRAFFITI + NEM CHUA) & CHÓ ROTTWEILER
===================================================================== */
  const MT_X = -2.35,
    MT_Z = -0.5,
    SPOT_X = -0.45,
    SPOT_Z = -0.4;
  const DOG_X = -0.15,
    DOG_Z = 1.8;
  const cine = {
    ry: Math.PI / 2,
    rz: SPOT_Z,
    rate: 10,
    mouth: 0,
    eyeWide: 1,
    pose: {},
  };
  const CINE_POSE0 = {
    bodyY: 0,
    bodyRX: 0,
    bodyRZ: 0,
    headRX: 0,
    headRY: 0,
    armLX: 0,
    armRX: 0,
    armLZ: 0.08,
    armRZ: -0.08,
    legLX: 0,
    legRX: 0,
    legLZ: 0,
    legRZ: 0,
    shinLX: 0,
    shinRX: 0,
    rootRX: 0,
    foreLX: 0,
    foreRX: 0,
  };
  Object.assign(cine.pose, CINE_POSE0);
  pose.foreLX = 0;
  pose.foreRX = 0;
  poseCur.foreLX = 0;
  poseCur.foreRX = 0;

  let menuTrain = null,
    grafTex = null,
    grafCtx = null;
  let grafArt = null,
    grafBrush = null,
    grafMask = null;
  let _wv = null,
    _wq = null;
  const can = { group: null, tip: null };
  const nem = {
    group: null,
    pieces: [],
    state: "held",
    vy: 0,
    vx: 0,
    vz: 0,
    spin: 0,
    bounces: 0,
  };
  const menuAct = {
    phase: "spray",
    t: 0,
    sp: 0,
    bites: 3,
    biteDone: false,
    lastCx: 0,
    lastCy: 0,
    hasLast: false,
  };
  const intro = {
    t: 0,
    fast: false,
    startled: false,
    b1: false,
    b2: false,
    began: false,
    dust: 0,
  };
  const dog = {
    root: null,
    body: null,
    head: null,
    jaw: null,
    tongue: null,
    earL: null,
    earR: null,
    tail: null,
    legFL: null,
    legFR: null,
    legRL: null,
    legRR: null,
    shinFL: null,
    shinFR: null,
    shinRL: null,
    shinRR: null,
    mode: "hidden",
    phase: 0,
    barkT: 0,
    barkCd: 0,
    lastStep: 0,
  };
  let lastSpraySfx = 0,
    lastChewSfx = 0,
    lastDogStepSfx = 0;

  /* ---- Âm thanh mới (tận dụng tone/noiz có sẵn, tôn trọng mute) ---- */
  Object.assign(sfx, {
    spray() {
      const n = performance.now();
      if (n - lastSpraySfx < 95) return;
      lastSpraySfx = n;
      noiz({ ft: "bandpass", ff: 5200, d: 0.1, v: 0.05 });
    },
    bite() {
      tone({ type: "triangle", f: 340, f2: 180, d: 0.09, v: 0.14 });
      noiz({ ff: 1400, d: 0.07, v: 0.1 });
    },
    chew() {
      const n = performance.now();
      if (n - lastChewSfx < 180) return;
      lastChewSfx = n;
      noiz({ ff: 700, d: 0.06, v: 0.05 });
    },
    bark() {
      tone({ type: "sawtooth", f: 420, f2: 150, d: 0.13, v: 0.26 });
      tone({ type: "square", f: 210, f2: 90, d: 0.16, v: 0.16, at: 0.02 });
      noiz({ ft: "bandpass", ff: 900, d: 0.12, v: 0.2 });
    },
    scrape() {
      noiz({ ff: 320, d: 0.28, v: 0.1 });
    },
    gasp() {
      tone({ type: "sine", f: 480, f2: 920, d: 0.16, v: 0.15 });
      noiz({ ft: "highpass", ff: 2000, d: 0.12, v: 0.06, at: 0.02 });
    },
    nemDrop() {
      tone({ type: "triangle", f: 240, f2: 90, d: 0.12, v: 0.12 });
      noiz({ ff: 600, d: 0.08, v: 0.1, at: 0.02 });
    },
    dogStep() {
      const n = performance.now();
      if (n - lastDogStepSfx < 150) return;
      lastDogStepSfx = n;
      noiz({ ff: 240, d: 0.05, v: 0.05 });
    },
  });

  /* ---- Đạo cụ: bình xịt sơn (tay phải) + xiên nem chua (tay trái) ---- */
  function buildMenuProps() {
    _wv = new THREE.Vector3();
    _wq = new THREE.Quaternion();
    MAT.canBody = std(0x28d7ff, { metalness: 0.5, roughness: 0.35 });
    MAT.nem = std(0xe8798a, { roughness: 0.55 });
    MAT.nemLeaf = std(0x5fc46a, { roughness: 0.8 });
    const cg = new THREE.Group();
    cg.rotation.x = -Math.PI / 2;
    cg.position.set(0, -0.02, -0.06);
    player.handR.add(cg);
    mesh(GEO.cyl, MAT.canBody, 0, 0.02, 0, 0.15, 0.3, 0.15, cg);
    mesh(GEO.cyl, MAT.sole, 0, 0.02, 0, 0.155, 0.1, 0.155, cg);
    mesh(GEO.cyl, MAT.dark, 0, 0.19, 0, 0.1, 0.06, 0.1, cg);
    mesh(GEO.box, MAT.cap, 0, 0.235, -0.02, 0.05, 0.05, 0.06, cg);
    can.tip = new THREE.Object3D();
    can.tip.position.set(0, 0.27, -0.03);
    cg.add(can.tip);
    can.group = cg;
    const ng = new THREE.Group();
    ng.position.set(0, -0.02, -0.05);
    ng.rotation.x = -0.5;
    player.handL.add(ng);
    mesh(GEO.cyl, MAT.trunk, 0, 0.16, 0, 0.03, 0.52, 0.03, ng);
    nem.pieces = [];
    for (let i = 0; i < 3; i++) {
      const p = mesh(
        GEO.box,
        MAT.nem,
        0,
        0.1 + i * 0.14,
        0,
        0.15,
        0.12,
        0.15,
        ng,
      );
      p.rotation.y = i * 0.5;
      nem.pieces.push(p);
      if (i < 2)
        mesh(
          GEO.box,
          MAT.nemLeaf,
          0.02,
          0.17 + i * 0.14,
          0,
          0.1,
          0.03,
          0.12,
          ng,
        );
    }
    mesh(GEO.box, MAT.cap, 0.05, 0.44, 0, 0.05, 0.09, 0.05, ng).rotation.z =
      0.4;
    nem.group = ng;
    nem.state = "held";
  }

  /* ---- Toa tàu menu + hệ thống graffiti CanvasTexture ---- */
  function buildMenuTrain() {
    menuTrain = buildTrainMesh(0);
    menuTrain.position.set(MT_X, 0, MT_Z);
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    grafCtx = c.getContext("2d");
    grafCtx.drawImage(TEX.trainTeal.image, 0, 0);
    grafTex = new THREE.CanvasTexture(c);
    grafTex.encoding = THREE.sRGBEncoding;
    grafTex.anisotropy = 4;
    const bodyMesh = menuTrain.children.find((m) => Array.isArray(m.material));
    const mats = bodyMesh.material.slice();
    mats[0] = std(0xffffff, { map: grafTex, roughness: 0.55, metalness: 0.15 });
    bodyMesh.material = mats;
    // Tranh graffiti offscreen (được "phun" dần lên thân tàu)
    grafArt = document.createElement("canvas");
    grafArt.width = 512;
    grafArt.height = 256;
    const a = grafArt.getContext("2d");
    a.save();
    a.translate(251, 178);
    a.rotate(-0.09);
    for (let i = 0; i < 26; i++) {
      a.fillStyle = pick([
        "rgba(255,79,160,.5)",
        "rgba(40,215,255,.5)",
        "rgba(255,183,3,.5)",
      ]);
      a.beginPath();
      a.arc(rand(-70, 70), rand(-48, 48), rand(1.5, 4), 0, 7);
      a.fill();
    }
    a.font = "800 44px 'Baloo 2', sans-serif";
    a.textAlign = "center";
    a.textBaseline = "middle";
    a.lineJoin = "round";
    a.lineWidth = 9;
    a.strokeStyle = "#1a1030";
    a.strokeText("NEM!", 0, -8);
    const gr = a.createLinearGradient(0, -30, 0, 14);
    gr.addColorStop(0, "#ff8cc4");
    gr.addColorStop(0.55, "#ff4fa0");
    gr.addColorStop(1, "#ffb703");
    a.fillStyle = gr;
    a.fillText("NEM!", 0, -8);
    a.fillStyle = "#ff4fa0";
    for (const dx of [-34, -8, 18, 40]) {
      const len = rand(8, 22);
      a.fillRect(dx, 8, 4, len);
      a.beginPath();
      a.arc(dx + 2, 8 + len, 2.4, 0, 7);
      a.fill();
    }
    a.save();
    a.translate(56, -34);
    a.fillStyle = "#ffb703";
    a.strokeStyle = "#1a1030";
    a.lineWidth = 4;
    a.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 6 : 14,
        ang = (i / 10) * Math.PI * 2 - Math.PI / 2;
      a[i ? "lineTo" : "moveTo"](Math.cos(ang) * r, Math.sin(ang) * r);
    }
    a.closePath();
    a.fill();
    a.stroke();
    a.restore();
    a.save();
    a.translate(-56, 20);
    a.fillStyle = "#28d7ff";
    a.strokeStyle = "#1a1030";
    a.lineWidth = 4;
    a.beginPath();
    a.arc(0, 0, 14, 0, 7);
    a.fill();
    a.stroke();
    a.fillStyle = "#1a1030";
    a.beginPath();
    a.arc(-5, -4, 2.2, 0, 7);
    a.arc(5, -4, 2.2, 0, 7);
    a.fill();
    a.lineWidth = 2.6;
    a.beginPath();
    a.arc(0, 2, 7, 0.25, Math.PI - 0.25);
    a.stroke();
    a.restore();
    a.font = "700 14px 'Be Vietnam Pro', sans-serif";
    a.fillStyle = "#fff4dc";
    a.strokeStyle = "#1a1030";
    a.lineWidth = 4;
    a.strokeText("PHÁ TÀU ♥", 0, 36);
    a.fillText("PHÁ TÀU ♥", 0, 36);
    a.restore();
    // Cọ phun tròn
    grafBrush = document.createElement("canvas");
    grafBrush.width = 64;
    grafBrush.height = 64;
    grafMask = document.createElement("canvas");
    grafMask.width = 64;
    grafMask.height = 64;
    const m = grafMask.getContext("2d");
    const rg = m.createRadialGradient(32, 32, 4, 32, 32, 30);
    rg.addColorStop(0, "rgba(255,255,255,1)");
    rg.addColorStop(0.7, "rgba(255,255,255,.85)");
    rg.addColorStop(1, "rgba(255,255,255,0)");
    m.fillStyle = rg;
    m.fillRect(0, 0, 64, 64);
    scene.add(menuTrain);
  }
  function stampGraffiti(cx, cy) {
    const b = grafBrush.getContext("2d");
    b.globalCompositeOperation = "source-over";
    b.clearRect(0, 0, 64, 64);
    b.drawImage(grafArt, cx - 32, cy - 32, 64, 64, 0, 0, 64, 64);
    b.globalCompositeOperation = "destination-in";
    b.drawImage(grafMask, 0, 0);
    b.globalCompositeOperation = "source-over";
    grafCtx.drawImage(grafBrush, cx - 32, cy - 32);
    grafTex.needsUpdate = true;
  }
  function sprayFromNozzle() {
    can.tip.getWorldPosition(_wv);
    const faceX = MT_X + 1.15;
    if (Math.abs(_wv.x - faceX) > 0.45) {
      menuAct.hasLast = false;
      return;
    }
    const u = (6 - (_wv.z - MT_Z)) / 12,
      v = (_wv.y - 0.65) / 2.2;
    if (u < 0.02 || u > 0.98 || v < 0.02 || v > 0.98) {
      menuAct.hasLast = false;
      return;
    }
    const cx = u * 512,
      cy = (1 - v) * 256;
    if (menuAct.hasLast) {
      const dx = cx - menuAct.lastCx,
        dy = cy - menuAct.lastCy;
      const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 9));
      for (let i = 1; i <= n; i++)
        stampGraffiti(
          menuAct.lastCx + (dx * i) / n,
          menuAct.lastCy + (dy * i) / n,
        );
    } else stampGraffiti(cx, cy);
    menuAct.lastCx = cx;
    menuAct.lastCy = cy;
    menuAct.hasLast = true;
  }

  /* ---- Xiên nem: rơi vật lý + gắn lại tay ---- */
  function dropNem() {
    if (nem.state !== "held") return;
    player.handL.getWorldPosition(_wv);
    player.handL.getWorldQuaternion(_wq);
    player.handL.remove(nem.group);
    scene.add(nem.group);
    nem.group.position.copy(_wv);
    nem.group.quaternion.copy(_wq);
    nem.vy = 2.4;
    nem.vx = rand(0.6, 1.6);
    nem.vz = rand(0.4, 1.4);
    nem.spin = rand(5, 10);
    nem.bounces = 0;
    nem.state = "falling";
  }
  function updateNemPhysics(dt) {
    if (nem.state !== "falling") return;
    const g = nem.group;
    nem.vy -= 22 * dt;
    g.position.x += nem.vx * dt;
    g.position.y += nem.vy * dt;
    g.position.z += nem.vz * dt;
    g.rotation.x += nem.spin * dt;
    g.rotation.z += nem.spin * 0.6 * dt;
    if (g.position.y <= 0.08) {
      g.position.y = 0.08;
      nem.bounces++;
      if (nem.bounces === 1) sfx.nemDrop();
      if (Math.abs(nem.vy) < 1.4 || nem.bounces > 2) {
        nem.state = "ground";
        g.rotation.set(Math.PI / 2, rand(0, 3), 0);
        burst(g.position.x, 0.1, g.position.z, [0x9fb0e0], 3, 1.2);
      } else {
        nem.vy *= -0.38;
        nem.vx *= 0.6;
        nem.vz *= 0.6;
        nem.spin *= 0.5;
      }
    }
  }
  function resetNemToHand() {
    if (!nem.group) return;
    if (nem.group.parent) nem.group.parent.remove(nem.group);
    player.handL.add(nem.group);
    nem.group.position.set(0, -0.02, -0.05);
    nem.group.rotation.set(-0.5, 0, 0);
    nem.group.scale.set(1, 1, 1);
    nem.group.visible = true;
    nem.state = "held";
  }

  /* ---- Chó Rottweiler cartoon (dựng 1 lần, tái sử dụng) ---- */
  function buildDog() {
    MAT.dogFur = std(0x1b1b22, { roughness: 0.9 });
    MAT.dogTan = std(0xb06a32, { roughness: 0.85 });
    MAT.dogNose = std(0x0b0b10, { roughness: 0.35 });
    MAT.dogTongue = std(0xff7a8a, { roughness: 0.6 });
    const root = new THREE.Group();
    dog.root = root;
    const body = new THREE.Group();
    body.position.y = 0.52;
    root.add(body);
    dog.body = body;
    cast(mesh(GEO.sphere, MAT.dogFur, 0, 0, -0.18, 0.52, 0.46, 0.62, body));
    cast(mesh(GEO.sphere, MAT.dogFur, 0, -0.02, 0.26, 0.46, 0.42, 0.56, body));
    mesh(GEO.box, MAT.dogFur, 0, -0.02, 0.04, 0.44, 0.38, 0.6, body);
    mesh(GEO.sphere, MAT.dogTan, 0, -0.14, -0.4, 0.3, 0.24, 0.18, body);
    const head = new THREE.Group();
    head.position.set(0, 0.28, -0.52);
    body.add(head);
    dog.head = head;
    cast(mesh(GEO.sphere, MAT.dogFur, 0, 0.06, 0, 0.44, 0.4, 0.42, head));
    mesh(GEO.sphere, MAT.dogTan, 0, -0.05, -0.24, 0.28, 0.2, 0.26, head);
    mesh(GEO.sphere, MAT.dogNose, 0, 0, -0.4, 0.11, 0.09, 0.09, head);
    mesh(GEO.sphere, MAT.eyeB, -0.13, 0.1, -0.32, 0.08, 0.09, 0.06, head);
    mesh(GEO.sphere, MAT.eyeB, 0.13, 0.1, -0.32, 0.08, 0.09, 0.06, head);
    mesh(GEO.sphere, MAT.sole, -0.115, 0.13, -0.36, 0.025, 0.03, 0.02, head);
    mesh(GEO.sphere, MAT.sole, 0.145, 0.13, -0.36, 0.025, 0.03, 0.02, head);
    mesh(GEO.sphere, MAT.dogTan, -0.13, 0.22, -0.3, 0.09, 0.05, 0.05, head);
    mesh(GEO.sphere, MAT.dogTan, 0.13, 0.22, -0.3, 0.09, 0.05, 0.05, head);
    dog.earL = new THREE.Group();
    dog.earL.position.set(-0.19, 0.22, 0.02);
    head.add(dog.earL);
    dog.earR = new THREE.Group();
    dog.earR.position.set(0.19, 0.22, 0.02);
    head.add(dog.earR);
    cast(
      mesh(GEO.box, MAT.dogFur, 0, -0.09, 0, 0.12, 0.2, 0.07, dog.earL),
    ).rotation.z = 0.18;
    cast(
      mesh(GEO.box, MAT.dogFur, 0, -0.09, 0, 0.12, 0.2, 0.07, dog.earR),
    ).rotation.z = -0.18;
    const jaw = new THREE.Group();
    jaw.position.set(0, -0.1, -0.16);
    head.add(jaw);
    dog.jaw = jaw;
    mesh(GEO.box, MAT.dogTan, 0, -0.03, -0.12, 0.2, 0.08, 0.26, jaw);
    mesh(GEO.box, MAT.sole, -0.07, 0.02, -0.22, 0.03, 0.04, 0.03, jaw);
    mesh(GEO.box, MAT.sole, 0.07, 0.02, -0.22, 0.03, 0.04, 0.03, jaw);
    dog.tongue = mesh(GEO.box, MAT.dogTongue, 0, 0, -0.2, 0.11, 0.03, 0.2, jaw);
    mesh(GEO.cyl, MAT.cap, 0, 0.14, -0.4, 0.4, 0.08, 0.4, body);
    mesh(GEO.sphere, MAT.gold, 0, 0.06, -0.6, 0.07, 0.07, 0.05, body);
    const mkLeg = (x, z, front) => {
      const g = new THREE.Group();
      g.position.set(x, front ? 0.5 : 0.48, z);
      root.add(g);
      if (front)
        cast(mesh(GEO.box, MAT.dogFur, 0, -0.13, 0, 0.14, 0.28, 0.16, g));
      else
        cast(mesh(GEO.sphere, MAT.dogFur, 0, -0.06, 0.02, 0.22, 0.3, 0.26, g));
      const shin = new THREE.Group();
      shin.position.y = front ? -0.26 : -0.22;
      g.add(shin);
      cast(mesh(GEO.box, MAT.dogTan, 0, -0.1, 0, 0.12, 0.22, 0.13, shin));
      mesh(GEO.sphere, MAT.dogTan, 0, -0.22, -0.03, 0.15, 0.09, 0.2, shin);
      return { g, shin };
    };
    const FL = mkLeg(-0.17, -0.34, true),
      FR = mkLeg(0.17, -0.34, true);
    const RL = mkLeg(-0.18, 0.36, false),
      RR = mkLeg(0.18, 0.36, false);
    dog.legFL = FL.g;
    dog.shinFL = FL.shin;
    dog.legFR = FR.g;
    dog.shinFR = FR.shin;
    dog.legRL = RL.g;
    dog.shinRL = RL.shin;
    dog.legRR = RR.g;
    dog.shinRR = RR.shin;
    const tail = new THREE.Group();
    tail.position.set(0, 0.1, 0.52);
    body.add(tail);
    dog.tail = tail;
    cast(
      mesh(GEO.cyl, MAT.dogFur, 0, 0.12, 0.06, 0.09, 0.34, 0.09, tail),
    ).rotation.x = 0.5;
    mesh(GEO.sphere, MAT.dogTan, 0, 0.26, 0.14, 0.1, 0.1, 0.1, tail);
    const blob = new THREE.Mesh(
      GEO.plane,
      new THREE.MeshBasicMaterial({
        map: TEX.glow,
        color: 0x000000,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
      }),
    );
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.02;
    blob.scale.set(1.5, 1.1, 1);
    root.add(blob);
    root.visible = false;
    scene.add(root);
  }
  function dogHide() {
    dog.mode = "hidden";
    dog.barkT = 0;
    dog.barkCd = 0;
    if (dog.root) dog.root.visible = false;
  }
  function dogStartApproach() {
    if (!dog.root || !dog.root.visible) return;
    dog.mode = "approach";
    dog.barkCd = 0.5;
  }

  /* ---- Cập nhật chó: crawl / alert / bark / chase / approach / menace ---- */
  function updateDog(dt, t) {
    if (!dog.root || !dog.root.visible || dt <= 0 || dog.mode === "hidden")
      return;
    const d = dog;
    const running =
      d.mode === "chase" ||
      (d.mode === "approach" && Math.abs(d.root.position.z - 1.5) > 0.2);
    const crawling = d.mode === "crawl";
    if (running) d.phase += dt * (7 + G.speed * 0.55);
    else if (crawling) d.phase += dt * 5;
    const ph = d.phase;
    let bodyY = 0.52,
      bodyRX = 0;
    if (crawling) {
      bodyY = 0.3;
      bodyRX = 0.04;
    } else if (d.mode === "ready") {
      bodyY = 0.46;
      bodyRX = -0.08;
    } else if (running) {
      bodyY = 0.52 + Math.sin(ph * 2) * 0.035;
      bodyRX = Math.sin(ph) * 0.09;
    } else bodyY = 0.52 + Math.sin(t * 2) * 0.012;
    d.body.position.y = bodyY;
    d.body.rotation.x = bodyRX;
    let fl = 0,
      fr = 0,
      rl = 0,
      rr = 0,
      sfl = 0,
      sfr = 0,
      srl = 0,
      srr = 0;
    if (running) {
      fl = Math.sin(ph) * 0.95;
      fr = Math.sin(ph + 0.6) * 0.95;
      rl = Math.sin(ph + Math.PI) * 0.95;
      rr = Math.sin(ph + Math.PI + 0.6) * 0.95;
      sfl = Math.max(0, Math.sin(ph - 0.7)) * 1.1;
      sfr = Math.max(0, Math.sin(ph - 0.1)) * 1.1;
      srl = Math.max(0, Math.sin(ph + Math.PI - 0.7)) * 1.1;
      srr = Math.max(0, Math.sin(ph + Math.PI - 0.1)) * 1.1;
      if (
        Math.floor(d.lastStep / Math.PI) !== Math.floor(ph / Math.PI) &&
        d.mode === "chase"
      ) {
        sfx.dogStep();
        if (Math.random() < 0.4)
          emit(
            d.root.position.x + rand(-0.2, 0.2),
            0.06,
            d.root.position.z + 0.4,
            rand(-0.4, 0.4),
            rand(0.5, 1.2),
            rand(1, 2),
            0.3,
            0.6,
            0x9fb0e0,
          );
      }
      d.lastStep = ph;
    } else if (crawling) {
      fl = Math.sin(ph) * 0.5;
      fr = Math.sin(ph + Math.PI) * 0.5;
      rl = Math.sin(ph + Math.PI) * 0.4;
      rr = Math.sin(ph) * 0.4;
      sfl = 0.6;
      sfr = 0.6;
      srl = 0.5;
      srr = 0.5;
    } else if (d.mode === "ready") {
      fl = -0.25;
      fr = -0.25;
      rl = 0.3;
      rr = 0.3;
      sfl = 0.4;
      sfr = 0.4;
      srl = -0.5;
      srr = -0.5;
    }
    d.legFL.rotation.x = fl;
    d.legFR.rotation.x = fr;
    d.legRL.rotation.x = rl;
    d.legRR.rotation.x = rr;
    d.shinFL.rotation.x = sfl;
    d.shinFR.rotation.x = sfr;
    d.shinRL.rotation.x = srl;
    d.shinRR.rotation.x = srr;
    let headRX = crawling
      ? 0.12
      : running
        ? Math.sin(ph * 2 + 1) * 0.06
        : Math.sin(t * 1.3) * 0.05;
    const headRY = d.mode === "menace" ? Math.sin(t * 0.9) * 0.18 : 0;
    let open = 0;
    if (d.barkT > 0) {
      d.barkT -= dt;
      open = Math.sin(clamp(d.barkT / 0.42, 0, 1) * Math.PI);
      headRX += 0.32 * open;
      d.body.rotation.x -= 0.06 * open;
    } else if (running || d.mode === "menace") {
      open = 0.22 + Math.sin(t * 8) * 0.08;
    }
    d.head.rotation.x = headRX;
    d.head.rotation.y = headRY;
    d.jaw.rotation.x = -0.55 * open;
    d.tongue.visible = open > 0.1;
    d.tongue.scale.z = 0.2 * (1 + open * 0.6);
    const flop = running
      ? Math.sin(ph * 2 + 1.2) * 0.3
      : Math.sin(t * 2.2) * 0.06;
    d.earL.rotation.x = 0.1 + flop;
    d.earR.rotation.x = 0.1 + flop * 0.9;
    d.tail.rotation.y = running
      ? Math.sin(t * 10) * 0.4
      : d.mode === "menace"
        ? Math.sin(t * 7) * 0.5
        : Math.sin(t * 3) * 0.2;
    d.tail.rotation.x = crawling ? 0.5 : running ? -0.2 : 0;
    if (d.mode === "chase") {
      const zT = clamp(S.settings.camDist - 4.1, 2.2, 4.0);
      d.root.position.x = damp(d.root.position.x, player.x, 3.2, dt);
      d.root.position.z = damp(d.root.position.z, zT, 2.5, dt);
      d.root.rotation.y = damp(
        d.root.rotation.y,
        clamp((player.x - d.root.position.x) * -0.25, -0.35, 0.35),
        6,
        dt,
      );
    } else if (d.mode === "approach") {
      d.root.position.x = damp(d.root.position.x, player.x + 0.6, 2.6, dt);
      d.root.position.z = damp(d.root.position.z, 1.5, 2.2, dt);
      d.root.rotation.y = damp(d.root.rotation.y, 0.35, 4, dt);
      if (Math.abs(d.root.position.z - 1.5) < 0.2) {
        d.mode = "menace";
        d.barkCd = 0.35;
      }
    } else if (d.mode === "menace") {
      d.barkCd -= dt;
      if (d.barkCd <= 0) {
        d.barkCd = rand(1.5, 2.2);
        d.barkT = 0.42;
        sfx.bark();
        popup("GÂU!", d.root.position.x, 1.35, d.root.position.z, false);
        G.trauma = Math.max(G.trauma, 0.12);
      }
    }
    d.root.position.y = 0;
  }

  /* ---- Cảnh menu: vẽ graffiti → ngắm nghía → ăn nem ---- */
  function setupMenuScene() {
    if (!menuTrain) return;
    menuTrain.visible = true;
    if (can.group) can.group.visible = true;
    resetNemToHand();
    menuAct.phase = "spray";
    menuAct.t = 0;
    menuAct.hasLast = false;
    player.x = SPOT_X;
    player.targetLane = 1;
    player.root.rotation.y = Math.PI / 2;
    player.root.position.z = SPOT_Z;
    cine.ry = Math.PI / 2;
    cine.rz = SPOT_Z;
    cine.mouth = 0;
    cine.eyeWide = 1;
    dogHide();
  }
  function updateMenuScene(dt, t) {
    if (!menuTrain || !player.root) return;
    const P = cine.pose;
    Object.assign(P, CINE_POSE0);
    const A = menuAct;
    A.t += dt;
    let tx = SPOT_X,
      rz = SPOT_Z;
    cine.rate = 10;
    cine.eyeWide = 1;
    cine.mouth = 0;
    if (A.phase === "spray") {
      A.sp += dt * 2.6;
      cine.ry = Math.PI / 2 + Math.sin(A.sp * 0.45) * 0.05;
      rz = SPOT_Z + Math.sin(A.sp * 0.45) * 0.55;
      P.bodyRX = 0.12;
      P.bodyY = Math.sin(t * 2.2) * 0.02;
      P.headRY = 0.15 + Math.sin(A.sp * 0.9) * 0.1;
      P.headRX = -0.05 + Math.sin(A.sp * 1.7) * 0.05;
      P.armRX = 1.32 + Math.sin(A.sp * 1.7) * 0.24;
      P.armRZ = -0.12 + Math.sin(A.sp * 0.9) * 0.3;
      P.foreRX = 0.18 + Math.sin(A.sp * 1.7 + 1) * 0.14;
      P.armLX = 0.35;
      P.armLZ = 0.22;
      P.foreLX = 0.5;
      P.legLX = 0.06;
      P.legRX = -0.06;
      sprayFromNozzle();
      if (G.state === GS.MENU) sfx.spray();
      if (Math.random() < 0.5) {
        can.tip.getWorldPosition(_wv);
        emit(
          _wv.x - 0.05,
          _wv.y,
          _wv.z,
          -rand(1, 2.4),
          rand(-0.4, 0.8),
          rand(-0.8, 0.8),
          0.3,
          rand(0.5, 0.9),
          pick([0xff4d5e, 0x28d7ff, 0xffd166]),
        );
      }
      if (A.t > 4.2) {
        A.phase = "admire";
        A.t = 0;
        A.hasLast = false;
      }
    } else if (A.phase === "admire") {
      tx = -0.05;
      cine.ry = Math.PI / 2 - 0.25;
      P.headRY = 0.2;
      P.headRX = -0.08 + Math.sin(t * 1.4) * 0.04;
      P.armRX = 0.5;
      P.foreRX = 0.9;
      P.armLX = 0.3;
      P.foreLX = 0.45;
      P.bodyRX = -0.04;
      P.bodyY = Math.sin(t * 2) * 0.025;
      if (A.t > 1.5) {
        A.phase = "eat";
        A.t = 0;
        A.biteDone = false;
        if (A.bites <= 0) {
          A.bites = 3;
          nem.pieces.forEach((p) => (p.visible = true));
          nem.group.scale.set(0.3, 0.3, 0.3);
          sfx.click();
        }
      }
    } else {
      tx = -0.25;
      cine.ry = -0.55 + Math.sin(t * 0.8) * 0.05;
      nem.group.scale.x = damp(nem.group.scale.x, 1, 8, dt);
      nem.group.scale.y = nem.group.scale.z = nem.group.scale.x;
      const et = A.t;
      const raise =
        clamp(et / 0.55, 0, 1) *
        (et < 1.9 ? 1 : clamp(1 - (et - 1.9) / 0.5, 0, 1));
      P.armLX = 2.28 * raise + 0.3 * (1 - raise);
      P.armLZ = 0.55 * raise + 0.15 * (1 - raise);
      P.foreLX = 0.4 * raise;
      P.armRX = 0.2;
      P.foreRX = 0.25;
      P.headRX = 0.06 * raise;
      P.headRY = Math.sin(t * 1.1) * 0.08;
      P.bodyY = Math.sin(t * 2.4) * 0.02;
      if (et >= 0.95 && !A.biteDone) {
        A.biteDone = true;
        A.bites--;
        if (nem.pieces[A.bites]) nem.pieces[A.bites].visible = false;
        if (G.state === GS.MENU) sfx.bite();
        player.head.getWorldPosition(_wv);
        burst(_wv.x, _wv.y - 0.1, _wv.z - 0.3, [0xff4d5e, 0xfff3c9], 4, 1.6);
      }
      if (et >= 0.95 && et < 1.9) {
        cine.mouth = Math.abs(Math.sin((et - 0.95) * 14)) * 0.7;
        cine.eyeWide = 0.8;
        P.headRX += Math.sin((et - 0.95) * 14) * 0.045;
        if (G.state === GS.MENU) sfx.chew();
      } else if (et < 0.95) cine.mouth = 0.45 * raise;
      if (et > 2.6) {
        A.phase = "spray";
        A.t = 0;
      }
    }
    player.x = damp(player.x, tx, 4, dt);
    cine.rz = damp(cine.rz, rz, 4, dt);
    updateNemPhysics(dt);
  }

  /* ---- Chuyển cảnh PLAY: chó chui ra → sủa → giật mình → bỏ chạy ---- */
  function startIntro(fast) {
    resetRunState();
    resetWorld(true);
    setupMenuScene();
    intro.t = fast ? 1.32 : 0;
    intro.fast = !!fast;
    intro.startled = false;
    intro.b1 = false;
    intro.b2 = false;
    intro.began = false;
    intro.dust = 0;
    dog.root.visible = true;
    dog.mode = fast ? "alert" : "crawl";
    dog.phase = 0;
    dog.barkT = 0;
    dog.barkCd = 0;
    dog.lastStep = 0;
    dog.root.position.set(fast ? DOG_X : MT_X + 0.35, 0, DOG_Z);
    dog.root.rotation.y = fast ? 0.12 : -Math.PI / 2 + 0.2;
    player.x = -0.25;
    player.root.rotation.y = -0.55;
    cine.ry = -0.55;
    G.trauma = Math.max(G.trauma, 0.1);
    setState(GS.INTRO);
    if (!fast) sfx.scrape();
  }
  function updateIntro(dt, t) {
    const I = intro;
    I.t += dt;
    const T = I.t;
    const P = cine.pose;
    Object.assign(P, CINE_POSE0);
    cine.rz = SPOT_Z;
    player.x = damp(player.x, -0.25, 4, dt);
    if (T < 1.3) {
      dog.mode = "crawl";
      const k = clamp(T / 1.3, 0, 1);
      const e = 1 - Math.pow(1 - k, 3);
      dog.root.position.x = lerp(MT_X + 0.35, DOG_X, e);
      dog.root.position.z = DOG_Z;
      dog.root.rotation.y = damp(
        dog.root.rotation.y,
        -Math.PI / 2 + 0.2,
        8,
        dt,
      );
      I.dust += dt;
      if (I.dust > 0.1) {
        I.dust = 0;
        emit(
          dog.root.position.x - 0.3,
          0.08,
          DOG_Z + rand(-0.3, 0.3),
          rand(-1.5, -0.3),
          rand(0.3, 1),
          rand(-0.5, 0.5),
          0.4,
          rand(0.6, 1),
          pick([0x9fb0e0, 0xfff3c9]),
        );
        sfx.scrape();
      }
    } else {
      if (dog.mode === "crawl") dog.mode = "alert";
      dog.root.rotation.y = damp(dog.root.rotation.y, 0.12, 6, dt);
    }
    if (T >= 1.55 && !I.b1) {
      I.b1 = true;
      dog.barkT = 0.42;
      sfx.bark();
      popup("GÂU!", dog.root.position.x, 1.35, DOG_Z, false);
      G.trauma = Math.max(G.trauma, 0.22);
    }
    if (T >= 2.0 && !I.b2) {
      I.b2 = true;
      dog.barkT = 0.42;
      sfx.bark();
      popup("GÂU!!", dog.root.position.x, 1.45, DOG_Z, true);
      G.trauma = Math.max(G.trauma, 0.25);
    }
    if (T >= 1.72 && !I.startled) {
      I.startled = true;
      dropNem();
      sfx.gasp();
      G.trauma = Math.max(G.trauma, 0.3);
    }
    if (!I.startled) {
      cine.ry = -0.55;
      cine.rate = 10;
      P.armLX = 2.28;
      P.armLZ = 0.55;
      P.foreLX = 0.4;
      P.armRX = 0.25;
      P.foreRX = 0.2;
      P.headRY = Math.sin(t * 1.2) * 0.06;
      P.bodyY = Math.sin(t * 2.4) * 0.02;
      cine.mouth = Math.abs(Math.sin(t * 6)) * 0.3;
      cine.eyeWide = 1;
    } else if (T < 2.35) {
      cine.ry = -0.5;
      cine.rate = 26;
      cine.eyeWide = 1.6;
      cine.mouth = 0.85;
      P.armLX = -2.5;
      P.armRX = -2.3;
      P.armLZ = 0.5;
      P.armRZ = -0.5;
      P.bodyRX = -0.12;
      P.headRX = -0.1;
      P.legLX = 0.15;
      P.legRX = -0.1;
    } else {
      const rt = T - 2.35;
      cine.ry = 0;
      cine.rate = 12;
      cine.eyeWide = 1.15;
      cine.mouth = 0.25;
      const ph = rt * 11;
      P.bodyY = Math.abs(Math.cos(ph)) * 0.09;
      P.bodyRX = 0.14;
      P.legLX = Math.sin(ph) * 0.95;
      P.legRX = -Math.sin(ph) * 0.95;
      P.shinLX = Math.max(0, Math.sin(ph - 0.6)) * 1.15;
      P.shinRX = Math.max(0, -Math.sin(ph - 0.6)) * 1.15;
      P.armLX = -Math.sin(ph) * 0.85;
      P.armRX = Math.sin(ph) * 0.85;
      if (T >= 2.5) dog.mode = "ready";
    }
    updateNemPhysics(dt);
    if (T >= 3.25 && !I.began) {
      I.began = true;
      beginGameplay();
    }
  }
  function beginGameplay() {
    menuTrain.visible = false;
    if (can.group) can.group.visible = false;
    nem.group.visible = false;
    nem.state = "hidden";
    resetRunState();
    resetWorld(false);
    player.x = -0.45;
    player.targetLane = 1;
    player.root.position.z = 0;
    player.root.rotation.y = 0;
    cine.mouth = 0;
    cine.eyeWide = 1;
    dog.mode = "chase";
    dog.lastStep = 0;
    setState(GS.PLAYING);
    const sp = $("go-splash");
    sp.classList.remove("hidden", "on");
    void sp.offsetWidth;
    sp.classList.add("on");
    setTimeout(() => sp.classList.add("hidden"), 1100);
    sfx.resume();
  }

  /* =====================================================================
     KHU VỰC 9 - THẾ GIỚI: đoạn đường, cảnh vật, object pooling
     ===================================================================== */
  const segs = [];
  const POOLS = {
    train: [],
    low: [],
    high: [],
    crate: [],
    cone: [],
    pole: [],
    mtrain: [],
  };
  const POOL_CAP = {
    train: 7,
    low: 9,
    high: 9,
    crate: 9,
    cone: 9,
    pole: 7,
    mtrain: 2,
  };
  const poolBuilt = {
    train: 0,
    low: 0,
    high: 0,
    crate: 0,
    cone: 0,
    pole: 0,
    mtrain: 0,
  };
  const movingTrains = [];
  const OB_DEF = {
    train: { hw: 1.15, hd: 6, yMin: 0, yMax: 3.4, action: "dodge" },
    low: { hw: 0.95, hd: 0.12, yMin: 0.3, yMax: 0.95, action: "jump" },
    high: { hw: 0.95, hd: 0.14, yMin: 1.35, yMax: 2.5, action: "slide" },
    crate: { hw: 0.55, hd: 0.5, yMin: 0, yMax: 1.45, action: "jump" },
    cone: { hw: 0.75, hd: 0.45, yMin: 0, yMax: 0.6, action: "jump" },
    pole: { hw: 0.3, hd: 0.3, yMin: 0, yMax: 3.2, action: "dodge" },
  };
  const BUILD_COLORS = [
    0xff7f66, 0x2ec4b6, 0xffbf47, 0x9b8cff, 0xf4e9d8, 0x4f8fdd, 0xff9ec2,
  ];
  const ROOF_COLORS = [
    0x8e3b2f, 0x1b6e66, 0x9c6a10, 0x4a3f96, 0x8a7a5e, 0x2a4f86, 0x96486e,
  ];
  let ambientTrain = null;

  function buildTrainMesh(variant) {
    const g = new THREE.Group();
    const sideTex =
      variant === 0
        ? TEX.trainTeal
        : variant === 1
          ? TEX.trainOrange
          : TEX.trainYellow;
    const baseColor =
      variant === 0 ? 0x2ec4b6 : variant === 1 ? 0xff8f3c : 0xffc233;
    const sideMat = std(0xffffff, {
      map: sideTex,
      roughness: 0.55,
      metalness: 0.15,
    });
    const plain = std(baseColor, { roughness: 0.55, metalness: 0.15 });
    const bodyMats = [
      sideMat,
      sideMat,
      MAT.trainRoof,
      MAT.trainUnder,
      plain,
      plain,
    ];
    const body = mesh(GEO.box, bodyMats, 0, 1.75, 0, 2.3, 2.2, 12, g);
    body.castShadow = true;
    mesh(GEO.box, MAT.trainRoof, 0, 2.98, 0, 2.1, 0.26, 11.6, g);
    mesh(GEO.box, MAT.trainUnder, 0, 0.4, 0, 2.1, 0.6, 11.6, g);
    mesh(GEO.box, MAT.trainUnder, 0, 0.18, -3.6, 1.9, 0.36, 2, g);
    mesh(GEO.box, MAT.trainUnder, 0, 0.18, 3.6, 1.9, 0.36, 2, g);
    mesh(GEO.box, MAT.trainGlass, 0, 2.15, -6.02, 1.9, 0.9, 0.08, g);
    mesh(GEO.box, MAT.trainGlass, 0, 2.15, 6.02, 1.9, 0.9, 0.08, g);
    mesh(GEO.sphere, MAT.headlight, -0.7, 0.95, -6.04, 0.28, 0.28, 0.14, g);
    mesh(GEO.sphere, MAT.headlight, 0.7, 0.95, -6.04, 0.28, 0.28, 0.14, g);
    mesh(GEO.box, MAT.stripes, 0, 0.62, -6.03, 2.2, 0.3, 0.06, g);
    return g;
  }
  function buildObstacle(type) {
    let g;
    if (type === "train" || type === "mtrain") {
      g = buildTrainMesh(type === "mtrain" ? 2 : randi(0, 1));
      if (type === "mtrain") {
        glowSprite(0xffedb0, 2.2, g, -0.7, 0.95, -6.2);
        glowSprite(0xffedb0, 2.2, g, 0.7, 0.95, -6.2);
        const warn = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: TEX.warn,
            transparent: true,
            fog: false,
          }),
        );
        warn.scale.set(1.1, 1.1, 1);
        warn.position.set(0, 4.2, -4);
        g.add(warn);
        g.userData.warn = warn;
      }
    } else if (type === "low") {
      g = new THREE.Group();
      mesh(GEO.box, MAT.steel, -0.85, 0.32, 0, 0.12, 0.64, 0.12, g);
      mesh(GEO.box, MAT.steel, 0.85, 0.32, 0, 0.12, 0.64, 0.12, g);
      const bar = mesh(GEO.box, MAT.stripes, 0, 0.66, 0, 1.9, 0.3, 0.15, g);
      bar.castShadow = true;
      mesh(GEO.box, MAT.stripes, 0, 0.3, 0, 1.9, 0.12, 0.1, g);
    } else if (type === "high") {
      g = new THREE.Group();
      mesh(GEO.box, MAT.pole, -1.05, 1.3, 0, 0.14, 2.6, 0.14, g);
      mesh(GEO.box, MAT.pole, 1.05, 1.3, 0, 0.14, 2.6, 0.14, g);
      mesh(GEO.box, MAT.pole, 0, 2.55, 0, 2.3, 0.16, 0.2, g);
      const sign = mesh(
        GEO.box,
        std(0xffffff, { map: TEX.signDuck, roughness: 0.7 }),
        0,
        1.9,
        0,
        1.9,
        1.0,
        0.1,
        g,
      );
      sign.castShadow = true;
      mesh(GEO.box, MAT.dark, -0.6, 2.35, 0, 0.05, 0.35, 0.05, g);
      mesh(GEO.box, MAT.dark, 0.6, 2.35, 0, 0.05, 0.35, 0.05, g);
    } else if (type === "crate") {
      g = new THREE.Group();
      const c1 = mesh(GEO.box, MAT.wood, 0, 0.48, 0, 0.96, 0.96, 0.96, g);
      c1.castShadow = true;
      const c2 = mesh(
        GEO.box,
        MAT.wood,
        0.08,
        1.14,
        -0.05,
        0.62,
        0.62,
        0.62,
        g,
      );
      c2.rotation.y = 0.4;
      c2.castShadow = true;
    } else if (type === "cone") {
      g = new THREE.Group();
      [
        [-0.45, 0.15],
        [0.4, -0.2],
        [0, 0.35],
      ].forEach((p) => {
        const c = mesh(
          GEO.coneG,
          MAT.cone,
          p[0],
          0.3,
          p[1],
          0.44,
          0.6,
          0.44,
          g,
        );
        c.castShadow = true;
        mesh(GEO.cyl, MAT.coneBand, p[0], 0.34, p[1], 0.3, 0.1, 0.3, g);
        mesh(GEO.box, MAT.cone, p[0], 0.03, p[1], 0.5, 0.06, 0.5, g);
      });
    } else if (type === "pole") {
      g = new THREE.Group();
      const p = mesh(GEO.cyl, MAT.pole, 0, 1.6, 0, 0.28, 3.2, 0.28, g);
      p.castShadow = true;
      mesh(GEO.cyl, MAT.stripes, 0, 0.5, 0, 0.32, 1, 0.32, g);
      mesh(GEO.box, MAT.pole, 0, 2.9, 0, 1.1, 0.1, 0.1, g);
      mesh(GEO.sphere, MAT.steel, -0.45, 3.0, 0, 0.12, 0.16, 0.12, g);
      mesh(GEO.sphere, MAT.steel, 0.45, 3.0, 0, 0.12, 0.16, 0.12, g);
      mesh(
        GEO.box,
        std(0xffffff, { map: TEX.signBolt }),
        0,
        2.1,
        -0.16,
        0.44,
        0.44,
        0.05,
        g,
      );
    }
    g.userData.type = type;
    return g;
  }
  function acquire(type) {
    const pool = POOLS[type];
    if (pool.length) return pool.pop();
    if (poolBuilt[type] >= POOL_CAP[type]) return null;
    poolBuilt[type]++;
    return buildObstacle(type);
  }
  function release(meshG) {
    if (meshG.parent) meshG.parent.remove(meshG);
    POOLS[meshG.userData.type].push(meshG);
  }

  function buildSegment(idx) {
    const g = new THREE.Group();
    const L = CFG.segLen;
    const bed = mesh(GEO.box, MAT.gravel, 0, -0.08, 0, 9, 0.16, L, g);
    bed.receiveShadow = true;
    // Ray & tà vẹt (instanced)
    const rails = new THREE.InstancedMesh(GEO.box, MAT.rail, 6);
    let ri = 0;
    for (let lane = 0; lane < 3; lane++)
      for (const off of [-0.75, 0.75]) {
        _m4.compose(
          _v3.set(LANE_X[lane] + off, 0.1, 0),
          _q.identity(),
          _s3.set(0.09, 0.14, L),
        );
        rails.setMatrixAt(ri++, _m4);
      }
    rails.instanceMatrix.needsUpdate = true;
    g.add(rails);
    const tieCount = 3 * 26;
    const ties = new THREE.InstancedMesh(GEO.box, MAT.tie, tieCount);
    let ti = 0;
    for (let lane = 0; lane < 3; lane++)
      for (let i = 0; i < 26; i++) {
        _m4.compose(
          _v3.set(LANE_X[lane], 0.02, -L / 2 + 0.6 + i * (L / 26)),
          _q.identity(),
          _s3.set(1.9, 0.08, 0.3),
        );
        ties.setMatrixAt(ti++, _m4);
      }
    ties.instanceMatrix.needsUpdate = true;
    ties.receiveShadow = true;
    g.add(ties);
    // Vỉa hè 2 bên
    for (const s of [-1, 1]) {
      const sw = mesh(GEO.box, MAT.sidewalk, s * 6.3, 0.05, 0, 3.2, 0.3, L, g);
      sw.receiveShadow = true;
      const fence = mesh(GEO.plane, MAT.fence, s * 4.85, 0.75, 0, L, 1.1, 1, g);
      fence.rotation.y = Math.PI / 2;
    }
    // Tòa nhà (instanced, đổi màu/chiều cao mỗi lần tái chế)
    const bA = new THREE.InstancedMesh(GEO.box, MAT.buildingA, 4);
    const bB = new THREE.InstancedMesh(GEO.box, MAT.buildingB, 4);
    const roofs = new THREE.InstancedMesh(GEO.box, MAT.roof, 8);
    for (let i = 0; i < 8; i++) {
      bA.setColorAt(i % 4, new THREE.Color(0xffffff));
      roofs.setColorAt(i, new THREE.Color(0xffffff));
    }
    g.add(bA, bB, roofs);
    // Đèn đường
    const lamps = [];
    for (const s of [-1, 1]) {
      const lg = new THREE.Group();
      lg.position.set(s * 5.7, 0, rand(-8, 8));
      g.add(lg);
      mesh(GEO.cyl, MAT.pole, 0, 2.1, 0, 0.14, 4.2, 0.14, lg);
      mesh(GEO.box, MAT.pole, -s * 0.55, 4.15, 0, 1.2, 0.1, 0.1, lg);
      const head = mesh(
        GEO.box,
        MAT.lampHead,
        -s * 1.1,
        4.05,
        0,
        0.5,
        0.14,
        0.26,
        lg,
      );
      const glow = glowSprite(0xffdf9e, 1.5, lg, -s * 1.1, 4.0, 0);
      lamps.push({ head, glow });
    }
    // Giàn dây điện trên cao
    mesh(GEO.cyl, MAT.pole, -4.6, 2.8, 0, 0.18, 5.6, 0.18, g);
    mesh(GEO.cyl, MAT.pole, 4.6, 2.8, 0, 0.18, 5.6, 0.18, g);
    mesh(GEO.box, MAT.pole, 0, 5.5, 0, 9.6, 0.14, 0.14, g);
    const wireMat = new THREE.LineBasicMaterial({ color: 0x3a4258 });
    for (const lane of LANE_X) {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(lane, 5.1, -L / 2),
        new THREE.Vector3(lane, 5.1, L / 2),
      ]);
      g.add(new THREE.Line(geo, wireMat));
    }
    // Cây
    const trees = [];
    for (const s of [-1, 1]) {
      const tg = new THREE.Group();
      tg.position.set(s * 7.6, 0.15, rand(-12, 12));
      g.add(tg);
      mesh(GEO.cyl, MAT.trunk, 0, 0.8, 0, 0.24, 1.6, 0.24, tg);
      const leaf = mesh(
        GEO.ico,
        Math.random() < 0.5 ? MAT.leaf : MAT.leaf2,
        0,
        2.1,
        0,
        2.2,
        2.4,
        2.2,
        tg,
      );
      leaf.castShadow = true;
      trees.push(tg);
    }
    // Biển quảng cáo
    const signMats = [TEX.signStation, TEX.signPho, TEX.signTea].map((t) =>
      std(0xffffff, { map: t, roughness: 0.8 }),
    );
    const side = Math.random() < 0.5 ? -1 : 1;
    const bill = new THREE.Group();
    bill.position.set(side * 8.2, 0, rand(-10, 10));
    g.add(bill);
    mesh(GEO.cyl, MAT.pole, -0.9, 1.3, 0, 0.1, 2.6, 0.1, bill);
    mesh(GEO.cyl, MAT.pole, 0.9, 1.3, 0, 0.1, 2.6, 0.1, bill);
    const panel = mesh(GEO.box, signMats[0], 0, 3.0, 0, 3.0, 1.8, 0.12, bill);
    bill.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    const seg = {
      group: g,
      idx,
      obs: [],
      pickups: [],
      bA,
      bB,
      roofs,
      lamps,
      trees,
      panel,
      signMats,
      safeLane: 1,
    };
    randomizeScenery(seg);
    scene.add(g);
    return seg;
  }
  function randomizeScenery(seg) {
    let bi = 0;
    for (let i = 0; i < 8; i++) {
      const s = i < 4 ? -1 : 1;
      const w = rand(3.6, 6.5),
        h = rand(6, 17),
        d = rand(4, 7);
      const x = s * rand(10.2, 13.5),
        z = -12 + (i % 4) * 8 + rand(-1.5, 1.5);
      const ci = randi(0, BUILD_COLORS.length - 1);
      const target = i % 2 === 0 ? seg.bA : seg.bB;
      const ii = i % 2 === 0 ? bi++ % 4 : (((i - 1) / 2) | 0) % 4;
      _m4.compose(_v3.set(x, h / 2, z), _q.identity(), _s3.set(w, h, d));
      target.setMatrixAt(
        i < 4
          ? i % 2 === 0
            ? (i / 2) | 0
            : ((i - 1) / 2) | 0
          : i % 2 === 0
            ? (i - 4) / 2 + 2
            : (i - 5) / 2 + 2,
        _m4,
      );
      target.setColorAt(
        i < 4
          ? i % 2 === 0
            ? (i / 2) | 0
            : ((i - 1) / 2) | 0
          : i % 2 === 0
            ? (i - 4) / 2 + 2
            : (i - 5) / 2 + 2,
        new THREE.Color(BUILD_COLORS[ci]),
      );
      _m4.compose(
        _v3.set(x, h + 0.2, z),
        _q.identity(),
        _s3.set(w + 0.4, 0.4, d + 0.4),
      );
      seg.roofs.setMatrixAt(i, _m4);
      seg.roofs.setColorAt(i, new THREE.Color(ROOF_COLORS[ci]));
    }
    seg.bA.instanceMatrix.needsUpdate = true;
    seg.bB.instanceMatrix.needsUpdate = true;
    seg.roofs.instanceMatrix.needsUpdate = true;
    if (seg.bA.instanceColor) seg.bA.instanceColor.needsUpdate = true;
    if (seg.bB.instanceColor) seg.bB.instanceColor.needsUpdate = true;
    if (seg.roofs.instanceColor) seg.roofs.instanceColor.needsUpdate = true;
    seg.trees.forEach((t) => {
      t.position.z = rand(-12, 12);
      const s = rand(0.8, 1.3);
      t.scale.set(s, s, s);
    });
    seg.panel.material = pick(seg.signMats);
    seg.lamps.forEach((l) => (l.glow.material.opacity = rand(0.5, 0.9)));
  }

  /* ---- Sinh chướng ngại vật đảm bảo luôn có làn an toàn ---- */
  function laneFree(occ, lane, z, half) {
    return !occ[lane].some(
      (r) => z - half - 1.2 < r[1] && z + half + 1.2 > r[0],
    );
  }
  function genRows(seg) {
    const occ = [[], [], []];
    const gap = clamp(
      CFG.rowGapMin + (G.speed - CFG.baseSpeed) * 0.22,
      CFG.rowGapMin,
      CFG.rowGapMax,
    );
    const density = clamp(0.42 + G.dist / 5000, 0.42, 0.68);

    // FIX: nối làn an toàn với đoạn đường phía sau (tránh lệch 2 làn ở ranh giới đoạn)
    let safe = seg.safeLane;
    const behind = segs.find(
      (s) =>
        s !== seg &&
        Math.abs(s.group.position.z - seg.group.position.z - CFG.segLen) < 2,
    );
    if (behind) safe = clamp(behind.safeLane + randi(-1, 1), 0, 2);

    const rows = [];
    for (let z = 10; z >= -12; z -= gap) rows.push(z);
    const coinSpawns = [];

    for (const z of rows) {
      const roll = Math.random();
      let next = clamp(safe + (roll < 0.3 ? -1 : roll < 0.62 ? 0 : 1), 0, 2);
      // FIX: làn an toàn không được bị đuôi tàu dài đè lên (nguyên nhân "3 lane đều chặn")
      if (!laneFree(occ, next, z, 4)) {
        next = [safe, clamp(safe - 1, 0, 2), clamp(safe + 1, 0, 2)].find((l) =>
          laneFree(occ, l, z, 4),
        );
        if (next === undefined) continue;
      }
      safe = next;

      for (let lane = 0; lane < 3; lane++) {
        if (lane === safe) continue;
        if (Math.random() > density) continue;
        const r = Math.random();
        let type = null;
        if (r < 0.16 && Math.abs(z) <= 9) type = "train";
        else if (r < 0.38) type = "low";
        else if (r < 0.56) type = "high";
        else if (r < 0.74) type = "crate";
        else if (r < 0.88) type = "cone";
        else type = "pole";
        const def = OB_DEF[type];
        if (!laneFree(occ, lane, z, def.hd)) continue;
        const m = acquire(type);
        if (!m) continue;
        m.position.set(LANE_X[lane], 0, z);
        seg.group.add(m);
        seg.obs.push({ mesh: m, type, lane, z, def });
        occ[lane].push([z - def.hd, z + def.hd, def.action]);
      }

      // Làn an toàn: thỉnh thoảng có vật cản vượt được bằng nhảy/trượt
      const sr = Math.random();
      if (sr < 0.14) placeSafe(seg, occ, safe, z, "low");
      else if (sr < 0.22) placeSafe(seg, occ, safe, z, "high");

      if (Math.random() < 0.7) {
        const arc = seg.obs.some(
          (o) => o.lane === safe && o.type === "low" && Math.abs(o.z - z) < 1,
        );
        coinSpawns.push({ lane: safe, z, arc });
      }
    }
    seg.safeLane = safe;

    // FIX: chỉ spawn xu SAU khi đặt hết vật cản - cắt các đồng xu nằm trong thân tàu
    for (const cs of coinSpawns)
      spawnCoinLine(
        cs.lane,
        seg.group.position.z + cs.z,
        5,
        cs.arc,
        occ,
        seg.group.position.z,
      );

    // Nam châm hiếm
    if (Math.random() < 0.08 && G.dist - lastMagnetDist > 150) {
      const z = rows[rows.length - 1] - 2.5;
      if (laneFree(occ, safe, z, 0.5)) {
        spawnMagnetPickup(seg, safe, z);
        lastMagnetDist = G.dist;
      }
    }
  }
  function placeSafe(seg, occ, lane, z, type) {
    const def = OB_DEF[type];
    if (!laneFree(occ, lane, z, def.hd)) return;
    const m = acquire(type);
    if (!m) return;
    m.position.set(LANE_X[lane], 0, z);
    seg.group.add(m);
    seg.obs.push({ mesh: m, type, lane, z, def });
    occ[lane].push([z - def.hd, z + def.hd]);
  }
  let lastMagnetDist = -100;
  function clearSegment(seg) {
    seg.obs.forEach((o) => release(o.mesh));
    seg.obs.length = 0;
    seg.pickups.forEach((p) => {
      seg.group.remove(p.mesh);
      magnetPool.push(p.mesh);
    });
    seg.pickups.length = 0;
  }
  function recycleSeg(seg, grace) {
    clearSegment(seg);
    randomizeScenery(seg);
    if (!grace && !G.menuMode) genRows(seg);
  }
  function resetWorld(menuMode) {
    G.menuMode = menuMode;
    movingTrains.forEach((t) => release(t.mesh));
    movingTrains.length = 0;
    for (let i = 0; i < segs.length; i++) {
      const seg = segs[i];
      seg.group.position.z = 20 - i * CFG.segLen;
      seg.safeLane = 1;
      clearSegment(seg);
      randomizeScenery(seg);
      if (!menuMode && seg.group.position.z < -CFG.graceDist) genRows(seg);
    }
    coinArr.forEach((c) => (c.active = false));
    if (!menuMode) spawnCoinLine(1, -22, 6, false);
    lastMagnetDist = -100;
  }
  function buildWorld() {
    const ground = mesh(
      GEO.plane,
      MAT.ground,
      0,
      -0.12,
      -60,
      240,
      400,
      1,
      scene,
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.background = TEX.sky;
    // Mặt trời + hào quang
    const sun = mesh(GEO.sphere, MAT.sun, -34, 46, -150, 9, 9, 9, scene);
    glowSprite(0xffe9b0, 55, scene, -34, 46, -149);
    // Skyline xa
    const sky = mesh(
      GEO.plane,
      new THREE.MeshBasicMaterial({
        map: TEX.skyline,
        transparent: true,
        fog: true,
      }),
      0,
      16,
      -168,
      380,
      46,
      1,
      scene,
    );
    // Mây
    clouds = [];
    for (let i = 0; i < 6; i++) {
      const cg = new THREE.Group();
      const n = randi(3, 5);
      for (let j = 0; j < n; j++)
        mesh(
          GEO.sphere,
          MAT.cloud,
          j * 2.2 - n,
          rand(-0.4, 0.4),
          rand(-1, 1),
          rand(2.4, 4),
          rand(1.5, 2.2),
          rand(2, 3),
          cg,
        );
      cg.position.set(rand(-60, 60), rand(24, 40), rand(-140, -60));
      scene.add(cg);
      clouds.push(cg);
    }
    for (let i = 0; i < CFG.segCount; i++) segs.push(buildSegment(i));
    ambientTrain = buildTrainMesh(1);
    ambientTrain.position.set(-11.2, 0, -200);
    ambientTrain.visible = false;
    scene.add(ambientTrain);
    initCoins();
    initParticles();
    initMagnetPool();
    buildMenuTrain();
    buildDog();
    resetWorld(true);
  }
  let clouds = [];

  /* =====================================================================
     KHU VỰC 10 - XU (InstancedMesh) & NAM CHÂM & HẠT HIỆU ỨNG
     ===================================================================== */
  const MAX_COINS = 150;
  let coinMesh,
    coinSpin = 0;
  const coinArr = [];
  function initCoins() {
    coinMesh = new THREE.InstancedMesh(
      GEO.coin,
      [MAT.coinSide, MAT.coinFace, MAT.coinFace],
      MAX_COINS,
    );
    coinMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    coinMesh.count = 0;
    coinMesh.frustumCulled = false;
    scene.add(coinMesh);
    for (let i = 0; i < MAX_COINS; i++)
      coinArr.push({
        active: false,
        x: 0,
        y: 0.55,
        z: 0,
        off: Math.random() * 6,
      });
  }
  function spawnCoinLine(lane, zWorld, count, arc, occ, segZ = 0) {
    for (let i = 0; i < count; i++) {
      const z = zWorld - i * 1.3;
      if (occ) {
        const lz = z - segZ;
        if (
          occ[lane].some(
            (r) => r[2] === "dodge" && lz - 0.55 < r[1] && lz + 0.55 > r[0],
          )
        )
          continue;
      }
      const c = coinArr.find((c) => !c.active);
      if (!c) return;
      c.active = true;
      c.homing = false;
      c.x = LANE_X[lane];
      c.z = z;
      c.y = arc ? 0.55 + Math.sin((i / (count - 1)) * Math.PI) * 1.75 : 0.55;
    }
  }
  const _coinQ = new THREE.Quaternion(),
    _coinBase = new THREE.Quaternion();
  function collectCoin(c) {
    c.active = false;
    c.homing = false;
    const v = coinValue();
    S.coins += v;
    G.runCoins += v;
    G.score += CFG.coinScore * v;
    markDirty();
    $("hud-coins").textContent = fmt(G.runCoins);
    $("hud-wallet").textContent = fmt(S.coins);
    bump($("hud-coin-chip"));
    popup("+" + v, c.x, c.y + 0.4, c.z, false);
    burst(c.x, c.y, c.z, [0xffd166, 0xffb703, 0xfff3c9], 6, 3.5);
    sfx.coin();
  }
  function updateCoins(dt, moveStep) {
    coinSpin += dt * 4;
    _coinBase.setFromAxisAngle(_v3.set(1, 0, 0), Math.PI / 2);
    let n = 0;
    const magnet = G.magnetT > 0;
    for (const c of coinArr) {
      if (!c.active) continue;
      // Đánh dấu xu bị nam châm bắt; hết nam châm thì trả về xu thường
      if (magnet) {
        const dx = player.x - c.x,
          dy = player.y + 0.9 - c.y,
          dz = -c.z;
        if (dx * dx + dy * dy + dz * dz < CFG.magnetRadius * CFG.magnetRadius)
          c.homing = true;
      } else c.homing = false;
      if (c.homing && dt > 0) {
        // FIX: xu đã bị hút thì bay thẳng tới người chơi, KHÔNG trôi theo
        // thế giới. Bản cũ cộng moveStep rồi mới hút → xu cân bằng ở
        // z ≈ speed/9 (sau lưng), không lọt vào cửa sổ thu thập và kẹt vĩnh viễn.
        const dx = player.x - c.x,
          dy = player.y + 0.9 - c.y,
          dz = -c.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 1.2) {
          collectCoin(c);
          continue;
        }
        const k = Math.min(1, dt * 14);
        c.x += dx * k;
        c.y += dy * k;
        c.z += dz * k;
      } else {
        c.z += moveStep;
      }
      if (c.z > 9) {
        c.active = false;
        c.homing = false;
        continue;
      }
      // Thu thập cho xu thường (giữ nguyên điều kiện cũ)
      if (
        Math.abs(c.z) < 0.95 &&
        Math.abs(c.x - player.x) < 0.9 &&
        Math.abs(c.y - (player.y + 0.9)) < 1.3
      ) {
        collectCoin(c);
        continue;
      }
      _coinQ
        .setFromAxisAngle(_v3.set(0, 1, 0), coinSpin + c.off)
        .multiply(_coinBase);
      _m4.compose(_v3.set(c.x, c.y, c.z), _coinQ, _s3.set(1, 1, 1));
      coinMesh.setMatrixAt(n++, _m4);
    }
    coinMesh.count = n;
    coinMesh.instanceMatrix.needsUpdate = true;
  }
  /* Nam châm */
  const magnetPool = [];
  function buildMagnetMesh() {
    const g = new THREE.Group();
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.12, 8, 14, Math.PI),
      MAT.magnetRed,
    );
    arc.rotation.z = Math.PI;
    arc.position.y = 0.1;
    g.add(arc);
    mesh(GEO.box, MAT.magnetRed, -0.32, -0.12, 0, 0.24, 0.34, 0.24, g);
    mesh(GEO.box, MAT.magnetRed, 0.32, -0.12, 0, 0.24, 0.34, 0.24, g);
    mesh(GEO.box, MAT.magnetTip, -0.32, -0.34, 0, 0.24, 0.14, 0.24, g);
    mesh(GEO.box, MAT.magnetTip, 0.32, -0.34, 0, 0.24, 0.14, 0.24, g);
    glowSprite(0xff4fa0, 2.2, g, 0, 0, 0);
    return g;
  }
  function initMagnetPool() {
    for (let i = 0; i < 3; i++) magnetPool.push(buildMagnetMesh());
  }
  function spawnMagnetPickup(seg, lane, z) {
    if (!magnetPool.length) return;
    const m = magnetPool.pop();
    m.position.set(LANE_X[lane], 1.1, z);
    seg.group.add(m);
    seg.pickups.push({ mesh: m, lane, z });
  }
  function updatePickups(t) {
    for (const seg of segs) {
      for (let i = seg.pickups.length - 1; i >= 0; i--) {
        const p = seg.pickups[i];
        p.mesh.rotation.y = t * 2;
        p.mesh.position.y = 1.1 + Math.sin(t * 3 + p.z) * 0.15;
        const wz = seg.group.position.z + p.z;
        if (Math.abs(wz) < 1 && p.lane === nearestLane() && player.y < 1.6) {
          seg.group.remove(p.mesh);
          magnetPool.push(p.mesh);
          seg.pickups.splice(i, 1);
          G.magnetT = G.magnetMax = magnetDuration();
          $("magnet-chip").classList.remove("hidden");
          sfx.magnet();
          burst(player.x, 1.2, 0, [0xff4fa0, 0xff8cc4, 0xffffff], 14, 5);
          toast(
            "Nam châm kích hoạt! Hút xu trong " + magnetDuration() + " giây",
            "success",
          );
        }
      }
    }
  }
  const nearestLane = () => clamp(Math.round(player.x / CFG.laneW) + 1, 0, 2);
  /* Hạt (InstancedMesh + màu theo instance) */
  const MAX_PARTS = 130;
  let partMesh;
  const parts = [];
  const PART_COLORS = [
    0xffd166, 0xffb703, 0xfff3c9, 0x28d7ff, 0xff6a3c, 0xff4d5e, 0xffffff,
    0x35f0ff, 0x9fb0e0, 0x2fe08c,
  ];
  function initParticles() {
    partMesh = new THREE.InstancedMesh(
      GEO.part,
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
      MAX_PARTS,
    );
    partMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    partMesh.frustumCulled = false;
    partMesh.count = 0;
    for (let i = 0; i < MAX_PARTS; i++) {
      partMesh.setColorAt(i, new THREE.Color(0xffffff));
      parts.push({
        life: 0,
        max: 1,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        s: 1,
        ci: 0,
      });
    }
    scene.add(partMesh);
  }
  function emit(x, y, z, vx, vy, vz, life, scale, colorHex) {
    const p = parts.find((p) => p.life <= 0);
    if (!p) return;
    let ci = PART_COLORS.indexOf(colorHex);
    if (ci < 0) {
      ci = PART_COLORS.length - 1;
    }
    p.life = p.max = life;
    p.x = x;
    p.y = y;
    p.z = z;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.s = scale;
    p.ci = ci;
    partMesh.setColorAt(parts.indexOf(p), new THREE.Color(colorHex));
    if (partMesh.instanceColor) partMesh.instanceColor.needsUpdate = true;
  }
  function burst(x, y, z, colors, n, power) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2),
        b = rand(-0.5, 1);
      emit(
        x,
        y,
        z,
        Math.cos(a) * power * rand(0.4, 1),
        b * power,
        Math.sin(a) * power * rand(0.4, 1),
        rand(0.4, 0.8),
        rand(0.7, 1.6),
        pick(colors),
      );
    }
  }
  function updateParticles(dt, moveStep) {
    let n = 0;
    for (let i = 0; i < MAX_PARTS; i++) {
      const p = parts[i];
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) continue;
      p.vy -= 22 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt + moveStep;
      if (p.y < 0.05) {
        p.y = 0.05;
        p.vy *= -0.4;
      }
      const k = p.life / p.max;
      _m4.compose(
        _v3.set(p.x, p.y, p.z),
        _q.setFromAxisAngle(_v3b.set(0.5, 0.8, 0.3).normalize(), p.life * 7),
        _s3.set(p.s * k, p.s * k, p.s * k),
      );
      // màu đã set lúc emit; ở đây chỉ cần ghi đúng thứ tự instance => cần màu theo ô n
      partMesh.setMatrixAt(n, _m4);
      partMesh.setColorAt(n, new THREE.Color(PART_COLORS[p.ci]));
      n++;
    }
    partMesh.count = n;
    partMesh.instanceMatrix.needsUpdate = true;
    if (partMesh.instanceColor) partMesh.instanceColor.needsUpdate = true;
  }
  let trailAcc = 0;
  function emitTrail(dt) {
    trailAcc += dt;
    const want = skate.active || G.speed > 24;
    if (want && trailAcc > 0.05 && player.grounded && !player.sliding) {
      trailAcc = 0;
      const col = TRAIL_COLORS[S.purchases.trail] || TRAIL_COLORS.default;
      emit(
        player.x + rand(-0.2, 0.2),
        0.15,
        0.5,
        rand(-0.5, 0.5),
        rand(1, 2.5),
        rand(2, 4),
        0.45,
        rand(0.8, 1.4),
        col,
      );
    }
  }

  /* =====================================================================
     KHU VỰC 11 - ĐIỀU KHIỂN & HÀNH ĐỘNG NHÂN VẬT
     ===================================================================== */
  function canAct() {
    return G.state === GS.PLAYING;
  }
  function moveLane(dir) {
    if (!canAct()) return;
    const next = clamp(player.targetLane + dir, 0, 2);
    if (next !== player.targetLane) {
      player.targetLane = next;
      sfx.lane();
    }
  }
  function doJump() {
    if (!canAct()) return;
    if (player.grounded) {
      player.sliding = false;
      player.slideT = 0;
      player.vy = CFG.jumpV;
      player.grounded = false;
      sfx.jump();
      burst(player.x, 0.1, 0.3, [0x9fb0e0, 0xffffff], 5, 2);
    } else player.jumpBuffer = 0.14;
  }
  function doSlide() {
    if (!canAct()) return;
    if (!player.grounded) {
      player.vy = -26;
      player.slideQueued = true;
      return;
    }
    if (!player.sliding) {
      player.sliding = true;
      player.slideT = CFG.slideTime;
      sfx.slide();
      burst(player.x, 0.1, 0.4, [0x9fb0e0], 4, 2);
    }
  }
  function doSkate() {
    if (!canAct()) return;
    if (skate.active) return;
    if (!skate.available) {
      toast("Ván trượt đã dùng - mỗi lượt chỉ 1 lần!", "error");
      sfx.deny();
      return;
    }
    skate.available = false;
    skate.active = true;
    skate.t = skate.max = skateDuration();
    G.trauma = Math.max(G.trauma, 0.25);
    sfx.skateOn();
    burst(player.x, 0.4, 0, [0x28d7ff, 0x35f0ff, 0xffffff], 18, 5);
    setSkateChip("active");
    toast("VÁN TRƯỢT KÍCH HOẠT! Bảo vệ 1 va chạm", "success");
  }
  function setSkateChip(mode) {
    const chip = $("skate-chip");
    chip.className = "power-chip " + mode;
    $("skate-state").textContent =
      mode === "ready"
        ? "SẴN SÀNG"
        : mode === "active"
          ? "ĐANG BẢO VỆ"
          : "ĐÃ DÙNG";
    $("skate-bar-fill").style.width =
      mode === "active" ? "100%" : mode === "ready" ? "100%" : "0%";
  }
  function breakSkate() {
    skate.active = false;
    G.invuln = CFG.invulnTime;
    G.trauma = Math.max(G.trauma, 0.7);
    sfx.skateBreak();
    burst(player.x, 0.4, 0, [0x28d7ff, 0xffb703, 0xffffff, 0xff6a3c], 26, 7);
    setSkateChip("used");
    toast("Ván trượt đã vỡ - bạn được cứu 1 lần!", "info");
  }
  function updatePlayer(dt, t) {
    if (dt <= 0) return;
    const targetX = LANE_X[player.targetLane];
    player.x = damp(player.x, targetX, CFG.laneRate, dt);
    player.lean = clamp((player.x - targetX) * 0.24, -0.32, 0.32);
    // Trọng lực
    if (!player.grounded) {
      player.vy += CFG.gravity * dt;
      player.y += player.vy * dt;
      if (player.y <= 0 && player.vy <= 0) {
        player.y = 0;
        player.vy = 0;
        player.grounded = true;
        sfx.land();
        burst(player.x, 0.08, 0.2, [0x9fb0e0], 4, 1.6);
        if (player.slideQueued) {
          player.slideQueued = false;
          player.sliding = true;
          player.slideT = CFG.slideTime;
          sfx.slide();
        } else if (player.jumpBuffer > 0) {
          player.jumpBuffer = 0;
          doJump();
        }
      }
    }
    player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
    if (player.sliding) {
      player.slideT -= dt;
      if (player.slideT <= 0) player.sliding = false;
    }
    if (G.invuln > 0) G.invuln -= dt;
    // Nhịp chạy + tiếng bước chân
    if (player.grounded && !player.sliding && !skate.active && isRun()) {
      const prev = G.runPhase;
      G.runPhase += dt * (6 + G.speed * 0.55);
      if (Math.floor(prev / Math.PI) !== Math.floor(G.runPhase / Math.PI)) {
        sfx.step();
        if (Math.random() < 0.5)
          emit(
            player.x + rand(-0.15, 0.15),
            0.06,
            0.35,
            rand(-0.4, 0.4),
            rand(0.5, 1.4),
            rand(1, 2),
            0.35,
            0.7,
            0x9fb0e0,
          );
      }
    } else if (isRun()) G.runPhase += dt * 4;
    // Ván trượt theo thời gian
    if (skate.active) {
      skate.t -= dt;
      $("skate-bar-fill").style.width =
        clamp((skate.t / skate.max) * 100, 0, 100) + "%";
      if (skate.t <= 0) {
        skate.active = false;
        setSkateChip("used");
        toast("Ván trượt hết thời gian", "info");
      }
    }
    // Nam châm
    if (G.magnetT > 0) {
      G.magnetT -= dt;
      $("magnet-bar-fill").style.width =
        clamp((G.magnetT / G.magnetMax) * 100, 0, 100) + "%";
      if (G.magnetT <= 0) $("magnet-chip").classList.add("hidden");
    }
  }

  /* =====================================================================
     KHU VỰC 12 - VA CHẠM (AABB theo trạng thái, chống xuyên vật)
     ===================================================================== */
  function updateCollisions(moveStep) {
    if (
      !isRun() ||
      G.crashT >= 0 ||
      G.state === GS.QUESTION ||
      G.state === GS.ANSWER_CORRECT ||
      G.state === GS.ANSWER_WRONG
    )
      return;
    const hw = 0.32,
      pzHalf = 0.35 + moveStep * 0.5 + 0.5;
    const pyMin = player.y + 0.05;
    const pyMax = player.y + (player.sliding ? 0.72 : 1.7);
    const test = (ox, wz, def) => {
      if (Math.abs(player.x - ox) > hw + def.hw - 0.06) return false;
      if (Math.abs(wz) > pzHalf + def.hd) return false;
      if (pyMax < def.yMin + 0.04 || pyMin > def.yMax - 0.04) return false;
      return true;
    };
    for (const seg of segs) {
      for (const o of seg.obs) {
        const wz = seg.group.position.z + o.z;
        if (Math.abs(wz) > 8) continue;
        if (test(LANE_X[o.lane], wz, o.def)) {
          onHit();
          return;
        }
      }
    }
    for (const mt of movingTrains) {
      if (Math.abs(mt.z) > 10) continue;
      if (test(LANE_X[mt.lane], mt.z, OB_DEF.train)) {
        onHit();
        return;
      }
    }
  }
  function onHit() {
    if (G.invuln > 0) return;
    if (skate.active) {
      breakSkate();
      return;
    }
    gameOver("crash");
  }

  /* =====================================================================
     KHU VỰC 13 - HỆ THỐNG CÂU HỎI
     ===================================================================== */
  const answerBtns = Array.from(document.querySelectorAll(".answer-btn"));
  function enterQuestion() {
    const q = drawQuestion();
    if (!q) return;
    G.qData = q;
    G.qTimer = QUESTION_TIME_LIMIT;
    G.qLocked = false;
    $("q-text").textContent = q.question;
    const qSub = document.querySelector(".q-sub");
    if (qSub)
      qSub.innerHTML =
        "Trả lời đúng để tiếp tục - thưởng <b>+" +
        QUESTION_REWARD_COINS +
        " xu</b>";
    answerBtns.forEach((b, i) => {
      b.className = "answer-btn";
      b.disabled = false;
      b.querySelector(".a-text").textContent = q.answers[i];
    });
    $("q-result").className = "hidden";
    $("q-countdown").classList.add("hidden");
    $("q-reward").classList.add("hidden");
    $("q-timer-fill").className = "";
    $("q-timer-fill").style.width = "100%";
    $("q-seconds").className = "";
    $("q-seconds").textContent = QUESTION_TIME_LIMIT;
    setState(GS.QUESTION);
    const panel = $("question-panel");
    panel.style.animation = "none";
    void panel.offsetWidth;
    panel.style.animation = "";
    sfx.slowmo();
  }
  function answerQuestion(i) {
    if (G.state !== GS.QUESTION || G.qLocked) return;
    G.qLocked = true;
    answerBtns.forEach((b) => (b.disabled = true));
    const correct = G.qData.correctAnswer;
    const letters = ["A", "B", "C", "D"];
    if (i === correct) {
      answerBtns[i].classList.add("correct");
      answerBtns.forEach((b, j) => {
        if (j !== i) b.classList.add("dim");
      });
      const res = $("q-result");
      res.className = "good";
      $("q-result-title").textContent = "CHÍNH XÁC!";
      $("q-result-sub").textContent =
        "Nhận thưởng +" + QUESTION_REWARD_COINS + " xu - chuẩn bị chạy tiếp!";
      S.coins += QUESTION_REWARD_COINS;
      G.runCoins += QUESTION_REWARD_COINS;
      G.score += CFG.questionScore;
      markDirty();
      $("hud-coins").textContent = fmt(G.runCoins);
      $("hud-wallet").textContent = fmt(S.coins);
      bump($("hud-coin-chip"));
      $("q-reward").textContent = "+" + QUESTION_REWARD_COINS;
      $("q-reward").classList.remove("hidden");
      flash(true);
      sfx.correct();
      G.cdT = 3.0;
      G.cdShown = 4;
      setState(GS.ANSWER_CORRECT);
      $("q-countdown").classList.remove("hidden");
    } else {
      answerBtns[i].classList.add("wrong");
      answerBtns[correct].classList.add("correct");
      answerBtns.forEach((b, j) => {
        if (j !== i && j !== correct) b.classList.add("dim");
      });
      const res = $("q-result");
      res.className = "bad";
      $("q-result-title").textContent = "SAI RỒI!";
      $("q-result-sub").textContent =
        "Đáp án đúng: " + letters[correct] + " - " + G.qData.answers[correct];
      flash(false);
      sfx.wrong();
      G.wrongDelay = 1.5;
      setState(GS.ANSWER_WRONG);
    }
  }
  function questionTimeout() {
    if (G.qLocked) return;
    G.qLocked = true;
    answerBtns.forEach((b) => (b.disabled = true));
    const correct = G.qData.correctAnswer;
    answerBtns[correct].classList.add("correct");
    answerBtns.forEach((b, j) => {
      if (j !== correct) b.classList.add("dim");
    });
    const res = $("q-result");
    res.className = "bad";
    $("q-result-title").textContent = "HẾT GIỜ!";
    $("q-result-sub").textContent =
      "Đáp án đúng: " +
      ["A", "B", "C", "D"][correct] +
      " - " +
      G.qData.answers[correct];
    flash(false);
    sfx.wrong();
    G.wrongDelay = 1.4;
    setState(GS.ANSWER_WRONG);
  }
  function clearNearbyObstacles() {
    const AHEAD = 42,
      BEHIND = 12;
    for (const seg of segs) {
      for (let i = seg.obs.length - 1; i >= 0; i--) {
        const o = seg.obs[i];
        const wz = seg.group.position.z + o.z;
        if (wz > -AHEAD && wz < BEHIND) {
          burst(LANE_X[o.lane], 1.1, wz, [0x28d7ff, 0x9fb0e0, 0xffffff], 5, 3);
          release(o.mesh);
          seg.obs.splice(i, 1);
        }
      }
    }
    for (let i = movingTrains.length - 1; i >= 0; i--) {
      const t = movingTrains[i];
      if (t.z > -70 && t.z < BEHIND) {
        burst(LANE_X[t.lane], 1.5, t.z, [0xffd166, 0x28d7ff, 0xffffff], 10, 4);
        release(t.mesh);
        movingTrains.splice(i, 1);
      }
    }
  }
  function closeQuestion() {
    G.questionClock = 0;
    clearNearbyObstacles();
    setState(GS.PLAYING);
    sfx.resume();
    toast("Đã dọn chướng ngại vật quanh bạn - CHẠY TIẾP!", "success");
  }
  function updateQuestionTimers(uiDt) {
    if (G.state === GS.QUESTION) {
      G.qTimer -= uiDt;
      const pct = clamp((G.qTimer / QUESTION_TIME_LIMIT) * 100, 0, 100);
      $("q-timer-fill").style.width = pct + "%";
      const sec = Math.ceil(Math.max(0, G.qTimer));
      if ($("q-seconds").textContent !== String(sec)) {
        $("q-seconds").textContent = sec;
        if (sec <= 5 && sec > 0) {
          sfx.tick();
          $("q-seconds").classList.add("urgent");
          $("q-timer-fill").classList.add("urgent");
        }
      }
      if (G.qTimer <= 0) questionTimeout();
    } else if (G.state === GS.ANSWER_CORRECT) {
      G.cdT -= uiDt;
      const num = Math.ceil(Math.max(0, G.cdT));
      if (num !== G.cdShown && num > 0) {
        G.cdShown = num;
        const el = $("q-count-num");
        el.textContent = num;
        el.classList.remove("pop");
        void el.offsetWidth;
        el.classList.add("pop");
        sfx.tick();
      }
      if (G.cdT <= 0) closeQuestion();
    } else if (G.state === GS.ANSWER_WRONG) {
      G.wrongDelay -= uiDt;
      if (G.wrongDelay <= 0) gameOver(G.qTimer <= 0 ? "timeout" : "wrong");
    }
  }

  /* =====================================================================
     KHU VỰC 14 - VÒNG CHẠY: bắt đầu, kết thúc, pause
     ===================================================================== */
  function resetRunState() {
    G.speed = CFG.baseSpeed;
    G.dist = 0;
    G.score = 0;
    G.runCoins = 0;
    G.questionClock = 0;
    G.magnetT = 0;
    G.invuln = 0;
    G.trauma = 0;
    G.crashT = -1;
    G.overDelay = -1;
    G.timeScale = 1;
    G.tsTarget = 1;
    G.qLocked = false;
    G.qData = null;
    G.runPhase = 0;
    G.fpsWarned = false;
    player.x = 0;
    player.targetLane = 1;
    player.y = 0;
    player.vy = 0;
    player.grounded = true;
    player.sliding = false;
    player.slideT = 0;
    player.slideQueued = false;
    player.jumpBuffer = 0;
    player.root.visible = true;
    player.root.rotation.set(0, 0, 0);
    skate.available = true;
    skate.active = false;
    skate.t = 0;
    skate.scale = 0;
    parts.forEach((p) => (p.life = 0));
    setSkateChip("ready");
    cine.mouth = 0;
    cine.eyeWide = 1;
    cine.ry = 0;
    player.root.position.z = 0;
    $("magnet-chip").classList.add("hidden");
    $("hud-coins").textContent = "0";
    $("hud-wallet").textContent = fmt(S.coins);
    $("hud-score").textContent = "0";
    $("hud-distance").textContent = "0 m";
    movingTrains.forEach((t) => release(t.mesh));
    movingTrains.length = 0;
    movingTrainTimer = rand(10, 16);
  }
  function startRun() {
    startIntro(G.state === GS.GAME_OVER || G.state === GS.PAUSED);
  }
  function toMenu() {
    resetRunState();
    resetWorld(true);
    setupMenuScene();
    dogHide();
    setState(GS.MENU);
  }
  function pauseGame() {
    if (!isRun()) return;
    G.prevState = G.state;
    $("pause-score").textContent = fmt(G.score);
    $("pause-distance").textContent = fmtDist(G.dist);
    setState(GS.PAUSED);
    saveNow();
  }
  function resumeGame() {
    if (G.state !== GS.PAUSED) return;
    setState(G.prevState);
  }
  const OVER_REASONS = {
    crash: "Bạn đã va vào chướng ngại vật!",
    wrong: "Trả lời sai câu hỏi thử thách!",
    timeout: "Hết thời gian trả lời câu hỏi!",
  };
  function gameOver(reason) {
    if (G.state === GS.GAME_OVER) return;
    G.overReason = reason;
    dogStartApproach();
    G.crashT = 0;
    G.overDelay = 1.0;
    G.trauma = 1;
    flash(false);
    sfx.crash();
    sfx.over();
    burst(player.x, 1, 0, [0xff4d5e, 0xffffff, 0xffb703], 22, 6);
    setState(GS.GAME_OVER);
    // Thống kê & kỷ lục
    const score = Math.floor(G.score);
    const isRecord = score > S.bestScore;
    S.bestScore = Math.max(S.bestScore, score);
    S.bestDistance = Math.max(S.bestDistance, Math.floor(G.dist));
    S.totalDistance += Math.floor(G.dist);
    S.totalRuns++;
    saveNow();
    $("over-reason").textContent = OVER_REASONS[reason] || OVER_REASONS.crash;
    $("over-score").textContent = fmt(score);
    $("over-distance").textContent = fmtDist(G.dist);
    $("over-coins").textContent = "+" + fmt(G.runCoins);
    $("over-best").textContent = fmt(S.bestScore);
    $("over-record").classList.toggle("hidden", !isRecord);
    $("over-tip").innerHTML =
      '<i class="fa-solid fa-lightbulb" style="color:var(--gold)"></i> ' +
      pick(MENU_TIPS);
    if (isRecord) {
      sfx.record();
      G.pendingRecord = true;
    }
  }
  function showGameOverScreen() {
    const scr = $("screen-gameover");
    scr.classList.remove("hidden");
    scr.style.animation = "none";
    void scr.offsetWidth;
    scr.style.animation = "";
    if (G.pendingRecord) {
      G.pendingRecord = false;
      for (let i = 0; i < 3; i++)
        burst(
          rand(-2, 2),
          rand(1.5, 3),
          rand(-2, 0),
          [0xffd166, 0xffb703, 0x2fe08c, 0x28d7ff, 0xff4fa0],
          14,
          6,
        );
    }
  }

  /* =====================================================================
     KHU VỰC 15 - TÀU EXPRESS & TÀU NỀN THÀNH PHỐ
     ===================================================================== */
  let movingTrainTimer = 12;
  function laneBlockedAhead(lane) {
    for (const seg of segs)
      for (const o of seg.obs) {
        if (o.lane !== lane) continue;
        const wz = seg.group.position.z + o.z;
        if (wz < 4 && wz > -170) return true;
      }
    return movingTrains.some((t) => t.lane === lane);
  }

  function ensureExpressEscape(t) {
    if (t.z < -55 || t.z > 8) return;
    const zMin = t.z - 7.5,
      zMax = t.z + 7.5;
    const hits = [];
    for (const lane of [0, 1, 2]) {
      if (lane === t.lane) continue;
      outer: for (const seg of segs) {
        for (const o of seg.obs) {
          if (o.lane !== lane || o.def.action !== "dodge") continue;
          const wz = seg.group.position.z + o.z;
          if (wz + o.def.hd > zMin && wz - o.def.hd < zMax) {
            hits.push({ seg, o, lane, wz });
            break outer;
          }
        }
      }
    }
    if (hits.length === 2) {
      const h = pick(hits);
      burst(LANE_X[h.lane], 1.2, h.wz, [0x28d7ff, 0x9fb0e0, 0xffffff], 6, 3);
      release(h.o.mesh);
      h.seg.obs.splice(h.seg.obs.indexOf(h.o), 1);
    }
  }
  function updateMovingTrains(dt, moveStep, uiDt) {
    if (G.state === GS.PLAYING) {
      movingTrainTimer -= dt;
      if (movingTrainTimer <= 0) {
        movingTrainTimer = rand(11, 19);
        if (Math.random() < 0.5 && G.dist > 120 && movingTrains.length < 1) {
          const lanes = shuffle([0, 1, 2]).filter((l) => !laneBlockedAhead(l));
          if (lanes.length) {
            const m = acquire("mtrain");
            if (m) {
              const lane = lanes[0];
              m.position.set(LANE_X[lane], 0, -150);
              scene.add(m);
              movingTrains.push({ mesh: m, lane, z: -150, honked: false });
              sfx.horn();
            }
          }
        }
      }
    }
    for (let i = movingTrains.length - 1; i >= 0; i--) {
      const t = movingTrains[i];
      t.z += moveStep + 9 * dt;
      t.mesh.position.z = t.z;
      ensureExpressEscape(t);
      if (t.mesh.userData.warn)
        t.mesh.userData.warn.position.y = 4.2 + Math.sin(G.uiT * 6) * 0.2;
      if (!t.honked && t.z > -70) {
        t.honked = true;
        sfx.horn();
      }
      if (t.z > 16) {
        release(t.mesh);
        movingTrains.splice(i, 1);
      }
    }
    // Tàu nền chạy ngoài hàng rào (không va chạm) - thành phố sống động
    if (G.state === GS.MENU || G.state === GS.PLAYING || G.state === GS.INTRO) {
      G.ambientT -= uiDt;
      if (G.ambientT <= 0 && !ambientTrain.visible) {
        G.ambientT = rand(9, 16);
        ambientTrain.visible = true;
        ambientTrain.position.set(Math.random() < 0.5 ? -11.2 : 11.2, 0, -160);
      }
      if (ambientTrain.visible) {
        ambientTrain.position.z += 24 * uiDt;
        if (ambientTrain.position.z > 50) ambientTrain.visible = false;
      }
    }
  }

  /* =====================================================================
     KHU VỰC 16 - CAMERA
     ===================================================================== */
  const camPos = new THREE.Vector3(3.1, 2.05, -4.6);
  const camTgt = new THREE.Vector3(0, 1.15, 0.4);
  let camFov = 62;
  function updateCamera(uiDt, t) {
    const playBlendTarget =
      isRun() || G.state === GS.PAUSED || G.state === GS.GAME_OVER ? 1 : 0;
    G.camBlend = damp(G.camBlend, playBlendTarget, 2.2, uiDt);
    const k = G.camBlend * G.camBlend * (3 - 2 * G.camBlend);
    const cd = S.settings.camDist;
    const menuX = 3.1 + Math.sin(t * 0.25) * 0.5,
      menuY = 2.05 + Math.sin(t * 0.4) * 0.1,
      menuZ = -4.6;
    const playX = player.x * 0.5,
      playY = 4.4 + player.y * 0.3 + (cd - 7.4) * 0.35,
      playZ = cd;
    camPos.set(
      lerp(menuX, playX, k),
      lerp(menuY, playY, k),
      lerp(menuZ, playZ, k),
    );
    camTgt.set(
      lerp(0, player.x * 0.65, k),
      lerp(1.15, 1.5 + player.y * 0.35, k),
      lerp(0.4, -7, k),
    );
    if (G.state === GS.GAME_OVER) {
      camPos.z = damp(camPos.z, cd - 1.4, 1.2, uiDt);
      camTgt.y = 0.8;
    }
    // Rung camera
    if (S.settings.shake && G.trauma > 0) {
      const s = G.trauma * G.trauma;
      camPos.x += rand(-1, 1) * s * 0.35;
      camPos.y += rand(-1, 1) * s * 0.3;
      camTgt.x += rand(-1, 1) * s * 0.2;
    }
    G.trauma = Math.max(0, G.trauma - uiDt * 1.5);
    camera.position.copy(camPos);
    camera.lookAt(camTgt);
    camera.rotation.z += player.lean * 0.35 * k;
    const speedK = clamp(
      (G.speed - CFG.baseSpeed) / (CFG.maxSpeed - CFG.baseSpeed),
      0,
      1,
    );
    const slow =
      G.state === GS.QUESTION ||
      G.state === GS.ANSWER_CORRECT ||
      G.state === GS.ANSWER_WRONG
        ? 4
        : 0;
    camFov = damp(camFov, 62 + speedK * 8 - slow, 4, uiDt);
    if (Math.abs(camera.fov - camFov) > 0.02) {
      camera.fov = camFov;
      camera.updateProjectionMatrix();
    }
    const qFreezeCam =
      G.state === GS.QUESTION ||
      G.state === GS.ANSWER_CORRECT ||
      G.state === GS.ANSWER_WRONG;
    $("speed-fx").style.opacity =
      isRun() && !qFreezeCam ? (speedK * 0.85).toFixed(2) : 0;
  }

  /* =====================================================================
     KHU VỰC 17 - HUD
     ===================================================================== */
  let lastHudScore = -1,
    lastHudDist = -1,
    lastHudSpeed = -1;
  function updateHUD() {
    if (!(isRun() || G.state === GS.PAUSED)) return;
    const sc = Math.floor(G.score);
    if (sc !== lastHudScore) {
      lastHudScore = sc;
      $("hud-score").textContent = fmt(sc);
    }
    const d = Math.floor(G.dist);
    if (d !== lastHudDist) {
      lastHudDist = d;
      $("hud-distance").textContent = fmtDist(d);
    }
    const sp = Math.round(G.speed * 3.6);
    if (sp !== lastHudSpeed) {
      lastHudSpeed = sp;
      $("hud-speed").textContent = sp + " km/h";
    }
    const qc = document.querySelector(".qcycle");
    if (
      G.state === GS.QUESTION ||
      G.state === GS.ANSWER_CORRECT ||
      G.state === GS.ANSWER_WRONG
    ) {
      qc.classList.add("asking");
      $("qcycle-label").textContent = "ĐANG HỎI - TRẢ LỜI ĐI!";
      $("qcycle-fill").style.width = "100%";
    } else {
      qc.classList.remove("asking");
      const remain = Math.ceil(QUESTION_INTERVAL - G.questionClock);
      $("qcycle-label").textContent = !QVALID.length
        ? "Không có câu hỏi"
        : !questionBag.length
          ? "Đã hỏi hết " + QVALID.length + " câu • F5 để làm mới"
          : "Câu hỏi sau " +
            remain +
            "s • còn " +
            questionBag.length +
            "/" +
            QVALID.length +
            " câu";
      $("qcycle-fill").style.width = questionBag.length
        ? clamp((G.questionClock / QUESTION_INTERVAL) * 100, 0, 100) + "%"
        : "100%";
    }
  }

  /* =====================================================================
     KHU VỰC 18 - CỬA HÀNG
     ===================================================================== */
  const SHOP_ITEMS = [
    {
      id: "magnet",
      icon: "fa-magnet",
      color: "linear-gradient(180deg,#7ce7ff,#28d7ff)",
      name: "Nam châm hút xu",
      desc: "Nâng thời gian hút xu khi nhặt nam châm trên đường ray.",
      levels: MAGNET_LEVELS,
      prices: [150, 400, 900],
      unit: "giây hút",
    },
    {
      id: "skate",
      icon: "fa-shield-halved",
      color: "linear-gradient(180deg,#ffd166,#ffb703)",
      name: "Ván trượt bền",
      desc: "Kéo dài thời gian bảo vệ của ván trượt. Vẫn chỉ dùng 1 lần mỗi lượt!",
      levels: SKATE_LEVELS,
      prices: [200, 500, 1100],
      unit: "giây bảo vệ",
    },
    {
      id: "score",
      icon: "fa-star",
      color: "linear-gradient(180deg,#ff8cc4,#ff4fa0)",
      name: "Bùa điểm số",
      desc: "Điểm nhận được khi chạy ×1.25 vĩnh viễn.",
      price: 1500,
    },
    {
      id: "double",
      icon: "fa-sack-dollar",
      color: "linear-gradient(180deg,#c0f28e,#8fe24a)",
      name: "Heo đất vàng",
      desc: "Mỗi đồng xu nhặt được tính ×2 vào ví. Vĩnh viễn.",
      price: 2000,
    },
    {
      id: "fire",
      icon: "fa-fire-flame-curved",
      color: "linear-gradient(180deg,#ff9a6a,#ff6a3c)",
      name: "Vệt lửa hoàng hôn",
      desc: "Đổi màu vệt tốc độ sau nhân vật thành lửa cam rực rỡ.",
      price: 300,
      trail: true,
    },
    {
      id: "neon",
      icon: "fa-wand-magic-sparkles",
      color: "linear-gradient(180deg,#9ff5ff,#35f0ff)",
      name: "Vệt neon điện",
      desc: "Đổi màu vệt tốc độ thành xanh neon chói sáng.",
      price: 300,
      trail: true,
    },
  ];
  function renderShop() {
    $("shop-wallet").textContent = fmt(S.coins);
    const grid = $("shop-grid");
    grid.innerHTML = "";
    SHOP_ITEMS.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "shop-card";
      card.style.animationDelay = idx * 0.06 + "s";
      let foot = "",
        pips = "",
        tag = "";
      if (item.levels) {
        const lv = clamp(S.purchases[item.id] | 0, 0, 3);
        pips =
          '<div class="pips">' +
          [1, 2, 3]
            .map((i) => `<span class="pip${lv >= i ? " on" : ""}"></span>`)
            .join("") +
          "</div>";
        if (lv >= 3) {
          foot = `<span class="sc-price"><i class="fa-solid fa-circle-check" style="color:var(--green)"></i> TỐI ĐA</span><button type="button" class="btn btn-ghost sc-buy" disabled>${item.levels[lv]} ${item.unit}</button>`;
          tag = '<span class="sc-tag">MAX</span>';
        } else
          foot = `<span class="sc-price"><i class="fa-solid fa-coins"></i>${fmt(item.prices[lv])}</span><button type="button" class="btn btn-gold sc-buy" data-buy="${item.id}">NÂNG CẤP</button>`;
        card.innerHTML = `${tag}<div class="sc-top"><div class="sc-icon" style="background:${item.color}"><i class="fa-solid ${item.icon}"></i></div><div><div class="sc-name">${item.name}</div>${pips}<div style="font-size:11px;color:var(--cyan);font-weight:700;margin-top:3px">Hiện tại: ${item.levels[lv]} ${item.unit}</div></div></div><div class="sc-desc">${item.desc}</div><div class="sc-foot">${foot}</div>`;
      } else if (item.trail) {
        const owned = S.purchases.trails.includes(item.id);
        const equipped = S.purchases.trail === item.id;
        if (equipped) tag = '<span class="sc-tag equip">ĐANG DÙNG</span>';
        foot = owned
          ? `<span class="sc-price" style="color:var(--green)"><i class="fa-solid fa-circle-check"></i> ĐÃ SỞ HỮU</span><button type="button" class="btn ${equipped ? "btn-ghost" : "btn-cyan"} sc-buy" data-equip="${item.id}" ${equipped ? "disabled" : ""}>${equipped ? "ĐANG DÙNG" : "TRANG BỊ"}</button>`
          : `<span class="sc-price"><i class="fa-solid fa-coins"></i>${fmt(item.price)}</span><button type="button" class="btn btn-gold sc-buy" data-buy="${item.id}">MUA</button>`;
        card.innerHTML = `${tag}<div class="sc-top"><div class="sc-icon" style="background:${item.color}"><i class="fa-solid ${item.icon}"></i></div><div class="sc-name">${item.name}</div></div><div class="sc-desc">${item.desc}</div><div class="sc-foot">${foot}</div>`;
      } else {
        const owned = !!S.purchases[item.id];
        if (owned) tag = '<span class="sc-tag">ĐÃ MUA</span>';
        foot = owned
          ? `<span class="sc-price" style="color:var(--green)"><i class="fa-solid fa-circle-check"></i> VĨNH VIỄN</span><button type="button" class="btn btn-ghost sc-buy" disabled>ĐANG KÍCH HOẠT</button>`
          : `<span class="sc-price"><i class="fa-solid fa-coins"></i>${fmt(item.price)}</span><button type="button" class="btn btn-gold sc-buy" data-buy="${item.id}">MUA</button>`;
        card.innerHTML = `${tag}<div class="sc-top"><div class="sc-icon" style="background:${item.color}"><i class="fa-solid ${item.icon}"></i></div><div class="sc-name">${item.name}</div></div><div class="sc-desc">${item.desc}</div><div class="sc-foot">${foot}</div>`;
      }
      grid.appendChild(card);
    });
  }
  function buyItem(id) {
    const item = SHOP_ITEMS.find((i) => i.id === id);
    if (!item) return;
    let price;
    if (item.levels) {
      const lv = S.purchases[id] | 0;
      if (lv >= 3) return;
      price = item.prices[lv];
    } else price = item.price;
    if (S.coins < price) {
      sfx.deny();
      toast("Không đủ xu! Cần thêm " + fmt(price - S.coins) + " xu.", "error");
      const cards = document.querySelectorAll(".shop-card");
      const idx = SHOP_ITEMS.indexOf(item);
      if (cards[idx]) {
        cards[idx].classList.remove("shake");
        void cards[idx].offsetWidth;
        cards[idx].classList.add("shake");
      }
      return;
    }
    S.coins -= price;
    if (item.levels) S.purchases[id] = (S.purchases[id] | 0) + 1;
    else if (item.trail) {
      S.purchases.trails.push(id);
      S.purchases.trail = id;
    } else S.purchases[id] = true;
    saveNow();
    sfx.buy();
    toast(
      item.levels
        ? item.name + " nâng lên cấp " + S.purchases[id] + "!"
        : "Mua thành công: " + item.name + "!",
      "success",
    );
    renderShop();
    const idx = SHOP_ITEMS.indexOf(item);
    const cards = document.querySelectorAll(".shop-card");
    if (cards[idx]) cards[idx].classList.add("flash");
  }
  function equipTrail(id) {
    if (!S.purchases.trails.includes(id)) return;
    S.purchases.trail = id;
    saveNow();
    sfx.click();
    toast("Đã trang bị vệt mới!", "success");
    renderShop();
  }

  /* =====================================================================
     KHU VỰC 19 - CÀI ĐẶT & SỰ KIỆN GIAO DIỆN
     ===================================================================== */
  let settingsReturn = null;
  function openSettings() {
    settingsReturn = G.state;
    $("set-sfx").checked = S.settings.sfx;
    $("set-music").checked = S.settings.music;
    $("set-shake").checked = S.settings.shake;
    $("set-camdist").value = S.settings.camDist;
    $("camdist-val").textContent = S.settings.camDist.toFixed(1);
    document
      .querySelectorAll("#set-quality button")
      .forEach((b) =>
        b.classList.toggle("on", b.dataset.q === S.settings.quality),
      );
    $("btn-reset-data").innerHTML =
      '<i class="fa-solid fa-trash"></i> XÓA TOÀN BỘ DỮ LIỆU';
    $("btn-reset-data").dataset.armed = "";
    $("modal-settings").classList.remove("hidden");
  }
  function closeSettings() {
    $("modal-settings").classList.add("hidden");
  }
  let resetArmed = false;
  function bindUI() {
    const click = (id, fn) =>
      $(id).addEventListener("click", () => {
        ensureAudio();
        sfx.click();
        fn();
      });
    click("btn-play", startRun);
    click("btn-shop", () => {
      renderShop();
      setState(GS.SHOP);
    });
    click("btn-shop-back", () => setState(GS.MENU));
    click("btn-settings", openSettings);
    click("btn-settings-pause", openSettings);
    click("btn-help", () => $("modal-help").classList.remove("hidden"));
    click("btn-help-close", () => $("modal-help").classList.add("hidden"));
    click("btn-settings-close", closeSettings);
    click("btn-pause", pauseGame);
    click("btn-resume", resumeGame);
    click("btn-restart-pause", startRun);
    click("btn-menu-pause", toMenu);
    click("btn-replay", startRun);
    click("btn-menu-over", toMenu);
    click("btn-error-retry", () => location.reload());
    $("btn-sound").addEventListener("click", () => {
      ensureAudio();
      const on = S.settings.sfx || S.settings.music;
      S.settings.sfx = S.settings.music = !on;
      saveNow();
      applyAudioSettings();
      if (!on) sfx.click();
      toast(on ? "Đã tắt toàn bộ âm thanh" : "Đã bật âm thanh", "info");
    });
    $("shop-grid").addEventListener("click", (e) => {
      const buy = e.target.closest("[data-buy]");
      const eq = e.target.closest("[data-equip]");
      ensureAudio();
      if (buy) buyItem(buy.dataset.buy);
      else if (eq) equipTrail(eq.dataset.equip);
    });
    answerBtns.forEach((b) =>
      b.addEventListener("click", () => {
        ensureAudio();
        answerQuestion(+b.dataset.i);
      }),
    );
    // Settings
    $("set-sfx").addEventListener("change", (e) => {
      S.settings.sfx = e.target.checked;
      saveNow();
      applyAudioSettings();
    });
    $("set-music").addEventListener("change", (e) => {
      S.settings.music = e.target.checked;
      saveNow();
      applyAudioSettings();
    });
    $("set-shake").addEventListener("change", (e) => {
      S.settings.shake = e.target.checked;
      saveNow();
    });
    $("set-camdist").addEventListener("input", (e) => {
      S.settings.camDist = +e.target.value;
      $("camdist-val").textContent = S.settings.camDist.toFixed(1);
      markDirty();
    });
    document.querySelectorAll("#set-quality button").forEach((b) =>
      b.addEventListener("click", () => {
        S.settings.quality = b.dataset.q;
        saveNow();
        applyQuality();
        document
          .querySelectorAll("#set-quality button")
          .forEach((x) => x.classList.toggle("on", x === b));
        sfx.click();
      }),
    );
    $("btn-reset-data").addEventListener("click", () => {
      const btn = $("btn-reset-data");
      if (!resetArmed) {
        resetArmed = true;
        btn.innerHTML =
          '<i class="fa-solid fa-triangle-exclamation"></i> BẤM LẦN NỮA ĐỂ XÁC NHẬN XÓA';
        setTimeout(() => {
          resetArmed = false;
          btn.innerHTML =
            '<i class="fa-solid fa-trash"></i> XÓA TOÀN BỘ DỮ LIỆU';
        }, 3500);
        return;
      }
      resetArmed = false;
      S = JSON.parse(JSON.stringify(DEFAULT_SAVE));
      saveNow();
      applyAudioSettings();
      applyQuality();
      refreshMenuStats();
      btn.innerHTML = '<i class="fa-solid fa-trash"></i> XÓA TOÀN BỘ DỮ LIỆU';
      toast("Đã xóa toàn bộ dữ liệu. Bắt đầu lại từ đầu!", "info");
    });
    // Touch
    const tap = (id, fn) =>
      $(id).addEventListener("pointerdown", (e) => {
        e.preventDefault();
        ensureAudio();
        fn();
      });
    tap("t-left", () => moveLane(-1));
    tap("t-right", () => moveLane(1));
    tap("t-jump", doJump);
    tap("t-slide", doSlide);
    tap("t-skate", doSkate);
    // Vuốt trên canvas
    let swStart = null;
    const wrap = $("canvas-wrap");
    wrap.addEventListener("pointerdown", (e) => {
      ensureAudio();
      swStart = { x: e.clientX, y: e.clientY, t: performance.now() };
    });
    wrap.addEventListener("pointerup", (e) => {
      if (!swStart) return;
      const dx = e.clientX - swStart.x,
        dy = e.clientY - swStart.y;
      const dt = performance.now() - swStart.t;
      swStart = null;
      if (dt > 600) return;
      if (Math.abs(dx) < 24 && Math.abs(dy) < 24) {
        if (document.body.classList.contains("touch")) doJump();
        return;
      }
      if (Math.abs(dx) > Math.abs(dy)) moveLane(dx > 0 ? 1 : -1);
      else if (dy < 0) doJump();
      else doSlide();
    });
    wrap.addEventListener("contextmenu", (e) => e.preventDefault());
    // Bàn phím
    window.addEventListener("keydown", (e) => {
      const modalOpen =
        !$("modal-settings").classList.contains("hidden") ||
        !$("modal-help").classList.contains("hidden");
      if (e.code === "Escape") {
        e.preventDefault();
        ensureAudio();
        if (modalOpen) {
          closeSettings();
          $("modal-help").classList.add("hidden");
          return;
        }
        if (isRun()) pauseGame();
        else if (G.state === GS.PAUSED) resumeGame();
        else if (G.state === GS.SHOP) setState(GS.MENU);
        return;
      }
      if (modalOpen) return;
      const gameKeys = [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Space",
        "KeyA",
        "KeyD",
        "KeyW",
        "KeyS",
        "KeyZ",
      ];
      if (gameKeys.includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      ensureAudio();
      switch (e.code) {
        case "ArrowLeft":
        case "KeyA":
          moveLane(-1);
          break;
        case "ArrowRight":
        case "KeyD":
          moveLane(1);
          break;
        case "ArrowUp":
        case "KeyW":
        case "Space":
          if (G.state === GS.MENU) startRun();
          else doJump();
          break;
        case "ArrowDown":
        case "KeyS":
          doSlide();
          break;
        case "KeyZ":
          doSkate();
          break;
        case "Enter":
          if (G.state === GS.MENU) startRun();
          else if (G.state === GS.GAME_OVER) startRun();
          break;
      }
    });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && isRun()) pauseGame();
      flushSave();
    });
    window.addEventListener("beforeunload", flushSave);
    // Mẹo menu xoay vòng
    setInterval(() => {
      if (G.state !== GS.MENU) return;
      const el = $("menu-tip");
      el.classList.add("fade");
      setTimeout(() => {
        tipIdx = (tipIdx + 1) % MENU_TIPS.length;
        el.innerHTML =
          '<i class="fa-solid fa-lightbulb"></i> ' + MENU_TIPS[tipIdx];
        el.classList.remove("fade");
      }, 400);
    }, 6000);
    if (matchMedia("(pointer: coarse)").matches || "ontouchstart" in window)
      document.body.classList.add("touch");
  }

  /* =====================================================================
     KHU VỰC 20 - GAME LOOP (rAF, delta time / timeScale tách bạch)
     ===================================================================== */
  let lastT = 0,
    loopStarted = false;
  function loop(now) {
    requestAnimationFrame(loop);
    if (!lastT) lastT = now;
    const rawDt = clamp((now - lastT) / 1000, 0, 0.05);
    lastT = now;
    G.uiT += rawDt;
    // FPS EMA & tự giảm chất lượng
    if (rawDt > 0) G.fpsEma = lerp(G.fpsEma, 1 / rawDt, 0.05);
    if (
      isRun() &&
      !G.fpsWarned &&
      G.fpsEma < 42 &&
      G.uiT > 8 &&
      S.settings.quality !== "low"
    ) {
      G.fpsWarned = true;
      S.settings.quality = S.settings.quality === "high" ? "medium" : "low";
      applyQuality();
      saveNow();
      toast("Đã giảm chất lượng đồ họa để game mượt hơn", "info");
    }
    // Time scale mượt
    G.timeScale = damp(G.timeScale, G.tsTarget, 7, rawDt);
    const paused = G.state === GS.PAUSED;
    const qFreeze =
      G.state === GS.QUESTION ||
      G.state === GS.ANSWER_CORRECT ||
      G.state === GS.ANSWER_WRONG;
    const gameDt = paused || qFreeze ? 0 : rawDt * G.timeScale;
    const worldActive = isRun();
    // Tốc độ & quãng đường
    if (G.state === GS.PLAYING) {
      G.speed = Math.min(CFG.maxSpeed, G.speed + CFG.accel * gameDt);
    }
    let moveStep = 0;
    if (worldActive) {
      moveStep = G.speed * gameDt;
      G.dist += moveStep;
      G.score += moveStep * 2 * scoreMult();
      for (const seg of segs) {
        seg.group.position.z += moveStep;
        if (seg.group.position.z > 40) {
          seg.group.position.z -= CFG.segCount * CFG.segLen;
          recycleSeg(seg, seg.group.position.z > -CFG.graceDist);
        }
      }
      // Chu kỳ câu hỏi - chỉ tính khi PLAYING
      if (G.state === GS.PLAYING && QVALID.length && questionBag.length) {
        G.questionClock += gameDt;
        if (G.questionClock >= QUESTION_INTERVAL) {
          G.questionClock = 0;
          if (Math.random() < QUESTION_SPAWN_CHANCE) enterQuestion();
        }
      }
      updatePlayer(gameDt, G.uiT);
      updateCoins(gameDt, moveStep);
      updatePickups(G.uiT);
      updateCollisions(moveStep + 10 * gameDt);
      emitTrail(gameDt);
    }
    if (G.state === GS.GAME_OVER) {
      // Thế giới dừng dần, nhân vật ngã
      G.speed = damp(G.speed, 0, 4, rawDt);
      const ms = G.speed * rawDt;
      for (const seg of segs) seg.group.position.z += ms;
      if (G.crashT >= 0) G.crashT += rawDt;
      if (G.overDelay > 0) {
        G.overDelay -= rawDt;
        if (G.overDelay <= 0) showGameOverScreen();
      }
      updateCoins(0, ms);
    }
    if (!paused) {
      updateMovingTrains(
        worldActive ? gameDt : 0,
        worldActive ? moveStep : 0,
        rawDt,
      );
      updateParticles(
        worldActive
          ? qFreeze
            ? rawDt
            : gameDt
          : G.state === GS.GAME_OVER ||
              G.state === GS.MENU ||
              G.state === GS.SHOP ||
              G.state === GS.LOADING ||
              G.state === GS.INTRO
            ? rawDt
            : 0,
        worldActive ? moveStep : 0,
      );
      if (G.state === GS.MENU || G.state === GS.SHOP || G.state === GS.LOADING)
        updateMenuScene(rawDt, G.uiT);
      else if (G.state === GS.INTRO) updateIntro(rawDt, G.uiT);
      updateCharacter(paused ? 0 : worldActive ? gameDt : rawDt, G.uiT);
      updateDog(
        G.state === GS.INTRO || G.state === GS.GAME_OVER
          ? rawDt
          : worldActive
            ? gameDt
            : 0,
        G.uiT,
      );
      // Mây trôi & đèn nhấp nháy (không trong pause)
      for (const c of clouds) {
        c.position.x += rawDt * 0.6;
        if (c.position.x > 70) c.position.x = -70;
      }
      for (const seg of segs)
        for (const l of seg.lamps)
          l.glow.material.opacity =
            0.6 + Math.sin(G.uiT * 2.3 + seg.idx * 3) * 0.15;
    }
    updateQuestionTimers(paused ? 0 : rawDt);
    updateCamera(rawDt, G.uiT);
    updateHUD();
    // Lưu định kỳ
    G.saveTimer += rawDt;
    if (G.saveTimer > 4) {
      G.saveTimer = 0;
      flushSave();
    }
    renderer.render(scene, camera);
  }

  /* =====================================================================
     KHU VỰC 21 - KHỞI ĐỘNG & XỬ LÝ LỖI CDN / WEBGL
     ===================================================================== */
  function setLoad(pct, label) {
    $("load-fill").style.width = pct + "%";
    $("load-status").textContent = label;
  }
  function showError(msg) {
    ALL_SCREENS.forEach((id) => $(id).classList.add("hidden"));
    $("error-msg").textContent = msg;
    $("screen-error").classList.remove("hidden");
    document.body.dataset.state = "ERROR";
  }
  function ensureThreeFallback() {
    return new Promise((res) => {
      if (window.THREE) return res(true);
      const s = document.createElement("script");
      s.src = "https://unpkg.com/three@0.128.0/build/three.min.js";
      s.onload = () => res(!!window.THREE);
      s.onerror = () => res(false);
      document.head.appendChild(s);
      setTimeout(() => res(!!window.THREE), 9000);
    });
  }
  async function boot() {
    try {
      setLoad(6, "Đang kiểm tra thư viện 3D...");
      if (!window.THREE) {
        setLoad(10, "CDN chính lỗi - thử CDN dự phòng...");
        const ok = await ensureThreeFallback();
        if (!ok) {
          showError(
            "Không tải được thư viện Three.js từ CDN. Hãy kiểm tra kết nối mạng rồi bấm THỬ LẠI.",
          );
          return;
        }
      }
      await nextFrame();
      setLoad(22, "Đang khởi tạo renderer WebGL...");
      try {
        initThree();
      } catch (e) {
        console.error(e);
        showError(
          "Trình duyệt của bạn không hỗ trợ WebGL hoặc đã bị tắt tăng tốc phần cứng. Hãy thử Chrome/Edge/Firefox bản mới nhất.",
        );
        return;
      }
      await nextFrame();
      setLoad(40, "Đang vẽ texture bằng Canvas API...");
      buildTextures();
      buildMaterials();
      await nextFrame();
      setLoad(58, "Đang xây dựng thành phố & đường ray...");
      buildWorld();
      await nextFrame();
      setLoad(76, "Đang dựng nhân vật học sinh...");
      buildCharacter();
      await nextFrame();
      setLoad(90, "Đang kết nối giao diện & âm thanh...");
      initPopups();
      bindUI();
      applyAudioSettings();
      refreshMenuStats();
      await nextFrame();
      setLoad(100, "Sẵn sàng!");
      await new Promise((r) => setTimeout(r, 350));
      setState(GS.MENU);
      if (!loopStarted) {
        loopStarted = true;
        requestAnimationFrame(loop);
      }
    } catch (err) {
      console.error("[BOOT] Lỗi khởi động:", err);
      showError(
        "Lỗi khởi động không mong muốn: " +
          (err && err.message ? err.message : err),
      );
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
