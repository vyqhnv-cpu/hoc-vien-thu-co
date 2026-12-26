// Full 15-question dataset wrapped into 5 interactive RPG mini-games

export const STAGES_META = [
  { id: 0, code: 'I', name: 'Lễ Phân Loại', subtitle: 'Nhập học & Chọn Nhà' },
  { id: 1, code: 'II', name: 'Thư Viện Hạn Chế', subtitle: 'Tích lũy thần chú' },
  { id: 2, code: 'III', name: 'Xoay Thời Gian', subtitle: 'Rèn luyện pháp lực' },
  { id: 3, code: 'IV', name: 'Gương Ảo Ảnh', subtitle: 'Phát triển nội tâm' },
  { id: 4, code: 'V', name: 'Đánh Boggart', subtitle: 'Phòng Chống Hắc Ám' },
];

export const Q1_AGE_OPTIONS = [
  { value: '18-20', label: '18-20', badge: 'Năm Nhất', tier: 'green' },
  { value: '21-24', label: '21-24', badge: 'Huynh Trưởng', tier: 'blue' },
  { value: '25-27', label: '25-27', badge: 'Thần Sáng', tier: 'purple' },
  { value: '28-30', label: '28-30', badge: 'Giáo Sư', tier: 'gold' },
];

export const Q2_JOB_OPTIONS = [
  { value: 'Sinh viên', label: 'Sinh viên', icon: '🎓', equipName: 'Mũ Phân Loại' },
  { value: 'Mới đi làm (dưới 2 năm)', label: 'Mới đi làm (dưới 2 năm)', icon: '💼', equipName: 'Huy Hiệu Tập Sự' },
  { value: 'Đã đi làm (từ 2 năm)', label: 'Đã đi làm (từ 2 năm)', icon: '🪄', equipName: 'Ấn Bộ Pháp Thuật' },
  { value: 'Làm tự do / kinh doanh', label: 'Làm tự do / kinh doanh', icon: '🦉', equipName: 'Chủ Tiệm Hẻm Xéo' },
];

export const SKILL_MONSTERS = [
  {
    value: '🗣️ Giao tiếp, diễn đạt',
    monsterName: 'Boggart Miệng Khóa',
    emoji: '🗣️',
    color: '#ef4444',
    taunt: '“Định đọc thần chú mà cứ ấp úng thế hả?!”',
    cardTitle: 'BẬC THẦY NGÔN TỪ',
    bookTopic: 'Giao tiếp sắc bén & diễn đạt thuyết phục',
    quiz: {
      question: '“Giao tiếp giỏi chỉ cần nói thật to át cả Đại Sảnh Đường, chẳng cần nghe ai nói gì hết!” — Lời dụ của Boggart là Đúng hay Sai?',
      answer: false,
      explainRight: 'Protego chuẩn xác! Lắng nghe mới là phép màu mở khóa mọi cuộc trò chuyện.',
      explainWrong: 'Dính bùa rồi! Chỉ nói mà không nghe thì chẳng ai muốn trò chuyện cùng đâu.',
    },
  },
  {
    value: '💰 Quản lý tiền bạc',
    monsterName: 'Yêu Tinh Rỗng Ví',
    emoji: '💰',
    color: '#f59e0b',
    taunt: '“Túi vàng Galleon chưa hết tháng đã kêu leng keng kìa!”',
    cardTitle: 'CHỦ NHÂN KHO VÀNG',
    bookTopic: 'Quản lý tài chính cá nhân & đầu tư thông minh',
    quiz: {
      question: '“Chỉ cần kiếm gấp đôi số vàng Galleon là tự động giàu to, khỏi cần quản lý chi tiêu cho mệt!” — Yêu Tinh nói Đúng hay Sai?',
      answer: false,
      explainRight: 'Quá tỉnh táo! Kiếm nhiều mà không quản lý chi tiêu thì kho vàng nào cũng cạn.',
      explainWrong: 'Bị Yêu Tinh gài bẫy rồi! Không kiểm soát chi tiêu thì kiếm bao nhiêu cũng bay sạch.',
    },
  },
  {
    value: '🧭 Định hướng sự nghiệp',
    monsterName: 'Sương Mù Lạc Hướng',
    emoji: '🧭',
    color: '#3b82f6',
    taunt: '“Rẽ lối nào đây phù thủy trẻ? Đố bạn biết đấy!”',
    cardTitle: 'NGƯỜI DẪN ĐƯỜNG SAO',
    bookTopic: 'Định hướng sự nghiệp & phát triển năng lực lõi',
    quiz: {
      question: '“Cứ đóng cửa ngồi đoán trong ký túc xá là tự khắc thấy rõ con đường sự nghiệp, khỏi cần đi trải nghiệm!” — Đúng hay Sai?',
      answer: false,
      explainRight: 'Chuẩn không cần chỉnh! Con đường chỉ hiện rõ khi bạn dám bước ra trải nghiệm thực tế.',
      explainWrong: 'Trúng sương mù rồi! Chỉ ngồi đoán trong phòng càng khiến mọi thứ mờ mịt hơn.',
    },
  },
  {
    value: '💭 Hiểu và kiểm soát cảm xúc',
    monsterName: 'Bão Tố Giám Ngục',
    emoji: '💭',
    color: '#8b5cf6',
    taunt: '“Một chuyện nhỏ xíu cũng đủ hút sạch niềm vui của bạn!”',
    cardTitle: 'NGƯỜI GỌI THẦN HỘ MỆNH',
    bookTopic: 'Trí tuệ cảm xúc & làm chủ nội tâm',
    quiz: {
      question: '“Muốn làm chủ cảm xúc thì mỗi lần buồn hay giận cứ nuốt hết vào trong, cấm không được bộc lộ!” — Đúng hay Sai?',
      answer: false,
      explainRight: 'Expecto Patronum! Làm chủ cảm xúc là gọi tên và điều hướng nó, không phải đè nén.',
      explainWrong: 'Bị Giám Ngục hút năng lượng rồi! Đè nén càng lâu càng dễ bùng nổ đấy.',
    },
  },
  {
    value: '❤️ Xây dựng các mối quan hệ (tình cảm, bạn bè, gia đình)',
    monsterName: 'Bóng Ma Cô Đơn',
    emoji: '❤️',
    color: '#ec4899',
    taunt: '“Càng lớn càng khó tìm được người thật sự hiểu mình nhỉ?”',
    cardTitle: 'NGƯỜI KẾT NỐI TÂM HỒN',
    bookTopic: 'Thấu hiểu con người & xây dựng mối quan hệ sâu',
    quiz: {
      question: '“Muốn ai cũng quý mình thì chuyện gì họ nhờ cũng gật, đừng bao giờ đặt ranh giới kẻo mất lòng!” — Đúng hay Sai?',
      answer: false,
      explainRight: 'Chuẩn bài! Ranh giới lành mạnh mới giúp các mối quan hệ bền lâu và dễ thở.',
      explainWrong: 'Dính bùa rồi! Cứ chiều hết mình mà quên ranh giới thì chính bạn sẽ kiệt sức.',
    },
  },
  {
    value: '⏰ Quản lý thời gian, kỷ luật bản thân',
    monsterName: 'Boggart Trì Hoãn',
    emoji: '⏰',
    color: '#10b981',
    taunt: '“Lướt thêm 5 phút nữa thôi, mai làm cũng kịp mà...”',
    cardTitle: 'CHỦ NHÂN XOAY THỜI GIAN',
    bookTopic: 'Kỷ luật bản thân & quản lý năng lượng',
    quiz: {
      question: '“Cứ nằm đợi tới ngày đẹp trời có thật nhiều cảm hứng rồi mới bắt tay làm là cách hay nhất để hết trì hoãn!” — Đúng hay Sai?',
      answer: false,
      explainRight: 'Đỡ đòn xuất sắc! Bắt tay làm bước nhỏ trước thường mới là tia lửa kéo cảm hứng tới.',
      explainWrong: 'Dính bùa trì hoãn rồi! Đợi cảm hứng là đợi tới mùa quýt luôn đó.',
    },
  },
  {
    value: '🧠 Tư duy phản biện, ra quyết định',
    monsterName: 'Mê Cung Bùa Lú',
    emoji: '🧠',
    color: '#6366f1',
    taunt: '“Chọn A sợ sai, chọn B sợ tiếc, đứng yên luôn đi!”',
    cardTitle: 'HỌC GIẢ SÁNG SUỐT',
    bookTopic: 'Tư duy phản biện & ra quyết định sắc bén',
    quiz: {
      question: '“Tin nào trên Nhật Báo hay mạng xã hội có cả trăm nghìn lượt thích thì chắc chắn đúng 100%, khỏi cần kiểm chứng!” — Đúng hay Sai?',
      answer: false,
      explainRight: 'Quá sắc bén! Tin lan truyền mạnh chưa chắc đã thật, luôn cần kiểm chứng nguồn tin.',
      explainWrong: 'Dính Bùa Lú rồi! Số đông chia sẻ nhiều không có nghĩa là sự thật.',
    },
  },
  {
    value: '💪 Tự tin, xây dựng hình ảnh cá nhân',
    monsterName: 'Ảo Ảnh Tự Ti',
    emoji: '💪',
    color: '#f97316',
    taunt: '“Người ta giỏi phép thế kia, bạn bước ra làm gì?”',
    cardTitle: 'NGÔI SAO PHÁP THUẬT',
    bookTopic: 'Xây dựng sự tự tin & thương hiệu cá nhân',
    quiz: {
      question: '“Sự tự tin bền vững đến từ việc rèn luyện năng lực và giữ những lời hứa nhỏ với chính mình mỗi ngày!” — Lần này Đúng hay Sai?',
      answer: true,
      explainRight: 'Chính xác! Tự tin thật sự được xây từ hành động mỗi ngày chứ không phải chờ may mắn.',
      explainWrong: 'Bị đánh lừa ngược rồi! Câu này là sự thật đấy — tự tin được rèn mỗi ngày!',
    },
  },
];

export const Q6_WEAPONS = [
  { value: 'Đọc sách', label: 'Đọc sách', skillName: 'Thần Chú Cổ Thư', icon: '📚', dmg: 250 },
  { value: 'Xem video/podcast', label: 'Xem video / podcast', skillName: 'Tưởng Ký Âm Thanh', icon: '🎧', dmg: 250 },
  { value: 'Đi học khóa', label: 'Đi học khóa', skillName: 'Lớp Học Pháp Thuật', icon: '🏫', dmg: 250 },
  { value: 'Hỏi người đi trước', label: 'Hỏi người đi trước', skillName: 'Thỉnh Giáo Giáo Sư', icon: '🧙', dmg: 250 },
  { value: 'Chưa làm gì cả', label: 'Chưa làm gì cả', skillName: 'Lumos Thử Sức', icon: '✨', dmg: 250 },
];

export const Q7_FREQUENCY = [
  { value: 'Mỗi tuần', label: 'Mỗi tuần', dialLabel: 'Học Giả Xuất Sắc (O)', icon: '🔥' },
  { value: 'Mỗi tháng', label: 'Mỗi tháng', dialLabel: 'Vượt Kỳ Vọng (E)', icon: '🌙' },
  { value: 'Vài cuốn mỗi năm', label: 'Vài cuốn mỗi năm', dialLabel: 'Chấp Nhận Được (A)', icon: '🍃' },
  { value: 'Hầu như không đọc', label: 'Hầu như không đọc', dialLabel: 'Mới Nhập Học', icon: '💤' },
];

export const Q8_CHAINS = [
  { value: 'Không có thời gian', label: 'Không có thời gian', icon: '⏳' },
  { value: 'Không biết chọn cuốn nào', label: 'Không biết chọn cuốn nào', icon: '❓' },
  { value: 'Đọc xong không áp dụng được', label: 'Đọc xong không áp dụng được', icon: '🧩' },
  { value: 'Dễ chán, không đọc hết', label: 'Dễ chán, không đọc hết', icon: '😴' },
  { value: 'Sách tiếng Anh khó đọc', label: 'Sách tiếng Anh khó đọc', icon: '🌐' },
  { value: 'Không gặp khó khăn gì', label: 'Không gặp khó khăn gì', icon: '✨' },
];

export const Q9_SOURCES = [
  { value: 'Bạn bè giới thiệu', label: 'Bạn bè giới thiệu', spot: 'Quán Ba Cây Chổi', icon: '🍺' },
  { value: 'TikTok/Facebook/YouTube', label: 'TikTok / Facebook / YouTube', spot: 'Nhật Báo Tiên Tri', icon: '🗞️' },
  { value: 'Review trên mạng', label: 'Review trên mạng', spot: 'Khu Hạn Chế', icon: '📜' },
  { value: 'Lên Shopee/Tiki tự tìm', label: 'Lên Shopee / Tiki tự tìm', spot: 'Hẻm Xéo', icon: '🛍️' },
  { value: 'Hiệu sách', label: 'Hiệu sách', spot: 'Phú Quý & Cơ Hàn', icon: '🏛️' },
];

export const Q10_EXPECTATIONS = [
  { value: 'Biết có nên đọc hay không', label: 'Biết có nên đọc hay không', scrollName: 'Sách Soi Thật Giả', icon: '🔍' },
  { value: 'Hiểu nhanh nội dung chính', label: 'Hiểu nhanh nội dung chính', scrollName: 'Sách Tóm Lược Nhanh', icon: '⚡' },
  { value: 'Biết cách áp dụng vào đời sống', label: 'Biết cách áp dụng vào đời sống', scrollName: 'Sách Thực Hành Phép', icon: '🛠️' },
  { value: 'Gợi ý sách theo vấn đề đang gặp', label: 'Gợi ý sách theo vấn đề đang gặp', scrollName: 'Sách Giải Bùa Mê', icon: '🎯' },
];

export const Q11_FREE_TIME = [
  { value: 'Dưới 30 phút', label: 'Dưới 30 phút', sandPercent: 20 },
  { value: '30 phút - 1 giờ', label: '30 phút - 1 giờ', sandPercent: 45 },
  { value: '1-2 giờ', label: '1-2 giờ', sandPercent: 72 },
  { value: 'Trên 2 giờ', label: 'Trên 2 giờ', sandPercent: 95 },
];

export const Q12_TIME_SLOTS = [
  { value: 'Sáng sớm', label: 'Sáng sớm', icon: '🌅' },
  { value: 'Giờ nghỉ trưa', label: 'Giờ nghỉ trưa', icon: '☀️' },
  { value: 'Buổi tối', label: 'Buổi tối', icon: '🌙' },
  { value: 'Cuối tuần', label: 'Cuối tuần', icon: '🏮' },
  { value: 'Không cố định', label: 'Không cố định', icon: '☁️' },
];

export const Q13_VALUES = [
  { value: '🏠 Ổn định, an toàn', label: 'Ổn định, an toàn', icon: '🏠', gemColor: '#60a5fa' },
  { value: '🕊️ Tự do, tự chủ', label: 'Tự do, tự chủ', icon: '🕊️', gemColor: '#34d399' },
  { value: '👨‍👩‍👧 Gia đình', label: 'Gia đình', icon: '👨‍👩‍👧', gemColor: '#f59e0b' },
  { value: '🚀 Thành công, sự nghiệp', label: 'Thành công, sự nghiệp', icon: '🚀', gemColor: '#f43f5e' },
  { value: '🧘 Bình an nội tâm', label: 'Bình an nội tâm', icon: '🧘', gemColor: '#a78bfa' },
  { value: '🤝 Các mối quan hệ, tình cảm', label: 'Các mối quan hệ, tình cảm', icon: '🤝', gemColor: '#ec4899' },
  { value: '📖 Học hỏi, phát triển bản thân', label: 'Học hỏi, phát triển bản thân', icon: '📖', gemColor: '#fbbf24' },
];

export const Q14_RELIGION = [
  'Phật giáo',
  'Công giáo',
  'Tin lành',
  'Cao Đài / Hòa Hảo',
  'Hồi giáo',
  'Thờ cúng ông bà (không theo tôn giáo cụ thể)',
  'Không theo tôn giáo',
  'Không muốn trả lời',
];
