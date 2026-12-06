import type {
  DramaLevel,
  WorldGenreId,
  WorldSetupNpcDraft,
} from '../types/ark';

export interface WorldGenrePreset {
  id: WorldGenreId;
  label: string;
  shortDesc: string;
  usesEraLabel: boolean;
  timeHint: string;
  defaultClock: {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    eraLabel: string;
  };
  defaultDramaLevel: DramaLevel;
  placeholders: {
    worldName: string;
    setting: string;
    rules: string;
    atmosphere: string;
    eraLabel: string;
    mcRole: string;
    mcDesc: string;
    openingScenario: string;
  };
  quickIdeas: string[];
  starterTemplate: {
    worldName: string;
    setting: string;
    rules: string;
    atmosphere: string;
    dramaLevel: DramaLevel;
    mc: {
      name: string;
      pronoun: string;
      role: string;
      description: string;
      absentAtStart: boolean;
    };
    npcs: Omit<WorldSetupNpcDraft, 'id'>[];
    openingScenario: string;
  };
}

export const DRAMA_LEVEL_OPTIONS: Array<{
  id: DramaLevel;
  label: string;
  hint: string;
}> = [
  {
    id: 'chill',
    label: 'Nhẹ nhàng',
    hint: 'Tập trung đời sống, đối thoại tự nhiên, ít xung đột gắt',
  },
  {
    id: 'balanced',
    label: 'Cân bằng',
    hint: 'Đan xen tương tác đời thường và các nút thắt cao trào hợp lý',
  },
  {
    id: 'intense',
    label: 'Kịch tính',
    hint: 'Nhịp dồn dập, nhiều bí mật, áp lực và lựa chọn đánh đổi',
  },
];

export const WORLD_GENRE_PRESETS: WorldGenrePreset[] = [
  {
    id: 'hong_kong',
    label: 'Giang Hồ Hồng Kông',
    shortDesc:
      'Hồng Kông thập niên 80–90, nghĩa khí anh em, phân chia địa bàn & bến cảng neon',
    usesEraLabel: true,
    timeHint:
      'Gợi ý mốc Hồng Kông thập niên 80–90 (VD: Hồng Kông 1994 · Đêm mưa neon Vượng Giác)',
    defaultClock: {
      year: 1994,
      month: 10,
      day: 18,
      hour: 22,
      minute: 30,
      eraLabel: 'Hồng Kông 1994 · Đêm Neon Cửu Long',
    },
    defaultDramaLevel: 'balanced',
    placeholders: {
      worldName: 'VD: Đêm Neon Cửu Long · Phong Vân Vượng Giác 1994',
      setting:
        'VD: Hồng Kông thập niên 80–90 rực rỡ biển hiệu neon, trà lâu dimsum khuya nghi ngút khói, hộp đêm Đồng La Loan, phố chợ Vượng Giác, bến phà Tiêm Sa Chủy nơi Hồng Hưng, Đông Tinh và Hòa Liên Thắng chia nhau từng tấc địa bàn dưới ánh mắt dè chừng của tổ trọng án O记 và ICAC...',
      rules:
        'VD: Trọng nghĩa khí huynh đệ, tôn trọng quy củ xã đoàn (Tứ Cửu → Thảo Hài → Bạch Chỉ Phiến → Hồng Côn → Phó Sơn Chủ → Long Đầu); mọi chuyện có thể giải quyết trên bàn trà hoặc bàn tiệc trước khi động thủ; tiền bạc HK$, địa bàn, sản nghiệp và sự chú ý của O记 / ICAC đều có nhân quả thực tế; giữ chất điện ảnh TVB / Cổ Hoặc Tử sống động, không máu me u ám cực đoan.',
      atmosphere:
        'VD: Rực rỡ đèn neon, bụi bặm đời thường pha nghĩa khí huynh đệ và kịch tính điện ảnh TVB 80–90',
      eraLabel: 'VD: Hồng Kông 1994 · Mùa thu Cửu Long',
      mcRole: 'VD: Tân binh Tứ Cửu mới gia nhập Hồng Hưng / Đường chủ trẻ Đồng La Loan',
      mcDesc:
        'VD: Mặc áo khoác da đen cũ, đeo đồng hồ thép, nhanh trí, trọng nghĩa khí, giỏi ứng biến trên bàn tiệc lẫn ngoài phố.',
      openingScenario:
        'VD: 22h30 tại trà lâu đêm khuya ở Vượng Giác, hơi nước xửng há cảo quyện khói thuốc mờ ảo, tiếng nhạc Quảng Đông vang lên từ chiếc radio cũ khi đàn anh đẩy chén trà nóng về phía bạn trước giờ đi tiếp quản quán bar mới.',
    },
    quickIdeas: [
      'Tân binh Tứ Cửu mới gia nhập Hồng Hưng ở Vượng Giác',
      'Đường chủ trẻ tiếp quản hộp đêm Đồng La Loan',
      'Trà lâu đêm khuya ở Tiêm Sa Chủy trước giờ đàm phán',
    ],
    starterTemplate: {
      worldName: 'Đêm Neon Cửu Long · Phong Vân Cảng Thơm 1994',
      setting:
        'Hồng Kông năm 1994 — mùa thu ẩm gió biển, hàng nghìn bảng hiệu neon chữ Hoa đỏ rực và xanh lam treo san sát dọc phố Nathan ở Vượng Giác, khu hộp đêm náo nhiệt Đồng La Loan, bến cảng Tiêm Sa Chủy và các quán trà lâu mở thâu đêm ở Du Ma Địa. Dưới lớp vỏ phồn hoa là cuộc phân chia địa bàn giằng co giữa ba đại xã đoàn Hồng Hưng, Đông Tinh và Hòa Liên Thắng, trong khi tổ trọng án O记 (OCTB) và ủy ban chống tham nhũng ICAC luôn rình rập từng bước đi.',
      rules:
        'Thứ bậc xã đoàn rõ ràng từ Tứ Cửu → Thảo Hài → Bạch Chỉ Phiến → Hồng Côn → Phó Sơn Chủ → Long Đầu. Làm ăn dựa trên chữ tín, nghĩa khí anh em, sản nghiệp thực tế (quán bar, hộp đêm, sòng bài, bãi xe, trà lâu) và dòng tiền HK$. Tránh bạo lực máu me u ám cực đoan — ưu tiên nhịp sống bụi bặm đời thường (ăn đêm trà lâu, lái xe độ dạo phố, tiệc mừng anh em) đan xen đấu trí bàn tiệc và va chạm địa bàn chuẩn chất phim TVB / Cổ Hoặc Tử thập niên 80–90.',
      atmosphere:
        'Điện ảnh Hồng Kông 80–90, đèn neon ướt mưa, nghĩa khí huynh đệ ấm nóng pha kịch tính tranh đoạt địa bàn.',
      dramaLevel: 'balanced',
      mc: {
        name: 'Trần Gia Hào',
        pronoun: 'Tôi',
        role: 'Tân binh Tứ Cửu · Chi nhánh Vượng Giác (Hồng Hưng)',
        description:
          'Thanh niên 23 tuổi nhanh nhẹn, mặc sơ mi hoa mở cổ khoác ngoài chiếc áo gió đen, ăn nói khéo léo nhưng đụng chuyện anh em thì không lùi bước; biết nhìn người, giỏi xoay xở ngoài phố và giữ đầu lạnh khi đàm phán.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Anh Bảy (Lục Chấn Bang)',
          role: 'Hồng Côn · Đường chủ Vượng Giác (Hồng Hưng)',
          personality:
            'Bề ngoài xởi lởi thích ăn dimsum khuya và pha trà Phổ Nhĩ, nhưng mắt sắc như dao, cực trọng chữ tín và sẵn sàng chống lưng cho đàn em biết điều.',
          appearance:
            'U40 phong trần, áo sơ mi lụa tối màu, cổ tay đeo đồng hồ Rolex thép, nụ cười nửa hiền nửa giang hồ.',
          initialLocation: 'Trà lâu Kim Long · Vượng Giác',
          initialMood: 'Điềm tĩnh',
        },
        {
          name: 'A Kiệt (Lương Vĩ Kiệt)',
          role: 'Huynh đệ đồng môn · Tay lái xe độ ở Du Ma Địa',
          personality:
            'Nhiệt tình, nói nhiều, mê xe độ và nhạc Beyond, sẵn sàng phóng xe tới ứng cứu anh em bất kể nửa đêm.',
          appearance:
            'Tóc vuốt keo kiểu 90s, áo thun trắng khoác áo bò bạc màu, luôn giắt bật lửa Zippo và chùm chìa khóa xe bên hông.',
          initialLocation: 'Cửa trà lâu Kim Long · Vượng Giác',
          initialMood: 'Hào hứng',
        },
        {
          name: 'Chị Mười Ba (Thẩm Lệ Quỳnh)',
          role: 'Bà chủ hộp đêm Phượng Hoàng · Đồng La Loan',
          personality:
            'Sắc sảo, duyên dáng, giỏi giao tiếp giữa hai bờ hắc bạch, là cầu nối tin tức đắt giá từ Vượng Giác sang đảo Hồng Kông.',
          appearance:
            'Đầm lụa đỏ rượu ôm dáng, tóc uốn xoăn sóng cổ điển thập niên 90, giọng nói trầm ấm đầy khí chất.',
          initialLocation: 'Hộp đêm Phượng Hoàng · Đồng La Loan',
          initialMood: 'Sắc sảo',
        },
      ],
      openingScenario:
        '22 giờ 30 phút tối thứ Sáu tại trà lâu Kim Long ở Vượng Giác. Ngoài cửa kính lấm tấm mưa thu, ánh đèn neon xanh đỏ hắt lên mặt đường nhựa ướt bóng và hàng xe taxi đỏ chạy vụt qua. Bên bàn tròn góc trong, hơi nóng từ mấy xửng xíu mại, chân gà tàu xì quyện cùng tiếng nhạc Quảng Đông rè nhẹ từ loa treo tường. Anh Bảy thong thả rót trà Phổ Nhĩ vào chén sứ, đẩy tờ chìa khóa bãi xe đêm và phong bì HK$ 50,000 qua mặt bàn: "Tối nay tụi Đông Tinh hẹn nói chuyện ở cuối phố Nathan, nhưng trước hết cậu dẫn A Kiệt ra tiếp quản bãi xe mới ở ngã tư. Làm cho gọn, đừng để mấy anh O记 có cớ ghé hỏi thăm."',
    },
  },
  {
    id: 'esports',
    label: 'Esports · Toàn Chức',
    shortDesc:
      'LoL Esports 2026: Tuyển thủ chuyên nghiệp hoặc Head Coach · LCK, LPL, LEC, LCP/VCS & Fearless Draft',
    usesEraLabel: true,
    timeHint:
      'Gợi ý mốc mùa giải LoL Esports 2026 (VD: LCK 2026 · Playoff BO5 Fearless Draft)',
    defaultClock: {
      year: 2026,
      month: 4,
      day: 18,
      hour: 18,
      minute: 30,
      eraLabel: 'LoL Esports 2026 · Fearless Draft Playoff',
    },
    defaultDramaLevel: 'intense',
    placeholders: {
      worldName: 'VD: LoL Esports 2026 · Hành Trình Chinh Phục Summoner’s Cup',
      setting:
        'VD: Mùa giải Liên Minh Huyền Thoại Chuyên Nghiệp 2026 (LCK, LPL, LEC, LCP/VCS, LCS, CBLOL) với 3 giải quốc tế First Stand · MSI 2026 (HLE vô địch tại Hàn Quốc) · CKTG 2026 (BLG đăng quang tại New York), luật cấm chọn Fearless Draft BO3/BO5 và guồng quay Scrim 12–14h/ngày...',
      rules:
        'VD: Hỗ trợ cả 2 vai trò Tuyển thủ hoặc Huấn Luyện Viên Trưởng (Head Coach). Áp dụng luật Fearless Draft (tướng đã chọn ở ván trước bị khóa vĩnh viễn), 5 chỉ số thực chiến (Mechanics · Macro · Champion Pool · Mental · Synergy), phòng Ban/Pick 3 phút trên sân khấu, chuyển nhượng Off-Season và dư luận FMKorea / Hupu / Reddit.',
      atmosphere:
        'VD: Chân thực, kịch tính sân khấu LoL Park / LPL Arena, sắc bén đấu trí Ban/Pick Fearless Draft và áp lực truyền thông chuyên nghiệp',
      eraLabel: 'VD: LCK Mùa Xuân 2026 · Playoff BO5 (Fearless Draft)',
      mcRole: 'VD: Tuyển thủ Đường Giữa dự bị / Head Coach (HLV Trưởng) / Tân binh Thách Đấu Hàn',
      mcDesc:
        'VD: Tuyển thủ 19 tuổi bể tướng rộng (Azir, Orianna, Ahri, Sylas) hoặc Head Coach sắc bén cầm tablet đọc vị Ban/Pick Fearless Draft và quản lý đội hình 5 người.',
      openingScenario:
        'VD: Hậu trường LoL Park Seoul, tỷ số BO5 Fearless Draft đang hòa 2–2 và nhạc nền "Silver Scrapes" vừa vang lên. 40 vị tướng đã bị khóa ở 4 ván trước — chỉ còn 3 phút Ban/Pick cho ván 5 quyết định...',
    },
    quickIdeas: [
      'Head Coach dẫn dắt đội tuyển LCK/LPL chinh phục Fearless Draft BO5',
      'HLV trưởng tái thiết đội hình trẻ LCP/VCS vươn ra CKTG 2026',
      'Tuyển thủ dự bị lật kèo ván 5 Fearless Draft (Silver Scrapes)',
      'Tân binh leo Top 1 Thách Đấu Hàn lọt mắt xanh T1, Gen.G hoặc BLG',
    ],
    starterTemplate: {
      worldName: 'LoL Esports 2026 · Đại Chiến Fearless Draft',
      setting:
        'Mùa giải Liên Minh Huyền Thoại Chuyên Nghiệp 2026 đang bước vào giai đoạn Playoff BO5 áp dụng thể thức Fearless Draft khốc liệt. Tại nhà thi đấu LoL Park (Seoul), không khí đang sôi sục trước loạt trận quyết định tấm vé bước tới sân khấu quốc tế (First Stand / MSI 2026 / CKTG 2026). Bên ngoài là hàng nghìn cổ động viên, dàn bình luận viên phân tích chuyên sâu cùng làn sóng bàn tán nóng rực trên FMKorea, Hupu và Reddit.',
      rules:
        'Thi đấu 5v5 chuẩn LoL Esports 2026 (không yếu tố hư cấu): Phòng Ban/Pick 3 phút trên sân khấu tuân thủ luật Fearless Draft (tướng đã chọn ở các ván trước bị khóa vĩnh viễn); 3 nhịp cao trào trong trận (Đi đường & Sâu Hư Không/Sứ Giả -> Giao tranh Rồng -> Baron/Rồng Ngàn Tuổi). Kết quả dựa trên 5 chỉ số (Mechanics · Macro · Champion Pool · Mental · Synergy), kết hợp đời sống Scrims, VOD Review, chuyển nhượng Off-Season và áp lực truyền thông.',
      atmosphere:
        'Chuyên nghiệp, căng như dây đàn trong buồng thi đấu cách âm, đấu trí Ban/Pick sắc lẹm và nhiệt huyết sân khấu LoL Esports thực thụ.',
      dramaLevel: 'intense',
      mc: {
        name: 'Minh Khang (ID: Kairo)',
        pronoun: 'Tôi',
        role: 'Tuyển thủ Đường Giữa (Mid) · Tân binh trẻ vừa đôn lên đội hình chính',
        description:
          'Tuyển thủ 19 tuổi vừa giữ Top 1 Thách Đấu máy chủ Hàn với bể tướng rộng đáp ứng Fearless Draft (Azir, Orianna, Ahri, Sylas, Yone). Khả năng đi đường micro chắc tay, đảo đường nhịp nhàng cùng Đi Rừng và giữ tâm lý lạnh băng trong các ván 5 Silver Scrapes.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'HLV Park Jin-woo (Head Coach Jin)',
          role: 'Huấn luyện viên trưởng · Chỉ đạo Ban/Pick Fearless Draft',
          personality:
            'Sắc sảo, thực dụng và am hiểu sâu bể tướng meta 2026, sẵn sàng tung bài dị ván 5 khi đối thủ cạn lựa chọn.',
          appearance:
            'Vest tối màu lịch lãm, tay cầm máy tính bảng ghi chi chít biểu đồ bể tướng Fearless Draft và kèo đi đường.',
          initialLocation: 'Phòng chờ hậu trường · Nhà thi đấu LoL Park',
          initialMood: 'Tập trung cao độ',
        },
        {
          name: 'Đội trưởng Đi Rừng (ID: Vortex)',
          role: 'Đi Rừng (Jungle) · Call chính giai đoạn giữa trận',
          personality:
            'Kỳ cựu điềm tĩnh, giỏi kiểm soát Sâu Hư Không và căn Trừng Phạt 50-50, luôn bảo vệ tinh thần đàn em trước áp lực truyền thông.',
          appearance:
            'Áo khoác đồng phục đội tuyển, tay cầm túi sưởi giữ ấm khớp ngón tay trước giờ lên sân khấu.',
          initialLocation: 'Phòng chờ hậu trường · Nhà thi đấu LoL Park',
          initialMood: 'Quyết tâm',
        },
        {
          name: 'Chovy (Jeong Ji-hoon)',
          role: 'Đường Giữa siêu sao · Gen.G Esports (Đối thủ trực diện)',
          personality:
            'Điềm đạm, kỷ luật tuyệt đối trong từng chỉ số lính và góc đứng giao tranh, áp lực đi đường thuộc hàng bậc nhất LCK 2026.',
          appearance:
            'Đồng phục đen–vàng kim Gen.G, đeo kính gọng mảnh, phong thái bình thản đầy uy áp trên sân khấu.',
          initialLocation: 'Khu vực thi đấu Đội Đỏ · Sân khấu LoL Park',
          initialMood: 'Tự tin',
        },
      ],
      openingScenario:
        '18 giờ 30 phút tại hậu trường nhà thi đấu LoL Park. Màn hình phát sóng trực tiếp vừa bật giai điệu huyền thoại "Silver Scrapes" — tỷ số loạt BO5 Fearless Draft đang hòa 2–2. Sau 4 ván đấu nghẹt thở, đã có 40 vị tướng bị khóa vĩnh viễn khỏi bể chọn, khiến cả hai ban huấn luyện phải tính toán đến từng quân bài dự phòng cuối cùng. HLV trưởng khép máy tính bảng lại, nhìn thẳng vào bạn giữa tiếng hò reo dội qua lớp cửa cách âm: "Ván 5 quyết định bên Đội Xanh. Bọn họ chắc chắn sẽ nhắm cấm Azir và Orianna của cậu — chuẩn bị tinh thần bước ra sân khấu cho 3 phút Ban/Pick đi."',
    },
  },
  {
    id: 'hunter_jujutsu',
    label: 'Thợ Săn · Chú Thuật',
    shortDesc:
      'Thợ săn hầm ngục, Chú thuật sư, thuật thức dị năng & nhiệm vụ cấp S',
    usesEraLabel: true,
    timeHint:
      'Gợi ý mốc thời gian đô thị dị năng (VD: Đêm 23:15 · Màn chắn Khu Ga Ngầm Số 4)',
    defaultClock: {
      year: 2025,
      month: 11,
      day: 7,
      hour: 22,
      minute: 45,
      eraLabel: 'Đêm Đô Thị · Báo Động Cổng Nứt',
    },
    defaultDramaLevel: 'intense',
    placeholders: {
      worldName: 'VD: Màn Đêm Kết Giới · Hồ Sơ Thợ Săn & Chú Thuật 2025',
      setting:
        'VD: Ban ngày là đô thị hiện đại nhộn nhịp với tàu điện, quán mì khuya và tòa nhà văn phòng; ban đêm lại mở ra những Cổng Hầm Ngục xanh thẫm và Màn Chắn thanh tẩy Chú Linh, nơi Hiệp hội Thợ Săn và Cao Chuyên Chú Thuật điều động các tổ đội cấp E → S / Đặc Cấp bảo vệ thành phố...',
      rules:
        'VD: Phân cấp rõ từ Cấp E → D → C → B → A → Cấp S / Đặc Cấp cho cả Thợ săn/Chú thuật sư lẫn Cổng hầm ngục/Chú linh; chiến đấu dựa trên Hệ Thuật thức/Dị năng, Triển khai Lãnh địa, tiêu hao Ma lực/Chú lực và nguy cơ tăng Chỉ số Ô nhiễm/Hắc hóa nếu lạm dụng năng lực cấm hoặc dính chú độc.',
      atmosphere:
        'VD: Tương phản sắc nét giữa đời sống đô thị hiện đại ban ngày và nhịp chiến đấu siêu nhiên lạnh sắc, bùng nổ thuật thức ban đêm',
      eraLabel: 'VD: Đêm 22:45 · Khu Phong Tỏa Ga Ngầm',
      mcRole: 'VD: Thợ săn cấp E mới thức tỉnh / Học viên Chú thuật cao chuyên / Đội trưởng đội cơ động',
      mcDesc:
        'VD: Khoác áo đồng phục tác chiến tối màu, ánh mắt sắc lạnh, sở hữu thuật thức dị năng đặc biệt và khả năng kiểm soát ma lực tinh vi.',
      openingScenario:
        'VD: 22h45 trong đường hầm tàu điện cũ bị phong tỏa bởi Màn Chắn đen kịt, máy đo ma lực bất ngờ nhảy vọt từ Cấp D lên Cấp A khi cánh cửa đá thứ hai của Hầm Ngục Kép từ từ hé mở.',
    },
    quickIdeas: [
      'Thợ săn cấp E thức tỉnh năng lực ẩn trong hầm ngục kép',
      'Học viên Chú thuật cao chuyên đi thanh tẩy chú linh đêm',
      'Đội trưởng đội cơ động phong tỏa cổng nứt không gian',
    ],
    starterTemplate: {
      worldName: 'Màn Chắn Đêm Nay · Thợ Săn & Chú Thuật Đô Thị',
      setting:
        'Thành phố cảng hiện đại năm 2025 — ban ngày tràn ngập ánh nắng, quán cà phê góc phố và nhịp sống bình yên, nhưng từ sau 22 giờ đêm, các Cổng Nứt Không Gian và vùng tụ chú khí liên tục xuất hiện tại nhà ga cũ, bệnh viện bỏ hoang và khu cảng container. Hiệp hội Thợ Săn phối hợp cùng Học viện Chú Thuật Cao Chuyên bí mật dựng Màn Chắn tách biệt dân thường, điều động các tổ đội từ Cấp E đến Cấp S / Đặc Cấp đi chinh phạt hầm ngục và thanh tẩy chú linh.',
      rules:
        'Thang cấp bậc nghiêm ngặt: Cấp E → Cấp D → Cấp C → Cấp B → Cấp A → Cấp S → Đặc Cấp. Mọi giao tranh đều tiêu hao Ma lực / Chú lực thực tế, phụ thuộc vào khắc chế Thuật thức, Ma cụ đặc chế, phối hợp tổ đội và khả năng Triển khai Lãnh địa ở cảnh giới cao. Sử dụng sức mạnh vượt ngưỡng hoặc tiếp xúc lâu với chú linh cấp cao sẽ đẩy Chỉ số Ô nhiễm / Hắc hóa tăng lên, đòi hỏi thanh lọc hoặc giữ vững tâm trí.',
      atmosphere:
        'Đời sống đô thị ấm áp ban ngày đối lập hoàn toàn với những trận chiến thuật thức sắc lạnh, nghẹt thở dưới ánh đèn đường và kết giới đen ban đêm.',
      dramaLevel: 'intense',
      mc: {
        name: 'Tống Dạ',
        pronoun: 'Tôi',
        role: 'Thợ Săn Cấp E (vừa thức tỉnh dị năng ẩn) · Tổ Cơ Động Đêm',
        description:
          'Thanh niên 21 tuổi từng chật vật ở đáy bảng Cấp E vì lượng ma lực bẩm sinh thấp, mặc áo khoác tác chiến đen cũ giắt con dao ma thạch sứt lưỡi; sau biến cố Hầm Ngục Kép vừa thức tỉnh thuật thức ẩn hệ Ảnh Khắc cho phép đọc luồng chú lực và khắc ấn cắt đứt kết giới.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Hàn Thanh Vy',
          role: 'Chú Thuật Sư Cấp A · Đội trưởng Đội Thanh Tẩy Khu Đông',
          personality:
            'Bề ngoài lạnh lùng, nguyên tắc khi làm nhiệm vụ, nhưng ngoài giờ tác chiến lại rất chuộng ăn mì cay đêm và cực kỳ che chở đàn em.',
          appearance:
            'Áo khoác dài đen cổ đứng của Hiệp hội, tóc buộc đuôi ngựa gọn gàng, bên hông đeo thanh đoản kiếm chú cụ bọc vải bùa trắng.',
          initialLocation: 'Cửa Màn Chắn · Ga Tàu Điện Ngầm Số 4',
          initialMood: 'Cảnh giác',
        },
        {
          name: 'Lục Minh Khải',
          role: 'Thợ Săn Cấp C · Hỗ trợ Kết giới & Ma cụ',
          personality:
            'Vui tính, nói nhiều để xua tan căng thẳng trước cổng hầm ngục, giỏi chế tạo bùa trinh sát và đo chỉ số ma lực.',
          appearance:
            'Đeo kính gọng đen, mặc áo hoodie bên trong áo giáp sợi ma thạch, tay luôn cầm máy quét sóng chú lực.',
          initialLocation: 'Trạm phong tỏa tạm thời · Ga Số 4',
          initialMood: 'Lo lắng',
        },
        {
          name: 'Bạch Cửu Tiêu',
          role: 'Thợ Săn Đặc Cấp · Cố vấn Chiến thuật Hiệp hội',
          personality:
            'Tùy hứng, nụ cười khó đoán, luôn xuất hiện đúng lúc tình thế vượt ngoài tầm kiểm soát và để mắt đến những dị năng giả đặc biệt.',
          appearance:
            'Áo sơ mi đen mở cúc cổ, mắt ánh sắc lam nhạt mỗi khi kích hoạt chú lực, phong thái nhàn nhã đầy áp lực.',
          initialLocation: 'Tầng thượng đối diện khu phong tỏa Ga Số 4',
          initialMood: 'Hứng thú',
        },
      ],
      openingScenario:
        '22 giờ 45 phút tại Ga Tàu Điện Ngầm Số 4 vừa đóng cửa đón khách. Một màn sương đen đặc quánh buông xuống toàn bộ khu nhà ga — Màn Chắn phong tỏa đã được dựng lên để ngăn dân thường tiếp cận. Đáng lẽ đây chỉ là một Cổng Hầm Ngục Cấp D thông thường để đội thu gom ma thạch, nhưng chiếc máy quét trên tay Lục Minh Khải bỗng rít lên chói tai, kim đo nhảy vọt sang vạch đỏ Cấp B: phía sau hành lang đá ẩm ướt bất ngờ xuất hiện một cánh cổng thứ hai tỏa ra hàn khí tím sẫm của Chú Linh. Hàn Thanh Vy rút thanh đoản kiếm chú cụ, quay lại nhìn bạn đang siết chặt con dao găm trong tay: "Chỉ số ô nhiễm đang tăng nhanh! Tống Dạ, giữ khoảng cách và đọc luồng chú lực phía trước — trong kia có thứ không nằm trong hồ sơ của Hiệp hội."',
    },
  },
  {
    id: 'court_intrigue',
    label: 'Quyền Mưu · Cung Đấu',
    shortDesc:
      'Tranh đấu hậu trạch, chốn quan trường, thương chiến gia tộc & mưu lược triều đình',
    usesEraLabel: true,
    timeHint:
      'Gợi ý Niên hiệu, tiết khí & giờ canh cổ đại để đồng bộ lịch triều hội, yến tiệc và mùa thu tô sản nghiệp',
    defaultClock: {
      year: 1068,
      month: 9,
      day: 18,
      hour: 19,
      minute: 30,
      eraLabel: 'Năm Vĩnh Hòa thứ 9 · Tiết Thu Phân · Giờ Tuất',
    },
    defaultDramaLevel: 'balanced',
    placeholders: {
      worldName: 'VD: Phủ Định Quốc Công — Sóng Ngầm Kinh Thành',
      setting:
        'VD: Kinh thành phồn hoa giữa triều đại thái bình bề ngoài nhưng sóng ngầm cuộn chảy nơi hậu trạch thế gia, lục cung thâm sâu và bàn cờ tranh trữ triều đình...',
      rules:
        'VD: Tôn ti đích – thứ, phẩm hàm quan trường – hậu cung và lễ giáo gia tộc vô cùng nghiêm ngặt; thắng bại nằm ở mưu lược, chứng cứ, quản lý gia sản/của hồi môn, lòng người và sự cân bằng phe phái chứ không dùng võ công đánh đấm.',
      atmosphere:
        'VD: Cổ phong nhã nhặn, thâm trầm sâu lắng, hương trầm lặng lẽ giữa ánh đèn lồng hành lang sâu',
      eraLabel: 'VD: Năm Vĩnh Hòa thứ 9 · Tiết Thu Phân · Đêm Yến Tiệc',
      mcRole:
        'VD: Thứ nữ/Thứ tử phủ Quốc Công / Phi tần mới nhập cung / Mưu sĩ trẻ Đông Cung',
      mcDesc:
        'VD: Phong thái ôn hòa điềm đạm, ăn mặc thanh nhã đúng quy củ, lời nói kín kẽ chừng mực nhưng mắt nhìn thấu sổ sách và tâm tư người đối diện.',
      openingScenario:
        'VD: Giờ Tuất đêm Thu Phân, trước thềm thọ yến Lão Thái Quân ba ngày, quyển sổ chi tiêu điền trang Giang Nam bị sai lệch bất ngờ được đưa thẳng tới án thư của bạn...',
    },
    quickIdeas: [
      'Thứ nữ/Thứ tử phủ Quốc Công tự lập mưu sinh giữa sóng gió nội trạch',
      'Vị phi tần mới nhập cung từng bước giữ mình nơi hậu cung',
      'Mưu sĩ trẻ bước vào bàn cờ tranh đoạt ngôi vị Đông Cung',
    ],
    starterTemplate: {
      worldName: 'Phủ Định Quốc Công — Trùng Điệp Nội Trạch',
      setting:
        'Kinh thành Trường Ninh thời Vĩnh Hòa phồn hoa thanh nhã, nơi các thế gia huân quý, hậu cung thâm sâu và sáu bộ triều đình đan cài lợi ích bằng hôn nhân, điền trang và cửa hiệu tơ lụa. Phủ Định Quốc Công ngoài mặt lễ nghi mẫu mực, bên trong lại ngầm chia rẽ giữa Chính viện của Đích Mẫu, các phòng thứ xuất và những mắt xích nối thẳng vào bàn cờ Đông Cung.',
      rules:
        'Cốt truyện xoay quanh lễ nghi, tâm cơ, lời nói ẩn ý, quản lý của hồi môn/ngân phiếu/ruộng đất/cửa hiệu và bố cục mưu lược nhiều bước chuẩn Minh Lan Truyện / Lang Gia Bảng. Không dùng võ công siêu nhiên hay đánh đấm phô trương; mọi nước cờ đều cần giữ thể diện, chứng cứ xác thực và mạng lưới tâm phúc kín đáo.',
      atmosphere:
        'Cổ phong nhã nhặn, thâm trầm, tinh tế — tiếng quân cờ chạm khay gỗ, mùi trà Long Tỉnh và sóng ngầm sau từng nụ cười ôn hòa',
      dramaLevel: 'balanced',
      mc: {
        name: 'Thẩm Thanh Hòa',
        pronoun: 'ta',
        role: 'Thứ nữ phủ Định Quốc Công vừa được Lão Thái Quân giao tạm giữ sổ sách viện Tây',
        description:
          '18 tuổi, khoác áo lụa xanh ngọc nhạt thêu cành lan mảnh, tính tình điềm đạm biết ẩn nhẫn, tinh thông sổ sách bàn tính, lễ nghi chuẩn mực và giỏi đọc vị ẩn ý sau lời người khác.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Trịnh Thị (Quốc Công Phu Nhân)',
          role: 'Đích Mẫu · Chủ mẫu chưởng quản nội vụ phủ Định Quốc Công',
          personality:
            'Bề ngoài đoan trang rộng lượng, thực chất tính toán sâu sắc, rất coi trọng thể diện chính thất và lợi ích của đích tử.',
          appearance:
            'Áo gấm đỏ thẫm thêu hoa mẫu đơn chỉ vàng, cài trâm ngọc phỉ thúy, ánh mắt sắc lạnh khi khẽ nhấp trà.',
          initialLocation: 'Chính sảnh Tùng Hạc Đường',
          initialMood: 'Điềm tĩnh',
        },
        {
          name: 'Thẩm Minh Huy',
          role: 'Đích trưởng tử · Hàn Lâm Viện Biên Tu',
          personality:
            'Nho nhã, cẩn trọng, có chí tiến thủ nơi quan trường nhưng không muốn nội trạch sinh loạn làm ảnh hưởng thanh danh phủ.',
          appearance:
            'Trường bào lam sẫm cổ đứng, cầm quạt xếp đề thơ, cử chỉ khoan thai đúng mực.',
          initialLocation: 'Thư phòng Thanh Phong',
          initialMood: 'Trầm ngâm',
        },
        {
          name: 'Tô Ma Ma',
          role: 'Quản sự lão luyện bên cạnh Lão Thái Quân',
          personality:
            'Khôn khéo, kín miệng, hiểu rõ từng góc khuất trong phủ suốt ba mươi năm qua và âm thầm nâng đỡ người biết điều.',
          appearance:
            'Áo vải lụa nâu sẫm gọn gàng, tóc búi tròn cài trâm bạc mộc, giọng nói nhỏ nhẹ nhưng đầy sức nặng.',
          initialLocation: 'Thọ Khang Viện',
          initialMood: 'Chừng mực',
        },
        {
          name: 'Tiểu Đào',
          role: 'Nha hoàn thân cận · Tâm phúc của nhân vật chính',
          personality:
            'Trung thành tuyệt đối, lanh lợi nhớ dai, thạo nghe ngóng tin tức từ phòng bếp và các tiểu viện.',
          appearance:
            'Áo ngắn xanh cốm gọn gàng, tóc vấn hai búi nhỏ, luôn mang theo sổ ghi chép nhỏ bên mình.',
          initialLocation: 'Trúc Lâm Tiểu Viện',
          initialMood: 'Cảnh giác',
        },
      ],
      openingScenario:
        'Giờ Tuất đêm Thu Phân năm Vĩnh Hòa thứ 9, sương lạnh bắt đầu đọng trên hàng trúc ngoài Trúc Lâm Tiểu Viện. Chỉ còn ba ngày nữa là thọ yến lục tuần của Lão Thái Quân với khách khứa từ cả phủ Thái Sư lẫn người của Đông Cung tới dự, vậy mà hai quyển sổ thu tô điền trang Giang Nam vừa chuyển về lại hụt mất đúng sáu trăm lạng bạc — trùng khớp một cách kỳ lạ với thời điểm Chính viện vừa mở lời giao việc kiểm kê cho bạn. Tiểu Đào khẽ khép cánh cửa gỗ chạm hoa, đặt tách trà nóng xuống án thư rồi hạ giọng báo: "Tiểu thư, vừa rồi ma ma bên Chính viện lại ghé ngang phòng sổ sách hỏi thăm, còn nghe phong thanh Tiệm Tơ Lụa Phía Nam của di nương năm xưa cũng đang có người ngoài hỏi mua lại khế ước."',
    },
  },
  {
    id: 'dong_kinh',
    label: 'Lịch Sử · Đông Kinh Mộng Hoa Lục',
    shortDesc:
      'Mô phỏng đời sống thị thành phồn hoa phủ Khai Phong năm Tuyên Hòa thứ sáu (1124) triều Bắc Tống — dạo phố Mã Hành, chợ đêm Châu Kiều, rạp ngõ câu lan, hội hồ Kim Minh, buôn bán lập nghiệp và giao du cùng Yến Nhi, Mạnh Nguyên Lão.',
    usesEraLabel: true,
    timeHint:
      'Mốc lịch sử Bắc Tống năm Tuyên Hòa thứ sáu (1124) — ngày 15 tháng Hai, Canh năm',
    defaultClock: {
      year: 1124,
      month: 2,
      day: 15,
      hour: 5,
      minute: 0,
      eraLabel: 'Năm Tuyên Hòa thứ sáu · Canh năm',
    },
    defaultDramaLevel: 'balanced',
    placeholders: {
      worldName: 'Đông Kinh Mộng Hoa Lục — Biện Kinh Năm Tuyên Hòa Thứ Sáu',
      setting:
        'Phủ Khai Phong (Đông Kinh / Biện Kinh) năm Tuyên Hòa thứ sáu (1124) triều Bắc Tống: ba vòng thành ngoại – nội – hoàng cung, sông Biện xuôi ngược thuyền lương, phố Mã Hành, chợ đêm Châu Kiều, chợ phiên chùa Đại Tương Quốc, rạp ngõ câu lan và hội xuân hồ Kim Minh.',
      rules:
        'Tuân thủ nghiêm ngặt khảo chứng lịch sử Bắc Tống năm 1124 (chưa xảy ra biến cố Tĩnh Khang); chuẩn xưng hô thời Tống (quan nhân, nương tử, khách quan, bác sĩ, tiểu ất, Quan gia), đơn vị tiền văn/quán/mạch/lượng và đồng bộ Sổ Hành Tung 7 nhóm biến sau mỗi lượt.',
      atmosphere:
        'Cổ phong thị thành Bắc Tống sống động, gần gũi giàu ngũ quan — sương sớm cầu Kim Lương, tiếng rao hàng, khói bếp quán trà và nhịp sống Biện Kinh phồn hoa',
      eraLabel: 'Năm Tuyên Hòa thứ sáu · Ngày 15 tháng Hai · Canh năm',
      mcRole: 'Khách trú cầu Kim Lương · Chủ hộ sân nhỏ mạn tây châu thành',
      mcDesc:
        'Sở hữu một căn nhà nhỏ có sân vườn phía tây cầu Kim Lương, túi tiền có 2.400 văn và chút vốn liếng điền sản nhỏ, tự do dạo phố thị, buôn bán, kết giao hoặc thưởng ngoạn phong hoa Biện Kinh.',
      openingScenario:
        'Canh năm ngày 15 tháng Hai năm Tuyên Hòa thứ sáu tại ngõ nhỏ phía tây cầu Kim Lương — sương sớm còn giăng trên mặt sông Biện, Yến Nhi bưng bát trà nóng đứng nép ngoài ngưỡng cửa khẽ hỏi: "Hôm nay quan nhân có định ra ngoài không ạ?"',
    },
    quickIdeas: [
      'Khách trú cầu Kim Lương dạo chợ phiên chùa Đại Tương Quốc và phố Mã Hành',
      'Gặp Mạnh Nguyên Lão nghe chuyện rạp Tây Oa, rồi ghé chợ đêm Châu Kiều thưởng thức ẩm thực Tống',
      'Mở quán trà hoặc buôn hàng lụa gốm nơi bến sông Biện, gây dựng danh tiếng khắp phủ Khai Phong',
    ],
    starterTemplate: {
      worldName: 'Đông Kinh Mộng Hoa Lục',
      setting:
        'Kinh thành Đông Kinh (phủ Khai Phong · Biện Kinh) năm Tuyên Hòa thứ sáu (1124) triều Bắc Tống — thời kỳ phồn hoa bậc nhất trước khi sương gió biên cương ập tới. Từ gian nhà nhỏ có sân phía tây cầu Kim Lương, bước chân ra ngõ là tiếng mõ báo sáng của nhà chùa, ấm đồng bán trà của Phùng Tam, đường lớn Lương Môn, chợ đêm Châu Kiều thâu đêm suốt sáng, chợ phiên vạn dân chùa Đại Tương Quốc, lầu rượu Phan Lâu – Phong Lạc, rạp ngõ câu lan phố Mã Hành và hội xuân hồ Kim Minh – vườn Quỳnh Lâm.',
      rules:
        'Mô phỏng chân thực đời sống thị thành Bắc Tống năm 1124 theo khảo chứng lịch sử Đông Kinh Mộng Hoa Lục. Ngôi kể thứ ba khách quan, không thay người chơi hành động hay suy nghĩ; luôn mở đầu lượt bằng 【Năm Tuyên Hòa thứ X, ngày X tháng X, Giờ/Canh...】. Dùng đúng từ vựng & xưng hô thời Tống (quan nhân, nương tử, khách quan, lão trượng, bác sĩ, tiểu ất, Quan gia, nội thị; tiền văn/quán/mạch/lượng), tuyệt đối cấm từ ngữ hiện đại/hậu thế và cấm tiên tri biến cố Tĩnh Khang. Mọi diễn biến tiền nong, hành tung, thiện cảm (Yến Nhi, Mạnh Nguyên Lão, người mới gặp), danh tiếng 6 thế lực và thế sự đều đồng bộ trực tiếp vào Sổ Hành Tung.',
      atmosphere:
        'Giấy tuyên chỉ cổ phong, mực tàu mộc mạc, hơi ấm chén trà sớm và muôn thanh âm phồn hoa của kinh kỳ Biện Kinh năm Tuyên Hòa thứ sáu',
      dramaLevel: 'balanced',
      mc: {
        name: 'Khách trú cầu Kim Lương',
        pronoun: 'ta',
        role: 'Chủ hộ gian nhà nhỏ phía tây cầu Kim Lương · Dân kinh kỳ Biện Kinh',
        description:
          'Có một căn nhà nhỏ có sân vườn ở lối ngõ hẹp phía tây cầu Kim Lương, mạn tây châu thành, nắm chút vốn liếng đất đai nhỏ và 2.400 văn tiền mặt; tự do dạo chơi, giao du, buôn bán hoặc khám phá mọi ngóc ngách Biện Kinh.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Yến Nhi',
          role: 'Người hầu gái trong nhà (17 tuổi)',
          personality:
            'Nhanh nhẹn, chu đáo, tinh ý nắm rõ thói quen sinh hoạt của chủ nhà, nói năng nhỏ nhẹ lễ phép.',
          appearance:
            'Áo vải mộc gọn gàng, búi tóc đơn sơ đôi khi còn vương vệt tro bếp sáng sớm, đôi mắt sáng nhanh nhẹn.',
          initialLocation: 'Ngưỡng cửa gian nhà ngõ tây cầu Kim Lương',
          initialMood: 'Ân cần, lễ phép',
        },
        {
          name: 'Mạnh Nguyên Lão',
          role: 'Cư sĩ U Lan nhà bên · Người am tường phố phường Biện Kinh',
          personality:
            'Hào sảng, ham thích nghe kể chuyện rạp ngõ và ghi chép phong tục kinh thành, bụng chứa đầy giai thoại phố thị.',
          appearance:
            'Áo dài nho sĩ cũ mà sạch sẽ, dáng người thư sinh trung niên, hay phe phẩy quạt giấy khi đàm đạo chuyện phường phố.',
          initialLocation: 'Nhà kế bên ngõ tây cầu Kim Lương',
          initialMood: 'Hào hứng',
        },
      ],
      openingScenario:
        '【Năm Tuyên Hòa thứ sáu, ngày 15 tháng Hai, Canh năm】 — Sáng sớm tại ngõ nhỏ phía tây cầu Kim Lương, Yến Nhi đã nhóm lửa pha trà nóng đứng đợi ngoài ngưỡng cửa, hỏi hôm nay quan nhân có định ra ngoài dạo phố Biện Kinh không.',
    },
  },
  {
    id: 'slice_of_life',
    label: 'Đời thường',
    shortDesc: 'Gần gũi, ấm áp, nhịp sống hằng ngày',
    usesEraLabel: false,
    timeHint: 'Gợi ý mốc ngày/giờ cụ thể (buổi sáng, chiều mưa, cuối tuần...)',
    defaultClock: {
      year: 2025,
      month: 9,
      day: 14,
      hour: 16,
      minute: 30,
      eraLabel: '',
    },
    defaultDramaLevel: 'chill',
    placeholders: {
      worldName: 'VD: Tiệm cà phê góc phố chiều thu',
      setting:
        'VD: Một khu phố nhỏ yên tĩnh với tiệm cà phê gỗ, hiệu sách cũ và những vị khách quen ghé qua mỗi chiều...',
      rules:
        'VD: Không yếu tố siêu nhiên; cảm xúc và quan hệ phát triển tự nhiên qua trò chuyện, thói quen và những chuyện vụn vặt hằng ngày.',
      atmosphere: 'VD: Ấm áp, chậm rãi, thoảng chút hoài niệm chiều mưa',
      eraLabel: 'VD: Mùa thu · Tuần lễ nghỉ lễ (tùy chọn)',
      mcRole: 'VD: Chủ tiệm cà phê / Khách quen mới chuyển đến khu phố',
      mcDesc:
        'VD: Tính tình điềm đạm, thích lắng nghe, thường mặc áo sơ mi vải lanh đơn giản.',
      openingScenario:
        'VD: Cơn mưa bất chợt đổ xuống lúc 16:30 khiến vài vị khách quen lẫn một người lạ tấp vào hiên quán tránh mưa...',
    },
    quickIdeas: [
      'Cuộc sống đời thường yên bình bên tiệm cà phê nhỏ',
      'Khu chung cư cũ ngày cuối tuần của nhóm bạn trẻ',
      'Chuyến nghỉ dưỡng cuối thu ở Đà Lạt',
    ],
    starterTemplate: {
      worldName: 'Góc Phố Mưa Nhẹ',
      setting:
        'Một con hẻm nhỏ rợp bóng cây nằm cạnh bờ hồ, nổi bật với tiệm cà phê gỗ hai tầng, tiệm hoa tươi đối diện và hiệu sách cũ của ông chủ khó tính nhưng tốt bụng.',
      rules:
        'Bối cảnh thực tế hoàn toàn, không siêu năng lực. Nhịp truyện chậm rãi, tôn trọng tâm lý đời thực, các mối quan hệ ấm dần lên qua từng buổi trò chuyện và những sự việc nhỏ thường ngày.',
      atmosphere: 'Ấm áp, bình yên, giàu chi tiết ánh sáng, âm thanh và mùi cà phê rang',
      dramaLevel: 'chill',
      mc: {
        name: 'Minh Khôi',
        pronoun: 'tôi',
        role: 'Kiến trúc sư tự do vừa dọn về thuê căn gác nhỏ gần hồ',
        description:
          '26 tuổi, dáng cao gầy, hay đeo kính gọng mảnh, thích ghi chép phác thảo ở góc bàn cạnh cửa sổ.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Thảo Vy',
          role: 'Chủ tiệm cà phê kiêm thợ pha chế',
          personality: 'Dịu dàng, tinh ý, nhớ rõ khẩu vị của từng khách quen nhưng hay giấu nỗi mệt riêng.',
          appearance: 'Tóc bob ngang vai kẹp nơ vải, tạp dề nâu đậm phủ ngoài áo len mỏng màu kem.',
          initialLocation: 'Quầy pha chế tiệm cà phê',
          initialMood: 'Thư thái',
        },
        {
          name: 'Gia Huy',
          role: 'Nhiếp ảnh gia tự do ở cùng khu phố',
          personality: 'Hoạt bát, hay trêu chọc, lúc nào cũng mang theo máy ảnh phim cổ.',
          appearance: 'Áo khoác denim bạc màu, tóc hơi rối, nụ cười dễ gần.',
          initialLocation: 'Bàn gỗ gần cửa ra vào',
          initialMood: 'Hào hứng',
        },
      ],
      openingScenario:
        'Trời đổ cơn mưa rào bất chợt lúc 16:30 chiều Chủ Nhật. Mùi đất ẩm quyện hương cà phê rang lan khắp tầng trệt khi chuông gió ngoài cửa vang lên.',
    },
  },
  {
    id: 'showbiz',
    label: 'Giải trí & Showbiz',
    shortDesc: 'Hậu trường, ánh đèn, tiệc VIP & truyền thông',
    usesEraLabel: false,
    timeHint: 'Gợi ý ngày/giờ sự kiện cụ thể (đêm tiệc, thảm đỏ, after-party...)',
    defaultClock: {
      year: 2025,
      month: 6,
      day: 15,
      hour: 21,
      minute: 30,
      eraLabel: '',
    },
    defaultDramaLevel: 'balanced',
    placeholders: {
      worldName: 'VD: Đêm After-Party Beverly Hills',
      setting:
        'VD: Biệt thự kính nhìn xuống ánh đèn Los Angeles nơi giới ca sĩ, người mẫu, nhà sản xuất và khách mời VIP tụ hội sau đêm trao giải...',
      rules:
        'VD: Quy định không quay lén trong phòng VIP, paparazzo chực chờ ngoài cổng; danh tiếng, hợp đồng thương hiệu và tin đồn truyền thông luôn chi phối cách mọi người ứng xử.',
      atmosphere: 'VD: Hào nhoáng, lơi lỏng nhưng ngầm đầy toan tính và sức hút',
      eraLabel: 'VD: Đêm Gala / Tuần lễ Thời trang (tùy chọn)',
      mcRole: 'VD: Nhà thiết kế / Nhà sản xuất âm nhạc / Khách mời kín tiếng',
      mcDesc:
        'VD: Phong thái điềm tĩnh, gu ăn mặc tối giản sắc sảo, không chạy theo ống kính.',
      openingScenario:
        'VD: Đồng hồ điểm 21:30, nhạc house trầm ấm vang lên ngoài hồ bơi khi những khách mời nổi tiếng bắt đầu rẽ vào khu lounge kín...',
    },
    quickIdeas: [
      'Tiệc hậu trường showbiz LA sau đêm trao giải',
      'Tuần lễ thời trang Paris và những cuộc gặp kín',
      'Phòng thu đêm khuya của dàn nghệ sĩ nổi tiếng',
    ],
    starterTemplate: {
      worldName: 'Đêm Hậu Trường Hollywood Hills',
      setting:
        'Một biệt thự hiện đại trên đồi Beverly Hills với hồ bơi vô cực và phòng lounge cách âm, nơi tổ chức tiệc after-party kín chỉ dành cho danh sách khách mời hạng A sau lễ trao giải âm nhạc.',
      rules:
        'Bảo vệ kiểm soát nghiêm ngặt từ cổng, hạn chế chụp ảnh bên trong phòng VIP. Mọi mối quan hệ vừa thân mật vừa chịu áp lực dư luận, truyền thông và thương hiệu.',
      atmosphere: 'Hào nhoáng, phóng khoáng, đậm chất điện ảnh đêm LA',
      dramaLevel: 'balanced',
      mc: {
        name: '',
        pronoun: '',
        role: 'Khách mời đặc biệt / Nhà sáng lập thương hiệu thiết kế',
        description: 'Phong thái tự tin, kín tiếng trước truyền thông, ăn mặc tinh tế.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Kendall Jenner',
          role: 'Siêu mẫu & doanh nhân',
          personality: 'Điềm tĩnh, hơi giữ khoảng cách ban đầu nhưng sắc sảo và thoải mái khi đúng tần số.',
          appearance: 'Vóc dáng cao thanh mảnh, đầm lụa đen ôm dáng hở lưng tinh tế, tóc suôn rẽ ngôi giữa.',
          initialLocation: 'Sân hiên nhìn ra hồ bơi',
          initialMood: 'Thư giãn',
        },
        {
          name: 'Zac Bia',
          role: 'DJ & chủ trì tiệc đêm LA',
          personality: 'Lanh lợi, kết nối cực khéo, luôn nắm rõ ai đang có mặt trong phòng.',
          appearance: 'Áo khoác da tối màu, kính râm gọng mảnh cài cổ áo, đồng hồ kim loại nổi bật.',
          initialLocation: 'Bàn DJ cạnh quầy bar',
          initialMood: 'Sôi nổi',
        },
        {
          name: 'Jennie Kim',
          role: 'Ngôi sao âm nhạc & biểu tượng thời trang',
          personality: 'Cuốn hút, thông minh, vừa tinh nghịch vừa sang trọng, dễ tạo tâm điểm.',
          appearance: 'Váy ngắn thiết kế đen tối giản phối trang sức bạc tinh xảo, mái tóc uốn sóng mềm.',
          initialLocation: 'Khu sofa lounge VIP',
          initialMood: 'Vui vẻ',
        },
      ],
      openingScenario:
        '21:30 tối Chủ Nhật, ánh đèn Los Angeles trải dài phía dưới ban công kính. Tiếng nhạc trầm dịu xuống khi nhóm khách mời VIP vừa bước vào khu lounge riêng, ly champagne lạnh vẫn còn đọng sương.',
    },
  },
  {
    id: 'ancient',
    label: 'Cổ đại',
    shortDesc: 'Triều đình, giang hồ, quán trọ & lịch cổ',
    usesEraLabel: true,
    timeHint: 'Gợi ý nhập Niên đại / Can chi / Giờ canh kèm ngày tháng lịch để đồng hồ trôi đều',
    defaultClock: {
      year: 724,
      month: 4,
      day: 5,
      hour: 18,
      minute: 30,
      eraLabel: 'Năm Khai Nguyên thứ 12 · Tiết Thanh Minh · Giờ Dậu',
    },
    defaultDramaLevel: 'balanced',
    placeholders: {
      worldName: 'VD: Khách điếm Bên Sông — Trường An',
      setting:
        'VD: Một tửu điếm gỗ hai tầng nằm cạnh bến đò cổ ngoài thành, nơi thương nhân, du hiệp và mật thám triều đình dừng chân mỗi khi sương xuống...',
      rules:
        'VD: Tôn ti lễ giáo rõ ràng; thư tín dùng bồ câu hoặc dịch trạm, di chuyển bằng ngựa/thuyền; võ công hoặc mưu lược đều có giới hạn và cái giá.',
      atmosphere: 'VD: Cổ phong trầm mặc, ánh đèn lồng đỏ, gió sông se lạnh',
      eraLabel: 'VD: Năm Cảnh Long thứ 3 · Tháng Ba âm lịch · Giờ Tuất',
      mcRole: 'VD: Chưởng quỹ khách điếm / Thư sinh lên kinh / Du hiệp ẩn danh',
      mcDesc:
        'VD: Trường bào màu thanh lam gọn gàng, cử chỉ khoan thai nhưng ánh mắt luôn dò xét từng góc quán.',
      openingScenario:
        'VD: Mưa phùn tiết Thanh Minh rơi lất phất vào giờ Dậu, một cỗ xe ngựa phủ màn lụa đen bất ngờ dừng trước hiên khách điếm...',
    },
    quickIdeas: [
      'Quán trọ nhỏ bên bến sông thời cổ đại đêm mưa',
      'Sóng ngầm chốn thâm cung trước đêm yến tiệc',
      'Kỳ đại hội võ lâm nơi cổ trấn biên ải',
    ],
    starterTemplate: {
      worldName: 'Khách Điếm Độ Giang',
      setting:
        'Một khách điếm gỗ hai tầng lợp ngói xanh nằm sát bến đò cổ ngoại ô kinh thành. Ban ngày đón thương khách qua sông, về đêm lại trở thành nơi giao nhau của du hiệp, quan lại vi hành và những tin tức ngầm.',
      rules:
        'Tuân thủ lễ nghi, cấp bậc và luật lệ cổ đại. Tin tức truyền bằng dịch trạm hoặc mật thư; không có công nghệ hiện đại. Mọi hành động lộ thân phận đều kéo theo hệ quả từ nha môn hoặc phe phái.',
      atmosphere: 'Cổ phong sâu lắng, ánh đèn lồng hắt bóng trên mặt nước, pha chút huyền bí giang hồ',
      dramaLevel: 'balanced',
      mc: {
        name: 'Thẩm Thanh',
        pronoun: 'ta',
        role: 'Chưởng quỹ trẻ tuổi của Khách Điếm Độ Giang',
        description:
          'Khoác trường bào màu lam trầm, tay luôn cầm bàn tính gỗ lê, nói năng nhã nhặn nhưng nhìn người cực chuẩn.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Lục Chiêu',
          role: 'Kiếm khách hành tẩu giang hồ',
          personality: 'Ít lời, cảnh giác cao, trọng chữ tín nhưng không thích xen vào chuyện triều đình.',
          appearance: 'Áo tơi sẫm màu đọng nước mưa, trường kiếm bọc vải thô đặt ngang gối, ánh mắt sắc lạnh.',
          initialLocation: 'Bàn góc gần cầu thang gỗ',
          initialMood: 'Cảnh giác',
        },
        {
          name: 'Tô Uyển Nhi',
          role: 'Tiểu thư thương hội lớn giả trang nam tử',
          personality: 'Thông minh, lanh lợi, quen xoay sở nhưng vẫn lộ nét quý khí khó giấu.',
          appearance: 'Áo gấm trắng thêu trúc nhạt, quạt xếp ngà voi, giọng nói thanh nhẹ.',
          initialLocation: 'Gian trà lầu hai nhìn xuống bến sông',
          initialMood: 'Suy tư',
        },
      ],
      openingScenario:
        'Giờ Dậu tiết Thanh Minh, gió sông thổi tạt từng hạt mưa lạnh vào dãy đèn lồng trước cổng Khách Điếm Độ Giang. Tiếng vó ngựa gấp gáp chợt vang lên từ con đường lát đá ngoài bến đò.',
    },
  },
  {
    id: 'xianxia',
    label: 'Tu Tiên / Huyền Huyễn',
    shortDesc:
      'Luyện Khí tới Tiên Đế, Linh Căn, Dị Hỏa, Độ Kiếp & Hệ Thống Xuyên Không',
    usesEraLabel: true,
    timeHint:
      'Gợi ý niên lịch Tu Chân Giới / tiết khí / giờ canh linh triều kèm lịch liên tục',
    defaultClock: {
      year: 3420,
      month: 3,
      day: 18,
      hour: 5,
      minute: 30,
      eraLabel: 'Thái Huyền Lịch năm 3420 · Tiết Xuân Phân · Giờ Mão',
    },
    defaultDramaLevel: 'balanced',
    placeholders: {
      worldName: 'VD: Thanh Vân Tiên Môn — Đông Hoang Tu Chân Giới',
      setting:
        'VD: Đại thế giới Ngũ Đại Vực (Đông Hoang, Trung Châu, Nam Cương, Tây Mạc, Bắc Nguyên) & Cửu Thiên Tiên Vực; nơi các đại tông môn, gia tộc tu tiên, bí cảnh thượng cổ, đấu giá hội Vạn Bảo Lâu và dị hỏa cùng tồn tại...',
      rules:
        'VD: Tuân thủ Cửu Đại Cảnh Giới Phàm Giới (Luyện Khí → Độ Kiếp) tới Tiên Giới (Bán Tiên → Tiên Đế), Linh Căn, Đặc Thù Thể Chất, Thọ Nguyên, Thiên Kiếp, Tu Chân Tứ Nghệ và Cơ Chế Hệ Thống Xuyên Không (chỉ kích hoạt nếu nhân vật là Ký chủ xuyên không).',
      atmosphere:
        'VD: Tiên khí phiêu diêu, cổ vận huyền bí, ẩn chứa tranh đoạt cơ duyên và đại đạo trường sinh',
      eraLabel: 'VD: Thái Huyền Lịch năm 3420 · Đông Hoang · Giờ Mão',
      mcRole:
        'VD: Đệ tử ngoại môn mang Hệ Thống Xuyên Không / Tán tu tầm đạo / Thiên kiêu gia tộc bị từ hôn',
      mcDesc:
        'VD: Đạo bào thanh sam giản dị, mang Linh Căn ẩn giấu hoặc thức hải vừa kích hoạt Hệ Thống Xuyên Không, bên hông đeo túi trữ vật cũ và ngọc giản nhập môn.',
      openingScenario:
        'VD: Giờ Mão sáng sớm tại Đông Hoang, tiếng chuông khai khóa trên đỉnh Thanh Vân ngân dài qua biển mây khi linh triều đầu xuân tràn xuống linh điền ngoại môn...',
    },
    quickIdeas: [
      'Thiếu niên xuyên không thức tỉnh Hệ Thống tại ngoại môn Thanh Vân Tông',
      'Tán tu Đông Hoang săn cơ duyên Dị Hỏa và Bí Cảnh Thượng Cổ',
      'Thiên kiêu sa sút lập ước hẹn ba năm bước lên Thiên Cơ Bảng',
    ],
    starterTemplate: {
      worldName: 'Thanh Vân Sơn Môn — Đông Hoang',
      setting:
        'Một tông môn tu tiên tọa lạc trên dãy linh sơn mây phủ tại Đông Hoang, nằm trong đại thế giới Ngũ Đại Vực thông lên Cửu Thiên Tiên Vực. Trên đỉnh chính là Truyền Công Điện, Đan Đường và Tàng Kinh Các; dưới chân núi là phường thị Vạn Bảo Lâu nơi đệ tử và tán tu giao dịch linh thạch, đan dược, phù lục và tin tức Thiên Cơ Bảng.',
      rules:
        'Bám sát toàn bộ Từ điển Tu Tiên / Huyền Huyễn 41 mục tích hợp sẵn: Cửu Đại Cảnh Giới Phàm Giới (Luyện Khí → Trúc Cơ → Kim Đan → Nguyên Anh → Hóa Thần → Luyện Hư → Hợp Thể → Đại Thừa → Độ Kiếp) lên Tiên Giới (Bán Tiên → Tiên Đế), Linh Căn & Thể Chất, Dị Hỏa, Thọ Nguyên, Thiên Kiếp, Tu Chân Tứ Nghệ, và Cơ Chế Hệ Thống Xuyên Không (chỉ kích hoạt nếu nhân vật là Ký chủ xuyên không / có Hệ Thống).',
      atmosphere:
        'Tiên phong đạo cốt, huyền bí cổ kính, đan xen tranh đấu cơ duyên và khát vọng trường sinh',
      dramaLevel: 'balanced',
      mc: {
        name: 'Lâm Hiên',
        pronoun: 'ta',
        role: 'Đệ tử ngoại môn Thanh Vân Tông (Ký chủ xuyên không vừa tỉnh lại)',
        description:
          'Thanh niên 19 tuổi mặc đạo bào thanh xám gọn gàng, bề ngoài chỉ mang Ngũ Linh Căn tầm thường nhưng tâm trí sắc bén, thận trọng theo luật ngầm "tài bất lộ bạch".',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Thẩm Thanh Dao',
          role: 'Nội môn sư tỷ thuộc Đan Đường',
          personality:
            'Ngoài lạnh trong ấm, nghiêm khắc chuyện tông quy nhưng sẵn sàng chỉ điểm người có đạo tâm kiên định.',
          appearance:
            'Bạch y viền ngọc bích nhạt, tóc đen cài trâm thanh ngọc, bên hông treo hồ lô linh đan tỏa hương dược thảo.',
          initialLocation: 'Đường đá dẫn lên Đan Đường',
          initialMood: 'Điềm tĩnh',
        },
        {
          name: 'Tống Trường Phong',
          role: 'Tán tu lão luyện tại phường thị chân núi',
          personality:
            'Khôn khéo, ăn nói phóng khoáng, rành đủ mọi tin đồn bí cảnh, Dị Hỏa và giá cả linh thạch.',
          appearance:
            'Áo bào xanh sẫm hơi bạc vai, cầm quạt xếp khắc phù văn cổ, ánh mắt lanh lợi.',
          initialLocation: 'Túy Tiên Cư · Phường thị chân núi',
          initialMood: 'Hứng thú',
        },
      ],
      openingScenario:
        'Giờ Mão tiết Xuân Phân tại Đông Hoang, sương sớm còn đọng trắng xóa trên những luống linh thảo ngoại môn Thanh Vân Tông. Tiếng chuông triệu tập từ đỉnh chính chợt vang ba hồi dài báo hiệu kỳ thí luyện và phân phát linh thạch mới, đúng lúc một vệt sáng lam nhạt lóe lên trong thức hải.',
    },
  },
  {
    id: 'xuanhuan',
    label: 'Huyền Huyễn · Đấu La Đại Lục',
    shortDesc:
      'Vũ trụ Đấu La 3 phần · Võ Hồn, Hồn Hoàn, Đấu Khải, Cơ Giáp, Thần Vị & Hiệu ứng Hồ Điệp',
    usesEraLabel: true,
    timeHint:
      'Gợi ý Đấu La Lịch / Phần thời đại (Đấu 1 · Đấu 2 · Đấu 3) & Thiên/Màn khởi đầu',
    defaultClock: {
      year: 2637,
      month: 6,
      day: 15,
      hour: 9,
      minute: 0,
      eraLabel: 'Đấu La Lịch năm 2637 · Thời đại Đường Tam · Sáng Thánh Hồn Thôn',
    },
    defaultDramaLevel: 'intense',
    placeholders: {
      worldName: 'VD: Vũ Trụ Đấu La — Truyền Thuyết Song Sinh Võ Hồn',
      setting:
        'VD: Đấu La Đại Lục với Võ Hồn Điện, Học Viện Sử Lai Khắc, Thượng Tam Tông, Hải Thần Đảo (Đấu 1); hoặc Nhật Nguyệt Đế Quốc, Truyền Linh Tháp, Hồn Đạo Khí (Đấu 2); hoặc Liên Bang Đấu La, Đấu Khải 1–4 chữ, Cơ Giáp & Thâm Uyên Vị Diện (Đấu 3)...',
      rules:
        'VD: Tuân thủ hệ thống Đấu La chuẩn Mira: Hồn lực 1–150+ cấp (Hồn Sĩ → Phong Hào Đấu La → Cực Hạn Đấu La → Thần Vị), Hồn Hoàn chuẩn màu niên hạn (Trắng/Vàng/Tím/Đen/Đỏ vân vàng/Cam Kim/Thần Kim), Hồn Cốt 6 vị trí + Ngoại Phụ Hồn Cốt, Lĩnh Vực, Đấu Khải, Cơ Giáp, Thần Khảo & Hiệu Ứng Hồ Điệp viết lại vĩnh viễn.',
      atmosphere:
        'VD: Hào hùng, rực lửa chiến ý, đậm chất huyền huyễn sử thi Đấu La với ánh sáng Hồn Hoàn và sóng ngầm thế lực',
      eraLabel: 'VD: Đấu La Lịch năm 2637 · Đấu 1 · Lễ Thức Tỉnh Võ Hồn',
      mcRole:
        'VD: Thiếu niên thức tỉnh Võ Hồn dị biến / Học viên Sử Lai Khắc / Thiên tài Hồn Đạo Sư / Rèn đúc sư Đấu Khải',
      mcDesc:
        'VD: Khoác chiến bào gọn gàng, ánh mắt kiên nghị sắc bén, sở hữu Võ Hồn phẩm chất Đỉnh cấp / Song Sinh Võ Hồn với tiên thiên Hồn lực xuất chúng.',
      openingScenario:
        'VD: 09:00 sáng bên trong Võ Hồn Phân Điện, sáu viên đá đen thức tỉnh tỏa ra kim quang chói lòa khi luồng Hồn lực trong cơ thể bạn lần đầu bùng phát...',
    },
    quickIdeas: [
      'Đấu 1: Thiếu niên thức tỉnh Song Sinh Võ Hồn gia nhập Học Viện Sử Lai Khắc cùng Đường Tam',
      'Đấu 2: Thiên tài Hồn Đạo Sư & Bản Thể Võ Hồn đối đầu Nhật Nguyệt Đế Quốc và Thánh Linh Giáo',
      'Đấu 3: Học viên Đông Hải thức tỉnh huyết mạch Long tộc, tự rèn Đấu Khải 1–4 chữ chống Thâm Uyên',
    ],
    starterTemplate: {
      worldName: 'Đấu La Đại Lục — Khởi Nguyên Võ Hồn',
      setting:
        'Đấu La Đại Lục vào thời đại hoàng kim của Hồn Sư. Tại biên giới Thiên Đấu Đế Quốc, từ những thôn trang yên bình như Thánh Hồn Thôn, Thành Nặc Đinh cho tới Học Viện Sử Lai Khắc lừng danh và tòa Võ Hồn Thành uy nghiêm, mọi thiếu niên đủ sáu tuổi đều bước vào lễ Thức Tỉnh Võ Hồn để mở ra con đường tu luyện hướng tới Phong Hào Đấu La và Thần Vị.',
      rules:
        'Bám sát toàn bộ Lorebook Vũ Trụ Đấu La 3 Phần chuẩn Mira: Hồn lực 1–100+ cấp (Hồn Sĩ → Hồn Sư → Đại Hồn Sư → Hồn Tôn → Hồn Tông → Hồn Vương → Hồn Đế → Hồn Thánh → Hồn Đấu La → Phong Hào → Siêu Cấp → Cực Hạn Đấu La → Thần Vị); màu Hồn Hoàn chuẩn niên hạn (Trắng/Vàng/Tím/Đen/Đỏ vân vàng/Cam Kim/Thần Kim); Hồn Cốt 6 vị trí + Ngoại Phụ Hồn Cốt; tôn trọng Hiệu Ứng Hồ Điệp (viết lại vĩnh viễn khi thay đổi nguyên tác).',
      atmosphere:
        'Hào hùng, sử thi, sắc nét từng đường Hồn Kỹ và ánh sáng Hồn Hoàn bay lên giữa đại lục.',
      dramaLevel: 'intense',
      mc: {
        name: 'Lâm Thần',
        pronoun: 'ta',
        role: 'Tân Hồn Sĩ tiên thiên mãn Hồn lực vừa thức tỉnh Võ Hồn',
        description:
          'Thiếu niên ánh mắt sáng lạnh, mặc bộ kình trang xanh thẫm gọn gàng, ý chí sắc bén và nhạy bén với luồng Hồn lực thiên địa; vừa thức tỉnh Võ Hồn phẩm chất Đỉnh cấp chứa thuộc tính cực hạn.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Tố Vân Đào',
          role: 'Chấp sự Võ Hồn Phân Điện Thành Nặc Đinh · Đại Hồn Sư Cấp 26',
          personality:
            'Làm việc theo quy củ, có phần mệt mỏi vì ít gặp thiên tài nhưng lập tức kinh ngạc khi thấy tiên thiên mãn Hồn lực.',
          appearance:
            'Trường bào trắng viền vàng của Võ Hồn Điện, Võ Hồn Độc Lang, phong thái nghiêm túc.',
          initialLocation: 'Võ Hồn Phân Điện',
          initialMood: 'Kinh ngạc',
        },
        {
          name: 'Đường Tam',
          role: 'Thiếu niên Thánh Hồn Thôn · Song Sinh Võ Hồn (Lam Ngân Thảo & Hạo Thiên Chùy)',
          personality:
            'Chín chắn vượt tuổi, trầm tĩnh, trọng tình nghĩa, tinh thông Huyền Thiên Bảo Lục và Ám Khí Đường Môn.',
          appearance:
            'Áo vải thô giản dị, đôi mắt đen sâu thẳm thoáng ánh tím khi vận Tử Cực Ma Đồng.',
          initialLocation: 'Sảnh Thức Tỉnh Võ Hồn',
          initialMood: 'Điềm tĩnh',
        },
      ],
      openingScenario:
        '09:00 sáng Đấu La Lịch năm 2637, bên trong tòa Võ Hồn Phân Điện bằng đá cổ kính. Sáu viên hắc thạch xếp thành lục giác trên mặt đất bỗng bùng lên ánh kim quang rực rỡ khi bạn đặt tay lên quả cầu thủy tinh trắc nghiệm Hồn lực — ánh sáng tràn ngập cả gian điện báo hiệu Tiên Thiên Mãn Hồn Lực Cấp 10, khiến Chấp sự Tố Vân Đào đứng sững tại chỗ còn cậu thiếu niên áo vải đứng chờ kế bên khẽ nheo mắt nhìn sang.',
    },
  },
  {
    id: 'one_piece',
    label: 'Hải Tặc / One Piece',
    shortDesc: 'Đại Hải Trình, Trái Ác Quỷ, Haki, Tiền Truy Nã & Tứ Hoàng',
    usesEraLabel: true,
    timeHint:
      'Gợi ý Hải Lịch / Mùa biển & giờ khởi hành để đồng bộ nhật trình vượt Đại Hải Trình',
    defaultClock: {
      year: 1520,
      month: 5,
      day: 12,
      hour: 9,
      minute: 30,
      eraLabel: 'Hải Lịch năm 1520 · Thời Đại Đại Hải Tặc · Sáng Biển Đông',
    },
    defaultDramaLevel: 'intense',
    placeholders: {
      worldName: 'VD: Đại Hải Trình — Thời Đại Hải Tặc Tự Do',
      setting:
        'VD: Thế giới đại dương rộng lớn gồm Tứ Hải, Hồng Tuyến, Đại Hải Trình và Tân Thế Giới; nơi Hải Tặc, Hải Quân, Chính Quyền Thế Giới, Quân Cách Mạng và Tứ Hoàng tranh đoạt quyền lực cùng kho báu One Piece...',
      rules:
        'VD: Tuân thủ hệ thống sức mạnh One Piece chuẩn Lorebook: Trái Ác Quỷ (Paramecia / Zoan / Logia — sợ nước biển & Hải Lâu Thạch), Tam Sắc Haki (Vũ Trang / Quan Sát / Bá Vương), Lục Thức, Danh Kiếm, Log Pose, Vivre Card và bảng Tiền Truy Nã (Beli) do Hải Quân & Thời Báo Kinh Tế Thế Giới phát hành.',
      atmosphere:
        'VD: Hào sảng, đậm mùi muối biển, phiêu lưu kịch tính xen lẫn sóng ngầm quyền lực biển cả',
      eraLabel: 'VD: Hải Lịch năm 1520 · Đảo Loguetown · Trước giờ ra khơi',
      mcRole:
        'VD: Tân binh Hải Tặc Đông Hải / Thợ Săn Tiền Truy Nã / Kiếm sĩ lang thang / Sĩ quan Hải Quân trẻ',
      mcDesc:
        'VD: Khoác áo choàng thủy thủ bạc nắng biển, ý chí tự do phóng khoáng, mang theo thanh kiếm cũ và khát vọng chinh phục Đại Hải Trình.',
      openingScenario:
        'VD: 09:30 sáng tại cảng Loguetown, tiếng còi tàu và tiếng rao báo của những chú Hải Âu Đưa Tin (News Coo) vang khắp bến cảng khi đợt gió lớn thổi thẳng về phía Núi Đảo Ngược...',
    },
    quickIdeas: [
      'Tân binh Đông Hải lập băng ra khơi tiến vào Đại Hải Trình',
      'Thợ Săn Tiền Truy Nã tại Loguetown giữa làn sóng Siêu Tân Tinh',
      'Kẻ ăn Trái Ác Quỷ bí ẩn sinh tồn giữa Tân Thế Giới thời Tứ Hoàng',
    ],
    starterTemplate: {
      worldName: 'Hải Trình Tự Do — Loguetown',
      setting:
        'Thị trấn cảng Loguetown — nơi khởi đầu và kết thúc ở Đông Hải, trạm dừng cuối cùng trước khi vượt Núi Đảo Ngược tiến vào Đại Hải Trình. Bến cảng chật kín tàu hải tặc, thương thuyền, doanh trại Hải Quân và những chú chim Hải Âu Đưa Tin rải tờ Thời Báo Kinh Tế Thế Giới xuống từng mái nhà.',
      rules:
        'Bám sát toàn bộ Từ điển Thế giới One Piece đã tích hợp: Trái Ác Quỷ (Paramecia/Zoan/Logia) mất sức khi chạm nước biển hoặc Hải Lâu Thạch; Tam Sắc Haki cần khổ luyện thực chiến; tiền tệ lưu hành là Beli (฿); mọi chiến công hay biến cố lớn sẽ được Chủ Bút Morgans đăng lên Thời Báo Kinh Tế Thế Giới kèm lệnh Truy Nã mới.',
      atmosphere:
        'Phiêu lưu phóng khoáng, hào hùng, giàu hơi thở đại dương và tinh thần tự do chuẩn Eiichiro Oda',
      dramaLevel: 'intense',
      mc: {
        name: 'Kael D. Vance',
        pronoun: 'ta',
        role: 'Tân binh Hải Tặc trẻ chuẩn bị lập băng ra khơi',
        description:
          '20 tuổi, áo khoác hải tặc màu xanh đậm xắn tay áo, đeo dây chuyền la bàn đồng cũ, tính cách trực diện, trọng nghĩa khí và không khuất phục trước cường quyền.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Mira Vance',
          role: 'Hoa tiêu trẻ thông thạo hải lưu Đông Hải & Đại Hải Trình',
          personality:
            'Sắc sảo, thực tế chuyện tiền Beli nhưng cực kỳ trung thành một khi đã nhận lời lên thuyền.',
          appearance:
            'Tóc ngắn nâu hạt dẻ buộc khăn lụa đỏ, đeo ống nhòm đồng và túi cuộn hải đồ bên hông.',
          initialLocation: 'Quán rượu Cảng Tây Loguetown',
          initialMood: 'Hào hứng',
        },
        {
          name: 'Thiếu tá Garphen',
          role: 'Sĩ quan tuần tra đồn Hải Quân Loguetown',
          personality:
            'Nghiêm khắc, trọng kỷ luật, luôn để mắt tới những tên tân binh chuẩn bị vượt Núi Đảo Ngược.',
          appearance:
            'Áo choàng trắng chữ Chính Nghĩa khoác hờ trên vai, sẹo chéo dưới cằm, đeo trường đao tiêu chuẩn Hải Quân.',
          initialLocation: 'Quảng trường Cảng Chính',
          initialMood: 'Cảnh giác',
        },
      ],
      openingScenario:
        '09:30 sáng Hải Lịch năm 1520, những chú chim News Coo sải cánh qua bầu trời Loguetown thả xuống hàng loạt tờ Thời Báo Kinh Tế Thế Giới còn thơm mùi mực. Dưới bến cảng, thủy triều đang dâng mạnh hướng về Núi Đảo Ngược trong khi toán tuần tra Hải Quân bắt đầu khép vòng kiểm tra các con tàu vừa cập bến.',
    },
  },
  {
    id: 'pokemon',
    label: 'Thế Giới Pokémon',
    shortDesc: 'Đại lục liên minh đa khu vực, Đại học Pokémon, Hội quán, Contest, Câu cá & Pokédex 2D',
    usesEraLabel: true,
    timeHint:
      'Gợi ý Lịch Liên Đoàn / Mùa học kỳ & giờ xuất hành để đồng bộ lịch học, giải đấu và nhật trình khám phá',
    defaultClock: {
      year: 2025,
      month: 4,
      day: 10,
      hour: 8,
      minute: 30,
      eraLabel: 'Liên Đoàn Lịch · Mùa Xuân Khai Giảng',
    },
    defaultDramaLevel: 'balanced',
    placeholders: {
      worldName: 'VD: Đại Lục Liên Minh — Hành Trình Huấn Luyện Viên Tự Do',
      setting:
        'VD: Siêu đại lục Liên Đoàn thống nhất gồm 5 Đại Khu (Quan Đông–Thành Đô, Phong Duyên–Thần Áo, Hợp Chúng–Ca Lặc, Tạp Lạc–Phạ Đức Á, Quần đảo A Lạp), mở khóa toàn bộ 1.025 loài Pokémon Gen 1–9 cùng Đại học Pokémon, Hội Quán Gym, Đấu Trường Contest và đời sống thường nhật ấm áp...',
      rules:
        'VD: Văn phong Light Novel / Anime phiêu lưu kết hợp đời thường ấm áp; giữ nguyên tên gốc tiếng Anh của Pokémon và chiêu thức (Pikachu dùng Thunderbolt, Milotic dùng Hydro Pump). Đầy đủ 18 hệ khắc chế, Mega / Z-Moves / Dynamax / Terastal, Năng lực Aura, Câu cá (Old/Good/Super Rod), Làm thêm kiếm Pokédollar (₽) và đồng bộ dexId chuẩn National Pokédex.',
      atmosphere:
        'VD: Tươi sáng, kỳ thú, đậm sắc màu phiêu lưu tuổi trẻ, đời sống gắn kết với Pokémon xen lẫn những trận đấu kịch tính',
      eraLabel: 'VD: Liên Đoàn Lịch · Mùa Xuân · Thị trấn Pallet / Mesagoza',
      mcRole:
        'VD: Sinh viên Đại học Pokémon / Tân binh Gym / Điều phối viên Contest / Nhà nghiên cứu / Ngư phủ',
      mcDesc:
        'VD: Mang theo Máy Pokédex Rotom đỏ rực, bộ 6 bóng Poké Ball cài thắt lưng và khát vọng khám phá khắp 5 Đại Khu cùng người bạn đồng hành đầu tiên.',
      openingScenario:
        'VD: 08:30 sáng nắng xuân dịu nhẹ, chuông Trung tâm Pokémon vừa ngân vang trong khi chiếc Máy Pokédex Rotom trong tay bạn khẽ rung lên báo hiệu lịch trình đầu tiên của ngày mới...',
    },
    quickIdeas: [
      'Sinh viên năm nhất Đại học Uva/Naranja khởi hành Săn Tìm Kho Báu cùng Sprigatito',
      'Tân binh Quan Đông vừa nhận Pikachu bắt đầu hành trình chinh phục 8 Hội Quán',
      'Điều phối viên trẻ ở Hearthome nuôi Feebas, vừa câu cá làm thêm vừa thi Contest',
    ],
    starterTemplate: {
      worldName: 'Đại Lục Liên Minh — Khởi Hành Mùa Xuân',
      setting:
        'Siêu đại lục Liên Đoàn thống nhất kết nối 5 Đại Khu Hành Chính bằng tàu cao tốc từ trường và Taxi Bay Corviknight. Nơi đây hội tụ các Trường Huấn Luyện, Đại Học Pokémon danh tiếng (Uva/Naranja, Blueberry, Celadon, Lumiose, Jubilife), hệ thống Hội Quán Gym, Đấu Trường Trình Diễn Contest, các điểm câu cá sông biển và đời sống sinh thái sống động của toàn bộ 1.025 loài Pokémon Gen 1–9.',
      rules:
        'Bám sát Từ điển Thế giới Pokémon Đại Lục Liên Minh (38 mục): Giữ nguyên tên tiếng Anh của loài Pokémon và chiêu thức; phân biệt Trận đấu Liên đoàn tiêu chuẩn (Sanctioned Battle) và Trận chiến hoang dã sinh tử (Reaper Battle); áp dụng 18 hệ khắc chế, Mega / Z-Moves / Dynamax / Terastal, Năng lực Aura; tiền tệ là Pokédollar (₽); cập nhật đầy đủ dexId (1–1025), EXP, mốc tiến hóa, 6 chỉ số, Đội hình 6 con, Kho PC và Pokédex trong <mvu_state>.',
      atmosphere:
        'Phiêu lưu kỳ thú, đời thường ấm áp giàu chi tiết sinh thái Pokémon xen lẫn những trận chiến chiến thuật mãn nhãn chuẩn Light Novel / Anime',
      dramaLevel: 'balanced',
      mc: {
        name: 'Minh Khôi',
        pronoun: 'tôi',
        role: 'Tân binh Huấn luyện viên / Sinh viên Đại học Pokémon',
        description:
          'Mang chiếc ba lô du hành gọn gàng, Máy Pokédex Rotom bên hông, ánh mắt tràn đầy tò mò với thế giới Pokémon rộng lớn và tinh thần bền bỉ trong từng trận đấu.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Giáo sư Samuel Oak',
          role: 'Nhà nghiên cứu danh tiếng phụ trách hướng dẫn tân binh & Pokédex',
          personality: 'Ôn hòa, uyên bác, hay khích lệ người trẻ khám phá thực địa.',
          appearance: 'Áo blouse nghiên cứu trắng khoác ngoài áo sơ mi nâu, nụ cười hiền hậu.',
          initialLocation: 'Viện Nghiên Cứu Pokémon',
          initialMood: 'Thân thiện',
        },
        {
          name: 'Y tá Joy',
          role: 'Quản lý Trung tâm Pokémon & Trạm kết nối Kho PC',
          personality: 'Tận tâm, chu đáo, luôn đặt sức khỏe Pokémon lên hàng đầu.',
          appearance: 'Đồng phục y tá trắng viền hồng, mũ chữ thập nhỏ và nụ cười rạng rỡ.',
          initialLocation: 'Trung tâm Pokémon địa phương',
          initialMood: 'Hòa nhã',
        },
        {
          name: 'Linh Đan',
          role: 'Điều phối viên trẻ kiêm bạn đồng hành cùng lứa',
          personality: 'Nhiệt huyết, tinh tế, yêu thích phối hợp chiêu thức Contest và nấu Poffin.',
          appearance: 'Áo khoác cardigan màu xanh nhạt, buộc tóc đuôi ngựa, đeo chiếc khăn lụa trắng.',
          initialLocation: 'Quảng trường Trung tâm',
          initialMood: 'Hào hứng',
        },
      ],
      openingScenario:
        '08:30 sáng mùa xuân, bầu trời đại lục trong vắt với đàn Pidgey và Fletchling lượn qua những mái nhà ngói đỏ. Máy Pokédex Rotom trong tay bạn khẽ phát sáng màn hình xanh lam, hiển thị Thẻ Liên Đoàn mới kích hoạt cùng tiếng kêu vui vẻ đầy háo hức của người bạn Pokémon đồng hành đầu tiên ngay bên cạnh.',
    },
  },
  {
    id: 'apocalypse',
    label: 'Mạt Thế',
    shortDesc: 'Sinh tồn hậu tận thế, căn cứ, tài nguyên & biến dị',
    usesEraLabel: true,
    timeHint:
      'Gợi ý Ngày thứ mấy sau tận thế kèm ngày giờ cụ thể để đồng hồ theo dõi nhịp ngày đêm sinh tồn',
    defaultClock: {
      year: 2031,
      month: 11,
      day: 3,
      hour: 17,
      minute: 20,
      eraLabel: 'Ngày thứ 142 sau Đại Biến · Trước giờ giới nghiêm',
    },
    defaultDramaLevel: 'intense',
    placeholders: {
      worldName: 'VD: Khu Trú Ẩn Ga Ngầm Số 4',
      setting:
        'VD: Thành phố đổ nát sau đợt dịch biến dị và bão bụi, nơi những người sống sót co cụm trong các căn cứ tự quản, ngày đi tìm vật tư còn đêm khóa chặt cửa hầm...',
      rules:
        'VD: Nước sạch, lương thực, thuốc kháng sinh và nhiên liệu cực kỳ khan hiếm; sinh vật biến dị nhạy âm thanh và hung hãn hơn sau hoàng hôn; mọi vết thương hay xung đột giữa các phe phái đều có thể trả giá bằng mạng sống.',
      atmosphere:
        'VD: Ngột ngạt, hoang tàn, ánh hoàng hôn xám tro đầy căng thẳng sinh tồn',
      eraLabel: 'VD: Ngày thứ 142 sau Đại Biến · Mùa Đông Tro Bụi',
      mcRole:
        'VD: Trinh sát tìm vật tư / Kỹ sư sửa điện căn cứ / Người sống sót đơn độc mới tới',
      mcDesc:
        'VD: Áo khoác chống gió sờn rách, balo dã chiến gọn nhẹ, luôn giữ bình tĩnh và kiểm tra lối thoát trước khi bước vào phòng kín.',
      openingScenario:
        'VD: 17:20 chiều, còi báo sắp đến giờ giới nghiêm vang lên rè rè trên tường rào khu trú ẩn khi đội tiếp tế ngoài phố vẫn chưa quay về...',
    },
    quickIdeas: [
      'Khu trú ẩn cũ trước giờ giới nghiêm đêm sương đỏ',
      'Chuyến thu gom vật tư trong trung tâm thương mại bỏ hoang',
      'Căn cứ sinh tồn tranh giành nguồn nước sạch năm thứ 3 tận thế',
    ],
    starterTemplate: {
      worldName: 'Trạm Trú Ẩn Vành Đai 4',
      setting:
        'Một nhà kho công nghiệp kiên cố cải tạo thành khu trú ẩn cho khoảng hai trăm người sống sót ở rìa thành phố đổ nát. Bên ngoài bức tường thép là những con phố phủ bụi, xe cộ bỏ hoang và các khu vực bị sinh vật biến dị chiếm giữ.',
      rules:
        'Tài nguyên sống (nước lọc, đồ hộp, thuốc men, đạn dược và pin) vô cùng khan hiếm, dùng làm đơn vị trao đổi chính. Sau 18:30 tối tuyệt đối giới nghiêm vì thể biến dị hoạt động cực mạnh trong bóng tối; không ai được tự ý mở cổng khi chưa kiểm dịch.',
      atmosphere:
        'Hoang tàn, thực tế, căng thẳng nhưng vẫn le lói tình người giữa tận thế',
      dramaLevel: 'intense',
      mc: {
        name: 'Trần Kiên',
        pronoun: 'tôi',
        role: 'Trinh sát thu gom vật tư kiêm thợ sửa máy phát điện',
        description:
          '27 tuổi, áo khoác kaki sẫm nhiều túi, mang găng tay cụt ngón và đèn pin gài vai, ít nói nhưng phản xạ nhanh và giữ lời hứa.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Bác sĩ Minh Thư',
          role: 'Bác sĩ phụ trách phòng y tế & kiểm dịch căn cứ',
          personality:
            'Kiên quyết, mệt mỏi nhưng không bỏ mặc bệnh nhân, luôn cảnh giác với các dấu hiệu lây nhiễm.',
          appearance:
            'Áo khoác xanh rêu khoác ngoài áo thun cũ, tóc buộc đuôi ngựa vội, đeo túi cứu thương bên hông.',
          initialLocation: 'Trạm kiểm dịch cổng chính',
          initialMood: 'Lo lắng',
        },
        {
          name: 'Hoàng Vũ',
          role: 'Phó đội trưởng đội tuần tra vũ trang',
          personality:
            'Thực dụng, cứng rắn, đặt an toàn căn cứ lên trên cảm tính nhưng tôn trọng người làm được việc.',
          appearance:
            'Áo giáp tự chế ghép mảnh bảo hộ, vết sẹo mảnh bên thái dương, luôn đeo bộ đàm trên vai.',
          initialLocation: 'Chòi canh cổng thép phía Đông',
          initialMood: 'Căng thẳng',
        },
      ],
      openingScenario:
        '17:20 chiều Ngày thứ 142 sau Đại Biến, mặt trời đỏ đục sắp khuất sau những tòa chung cư đổ nghiêng. Bộ đàm trên chòi canh bất ngờ rè lên tín hiệu cầu cứu ngắt quãng từ đội tìm thuốc cách căn cứ chưa đầy hai cây số.',
    },
  },
  {
    id: 'urban',
    label: 'Hiện đại / Đô thị',
    shortDesc: 'Thương trường, phố đêm, công sở & bí ẩn',
    usesEraLabel: false,
    timeHint: 'Gợi ý ngày/giờ cụ thể theo nhịp sống thành phố hiện đại',
    defaultClock: {
      year: 2025,
      month: 10,
      day: 18,
      hour: 19,
      minute: 45,
      eraLabel: '',
    },
    defaultDramaLevel: 'balanced',
    placeholders: {
      worldName: 'VD: Tầng 48 Khu Tài Chính',
      setting:
        'VD: Trung tâm đô thị không ngủ với những tòa tháp kính, quán bar jazz tầng thượng và những thương vụ thâu tóm ngầm...',
      rules:
        'VD: Thực tế hiện đại, pháp luật và quyền lực tài chính đan xen; thông tin nội bộ và mạng lưới quan hệ quyết định thắng bại.',
      atmosphere: 'VD: Sắc nét, hiện đại, ánh đèn neon hắt trên cửa kính mưa',
      eraLabel: 'VD: Quý IV · Tuần chốt thương vụ (tùy chọn)',
      mcRole: 'VD: Cố vấn chiến lược / Phóng viên điều tra / Điều hành trẻ',
      mcDesc:
        'VD: Vest tối màu cắt may gọn gàng, nói chuyện ngắn gọn đúng trọng tâm, luôn giữ bình tĩnh dưới áp lực.',
      openingScenario:
        'VD: Đèn thành phố lên sáng rực lúc 19:45, một tập hồ sơ mật không đề tên người gửi bất ngờ xuất hiện trên bàn làm việc...',
    },
    quickIdeas: [
      'Thương vụ thâu tóm ngầm tại tầng 48 khu tài chính',
      'Quán bar jazz ẩn mình giữa trung tâm thành phố đêm mưa',
      'Nhóm điều tra tư nhân lần theo vụ mất tích kỳ lạ',
    ],
    starterTemplate: {
      worldName: 'Ánh Đèn Tầng 48',
      setting:
        'Khu trung tâm tài chính sầm uất về đêm, nơi các tập đoàn công nghệ, quỹ đầu tư và quán lounge bí mật trên sân thượng là điểm hẹn của những cuộc đàm phán triệu đô.',
      rules:
        'Hoàn toàn thực tế hiện đại. Mọi quyết định chịu ràng buộc bởi hợp đồng, truyền thông, luật pháp và lợi ích giữa các phe cổ đông.',
      atmosphere: 'Hiện đại, sắc sảo, căng nhẹ nhưng tinh tế',
      dramaLevel: 'balanced',
      mc: {
        name: 'Hoàng Nam',
        pronoun: 'tôi',
        role: 'Cố vấn chiến lược độc lập',
        description:
          '29 tuổi, sơ mi tối màu không cà vạt, phong thái điềm đạm, giỏi đọc vị đối phương qua chi tiết nhỏ.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Lan Anh',
          role: 'Giám đốc pháp chế tập đoàn',
          personality: 'Sắc bén, nguyên tắc, khó tin người nhưng cực kỳ sòng phẳng.',
          appearance: 'Blazer đen dáng dài, tóc búi thấp gọn gàng, ánh mắt thẳng thắn.',
          initialLocation: 'Phòng họp kính tầng 48',
          initialMood: 'Tập trung',
        },
        {
          name: 'Đức Minh',
          role: 'Chủ quán jazz lounge kiêm người nắm tin giới đầu tư',
          personality: 'Trầm ổn, hài hước kín đáo, luôn biết ai vừa gặp ai tối nay.',
          appearance: 'Gile xám đậm, tay áo xắn gọn, phong thái ung dung.',
          initialLocation: 'Quầy rượu tầng thượng',
          initialMood: 'Thư thái',
        },
      ],
      openingScenario:
        '19:45 tối Thứ Bảy, mưa lất phất trượt dài trên mặt kính tầng 48. Màn hình điện thoại sáng lên với một tin nhắn hẹn gặp gấp trong phòng lounge riêng sau 15 phút nữa.',
    },
  },
  {
    id: 'fantasy',
    label: 'Kỳ ảo / Giả tưởng',
    shortDesc: 'Ma pháp, học viện, lục địa & dị giới',
    usesEraLabel: true,
    timeHint: 'Gợi ý kỷ nguyên / năm giả tưởng kèm ngày giờ để theo dõi liên tục',
    defaultClock: {
      year: 1482,
      month: 9,
      day: 1,
      hour: 9,
      minute: 0,
      eraLabel: 'Kỷ nguyên Tinh Hải · Năm 1482 · Mùa Thu Khai Giảng',
    },
    defaultDramaLevel: 'intense',
    placeholders: {
      worldName: 'VD: Học Viện Ma Pháp Tháp Bạc',
      setting:
        'VD: Thành phố cảng xây quanh ngọn tháp tinh thể cổ, nơi các học giả, pháp sư và thợ săn di tích cùng tồn tại giữa làn sương ma lực...',
      rules:
        'VD: Ma pháp tuân theo nguyên lý cân bằng và tiêu hao tinh thần lực; cổ vật cấm bị Hội Đồng Tháp giám sát chặt.',
      atmosphere: 'VD: Kỳ vĩ, huyền ảo, pha chút bí ẩn cổ xưa',
      eraLabel: 'VD: Kỷ nguyên Nhật Thực · Năm 309 · Tuần Trăng Non',
      mcRole: 'VD: Học viên năm nhất mang ấn ký lạ / Thợ chế tạo cổ khí',
      mcDesc:
        'VD: Áo choàng vải dạ xanh đậm cài trâm đồng, đôi mắt phản chiếu ánh sáng mờ khi cảm ứng ma lực.',
      openingScenario:
        'VD: Tiếng chuông đồng trên đỉnh Tháp Bạc ngân vang lúc 09:00 sáng, báo hiệu cánh cổng học viện mở ra đón lứa học viên mới...',
    },
    quickIdeas: [
      'Học viện ma pháp mùa khai giảng đầy bí ẩn',
      'Thành phố cảng cổ nơi phép thuật đang dần suy tàn',
      'Hiệp hội thợ săn di tích dưới lòng lục địa bay',
    ],
    starterTemplate: {
      worldName: 'Thành Phố Tháp Bạc',
      setting:
        'Một đô thị xây trên vách đá ven biển xoay quanh Tháp Bạc cổ đại — trung tâm nghiên cứu ma pháp, chế tạo cổ khí và giao thương giữa các vương quốc trên lục địa.',
      rules:
        'Mọi phép thuật đều cần ma lực và vật dẫn; lạm dụng sẽ gây phản phệ tinh thần. Các di tích cổ thuộc quyền quản lý nghiêm ngặt của Hội Đồng Tháp.',
      atmosphere: 'Huyền ảo, hùng vĩ, ánh nắng biển hòa cùng bụi tinh thể phát sáng',
      dramaLevel: 'balanced',
      mc: {
        name: 'Aiden',
        pronoun: 'tôi',
        role: 'Học giả trẻ chuyên phục chế cổ khí',
        description:
          'Áo khoác dài màu xanh đá, đeo túi da đựng đá dẫn ma lực, điềm tĩnh và tò mò trước mọi bí mật cổ đại.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Seraphina',
          role: 'Trợ giảng phân viện Tinh Chiêm',
          personality: 'Kiêu hãnh nhưng tận tâm, nói chuyện chuẩn mực và có trực giác rất mạnh.',
          appearance: 'Áo choàng trắng viền chỉ bạc, tóc bạch kim dài tết nửa đầu, cầm quyền trượng tinh thể nhỏ.',
          initialLocation: 'Sảnh vòm tinh đồ',
          initialMood: 'Nghiêm túc',
        },
        {
          name: 'Kaelen',
          role: 'Thợ săn di tích tự do',
          personality: 'Phóng khoáng, liều lĩnh có tính toán, biết mọi lối tắt trong khu chợ đêm.',
          appearance: 'Áo da nâu sờn vai, găng tay khảm phù văn mờ, nụ cười nửa miệng.',
          initialLocation: 'Quảng trường Cổng Biển',
          initialMood: 'Tò mò',
        },
      ],
      openingScenario:
        'Đúng 09:00 sáng ngày đầu thu, tiếng chuông pha lê từ đỉnh Tháp Bạc ngân vang khắp bến cảng. Trong xưởng phục chế nhỏ, một mảnh cổ khí tưởng đã tắt lịm hàng trăm năm bỗng phát ra nhịp sáng yếu ớt.',
    },
  },
  {
    id: 'scifi',
    label: 'Khoa học viễn tưởng',
    shortDesc: 'Không gian, trạm quỹ đạo, AI & tương lai',
    usesEraLabel: true,
    timeHint: 'Gợi ý năm tương lai & chu kỳ trạm đồng bộ với đồng hồ 24h',
    defaultClock: {
      year: 2184,
      month: 11,
      day: 7,
      hour: 22,
      minute: 15,
      eraLabel: 'Chu kỳ Quỹ Đạo 2184 · Ca Đêm Trạm Helios-9',
    },
    defaultDramaLevel: 'intense',
    placeholders: {
      worldName: 'VD: Trạm Quỹ Đạo Helios-9',
      setting:
        'VD: Trạm trung chuyển ngoài quỹ đạo sao Hỏa nơi các phi hành đoàn, kỹ sư mạng và đại diện tập đoàn hành tinh dừng chân...',
      rules:
        'VD: Tài nguyên oxy, năng lượng và tín hiệu liên lạc về Trái Đất có độ trễ thực tế; AI quản trị trạm tuân thủ giao thức an toàn nghiêm ngặt.',
      atmosphere: 'VD: Lạnh sắc nét, tĩnh lặng ngoài không gian, ánh đèn bảng điều khiển dịu',
      eraLabel: 'VD: Năm Thuộc Địa 2184 · Ca trực 03',
      mcRole: 'VD: Kỹ sư bảo trì hệ thống / Điều phối viên phi hành đoàn',
      mcDesc:
        'VD: Bộ đồ bay kỹ thuật xám đậm, đeo vòng cảm biến cổ tay, quen xử lý sự cố trong im lặng.',
      openingScenario:
        'VD: 22:15 giờ chuẩn trạm, đèn hành lang chuyển sang chế độ ca đêm thì cảm biến khoang cập bến C báo một tàu không đăng ký đang tiếp cận...',
    },
    quickIdeas: [
      'Trạm quỹ đạo cận sao Hỏa trong ca trực đêm',
      'Thành phố ngầm dưới lớp băng năm 2190',
      'Con tàu thám hiểm thức giấc giữa tinh vân lạ',
    ],
    starterTemplate: {
      worldName: 'Trạm Quỹ Đạo Helios-9',
      setting:
        'Trạm trung chuyển quỹ đạo xoay quanh sao Hỏa, gồm khu dân cư vòng ngoài, bến tàu hàng hóa và phòng thí nghiệm tín hiệu sâu vũ trụ.',
      rules:
        'Công nghệ gần-tương lai hợp lý: liên lạc về Trái Đất có độ trễ hàng chục phút, mọi khoang đều phụ thuộc hệ thống lọc khí và kiểm soát áp suất.',
      atmosphere: 'Tĩnh lặng, điện ảnh khoa học viễn tưởng, ánh sáng xanh lạnh tương phản cửa sổ sao',
      dramaLevel: 'intense',
      mc: {
        name: 'Linh Vũ',
        pronoun: 'tôi',
        role: 'Kỹ sư điều phối khoang cập bến',
        description:
          '28 tuổi, mặc áo khoác kỹ thuật xanh đen có phù hiệu trạm, đầu óc tỉnh táo và phản xạ nhanh.',
        absentAtStart: false,
      },
      npcs: [
        {
          name: 'Marcus Vance',
          role: 'Cơ trưởng tàu vận tải đường dài',
          personality: 'Lão luyện, nói thẳng, ít tin các tập đoàn trung tâm nhưng rất bảo vệ thủy thủ đoàn.',
          appearance: 'Râu quai nón cắt gọn, áo phi hành sờn vai, ánh mắt điềm tĩnh.',
          initialLocation: 'Khoang cập bến C',
          initialMood: 'Cảnh giác',
        },
        {
          name: 'Dr. Elena Sato',
          role: 'Chuyên gia giải mã tín hiệu ngoài quỹ đạo',
          personality: 'Tỉ mỉ, đam mê khoa học, đôi khi quên cả giờ giấc khi thấy dữ liệu bất thường.',
          appearance: 'Kính hiển thị dữ liệu trong suốt, tóc đen buộc cao, áo blouse xám nhạt.',
          initialLocation: 'Phòng quan sát tầng 4',
          initialMood: 'Căng thẳng',
        },
      ],
      openingScenario:
        '22:15 giờ chuẩn trạm Helios-9. Khi ánh đèn hành lang vừa hạ xuống tông xanh đêm, màn hình radar khoang C bỗng phát tín hiệu yêu cầu hạ cánh khẩn từ một con tàu không có trong lịch bay.',
    },
  },
];

export function getWorldGenrePreset(id: WorldGenreId): WorldGenrePreset {
  return (
    WORLD_GENRE_PRESETS.find((g) => g.id === id) || WORLD_GENRE_PRESETS[0]
  );
}
