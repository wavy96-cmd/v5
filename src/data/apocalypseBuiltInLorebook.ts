import type { ApocalypseSubMode, WorldLorebookEntry } from '../types/ark';

export const APOCALYPSE_BUILTIN_ID_PREFIX = 'apocalypse_builtin_';

export const DEFAULT_APOCALYPSE_SUB_MODE: ApocalypseSubMode = 'hybrid_base';

export interface ApocalypseSubModeMeta {
  id: ApocalypseSubMode;
  modeNumber: 1 | 2 | 3;
  shortLabel: string;
  title: string;
  subtitle: string;
  badge: string;
  promptDirective: string;
  defaultOpeningIdea: string;
}

export const APOCALYPSE_SUB_MODES: ApocalypseSubModeMeta[] = [
  {
    id: 'ability_evolution',
    modeNumber: 1,
    shortLabel: 'Chế độ 1',
    title: 'Dị Năng Đa Hệ & Săn Tinh Hạch',
    subtitle:
      'Thức tỉnh dị năng đa dạng — Không Gian/Thời Gian, Cơ Giới, Tử Linh, Tâm Linh, Khái Niệm — săn tinh hạch tiến hóa Cấp 1–7.',
    badge: 'Tiến hóa Cấp 1–7',
    promptDirective:
      'CHẾ ĐỘ CHƠI MẠT THẾ ĐANG BẬT: [CHẾ ĐỘ 1 — DỊ NĂNG ĐA HỆ & SĂN TINH HẠCH]. Trọng tâm vào thức tỉnh & phát triển dị năng đa hệ phong phú (Không Gian Trữ Vật, Thời Gian, Trọng Lực/Từ Trường, Nguyên Tố, Tử Linh, Cơ Giới/Technopath, Ngự Thú, Mộc Hệ, Tâm Linh/Ảo Ảnh, Sao Chép, Độc Tố, Khái Niệm/Nhân Quả), săn Tang Thi Biến Dị & Quái Thú Đột Biến thu hoạch Tinh Hạch (Crystal Core) để đột phá thang tiến hóa Cấp 1 → Cấp 7, vơ vét kho vật tư và lập tổ đội dị năng giả.',
    defaultOpeningIdea:
      'Ngày thứ 3 sau Đại Biến Sương Đỏ, tôi vừa thức tỉnh dị năng hiếm và săn được viên Tinh Hạch đầu tiên giữa siêu thị đổ nát đầy tang thi biến dị.',
  },
  {
    id: 'hardcore_survival',
    modeNumber: 2,
    shortLabel: 'Chế độ 2',
    title: 'Sinh Tồn Khắc Nghiệt & Thiên Tai',
    subtitle:
      'Thực tế khan hiếm nước sạch/xăng/thuốc, độ xe bọc thép, sinh tồn qua Mưa Axit, Sương Đỏ & Mùa Đông Vĩnh Cửu.',
    badge: 'Thực tế · Độ xe',
    promptDirective:
      'CHẾ ĐỘ CHƠI MẠT THẾ ĐANG BẬT: [CHẾ ĐỘ 2 — SINH TỒN KHẮC NGHIỆT & THIÊN TAI KÉP]. Nặng tính sinh tồn thực tế, hạn chế yếu tố siêu nhiên/dị năng (nhân vật chính và phần lớn nhân loại là Người thường dựa vào trí tuệ, kỹ năng, súng đạn và trang bị thực tế). Trọng tâm vào khan hiếm nước sạch, lương thực đóng hộp, xăng dầu, thuốc kháng sinh, đạn dược, độ Xe Bọc Thép thành pháo đài di động, cảnh giác băng cướp đường phố và chuẩn bị ứng phó Đêm Sương Đỏ, Mưa Axit, Bão Bụi, Mùa Đông Vĩnh Cửu (-40°C).',
    defaultOpeningIdea:
      'Chiếc bán tải độ giáp thép chỉ còn chưa đầy nửa bình dầu giữa cao tốc bỏ hoang, bầu trời bắt đầu chuyển màu báo hiệu đợt Mưa Axit sắp ập xuống.',
  },
  {
    id: 'hybrid_base',
    modeNumber: 3,
    shortLabel: 'Chế độ 3 · Mặc định',
    title: 'Tổng Hợp · Xây Dựng Căn Cứ',
    subtitle:
      'Kết hợp Dị năng đa hệ săn tinh hạch + Xây dựng căn cứ 4 hạng mục, vườn thủy canh, độ xe bọc thép & chiêu mộ nhân tài.',
    badge: 'Khuyên dùng',
    promptDirective:
      'CHẾ ĐỘ CHƠI MẠT THẾ ĐANG BẬT: [CHẾ ĐỘ 3 — TỔNG HỢP · XÂY DỰNG CĂN CỨ & DỊ NĂNG ĐA HỆ]. Kết hợp hài hòa giữa thức tỉnh dị năng đa hệ săn Tinh Hạch tiến hóa (Cấp 1–7, Không Gian Trữ Vật) với xây dựng & nâng cấp Căn Cứ Sinh Tồn (4 hạng mục: Tường rào/Bẫy phòng thủ, Điện mặt trời/Lọc nước tuần hoàn, Kho vũ khí/Xưởng độ xe, Vườn thủy canh khép kín), quản lý kho lương thực/nước/xăng/thuốc/đạn, chiêu mộ nhân tài (Bác sĩ, Kỹ sư, Xạ thủ, Đầu bếp, Dị năng giả hỗ trợ) và ứng phó các chu kỳ Thiên Tai Kép.',
    defaultOpeningIdea:
      'Đứng trên nóc khu chung cư kiên cố ven đô, tôi vừa mở rộng Không Gian Trữ Vật vừa lên kế hoạch gia cố tường rào, lắp pin mặt trời, trồng vườn thủy canh và chiêu mộ bác sĩ, kỹ sư trước Đêm Sương Đỏ.',
  },
];

export function getApocalypseSubModeMeta(
  subMode?: ApocalypseSubMode | string | null,
): ApocalypseSubModeMeta {
  return (
    APOCALYPSE_SUB_MODES.find((m) => m.id === subMode) ||
    APOCALYPSE_SUB_MODES[2]
  );
}

export function buildApocalypseSubModePromptBlock(
  subMode?: ApocalypseSubMode | string | null,
): string {
  const meta = getApocalypseSubModeMeta(subMode);
  return [
    `[CHẾ ĐỘ MẠT THẾ ĐƯỢC NGƯỜI CHƠI CHỌN — BẮT BUỘC TUÂN THỦ: ${meta.shortLabel.toUpperCase()} · ${meta.title.toUpperCase()}]`,
    meta.promptDirective,
    '- Mọi diễn biến mở màn, thử thách, vật tư, hệ thống sức mạnh và khối <mvu_state> (trường `apocalypse`) PHẢI bám sát 100% chế độ đã chọn ở trên.',
  ].join('\n');
}

export const APOCALYPSE_BUILTIN_LOREBOOK_META = {
  name: 'Mạt Thế Sinh Tồn · 3 Chế Độ Tự Chọn (Bản V2)',
  entryCount: 9,
  version: '2.0',
  description:
    'Lorebook tích hợp sẵn đầy đủ 9 mục: Quy tắc 3 chế độ tự chọn, Thang tiến hóa Cấp 1–7 & Tinh Hạch, Dị năng đa hệ mở rộng (Không Gian/Thời Gian, Cơ Giới, Tử Linh, Tâm Linh, Khái Niệm), Sinh tồn thực tế & Độ xe bọc thép, Xây dựng Căn cứ 4 hạng mục & Chiêu mộ nhân tài, Quái vật biến dị, Chu kỳ Thiên tai kép và Bản đồ phe phái.',
};

interface RawBuiltInEntry {
  uid: number;
  comment: string;
  key: string[];
  content: string;
  order: number;
  constant: boolean;
  position: number;
  depth: number;
}

const RAW_APOCALYPSE_ENTRIES: RawBuiltInEntry[] = [
  {
    uid: 0,
    comment:
      '[HỆ THỐNG] Quy Tắc Thế Giới & 3 Chế Độ Chơi Tự Chọn · Mạt Thế Sinh Tồn',
    key: [
      'mạt thế',
      'tận thế',
      'tang thi',
      'zombie',
      'căn cứ',
      'dị năng',
      'tinh hạch',
      'sương đỏ',
      'mvu',
    ],
    content:
      '[BỐI CẢNH & QUY TẮC MVU MẠT THẾ SINH TỒN — HỖ TRỢ 3 CHẾ ĐỘ TỰ CHỌN]\n- Thế giới hậu tận thế sau Đại Biến: Trật tự văn minh sụp đổ, thành phố đổ nát, tài nguyên khan hiếm, con người vừa phải đối mặt với thiên tai biến dị vừa phải đề phòng lòng người hiểm ác.\n- 3 Chế Độ Chơi (Sub-modes) Linh Hoạt Theo Lựa Chọn Của Người Chơi:\n  + [Chế Độ 1 — Tận Thế Tang Thi & Dị Năng Tiến Hóa]: Tập trung săn tang thi biến dị lấy Tinh Hạch thăng cấp dị năng (từ Cấp 1 đến Cấp 7), dùng Không Gian Trữ Vật vơ vét siêu thị/kho quân sự và lập đội dị năng giả. Hỗ trợ đa dạng hàng chục loại dị năng từ Nguyên Tố, Không Gian – Thời Gian, Trọng Lực – Từ Trường, Triệu Hồi & Cơ Giới, Tâm Linh – Ảo Ảnh, Sinh Học – Độc Tố cho đến Dị Năng Khái Niệm & Nhân Quả!\n  + [Chế Độ 2 — Sinh Tồn Khắc Nghiệt & Thiên Tai Kép]: Nặng tính thực tế, hạn chế yếu tố siêu nhiên — tập trung tìm nước sạch, xăng dầu, thuốc kháng sinh, độ xe bọc thép và sinh tồn qua Mưa Axit, Băng Giá Vĩnh Cửu hay Bão Bụi.\n  + [Chế Độ 3 — Tổng Hợp Toàn Diện (Dị Năng + Xây Dựng Căn Cứ & Sinh Tồn)]: Kết hợp cả hai — vừa thức tỉnh dị năng đa hệ săn tinh hạch, vừa quản lý tài nguyên căn cứ, chiêu mộ nhân tài và ứng phó thiên tai theo mùa.\n- Đồng bộ MVU bắt buộc: Cập nhật chính xác *Cấp bậc Thức tỉnh / Dị năng*, *Tình trạng Căn cứ* (Tường rào · Điện/Nước · Kho lương thực & Đạn dược), *Nhân lực / Đồng đội* (kèm nghề nghiệp & độ trung thành) và *Chu kỳ Thiên tai / Nguy cơ*.',
    order: 100,
    constant: true,
    position: 0,
    depth: 4,
  },
  {
    uid: 1,
    comment:
      '[Chế Độ 1 · Hệ Thống & Dị Năng Cốt Lõi] Tiến Hóa Tinh Hạch, Không Gian – Thời Gian & Nguyên Tố',
    key: [
      'dị năng',
      'thức tỉnh',
      'tinh hạch',
      'không gian trữ vật',
      'thời gian',
      'trọng lực',
      'từ trường',
      'lôi hệ',
      'hỏa hệ',
      'băng hệ',
      'nhất giai',
      'thất giai',
    ],
    content:
      'Hệ Thống Tiến Hóa Dị Năng & Nhóm Dị Năng Vật Lý · Không Gian · Nguyên Tố (Chế Độ 1 & 3):\n- Thang Cấp Tiến Hóa: Cấp 1 (Nhất Giai) -> Cấp 2 -> Cấp 3 -> Cấp 4 -> Cấp 5 -> Cấp 6 -> Cấp 7 (Thất Giai / Bán Thần đủ sức san phẳng cả thi triều hàng vạn con).\n- Tinh Hạch (Crystal Core): Kết tinh năng lượng trong não tang thi biến dị và quái thú đột biến — dùng hấp thụ thăng cấp dị năng hoặc làm tiền tệ cứng.\n- Nhóm Dị Năng Không Gian · Thời Gian & Lực Trường:\n  + Không Gian Hệ: Túi trữ vật ngưng đọng thời gian (giữ đồ ăn nóng hổi, cất hàng tấn lương thực/vũ khí), dịch chuyển tức thời, trảm không gian xé rách phòng ngự.\n  + Thời Gian Hệ (Hiếm): Làm chậm vùng thời gian quanh kẻ địch, gia tốc phản xạ bản thân, quay ngược trạng thái thương tích trong 5 giây.\n  + Trọng Lực & Từ Trường: Ép bẹp cả bầy tang thi xuống đất bằng trọng lực gấp 50 lần, điều khiển kim loại/đạn pháo bay lơ lửng như bão sắt.\n- Nhóm Nguyên Tố Công Phá: Lôi · Hỏa · Băng · Phong · Thổ · Ánh Sáng · Bóng Tối (ẩn nấp trong bóng râm, ám sát không tiếng động).',
    order: 97,
    constant: false,
    position: 1,
    depth: 4,
  },
  {
    uid: 2,
    comment:
      '[Chế Độ 1 · Dị Năng Mở Rộng A] Triệu Hồi Tang Thi, Cơ Giới Hóa, Ngự Thú & Mộc Hệ',
    key: [
      'triệu hồi',
      'tử linh',
      'cơ giới',
      'ngự thú',
      'mộc hệ',
      'thực vật',
      'hợp kim',
      'giáp',
      'dị năng đặc biệt',
    ],
    content:
      "Các Hệ Dị Năng Triệu Hồi, Công Nghệ & Tự Nhiên (Đa Dạng Lối Chơi Chế Độ 1):\n- Tử Linh & Khống Chế Tang Thi: Biến tang thi biến dị hoặc Boss vừa hạ gục thành 'Thi Vệ' trung thành tuyệt đối, xây dựng quân đoàn bất tử của riêng mình.\n- Cơ Giới & Tạo Vật (Technopath): Chạm tay vào phế liệu sắt thép để lắp ráp ngay súng railgun, drone trinh sát, giáp cơ khí hoặc biến xe thường thành chiến xa tận thế.\n- Ngự Thú & Khế Ước Quái Vật: Giao tiếp và thuần hóa các loài thú đột biến (hổ răng kiếm, ưng khổng lồ, chó săn biến dị) làm tọa kỵ và chiến hữu.\n- Mộc Hệ & Điều Khiển Thực Vật: Gọi dây leo gai khổng lồ trói chặt kẻ địch, biến khu đổ nát thành rừng rậm phòng thủ và thúc đẩy cây lương thực nảy mầm tức thì.",
    order: 96,
    constant: false,
    position: 1,
    depth: 4,
  },
  {
    uid: 3,
    comment:
      '[Chế Độ 1 · Dị Năng Mở Rộng B] Tâm Linh · Ảo Ảnh, Biến Hình, Độc Tố, Sao Chép & Khái Niệm',
    key: [
      'tâm linh',
      'ảo ảnh',
      'đọc suy nghĩ',
      'sao chép',
      'cướp đoạt',
      'độc tố',
      'huyết tộc',
      'biến hình',
      'may mắn',
      'khái niệm',
    ],
    content:
      'Các Hệ Dị Năng Siêu Nhiên Độc Lạ & Tự Chế (Chế Độ 1):\n- Tâm Linh & Ảo Ảnh (Psychic / Illusion): Đọc suy nghĩ người đối diện (bắt bài kẻ phản bội), thao túng ký ức, dựng ảo giác đánh lừa cả bầy tang thi lẫn đội quân đối địch.\n- Sao Chép & Thôn Phệ Dị Năng: Chạm vào hoặc đánh bại dị năng giả khác để sao chép năng lực của họ vào kho kỹ năng cá nhân (tối đa nhiều hệ cùng lúc).\n- Sinh Học · Độc Tố & Huyết Thống: Hóa sói/hóa rồng cận chiến, điều khiển sương độc ăn mòn, hoặc hệ Trị Liệu / Kháng Virus miễn nhiễm hoàn toàn vết cắn tang thi.\n- Dị Năng Khái Niệm & Nhân Quả (Cực Hiếm): Thao túng Xác Suất / Vận May (đạn địch luôn kẹt nòng, mở rương luôn ra đồ hiếm), Chuyển Đổi Vị Trí (Hoán đổi chỗ đứng với bất kỳ vật thể nào trong tầm mắt), hoặc Lời Nguyền Ngôn Linh (mệnh lệnh bằng giọng nói buộc mục tiêu tuân theo).',
    order: 95,
    constant: false,
    position: 1,
    depth: 4,
  },
  {
    uid: 4,
    comment:
      '[Chế Độ 2] Sinh Tồn Thực Tế: Khan Hiếm Vật Tư, Độ Xe Bọc Thép & Y Tế Mạt Thế',
    key: [
      'sinh tồn',
      'nước sạch',
      'xăng dầu',
      'kháng sinh',
      'độ xe',
      'xe bọc thép',
      'vơ vét',
      'siêu thị',
      'đạn dược',
      'giới nghiêm',
    ],
    content:
      'Quy Tắc Sinh Tồn Khắc Nghiệt (Áp dụng cho Chế Độ 2 & Chế Độ 3):\n- Tài Nguyên Sinh Tử: Nước sạch lọc tinh khiết, thực phẩm đóng hộp, nhiên liệu (xăng/dầu diesel), pin mặt trời, đạn dược và thuốc men (kháng sinh, băng gạc, huyết thanh ức chế virus).\n- Độ Phương Tiện (Apocalypse Vehicles): Biến xe bán tải, xe buýt hoặc xe tải hạng nặng thành pháo đài di động với giáp thép hàn kín, lưỡi ủi phá chướng ngại vật phía trước, lốp chống đạn và thùng chứa nhiên liệu phụ để xuyên qua vùng dịch.',
    order: 94,
    constant: false,
    position: 1,
    depth: 4,
  },
  {
    uid: 5,
    comment:
      '[Chế Độ 3] Xây Dựng Căn Cứ Sinh Tồn & Chiêu Mộ Nhân Tài Chuyên Môn',
    key: [
      'xây dựng căn cứ',
      'khu trú ẩn',
      'ga ngầm',
      'tường rào',
      'thủy canh',
      'chiêu mộ',
      'bác sĩ',
      'kỹ sư',
      'xạ thủ',
      'đầu bếp',
    ],
    content:
      'Cơ Chế Xây Dựng & Quản Lý Căn Cứ Trong MVU:\n- Địa Điểm Lập Căn Cứ: Trạm tàu điện ngầm kiên cố, chung cư cao tầng tự cung tự cấp, trường học có tường bao, kho quân sự cũ hoặc biệt thự đảo biệt lập.\n- 4 Hạng Mục Nâng Cấp Cốt Lõi: (1) Tường rào & Bẫy phòng thủ, (2) Hệ thống điện mặt trời & Lọc nước tuần hoàn, (3) Kho vũ khí & Xưởng sửa chữa, (4) Vườn trồng thủy canh / Chăn nuôi khép kín.\n- Dàn Nhân Tài Giá Trị Cao: Bác sĩ phẫu thuật, Kỹ sư cơ khí chế tạo vũ khí/độ xe, Xạ thủ bắn tỉa cảnh giới, Đầu bếp tối ưu khẩu phần và các Mỹ nhân thức tỉnh dị năng hỗ trợ/tinh thần.',
    order: 93,
    constant: false,
    position: 1,
    depth: 4,
  },
  {
    uid: 6,
    comment:
      '[Mối Đe Dọa · Quái Vật] Phân Loại Tang Thi Biến Dị & Thú Đột Biến',
    key: [
      'tang thi biến dị',
      'bạo quân',
      'liệp sát giả',
      'tang thi tinh thần',
      'thú đột biến',
      'bầy đàn',
      'thi triều',
    ],
    content:
      "Hệ Sinh Thái Quái Vật Hậu Tận Thế:\n- Tang Thi Thường (Cấp 0): Chậm chạp vào ban ngày nhưng nhạy cảm với tiếng động và mùi máu.\n- Liệp Sát Giả (Tốc Độ - Cấp 1–2): Bò bốn chân trên tường, móng vuốt sắc như dao, chuyên săn mồi đơn lẻ.\n- Bạo Quân (Sức Mạnh - Cấp 2–3): Cơ bắp phình to như xe tăng, da dày kháng đạn thường, có thể húc đổ tường gạch.\n- Tang Thi Tinh Thần / Triệu Hồi (Cấp 4+): Biết điều khiển hàng vạn tang thi cấp thấp tạo thành 'Thi Triều' (Zombie Horde) vây hãm các khu an toàn.\n- Thú & Thực Vật Đột Biến: Chó săn khổng lồ, quạ biến dị, dây leo ăn thịt người mọc kín các tòa nhà bỏ hoang.",
    order: 90,
    constant: false,
    position: 1,
    depth: 4,
  },
  {
    uid: 7,
    comment:
      '[Thiên Tai Kép] Đêm Sương Đỏ, Mưa Axit, Bão Bụi & Mùa Đông Vĩnh Cửu',
    key: [
      'sương đỏ',
      'mưa axit',
      'mùa đông',
      'bão bụi',
      'nắng nóng cực hạn',
      'thiên tai',
      'chu kỳ',
    ],
    content:
      'Các Chu Kỳ Thiên Tai Kép Buộc Căn Cứ Phải Chuẩn Bị Trước:\n- Đêm Sương Đỏ (Red Mist): Sương mù đỏ thẫm bao phủ thành phố khiến toàn bộ tang thi rơi vào trạng thái cuồng bạo gấp đôi và kích thích chúng tiến hóa.\n- Mưa Axit Ăn Mòn: Nước mưa chứa độc tố làm hỏng giáp xe, ô nhiễm nguồn nước lộ thiên và đốt cháy da thịt nếu không mặc đồ bảo hộ.\n- Mùa Đông Vĩnh Cửu (-40°C) & Nắng Nóng Cực Hạn (+55°C): Thử thách khắc nghiệt nhất về than sưởi, máy phát điện, cách nhiệt và dự trữ lương thực.',
    order: 88,
    constant: false,
    position: 1,
    depth: 4,
  },
  {
    uid: 8,
    comment:
      '[Thế Lực Con Người] Pháo Đài Quân Khu, Chợ Đen Tự Do & Băng Cướp Đường Phố',
    key: [
      'quân khu',
      'khu an toàn',
      'chợ đen',
      'băng cướp',
      'lính đánh thuê',
      'giáo phái tận thế',
      'phe phái',
    ],
    content:
      'Bản Đồ Phe Phái Loài Người Trong Mạt Thế:\n- Khu An Toàn Chính Quyền (Pháo Đài Quân Khu): Có quân đội, pháo hạng nặng và tường bê tông cao 15m, nhưng phân hóa giàu nghèo gay gắt — muốn vào khu nội thành phải nộp thuế tinh hạch hoặc có dị năng hiếm.\n- Chợ Đen & Hội Lính Đánh Thuê Tự Do: Nơi trao đổi vũ khí, bản đồ kho hàng, thông tin tình báo và nhận nhiệm vụ hộ tống.\n- Băng Cướp Đường Phố & Giáo Phái Tận Thế: Những kẻ tàn nhẫn chuyên phục kích các đoàn xe tiếp tế, cướp bóc căn cứ nhỏ và bắt cóc dị năng giả.',
    order: 85,
    constant: false,
    position: 1,
    depth: 4,
  },
];

export function isApocalypseBuiltInEntry(
  entry?: Pick<WorldLorebookEntry, 'id'> | null,
): boolean {
  return Boolean(entry?.id?.startsWith(APOCALYPSE_BUILTIN_ID_PREFIX));
}

export function getApocalypseBuiltInLorebookEntries(): WorldLorebookEntry[] {
  return RAW_APOCALYPSE_ENTRIES.map((raw) => ({
    id: `${APOCALYPSE_BUILTIN_ID_PREFIX}${raw.uid}`,
    name: raw.comment,
    keywords: [...raw.key],
    content: raw.content,
    enabled: true,
    constant: raw.constant,
    order: raw.order,
    position: raw.position,
    depth: raw.depth,
  }));
}

export function mergeWithApocalypseBuiltInLorebook(
  existing?: WorldLorebookEntry[] | null,
): WorldLorebookEntry[] {
  const builtIn = getApocalypseBuiltInLorebookEntries();
  if (!Array.isArray(existing) || existing.length === 0) {
    return builtIn;
  }

  const existingBuiltInMap = new Map<string, WorldLorebookEntry>();
  const customEntries: WorldLorebookEntry[] = [];
  const builtInNameSet = new Set(
    builtIn.map((b) => b.name.trim().toLowerCase()),
  );

  for (const entry of existing) {
    if (!entry) continue;
    if (isApocalypseBuiltInEntry(entry)) {
      existingBuiltInMap.set(entry.id, entry);
      continue;
    }
    if (builtInNameSet.has((entry.name || '').trim().toLowerCase())) {
      continue;
    }
    customEntries.push(entry);
  }

  const mergedBuiltIn = builtIn.map((b) => {
    const prev = existingBuiltInMap.get(b.id);
    if (!prev) return b;
    return {
      ...b,
      enabled: prev.enabled,
    };
  });

  return [...mergedBuiltIn, ...customEntries];
}

export function stripApocalypseBuiltInLorebook(
  entries?: WorldLorebookEntry[] | null,
): WorldLorebookEntry[] {
  if (!Array.isArray(entries) || entries.length === 0) return [];
  return entries.filter((e) => !isApocalypseBuiltInEntry(e));
}
