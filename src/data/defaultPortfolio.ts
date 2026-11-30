import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  version: 2,
  lastUpdated: '2026-11-16',
  profile: {
    fullName: 'NHỮ NHẬT ANH',
    subtitle: 'Digital Portfolio | Tourism and Travel Management',
    slogan: 'Learning. Creating. Connecting. Growing.',
    major: 'Quản trị Dịch vụ Du lịch và Lữ hành',
    courseName: 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo',
    bio: 'Xin chào, mình là Nhữ Nhật Anh — sinh viên ngành Quản trị Dịch vụ Du lịch và Lữ hành. Digital Portfolio này được xây dựng như một không gian tổng hợp, lưu trữ và trình bày có hệ thống các sản phẩm học tập trong học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo, đồng thời ghi lại hành trình rèn luyện tư duy số và năng lực ứng dụng AI có trách nhiệm.',
    studyFocus:
      '[Bổ sung quá trình học tập cụ thể: ví dụ năm học, các học phần chuyên ngành Du lịch – Lữ hành yêu thích và định hướng nghiên cứu cá nhân]',
    interests:
      '[Bổ sung sở thích cá nhân: ví dụ thiết kế hành trình trải nghiệm, khám phá văn hóa bản địa, nhiếp ảnh du lịch hoặc sáng tạo nội dung số]',
    futureOrientation:
      'Hướng tới việc kết hợp kiến thức quản trị dịch vụ du lịch với công nghệ số và trí tuệ nhân tạo để tối ưu trải nghiệm du khách, xây dựng sản phẩm lữ hành bền vững và truyền thông điểm đến chuyên nghiệp.',
    avatarUrl: '/src/assets/images/portrait_student_hero_1794826877025.jpg',
    isPlaceholderAvatar: true,
  },
  personalValues: [
    {
      id: 'val-1',
      englishTitle: 'Continuous Learning',
      vietnameseSubtitle: 'Không ngừng học hỏi',
      description:
        'Chủ động cập nhật tri thức mới về công nghệ số, phương pháp học tập hiện đại và xu hướng chuyển đổi số trong ngành Du lịch – Lữ hành.',
    },
    {
      id: 'val-2',
      englishTitle: 'Digital Creativity',
      vietnameseSubtitle: 'Sáng tạo trong môi trường số',
      description:
        'Khai thác công cụ số và AI tạo sinh như trợ lực để kể những câu chuyện điểm đến giàu cảm xúc, khoa học và mang dấu ấn cá nhân.',
    },
    {
      id: 'val-3',
      englishTitle: 'Responsible Innovation',
      vietnameseSubtitle: 'Ứng dụng công nghệ có trách nhiệm',
      description:
        'Luôn kiểm chứng thông tin, tôn trọng bản quyền, bảo vệ quyền riêng tư và giữ vững liêm chính học thuật khi làm việc cùng trí tuệ nhân tạo.',
    },
  ],
  projects: [
    {
      id: 'project-01',
      numberLabel: '01',
      shortTitle: 'Quản lý tệp tin và thư mục',
      assignmentTitle: 'Bài 1 – Bài tập 1 của mục 1.4: Thao tác cơ bản với tệp tin và thư mục',
      shortDescription:
        'Thiết kế cây thư mục cá nhân khoa học, chuẩn hóa quy tắc đặt tên, phân loại và lưu trữ tài liệu học tập ngành Du lịch – Lữ hành.',
      coverImage: '/src/assets/images/proj_01_folder_system_1794826877084.jpg',
      coverAlt: 'Không gian làm việc tối giản minh họa cấu trúc quản lý tệp tin và thư mục học tập',
      objectives:
        'Xây dựng hệ thống thư mục cá nhân logic, dễ tra cứu và đồng bộ; thành thạo các thao tác tạo, đổi tên, di chuyển, sao chép, nén và phân loại tệp tin phục vụ học tập đại học.',
      requirements:
        'Trình bày cấu trúc thư mục cá nhân rõ ràng theo môn học/chủ đề; minh họa quy tắc đặt tên tệp nhất quán; thực hành tổ chức tài liệu và đính kèm ảnh chụp màn hình minh chứng.',
      process: [
        'Khảo sát toàn bộ tài liệu hiện có trên máy tính và phân nhóm theo học kỳ, học phần và mục đích sử dụng.',
        'Thiết lập cấu trúc cây thư mục phân cấp 3 tầng từ thư mục gốc học tập đến từng học phần cụ thể.',
        'Áp dụng quy chuẩn đặt tên tệp không dấu, không khoảng trắng thừa theo mẫu YYYYMMDD_MonHoc_NoiDung_PhienBan.',
        'Thực hành nén lưu trữ, kiểm tra dung lượng và chụp ảnh màn hình đối chiếu trước – sau khi sắp xếp.',
      ],
      tools: ['File Explorer / Finder', 'Google Drive', '7-Zip / WinRAR', 'Công cụ chụp màn hình'],
      evidenceSummary:
        '[Bổ sung ảnh chụp màn hình cây thư mục thực tế trên máy tính hoặc Google Drive của Nhữ Nhật Anh tại khu vực Tệp đính kèm bên dưới]',
      results:
        '[Bổ sung kết quả cụ thể sau khi thực hành: ví dụ số lượng thư mục đã chuẩn hóa, thời gian tìm kiếm tài liệu được rút ngắn hoặc nhận xét từ giảng viên]',
      lessons:
        'Hiểu rõ rằng tư duy tổ chức dữ liệu ngăn nắp là nền tảng của hiệu suất học tập số, giúp hạn chế thất lạc bài tập, dễ dàng sao lưu và thuận tiện khi chia sẻ hồ sơ lữ hành hoặc tài liệu nhóm.',
      specialModule: {
        type: 'folder-structure',
        rootLabel: 'HOC_TAP_DAI_HOC / NHU_NHAT_ANH',
        namingConvention: 'YYYYMMDD_MaMon_TenTaiLieu_v01.ext (ví dụ: 20261012_NMCNS_BaiTap1_v01.pdf)',
        tree: [
          {
            name: '01_NhapMon_CongNgheSo_AI',
            note: 'Lưu toàn bộ bài giảng, bài tập thực hành và minh chứng Digital Portfolio',
            children: [
              { name: '01_BaiGiang_TaiLieu', note: 'Slide bài giảng, giáo trình PDF' },
              { name: '02_BaiTap_ThucHanh', note: 'Bài 1 đến Bài 6 theo từng mục 1.4 – 6.4' },
              { name: '03_MinhChung_Portfolio', note: 'Ảnh chụp màn hình, video, sản phẩm xuất bản' },
            ],
          },
          {
            name: '02_ChuyenNganh_QuanTri_DuLich',
            note: 'Tài liệu chuyên ngành Quản trị Dịch vụ Du lịch và Lữ hành',
            children: [
              { name: 'TuyenDiem_Va_ChuongTrinhTour', note: 'Thiết kế lịch trình và bảng tính giá tour' },
              { name: 'NghiepVu_HuongDan_LuuTru', note: 'Quy trình phục vụ và xử lý tình huống' },
            ],
          },
          {
            name: '03_DuAn_Nhom_Va_SaoLuu',
            note: 'Thư mục đồng bộ đám mây và phiên bản dự phòng theo tuần',
          },
        ],
      },
      attachments: [],
    },
    {
      id: 'project-02',
      numberLabel: '02',
      shortTitle: 'Tìm kiếm và đánh giá thông tin học thuật',
      assignmentTitle: 'Bài 2 – Bài tập 2 của mục 2.4: Tìm kiếm và đánh giá thông tin học thuật',
      shortDescription:
        'Ứng dụng toán tử tìm kiếm nâng cao trên cơ sở dữ liệu học thuật và xây dựng bảng tiêu chí đánh giá độ tin cậy của nguồn thông tin.',
      coverImage: '/src/assets/images/proj_02_academic_search_1794826877986.jpg',
      coverAlt: 'Tài liệu nghiên cứu học thuật và bảng đọc trên bàn làm việc tối giản',
      objectives:
        'Nâng cao hiệu quả tra cứu tài liệu khoa học chính thống cho các đề tài ngành Du lịch; hình thành kỹ năng sàng lọc, đối chiếu và đánh giá nguồn tin theo khung tiêu chuẩn học thuật.',
      requirements:
        'Trình bày các toán tử tìm kiếm nâng cao đã áp dụng; minh họa quy trình tìm kiếm trên nguồn uy tín; xây dựng bảng đánh giá độ tin cậy, tính chính xác và giá trị sử dụng của các nguồn tài liệu.',
      process: [
        'Xác định từ khóa tiếng Việt và tiếng Anh liên quan đến chủ đề nghiên cứu (ví dụ: sustainable tourism, digital transformation in travel).',
        'Kết hợp toán tử tìm kiếm (AND, OR, dấu ngoặc kép "", site:, filetype:pdf) trên Google Scholar và thư viện số.',
        'Lọc kết quả theo mốc thời gian xuất bản gần đây và kiểm tra thông tin tác giả, tạp chí, đơn vị phát hành.',
        'Chấm điểm và ghi nhận nhận xét từng tài liệu vào bảng đánh giá nguồn tin (CRAAP / độ tin cậy – chính xác – khách quan).',
      ],
      tools: ['Google Scholar', 'Google Advanced Search', 'ScienceDirect / ResearchGate', 'Google Sheets'],
      evidenceSummary:
        '[Bổ sung ảnh chụp kết quả tìm kiếm với toán tử nâng cao và file bảng đánh giá nguồn tin học thuật đã thực hiện]',
      results:
        '[Bổ sung số lượng tài liệu đạt chuẩn đã thu thập, chủ đề cụ thể mà bạn đã tra cứu và kết luận đánh giá nguồn tin]',
      lessons:
        'Nhận thức rõ sự khác biệt giữa thông tin đại chúng và tài liệu học thuật được phản biện; biết cách đặt nghi vấn trước các số liệu không rõ nguồn gốc trước khi trích dẫn vào báo cáo.',
      specialModule: {
        type: 'academic-search',
        operators: [
          {
            operator: 'Dấu ngoặc kép "..."',
            syntaxExample: '"sustainable tourism management" Vietnam',
            purpose: 'Tìm chính xác cụm từ khóa chuyên ngành theo đúng thứ tự.',
          },
          {
            operator: 'AND / OR',
            syntaxExample: 'tourism AND ("artificial intelligence" OR chatbot)',
            purpose: 'Thu hẹp giao điểm giữa 2 khái niệm hoặc mở rộng từ đồng nghĩa.',
          },
          {
            operator: 'site:',
            syntaxExample: 'site:edu.vn "du lịch bền vững"',
            purpose: 'Giới hạn kết quả từ tên miền giáo dục, cơ quan chính phủ (.gov, .edu).',
          },
          {
            operator: 'filetype:',
            syntaxExample: 'filetype:pdf "smart tourism" 2024',
            purpose: 'Lọc trực tiếp báo cáo nghiên cứu, luận văn hoặc tài liệu định dạng PDF.',
          },
        ],
        evaluationCriteria: [
          'Tính cập nhật (Currency): Thời gian công bố và mức độ phù hợp với bối cảnh hiện tại.',
          'Độ tin cậy (Authority): Tác giả, học hàm/chức danh, nhà xuất bản hoặc tạp chí phản biện.',
          'Tính chính xác (Accuracy): Có trích dẫn nguồn gốc dữ liệu, phương pháp nghiên cứu rõ ràng.',
          'Tính khách quan (Purpose): Mục đích cung cấp tri thức khoa học thay vì quảng cáo thương mại.',
        ],
        sourcesTable: [
          {
            id: 'src-1',
            sourceTitle: '[Bổ sung Tên tài liệu / Bài báo khoa học 01 đã tra cứu]',
            sourceType: 'Tạp chí khoa học / Google Scholar',
            reliability: '[Bổ sung đánh giá]',
            accuracy: '[Bổ sung đánh giá]',
            relevanceNote: '[Bổ sung ghi chú giá trị sử dụng cho bài học / chuyên ngành Du lịch]',
          },
          {
            id: 'src-2',
            sourceTitle: '[Bổ sung Tên tài liệu / Báo cáo thống kê 02 đã tra cứu]',
            sourceType: 'Báo cáo cơ quan chuyên ngành / PDF',
            reliability: '[Bổ sung đánh giá]',
            accuracy: '[Bổ sung đánh giá]',
            relevanceNote: '[Bổ sung ghi chú kiểm chứng số liệu và trích dẫn]',
          },
        ],
      },
      attachments: [],
    },
    {
      id: 'project-03',
      numberLabel: '03',
      shortTitle: 'Kỹ năng viết Prompt hiệu quả',
      assignmentTitle:
        'Bài 3 – Bài tập 2 của mục 3.4: Viết Prompt hiệu quả cho các tác vụ học tập (Báo cáo cá nhân · MSSV 25031552)',
      shortDescription:
        'Thực nghiệm 9 phiên bản Prompt (Cơ bản – Cải tiến – Nâng cao) qua 3 tác vụ học tập ngành Du lịch học và đánh giá hiệu quả hỗ trợ của mô hình ngôn ngữ lớn.',
      coverImage: '/src/assets/images/proj_03_prompt_craft_1794826878385.jpg',
      coverAlt: 'Sổ tay cấu trúc viết Prompt hiệu quả bên cạnh máy tính xách tay',
      objectives:
        'Ứng dụng kỹ thuật viết Prompt để tối ưu hóa hiệu quả học tập trong lĩnh vực Du lịch học: (1) Tóm tắt, phân tích tài liệu nghiên cứu tác động của du lịch đến môi trường tự nhiên; (2) Giải thích chuyên sâu khái niệm "Sức chứa du lịch (Tourism Carrying Capacity)"; (3) Xây dựng bộ 20 câu hỏi ôn tập Du lịch bền vững theo 4 mức độ nhận thức; (4) So sánh hiệu quả giữa 3 cấp độ Prompt và rèn luyện kỹ năng kiểm chứng thông tin.',
      requirements:
        'Thiết kế quy trình thử nghiệm khách quan trên cùng một dữ liệu đầu vào cho cả 3 cấp độ Prompt (Cơ bản, Cải tiến, Nâng cao) đối với mỗi tác vụ; ghi nhận ảnh chụp kết quả thực tế; đối chiếu với phương pháp truyền thống theo 5 tiêu chí đánh giá và chỉ ra thách thức, cách khắc phục.',
      process: [
        'Sử dụng Perplexity AI tìm kiếm và lựa chọn tài liệu học thuật về tác động của du lịch đến môi trường (tiêu biểu: Hoàng Thị Diệu Thúy, 2010 tại Quần thể di tích Huế).',
        'Đưa tài liệu vào ChatGPT và thử nghiệm lần lượt 3 cấp độ Prompt (Cơ bản – Cải tiến – Nâng cao) cho Tác vụ 1: Tóm tắt và phân tích tài liệu.',
        'Thực nghiệm Tác vụ 2 với khái niệm Sức chứa du lịch (Tourism Carrying Capacity), bổ sung ngữ cảnh thực tế tại Văn Miếu – Quốc Tử Giám.',
        'Thực nghiệm Tác vụ 3 để tạo bộ 20 câu hỏi ôn tập Du lịch bền vững phân hóa theo 4 mức độ (Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao).',
        'Sử dụng Microsoft Copilot hỗ trợ lập bảng thống kê, so sánh và tổng hợp kết quả của 9 lần thử nghiệm.',
        'Đối chiếu kết quả AI với tài liệu gốc và kiến thức chuyên ngành để kiểm chứng tính chính xác, hạn chế sai lệch thông tin.',
        'Sử dụng Canva AI hỗ trợ trình bày sơ đồ, bảng biểu và hoàn thiện báo cáo nghiên cứu 32 trang.',
      ],
      tools: ['ChatGPT', 'Perplexity AI', 'Microsoft Copilot', 'Canva AI'],
      evidenceSummary:
        'Đã đính kèm toàn văn Báo cáo Bài tập tuần 3 (32 trang PDF, MSSV 25031552 · Lớp VNU1001 QH8) kèm ảnh chụp màn hình 9 lần thử nghiệm Prompt trên ChatGPT và bảng so sánh chi tiết.',
      results:
        'Hoàn thành 9 phiên bản Prompt cho 3 tác vụ chuyên ngành Du lịch. Kết quả đối chiếu cho thấy Prompt Nâng cao (có vai trò, quy trình từng bước, ràng buộc không bịa đặt số liệu và yêu cầu kiểm tra đầu vào) giúp AI tạo lập dàn ý, bảng phân loại và nhận diện khoảng trống nghiên cứu vượt trội hơn hẳn Prompt Cơ bản — đặc biệt AI đã chủ động cảnh báo khi chưa nhận đủ bản toàn văn tài liệu thứ hai thay vì tự suy diễn.',
      lessons:
        'AI giúp rút ngắn thời gian xử lý thông tin, hệ thống hóa kiến thức và gợi ý tình huống thực tế phong phú, nhưng không đồng nghĩa với độ chính xác tuyệt đối. Kết hợp sức mạnh tổng hợp của AI với phương pháp đọc tài liệu gốc, tư duy phản biện và trách nhiệm kiểm chứng nguồn của người học là hướng tiếp cận hiệu quả và bền vững nhất.',
      specialModule: {
        type: 'prompt-engineering',
        frameworkFormula: [
          '1. Vai trò (Role): Chuyên gia nghiên cứu / Giảng viên Du lịch học',
          '2. Bối cảnh (Context): Sinh viên ngành Quản trị Dịch vụ Du lịch & Lữ hành',
          '3. Quy trình nhiệm vụ (Steps): Chia bước phân tích, so sánh và phân loại rõ ràng',
          '4. Định dạng (Format): Báo cáo 800–1.000 từ, bảng đối chiếu, sơ đồ quan hệ',
          '5. Ràng buộc (Constraints): Không bịa đặt số liệu, ghi rõ nguồn & kiểm tra đầu vào',
        ],
        evaluationCriteria: [
          'Tính chính xác: Thông tin có đúng với tài liệu khoa học gốc và kiến thức chuyên ngành không?',
          'Tính đầy đủ: AI có đáp ứng đủ các nội dung và số lượng yêu cầu không?',
          'Tính logic: Nội dung có được sắp xếp khoa học, mạch lạc và dễ theo dõi không?',
          'Tính chuyên sâu: Kết quả có thể hiện khả năng phân tích, so sánh và liên hệ thực tế không?',
          'Tính ứng dụng: Kết quả có sử dụng hiệu quả cho việc ôn tập và nghiên cứu thực tế không?',
        ],
        tasks: [
          {
            id: 'task-1',
            taskLabel: 'Tác vụ 1 · Phân tích tài liệu học thuật',
            situation:
              'Nghiên cứu chủ đề "Tác động của hoạt động du lịch đến môi trường tự nhiên" từ tài liệu học thuật (Hoàng Thị Diệu Thúy, 2010 — Quần thể di tích Huế).',
            basicPrompt:
              '"Hãy đọc và tóm tắt tài liệu học thuật tôi cung cấp về chủ đề Tác động của du lịch đến môi trường tự nhiên... tổng hợp thành bản tóm tắt khoảng 150 từ."',
            improvedPrompt:
              '"Bạn là trợ lý nghiên cứu học thuật chuyên ngành Du lịch học. Hãy phân tích tài liệu theo các tiêu chí: tên tác giả, năm xuất bản, mục tiêu, phương pháp, kết quả, đóng góp; lập bảng so sánh và viết báo cáo 700–900 từ. Không tự tạo số liệu hoặc trích dẫn nếu tài liệu không cung cấp."',
            advancedPrompt:
              '"Bạn là chuyên gia nghiên cứu Du lịch học... Thực hiện theo quy trình 5 bước: (1) Phân tích độc lập; (2) So sánh 2 tài liệu; (3) Phân loại 4 nhóm tác động môi trường; (4) Xác định Research Gap; (5) Viết báo cáo 1.000 từ. Yêu cầu: Không bịa đặt thông tin, phân biệt kết quả nghiên cứu với nhận xét cá nhân, kiểm tra xem đã nhận đủ 2 tài liệu hay chưa."',
            resultHighlight:
              'Ở Prompt Nâng cao, AI chủ động kiểm tra trạng thái dữ liệu đầu vào và thông báo mới chỉ có đường dẫn tài liệu 1 và giới thiệu tài liệu 2, từ chối tự suy diễn nội dung chưa được cung cấp.',
          },
          {
            id: 'task-2',
            taskLabel: 'Tác vụ 2 · Giải thích khái niệm phức tạp',
            situation:
              'Giải thích chuyên sâu khái niệm "Sức chứa du lịch (Tourism Carrying Capacity)" và vận dụng vào bối cảnh thực tế tại Văn Miếu – Quốc Tử Giám.',
            basicPrompt:
              '"Hãy giải thích khái niệm Sức chứa du lịch (Tourism Carrying Capacity) trong ngành Du lịch học bằng ngôn ngữ đơn giản, dễ hiểu. Trình bày định nghĩa, đặc điểm, ý nghĩa."',
            improvedPrompt:
              '"Bạn là giảng viên đại học chuyên ngành Du lịch học. Hãy giải thích cho sinh viên năm nhất theo 5 nội dung: định nghĩa chuyên ngành & đơn giản, 4 thành phần sức chứa, yếu tố ảnh hưởng, ví dụ tại Văn Miếu – Quốc Tử Giám, vai trò quản lý và 5 điểm ghi nhớ."',
            advancedPrompt:
              '"Bạn là giảng viên & chuyên gia Quản trị điểm đến... Thực hiện 5 bước chuyên sâu: phân biệt sức chứa du lịch với số lượng khách tối đa vật lý; phân tích mối quan hệ 4 thành phần; vận dụng tình huống ùn tắc tại Văn Miếu – Quốc Tử Giám; đề xuất giải pháp quản lý kèm bảng so sánh và sơ đồ quan hệ."',
            resultHighlight:
              'Prompt Nâng cao tạo ra cấu trúc học thuật chặt chẽ gồm bảng phân biệt 4 loại sức chứa, sơ đồ tương tác giữa các thành phần, tình huống giả định 4 bước xử lý ùn tắc và giải pháp điều tiết khung giờ.',
          },
          {
            id: 'task-3',
            taskLabel: 'Tác vụ 3 · Xây dựng bộ 20 câu hỏi ôn tập',
            situation:
              'Chuẩn bị ôn thi cuối kỳ học phần Du lịch bền vững với ngân hàng 20 câu hỏi phân hóa từ Nhận biết đến Vận dụng cao.',
            basicPrompt:
              '"Hãy tạo cho tôi bộ 20 câu hỏi ôn tập về chủ đề Du lịch bền vững (10 trắc nghiệm, 5 đúng/sai, 5 tự luận). Cung cấp đáp án và giải thích ngắn gọn."',
            improvedPrompt:
              '"Bạn là giảng viên phụ trách học phần Du lịch bền vững. Xây dựng 20 câu hỏi chia 4 mức độ (Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao — mỗi mức 5 câu) gồm trắc nghiệm, trả lời ngắn và tự luận trình bày theo bảng STT, mức độ, đáp án."',
            advancedPrompt:
              '"Bạn là giảng viên và chuyên gia đánh giá năng lực... Xây dựng ngân hàng 20 câu hỏi phân hóa 4 mức độ, tăng cường câu hỏi tình huống tại điểm du lịch thực tế Việt Nam (Vịnh Hạ Long, Sa Pa, Văn Miếu – Quốc Tử Giám), kèm đáp án giải thích, thang điểm 10 và kiến thức trọng tâm cần ôn thêm."',
            resultHighlight:
              'Prompt Nâng cao tạo ra bộ đề ôn tập hoàn chỉnh 4 phần (Đề thi 20 câu gắn bối cảnh Việt Nam, Đáp án & luận điểm gợi ý chi tiết, Bảng tổng hợp năng lực và Công thức trả lời tình huống 4 bước).',
          },
        ],
        comparison: {
          contextTopic:
            'Đề tài: "Ứng dụng kỹ thuật viết Prompt để tối ưu hóa hiệu quả học tập trong lĩnh vực Du lịch học" (3 tác vụ × 3 cấp độ)',
          initialPrompt:
            'Prompt 1 Cơ bản (Tác vụ 1): "Hãy đọc và tóm tắt tài liệu học thuật tôi cung cấp về chủ đề Tác động của du lịch đến môi trường tự nhiên... tổng hợp thành bản tóm tắt khoảng 150 từ."',
          initialLimitation:
            'Câu lệnh ngắn, chưa xác định vai trò chuyên môn, thiếu khung phân tích và không có ràng buộc kiểm chứng nguồn nên kết quả chỉ dừng ở mức tóm tắt sơ lược.',
          improvedPrompt:
            'Prompt 2 Cải tiến: Đóng vai trợ lý nghiên cứu Du lịch học, yêu cầu trích xuất đủ 6 tiêu chí học thuật, lập bảng so sánh và ràng buộc "Không tự tạo số liệu hoặc trích dẫn nếu tài liệu không cung cấp".',
          advancedPrompt:
            'Prompt 3 Nâng cao: Đóng vai chuyên gia nghiên cứu Du lịch học, thực hiện quy trình 5 bước (phân tích độc lập, đối chiếu, phân loại 4 nhóm tác động, xác định Research Gap, viết báo cáo 1.000 từ) và bắt buộc kiểm tra điều kiện đủ 2 tài liệu trước khi trả lời.',
          aiOutputSummary:
            'So với Prompt Cơ bản, Prompt Cải tiến và Nâng cao giúp cấu trúc bài phân tích chặt chẽ, tách bạch kết quả nghiên cứu với nhận xét cá nhân và ngăn AI tự bịa đặt trích dẫn khi thiếu toàn văn tài liệu.',
          keyTakeaways: [
            'Luôn giữ cùng một dữ liệu đầu vào và thử nghiệm nâng cấp dần cấu trúc Prompt để kiểm chứng sự cải thiện.',
            'Thêm ràng buộc "không bịa đặt số liệu" và "kiểm tra điều kiện đầu vào" giúp hạn chế ảo giác thông tin.',
            'Đối chiếu kết quả AI với tài liệu khoa học gốc (Hoàng Thị Diệu Thúy 2010; Phan Thanh Vịnh & Lê Thanh An 2024) là bước bắt buộc.',
          ],
        },
      },
      attachments: [
        {
          id: 'project-03-report-pdf',
          kind: 'pdf',
          title: 'Báo cáo Dự án 03 — Phát triển kỹ năng viết Prompt hiệu quả (32 trang)',
          url: '/assets/aistudio/Bai_tap_tuan_3__25031552_Nh__Nh_t_Anh_2a7173d5.pdf',
          fileName: 'Bai_tap_tuan_3_25031552_Nhu_Nhat_Anh.pdf',
          note: 'Bài tập tuần 3 · Sinh viên Nhữ Nhật Anh · MSSV: 25031552 · Lớp VNU1001 QH8',
          addedAt: '2026-11-16',
        },
      ],
    },
    {
      id: 'project-04',
      numberLabel: '04',
      shortTitle: 'Hợp tác trực tuyến trong dự án nhóm',
      assignmentTitle: 'Bài 4 – Bài tập 3 của mục 4.4: Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
      shortDescription:
        'Tổ chức quy trình làm việc nhóm qua nền tảng số: phân công vai trò, quản lý tiến độ, đồng biên tập tài liệu và lưu trữ minh chứng phối hợp.',
      coverImage: '/src/assets/images/proj_04_team_collab_1794826879429.jpg',
      coverAlt: 'Sinh viên làm việc nhóm trực tuyến và trao đổi tài liệu trên bàn học',
      objectives:
        'Phát triển kỹ năng phối hợp từ xa hiệu quả trong môi trường số; biết lựa chọn công cụ phù hợp cho từng giai đoạn từ họp trực tuyến, chia bảng công việc đến phản hồi đồng biên tập.',
      requirements:
        'Giới thiệu các công cụ hợp tác đã sử dụng; trình bày cách quản lý công việc, phân công nhiệm vụ, theo dõi tiến độ và đính kèm hình ảnh minh chứng quá trình phối hợp.',
      process: [
        'Thống nhất kênh liên lạc chính, lịch họp trực tuyến và nguyên tắc đặt tên phiên bản tài liệu chung.',
        'Thiết lập bảng theo dõi nhiệm vụ với hạn hoàn thành (deadline) và người phụ trách rõ ràng.',
        'Thực hiện đồng biên tập trên tài liệu trực tuyến bằng tính năng nhận xét (Comment) và đề xuất chỉnh sửa (Suggesting).',
        'Tổng hợp sản phẩm chung, rà soát đóng góp của từng thành viên và lưu lại lịch sử chỉnh sửa làm minh chứng.',
      ],
      tools: ['Google Workspace (Docs, Slides, Drive)', 'Trello / Notion', 'Google Meet / Zoom', 'Zalo / MS Teams'],
      evidenceSummary:
        '[Bổ sung ảnh chụp bảng phân công công việc, lịch sử chỉnh sửa Google Docs hoặc ảnh buổi họp nhóm trực tuyến]',
      results:
        '[Bổ sung kết quả sản phẩm nhóm đã hoàn thiện (tên chủ đề, số thành viên tham gia, tình trạng hoàn thành đúng hạn)]',
      lessons:
        'Công cụ hợp tác trực tuyến chỉ phát huy tối đa giá trị khi đi cùng quy ước giao tiếp rõ ràng, minh bạch tiến độ và tinh thần trách nhiệm của mỗi thành viên.',
      specialModule: {
        type: 'team-collaboration',
        platformSummary:
          'Kết hợp không gian lưu trữ dùng chung (Google Drive), bảng điều phối tiến độ trực quan và công cụ họp trực tuyến để đảm bảo mọi thành viên đều nắm rõ đầu việc.',
        tasks: [
          {
            id: 'task-1',
            taskName: 'Khởi tạo không gian Drive & Khung đề cương',
            toolUsed: 'Google Drive & Google Docs',
            rolePlaceholder: '[Bổ sung vai trò của Nhữ Nhật Anh / Thành viên]',
            progressStatus: 'Mẫu minh họa · Có thể chỉnh sửa',
          },
          {
            id: 'task-2',
            taskName: 'Phân công nghiên cứu nội dung & Kiểm tra nguồn',
            toolUsed: 'Trello / Google Sheets',
            rolePlaceholder: '[Bổ sung phân công thành viên]',
            progressStatus: 'Mẫu minh họa · Có thể chỉnh sửa',
          },
          {
            id: 'task-3',
            taskName: 'Họp rà soát tiến độ & Thiết kế slide trình bày',
            toolUsed: 'Google Meet & Canva / Slides',
            rolePlaceholder: '[Bổ sung phân công thành viên]',
            progressStatus: 'Mẫu minh họa · Có thể chỉnh sửa',
          },
        ],
      },
      attachments: [],
    },
    {
      id: 'project-05',
      numberLabel: '05',
      shortTitle: 'Sáng tạo nội dung với Trí tuệ nhân tạo',
      assignmentTitle: 'Bài 5 – Bài tập 2 của mục 5.4: Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
      shortDescription:
        'Kết hợp tư duy biên tập cá nhân và AI tạo sinh để xây dựng sản phẩm truyền thông nội dung số gắn với chủ đề học tập / du lịch.',
      coverImage: '/src/assets/images/proj_05_travel_content_1794826880390.jpg',
      coverAlt: 'Bàn sáng tạo nội dung du lịch với máy ảnh, bảng màu và thiết bị số',
      objectives:
        'Trải nghiệm trọn vẹn quy trình sản xuất nội dung số có sự hỗ trợ của AI tạo sinh (văn bản, hình ảnh, trình bày hoặc video ngắn), đồng thời rèn khả năng biên tập và đánh giá thẩm mỹ.',
      requirements:
        'Giới thiệu ý tưởng sáng tạo và công cụ AI đã sử dụng; mô tả quy trình từ lên ý tưởng đến hậu kỳ chỉnh sửa; đính kèm sản phẩm hoàn thiện và đánh giá khách quan hiệu quả của AI.',
      process: [
        'Xác định thông điệp cốt lõi, đối tượng người xem và định dạng sản phẩm (bài viết, poster, slide hoặc video ngắn).',
        'Sử dụng AI tạo sinh để gợi ý cấu trúc kịch bản, phác thảo ý tưởng hình ảnh và biên tập từ ngữ.',
        'Đưa sản phẩm thô vào công cụ thiết kế để chỉnh sửa bố cục, màu sắc, phông chữ và kiểm tra độ chính xác nội dung.',
        'Đánh giá ưu điểm – hạn chế của AI trong khâu sáng tạo để rút ra quy trình phối hợp Người – AI hiệu quả.',
      ],
      tools: ['Gemini / ChatGPT', 'Canva', 'CapCut (nếu làm video)', 'Công cụ tạo ảnh AI'],
      evidenceSummary:
        '[Tải lên sản phẩm hoàn thiện của bạn: Hình ảnh thiết kế, file PDF bài viết, video ngắn hoặc gắn đường dẫn Canva/YouTube bên dưới]',
      results:
        '[Bổ sung mô tả sản phẩm đã hoàn thành của Nhữ Nhật Anh (ví dụ: chủ đề du lịch/học tập, định dạng xuất bản, điểm tâm đắc nhất)]',
      lessons:
        'AI có thể rút ngắn đáng kể thời gian phác thảo ban đầu, nhưng bản sắc riêng, cảm xúc chân thật về văn hóa – con người trong ngành Du lịch và sự tinh chỉnh bố cục vẫn phải đến từ tư duy của người sáng tạo.',
      specialModule: {
        type: 'ai-content-creation',
        conceptTitle: '[Bổ sung tên ý tưởng / sản phẩm sáng tạo của bạn]',
        targetAudience: '[Bổ sung đối tượng hướng đến: ví dụ giảng viên, sinh viên hoặc du khách trẻ]',
        workflowSteps: [
          {
            stepNumber: '01',
            stage: 'Hình thành ý tưởng (Ideation)',
            description: 'Xác định thông điệp, phong cách thể hiện và cấu trúc nội dung phù hợp chủ đề.',
          },
          {
            stepNumber: '02',
            stage: 'Tạo nháp với AI (AI Drafting)',
            description: 'Dùng Prompt có ngữ cảnh để gợi ý kịch bản, khẩu hiệu hoặc tư liệu minh họa ban đầu.',
          },
          {
            stepNumber: '03',
            stage: 'Biên tập & Thiết kế (Human Curation)',
            description: 'Chọn lọc thông tin đúng thực tế, căn chỉnh thẩm mỹ, màu sắc và dấu ấn cá nhân.',
          },
          {
            stepNumber: '04',
            stage: 'Đánh giá & Hoàn thiện (Review)',
            description: 'Kiểm tra lỗi chính tả, bản quyền tài nguyên và xuất bản sản phẩm.',
          },
        ],
        evaluationNote:
          '[Bổ sung đánh giá cá nhân về hiệu quả của AI: AI hỗ trợ tốt ở khâu nào và bạn đã phải tự chỉnh sửa những gì để đảm bảo tính chân thực]',
      },
      attachments: [],
    },
    {
      id: 'project-06',
      numberLabel: '06',
      shortTitle: 'Đạo đức và trách nhiệm khi sử dụng AI',
      assignmentTitle: 'Bài 6 – Bài tập 4 của mục 6.4: Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
      shortDescription:
        'Xây dựng bộ nguyên tắc cá nhân về kiểm chứng thông tin, bảo mật dữ liệu, tôn trọng bản quyền và cam kết liêm chính học thuật với AI.',
      coverImage: '/src/assets/images/proj_06_ai_ethics_1794826881273.jpg',
      coverAlt: 'La bàn và sách đạo đức học thuật tượng trưng cho việc ứng dụng AI có trách nhiệm',
      objectives:
        'Hình thành thái độ chuẩn mực, tỉnh táo và có trách nhiệm khi khai thác AI trong học tập đại học cũng như trong nghề nghiệp quản trị dịch vụ du lịch tương lai.',
      requirements:
        'Trình bày nguyên tắc cá nhân khi sử dụng AI; phân tích các vấn đề kiểm chứng thông tin, quyền riêng tư và bản quyền; làm rõ vai trò tư duy phản biện và đưa ra cam kết cá nhân.',
      process: [
        'Nghiên cứu các tình huống rủi ro khi phụ thuộc AI: ảo giác thông tin (hallucination), rò rỉ dữ liệu cá nhân và vi phạm đạo văn.',
        'Phân tích tác động của thông tin sai lệch trong ngành Du lịch – Lữ hành (sai thông tin điểm đến, giá dịch vụ hoặc văn hóa địa phương).',
        'Hệ thống hóa 4 nguyên tắc cốt lõi thành khung tự kiểm tra trước khi nộp bài hoặc công bố sản phẩm.',
        'Viết bản cam kết sử dụng AI minh bạch, trung thực trong toàn bộ quá trình học tập và nghiên cứu.',
      ],
      tools: ['Khung nguyên tắc Liêm chính học thuật', 'Công cụ kiểm chứng nguồn chéo', 'Sổ tay phản biện cá nhân'],
      evidenceSummary:
        '[Bổ sung bài tiểu luận, infographic nguyên tắc đạo đức AI hoặc slide trình bày Bài tập 6.4 nếu có]',
      results:
        '[Bổ sung kết quả tự đánh giá hoặc phản hồi của giảng viên đối với bản phân tích và cam kết sử dụng AI của bạn]',
      lessons:
        'Công nghệ càng mạnh mẽ thì trách nhiệm của người sử dụng càng lớn. Tư duy phản biện và đạo đức nghề nghiệp chính là ranh giới giúp sinh viên làm chủ AI thay vì bị lệ thuộc.',
      specialModule: {
        type: 'ai-ethics',
        principles: [
          {
            title: '1. Kiểm chứng thông tin (Fact-Checking)',
            analysis:
              'AI có thể tạo ra số liệu hoặc trích dẫn không có thật. Mọi dữ liệu từ AI đều phải đối chiếu lại với tài liệu học thuật, văn bản pháp quy hoặc nguồn du lịch chính thống.',
          },
          {
            title: '2. Bảo vệ quyền riêng tư (Privacy)',
            analysis:
              'Tuyệt đối không nhập dữ liệu nhạy cảm, thông tin cá nhân của giảng viên, bạn học hay thông tin khách hàng/đối tác lữ hành vào các công cụ AI công khai.',
          },
          {
            title: '3. Tôn trọng bản quyền & Minh bạch (Copyright & Transparency)',
            analysis:
              'Không sao chép nguyên văn sản phẩm AI để nhận làm công sức riêng; ghi chú minh bạch mức độ hỗ trợ của AI khi được yêu cầu và tôn trọng tài sản trí tuệ của tác giả khác.',
          },
          {
            title: '4. Tư duy phản biện & Trách nhiệm cá nhân (Critical Thinking)',
            analysis:
              'Người học chịu trách nhiệm cuối cùng về tính chính xác, logic và giá trị nhân văn của mọi sản phẩm mang tên mình.',
          },
        ],
        personalCommitment:
          'Tôi – Nhữ Nhật Anh – cam kết sử dụng trí tuệ nhân tạo như một công cụ hỗ trợ tư duy và nâng cao hiệu suất học tập một cách minh bạch, trung thực; luôn kiểm chứng đa nguồn, bảo vệ dữ liệu cá nhân và không đánh đổi năng lực tự học lấy sự tiện lợi ngắn hạn.',
      },
      attachments: [],
    },
  ],
  reflection: {
    learningJourney:
      'Hành trình hoàn thành 6 bài tập trong học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo đã giúp mình chuyển từ thói quen sử dụng công cụ số theo cảm tính sang tư duy làm việc có hệ thống. Từ việc sắp xếp lại từng thư mục học tập, học cách lọc tài liệu khoa học, rèn luyện kỹ năng đặt Prompt đến hợp tác nhóm trực tuyến và suy ngẫm về đạo đức AI — mỗi bài tập là một mảnh ghép thiết thực cho hành trang sinh viên đại học.',
    skillsDeveloped: [
      {
        id: 'sk-1',
        englishName: 'Digital Literacy',
        vietnameseName: 'Năng lực số',
        description:
          'Quản lý tệp tin khoa học, chuẩn hóa đặt tên, lưu trữ đám mây và sử dụng thành thạo các công cụ văn phòng số.',
      },
      {
        id: 'sk-2',
        englishName: 'Information Literacy',
        vietnameseName: 'Năng lực thông tin',
        description:
          'Tìm kiếm học thuật bằng toán tử nâng cao, kiểm chứng đa nguồn và đánh giá độ tin cậy của tài liệu.',
      },
      {
        id: 'sk-3',
        englishName: 'AI Literacy',
        vietnameseName: 'Năng lực sử dụng AI',
        description:
          'Hiểu giới hạn của AI tạo sinh, thiết kế Prompt theo cấu trúc rõ ràng và ứng dụng AI đúng mục đích học tập.',
      },
      {
        id: 'sk-4',
        englishName: 'Critical Thinking',
        vietnameseName: 'Tư duy phản biện',
        description:
          'Không tiếp nhận thông tin thụ động; luôn đặt câu hỏi kiểm chứng tính chính xác, thiên kiến và trách nhiệm học thuật.',
      },
      {
        id: 'sk-5',
        englishName: 'Digital Collaboration',
        vietnameseName: 'Hợp tác trong môi trường số',
        description:
          'Phân công nhiệm vụ minh bạch, đồng biên tập tài liệu trực tuyến và phối hợp nhịp nhàng trong dự án nhóm.',
      },
      {
        id: 'sk-6',
        englishName: 'Digital Creativity',
        vietnameseName: 'Sáng tạo nội dung số',
        description:
          'Phát triển ý tưởng truyền thông, biên tập nội dung đa phương tiện và trình bày sản phẩm học tập giàu thẩm mỹ.',
      },
    ],
    challengesAndImprovements:
      'Trong quá trình thực hiện, thử thách lớn nhất là việc điều chỉnh thói quen cũ khi đặt câu hỏi ngắn cho AI dẫn đến kết quả chưa sát thực tế, cũng như việc phối hợp thời gian giữa các thành viên khi làm việc nhóm từ xa. Để khắc phục, mình đã tập ghi chú lại khung Prompt chuẩn cho từng loại nhiệm vụ và thiết lập mốc thời gian kiểm tra tiến độ rõ ràng hơn. Trong thời gian tới, mình cần tiếp tục cải thiện kỹ năng trình bày dữ liệu trực quan và hoàn thiện kho minh chứng thực tế của từng môn học.',
    futureGoals:
      'Với định hướng chuyên ngành Quản trị Dịch vụ Du lịch và Lữ hành, mình đặt mục tiêu tiếp tục phát triển năng lực công nghệ số theo ba hướng: (1) Ứng dụng AI có kiểm chứng để nghiên cứu thị hiếu du khách và gợi ý hành trình cá nhân hóa; (2) Sử dụng thành thạo các công cụ quản lý dự án và dữ liệu lữ hành; (3) Sản xuất nội dung truyền thông điểm đến Việt Nam hiện đại, tôn trọng bản sắc văn hóa địa phương và hướng tới du lịch bền vững.',
    closingQuote: 'Technology creates opportunities, but learning and creativity create the future.',
  },
  contact: {
    fullName: 'Nhữ Nhật Anh',
    email: '[Bổ sung email cá nhân]',
    schoolAndFaculty: '[Bổ sung Trường Đại học / Khoa Du lịch]',
    studentIdPlaceholder: '25031552',
    academicYearPlaceholder: 'VNU1001 QH8',
    location: 'Việt Nam',
    links: [
      {
        id: 'lnk-1',
        platform: 'LinkedIn',
        label: 'Hồ sơ LinkedIn cá nhân',
        url: '',
      },
      {
        id: 'lnk-2',
        platform: 'Google Drive',
        label: 'Thư mục minh chứng bài tập',
        url: '',
      },
      {
        id: 'lnk-3',
        platform: 'Portfolio / Blog',
        label: 'Trang sản phẩm sáng tạo số',
        url: '',
      },
    ],
  },
};
