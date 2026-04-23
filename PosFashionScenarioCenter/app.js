const STORAGE_KEY = "pos-fashion-scenarios-v1";

const DEFAULT_STEP_ROLES = [
  "Nhân viên bán hàng",
  "Nhân viên bán hàng",
  "Hệ thống POS",
  "Hệ thống POS",
  "Thu ngân",
  "Hệ thống POS",
  "Quản lý cửa hàng"
];

const DEFAULT_STEP_SLAS = [20, 45, 20, 15, 40, 25, 60];

const defaultScenarios = [
  {
    id: 1,
    code: "KB01",
    group: "I. Bán hàng cơ bản",
    title: "Bán hàng thông thường cho khách lẻ",
    businessSummary:
      "Tại quầy, nhân viên tạo đơn nhanh cho khách vãng lai không cần nhận diện thành viên. Mục tiêu business là hoàn tất giao dịch trong thời gian ngắn, giảm thao tác nhập liệu và ghi nhận doanh thu tức thì.",
    flow: [
      "Quét/chọn sản phẩm khách mua và kiểm tra giá bán hiện hành.",
      "Chốt giỏ hàng, chọn phương thức thanh toán, thu tiền.",
      "Hoàn tất đơn, trừ tồn kho, in bill khi khách yêu cầu."
    ],
    inputs: ["Có sản phẩm mua", "Không bắt buộc thông tin khách hàng"],
    expected: [
      "Tạo đơn thành công",
      "Trừ tồn kho đúng theo số lượng bán",
      "Ghi nhận doanh thu đúng kỳ",
      "In bill nếu cần"
    ],
    adjustmentDirection:
      "Nếu cửa hàng ưu tiên tốc độ, có thể bật chế độ one-click checkout cho đơn dưới ngưỡng giá trị nhất định.",
    confirm: "pending",
    note: ""
  },
  {
    id: 2,
    code: "KB02",
    group: "I. Bán hàng cơ bản",
    title: "Bán hàng cho khách đã có thông tin thành viên",
    businessSummary:
      "Mục tiêu là gắn đơn vào đúng hồ sơ khách để phục vụ chăm sóc sau bán, phân tích tần suất mua và triển khai chương trình loyalty.",
    flow: [
      "Nhập số điện thoại hoặc mã khách để định danh.",
      "Thêm sản phẩm vào giỏ và kiểm tra quyền lợi thành viên có thể áp dụng.",
      "Hoàn tất thanh toán và cập nhật lịch sử mua ngay sau khi chốt đơn."
    ],
    inputs: ["Có số điện thoại/mã khách hàng", "Có sản phẩm mua"],
    expected: [
      "Đơn hàng gắn đúng hồ sơ khách",
      "Lưu lịch sử mua hàng",
      "Có thể cộng điểm hoặc kích hoạt quyền lợi thành viên"
    ],
    adjustmentDirection:
      "Nên thêm bước xác thực số điện thoại 2 lớp nếu cửa hàng có rủi ro nhầm hồ sơ khách cao.",
    confirm: "pending",
    note: ""
  },
  {
    id: 3,
    code: "KB03",
    group: "I. Bán hàng cơ bản",
    title: "Bán hàng cho khách mới chưa có trong hệ thống",
    businessSummary:
      "Business cần đảm bảo không mất cơ hội bán vì thiếu dữ liệu khách. Hệ thống phải cho phép bán ngay, đồng thời linh hoạt tạo hồ sơ mới nếu cửa hàng muốn thu thập dữ liệu CRM.",
    flow: [
      "Nhân viên tạo giỏ hàng như quy trình bình thường.",
      "Chọn bán không lưu khách hoặc tạo khách mới ngay trên màn hình bán hàng.",
      "Thanh toán và hoàn tất đơn mà không làm gián đoạn trải nghiệm mua."
    ],
    inputs: ["Khách chưa có hồ sơ", "Có sản phẩm mua"],
    expected: ["Đơn bán hoàn tất", "Có thể lưu hoặc không lưu thông tin khách"],
    adjustmentDirection:
      "Có thể ép nhập tối thiểu số điện thoại khi giá trị đơn vượt ngưỡng để hỗ trợ CSKH về sau.",
    confirm: "pending",
    note: ""
  },
  {
    id: 4,
    code: "KB04",
    group: "II. Theo sản phẩm/giỏ hàng",
    title: "Bán 1 sản phẩm đơn lẻ",
    businessSummary:
      "Đây là case có tần suất cao tại shop thời trang. Mục tiêu là thao tác cực nhanh, giảm số bước và giảm lỗi tính tiền.",
    flow: [
      "Thêm 1 mã hàng vào giỏ.",
      "Xác nhận đúng biến thể size/màu.",
      "Thanh toán và đóng đơn."
    ],
    inputs: ["1 sản phẩm trong giỏ"],
    expected: ["Xử lý nhanh", "Không phát sinh logic phức tạp"],
    adjustmentDirection:
      "Nên có phím tắt thanh toán nhanh cho nhân viên thu ngân tại giờ cao điểm.",
    confirm: "pending",
    note: ""
  },
  {
    id: 5,
    code: "KB05",
    group: "II. Theo sản phẩm/giỏ hàng",
    title: "Bán nhiều sản phẩm trong cùng một đơn",
    businessSummary:
      "Case này phản ánh giỏ hàng đa dạng của khách thời trang. Business cần đảm bảo tính tiền chính xác toàn đơn và từng dòng hàng, đặc biệt khi có ưu đãi theo điều kiện.",
    flow: [
      "Nhập nhiều dòng sản phẩm với các biến thể khác nhau.",
      "Hệ thống tự tính thành tiền từng dòng và tổng đơn.",
      "Áp dụng ưu đãi toàn đơn hoặc theo dòng theo đúng rule."
    ],
    inputs: ["Nhiều sản phẩm trong một hóa đơn"],
    expected: [
      "Tổng tiền chính xác",
      "Khuyến mãi/chiết khấu đúng theo rule của toàn đơn hoặc từng dòng"
    ],
    adjustmentDirection:
      "Nên hiển thị bảng giải thích số tiền giảm theo từng rule để nhân viên dễ tư vấn.",
    confirm: "pending",
    note: ""
  },
  {
    id: 6,
    code: "KB06",
    group: "II. Theo sản phẩm/giỏ hàng",
    title: "Bán cùng sản phẩm khác size/màu",
    businessSummary:
      "Ngành thời trang cần quản lý biến thể SKU chặt chẽ. Business goal là tránh nhầm tồn kho giữa các size/màu, vì sai lệch tồn kho gây thất thoát và sai báo cáo bán chạy.",
    flow: [
      "Nhân viên chọn đúng biến thể theo size/màu.",
      "Giỏ hiển thị rõ từng SKU con.",
      "Khi hoàn tất đơn, trừ tồn kho theo đúng SKU biến thể."
    ],
    inputs: ["Sản phẩm có biến thể size/màu"],
    expected: [
      "Quản lý đúng SKU biến thể",
      "Không nhầm tồn kho giữa các size/màu"
    ],
    adjustmentDirection:
      "Nên cảnh báo trực quan khi nhân viên chọn sai màu thường gặp theo lịch sử lỗi vận hành.",
    confirm: "pending",
    note: ""
  },
  {
    id: 7,
    code: "KB07",
    group: "II. Theo sản phẩm/giỏ hàng",
    title: "Bán sản phẩm số lượng lớn hơn 1",
    businessSummary:
      "Case phổ biến khi khách mua combo cùng mã hàng. Mục tiêu business là đảm bảo số lượng, thành tiền và ưu đãi theo bậc số lượng luôn đồng nhất.",
    flow: [
      "Nhân viên tăng số lượng trên cùng dòng hàng.",
      "Hệ thống tự cập nhật thành tiền và mức giảm theo số lượng.",
      "Chốt đơn với tổng tiền đã tính lại."
    ],
    inputs: ["Một SKU có quantity > 1"],
    expected: ["Xử lý đúng số lượng", "Thành tiền và khuyến mãi tính lại chính xác"],
    adjustmentDirection:
      "Có thể bổ sung chính sách làm tròn giảm giá để tránh số lẻ khó giao tiếp với khách.",
    confirm: "pending",
    note: ""
  },
  {
    id: 8,
    code: "KB08",
    group: "III. Khuyến mãi/giảm giá/voucher",
    title: "Bán hàng có khuyến mãi tự động",
    businessSummary:
      "Business kỳ vọng hệ thống tự nhận diện điều kiện khuyến mãi để giảm phụ thuộc thao tác thủ công, hạn chế sai chính sách và nâng tốc độ bán.",
    flow: [
      "Nhân viên nhập giỏ hàng theo nhu cầu khách.",
      "Hệ thống rà điều kiện như mua 2 tặng 1, giảm theo mốc, giảm theo sản phẩm.",
      "Tự áp chương trình hợp lệ và hiển thị tiền giảm minh bạch."
    ],
    inputs: ["Đơn hàng có khả năng thỏa điều kiện KM"],
    expected: [
      "Tự xác định đúng khuyến mãi",
      "Không cần can thiệp thủ công nếu không có ngoại lệ"
    ],
    adjustmentDirection:
      "Nên cho phép khóa một số chương trình theo cửa hàng để tránh đè chính sách khu vực.",
    confirm: "pending",
    note: ""
  },
  {
    id: 9,
    code: "KB09",
    group: "III. Khuyến mãi/giảm giá/voucher",
    title: "Bán hàng có chọn khuyến mãi thủ công",
    businessSummary:
      "Trong thực tế có các chương trình giới hạn hoặc chiến dịch nội bộ, nhân viên cần chọn thủ công nhưng vẫn nằm trong khung kiểm soát hợp lệ.",
    flow: [
      "Mở danh sách chương trình có thể chọn.",
      "Lọc chỉ hiển thị khuyến mãi hợp lệ theo điều kiện đơn.",
      "Áp dụng và cập nhật số tiền giảm/hàng tặng theo chương trình chọn."
    ],
    inputs: ["Danh sách khuyến mãi đang hiệu lực"],
    expected: [
      "Chỉ chọn được chương trình hợp lệ",
      "Đơn hàng cập nhật đúng số tiền giảm/hàng tặng"
    ],
    adjustmentDirection:
      "Nên ghi log người chọn chương trình để kiểm soát nội bộ và kiểm toán.",
    confirm: "pending",
    note: ""
  },
  {
    id: 10,
    code: "KB10",
    group: "III. Khuyến mãi/giảm giá/voucher",
    title: "Bán hàng có áp voucher giảm giá",
    businessSummary:
      "Voucher giảm giá ảnh hưởng trực tiếp biên lợi nhuận, vì vậy business cần xác thực hiệu lực, điều kiện dùng và giá trị giảm trước khi cho phép chốt đơn.",
    flow: [
      "Nhập mã voucher hoặc quét mã.",
      "Kiểm tra hạn dùng, trạng thái, điều kiện sản phẩm/đơn.",
      "Áp mức giảm hợp lệ và cập nhật tổng thanh toán."
    ],
    inputs: ["Mã voucher giảm giá"],
    expected: ["Kiểm tra hiệu lực", "Kiểm tra điều kiện áp dụng", "Tính đúng số tiền giảm"],
    adjustmentDirection:
      "Có thể yêu cầu OTP với voucher giá trị cao để ngăn gian lận tại quầy.",
    confirm: "pending",
    note: ""
  },
  {
    id: 11,
    code: "KB11",
    group: "III. Khuyến mãi/giảm giá/voucher",
    title: "Bán hàng có nhiều loại ưu đãi đồng thời",
    businessSummary:
      "Case phức tạp nhất về pricing. Business cần rule ưu tiên rõ ràng để tránh cộng dồn sai và tranh chấp với khách khi nhiều ưu đãi cùng lúc.",
    flow: [
      "Thu thập tất cả ưu đãi có thể áp dụng: KM, voucher, điểm, chiết khấu khác.",
      "Chạy engine theo thứ tự ưu tiên đã định.",
      "Khóa các tổ hợp không cho cộng dồn và hiển thị kết quả cuối cùng."
    ],
    inputs: ["Đơn có nhiều loại ưu đãi"],
    expected: ["Rule ưu tiên rõ ràng", "Không cộng dồn sai"],
    adjustmentDirection:
      "Nên bổ sung màn hình giải thích thứ tự áp dụng để giảm tranh luận tại quầy.",
    confirm: "pending",
    note: ""
  },
  {
    id: 12,
    code: "KB12",
    group: "III. Khuyến mãi/giảm giá/voucher",
    title: "Bán hàng có hàng tặng",
    businessSummary:
      "Hàng tặng là công cụ kích cầu mạnh trong ngành thời trang. Business cần ghi nhận đúng điều kiện nhận quà và đảm bảo hàng tặng không bị thu tiền.",
    flow: [
      "Kiểm tra điều kiện nhận quà từ giỏ hàng.",
      "Thêm dòng hàng tặng vào đơn với giá 0.",
      "Trừ tồn kho hàng tặng đúng SKU nếu đơn hoàn tất."
    ],
    inputs: ["Đơn thỏa chương trình quà tặng"],
    expected: ["Xác định đúng điều kiện", "Ghi nhận đúng hàng tặng", "Không thu tiền hàng tặng"],
    adjustmentDirection:
      "Có thể cấu hình quà thay thế khi SKU quà chính hết hàng.",
    confirm: "pending",
    note: ""
  },
  {
    id: 13,
    code: "KB13",
    group: "IV. Thành viên/điểm/loyalty",
    title: "Bán hàng có cộng điểm tích lũy sau mua",
    businessSummary:
      "Điểm tích lũy giúp tăng tỷ lệ quay lại mua. Mục tiêu business là cộng điểm chính xác theo chính sách và đồng bộ ngay vào hồ sơ khách.",
    flow: [
      "Xác định khách đủ điều kiện loyalty.",
      "Tính điểm dựa trên giá trị đơn sau giảm trừ theo rule.",
      "Cập nhật điểm và lịch sử điểm sau khi hoàn tất đơn."
    ],
    inputs: ["Khách thành viên", "Đơn hoàn tất"],
    expected: ["Cộng điểm đúng", "Ghi nhận vào lịch sử khách hàng"],
    adjustmentDirection:
      "Nên có tùy chọn cộng điểm trễ theo batch nếu cửa hàng mất kết nối thường xuyên.",
    confirm: "pending",
    note: ""
  },
  {
    id: 14,
    code: "KB14",
    group: "IV. Thành viên/điểm/loyalty",
    title: "Bán hàng có dùng điểm tích lũy để giảm trừ",
    businessSummary:
      "Đây là nghiệp vụ quy đổi tài sản loyalty thành giá trị thanh toán. Business cần bảo toàn số dư điểm và tránh trừ điểm sai khi giao dịch lỗi.",
    flow: [
      "Kiểm tra số dư điểm khả dụng.",
      "Quy đổi điểm sang giá trị tiền theo tỷ lệ chính sách.",
      "Khóa/trừ điểm và ghi log giao dịch điểm sau khi thanh toán thành công."
    ],
    inputs: ["Khách có điểm khả dụng"],
    expected: ["Kiểm tra đủ điểm", "Quy đổi đúng", "Trừ điểm chính xác"],
    adjustmentDirection:
      "Nên có cơ chế rollback điểm tự động nếu thanh toán thất bại sau bước quy đổi.",
    confirm: "pending",
    note: ""
  },
  {
    id: 15,
    code: "KB15",
    group: "IV. Thành viên/điểm/loyalty",
    title: "Bán hàng theo hạng thành viên/quyền lợi",
    businessSummary:
      "Mục tiêu là cá nhân hóa chính sách theo tier (Silver/Gold/VIP) để gia tăng giá trị vòng đời khách hàng và giữ chân nhóm khách trung thành.",
    flow: [
      "Nhận diện hạng thành viên tại thời điểm bán.",
      "Áp quyền lợi tương ứng: giảm thêm, tích điểm cao hơn hoặc KM riêng.",
      "Lưu dấu quyền lợi đã dùng vào lịch sử đơn."
    ],
    inputs: ["Khách có hạng thành viên"],
    expected: ["Áp đúng quyền lợi theo hạng"],
    adjustmentDirection:
      "Nên cho phép override có kiểm soát bởi quản lý cửa hàng trong chiến dịch đặc biệt.",
    confirm: "pending",
    note: ""
  },
  {
    id: 16,
    code: "KB16",
    group: "V. Thanh toán",
    title: "Thanh toán bằng tiền mặt",
    businessSummary:
      "Tiền mặt vẫn phổ biến tại nhiều cửa hàng. Business yêu cầu nhập tiền khách đưa và tính tiền thừa chính xác để giảm sai sót quỹ.",
    flow: [
      "Nhập số tiền khách đưa.",
      "Tự động tính số tiền cần thối.",
      "In bill và cập nhật sổ quỹ tiền mặt."
    ],
    inputs: ["Phương thức tiền mặt"],
    expected: ["Nhập tiền khách đưa", "Tính tiền thối lại"],
    adjustmentDirection:
      "Có thể thêm cảnh báo khi số tiền thối vượt ngưỡng để tránh nhầm mệnh giá.",
    confirm: "pending",
    note: ""
  },
  {
    id: 17,
    code: "KB17",
    group: "V. Thanh toán",
    title: "Thanh toán bằng thẻ",
    businessSummary:
      "Giao dịch thẻ yêu cầu ghi nhận đúng kênh thanh toán để đối soát ngân hàng và không có logic tiền thối.",
    flow: [
      "Chọn phương thức thẻ và nhập số tiền thanh toán.",
      "Thực hiện giao dịch trên thiết bị POS card.",
      "Lưu tham chiếu giao dịch để đối soát cuối ngày."
    ],
    inputs: ["Phương thức thẻ"],
    expected: ["Ghi nhận loại thanh toán", "Không tính tiền thối lại"],
    adjustmentDirection:
      "Nên bắt buộc nhập mã tham chiếu giao dịch để giảm chênh lệch đối soát.",
    confirm: "pending",
    note: ""
  },
  {
    id: 18,
    code: "KB18",
    group: "V. Thanh toán",
    title: "Thanh toán bằng voucher thanh toán/gift voucher",
    businessSummary:
      "Gift voucher là phương tiện thanh toán, khác voucher giảm giá. Business cần kiểm tra số dư/giá trị còn lại của voucher trước khi trừ.",
    flow: [
      "Quét hoặc nhập mã gift voucher.",
      "Kiểm tra giá trị còn lại và hạn dùng.",
      "Trừ số tiền theo giá trị voucher, phần còn lại thanh toán bằng phương thức khác nếu có."
    ],
    inputs: ["Voucher thanh toán hợp lệ"],
    expected: ["Áp voucher như phương thức thanh toán"],
    adjustmentDirection:
      "Nên tách rõ giao diện giữa voucher giảm giá và gift voucher để tránh thao tác sai.",
    confirm: "pending",
    note: ""
  },
  {
    id: 19,
    code: "KB19",
    group: "V. Thanh toán",
    title: "Thanh toán hỗn hợp nhiều phương thức",
    businessSummary:
      "Case này xuất hiện thường xuyên khi khách muốn chia tiền. Business cần bảo đảm tổng các phương thức luôn bằng tổng phải thu.",
    flow: [
      "Nhập số tiền theo từng phương thức: tiền mặt, thẻ, voucher, điểm.",
      "Theo dõi số tiền còn lại theo thời gian thực.",
      "Chỉ cho phép hoàn tất khi tổng thanh toán khớp tổng đơn."
    ],
    inputs: ["Nhiều phương thức cùng lúc"],
    expected: ["Tổng phương thức khớp tổng đơn", "Quản lý chính xác phần còn lại"],
    adjustmentDirection:
      "Nên có chế độ auto-fill phần còn thiếu vào phương thức cuối để thao tác nhanh.",
    confirm: "pending",
    note: ""
  },
  {
    id: 20,
    code: "KB20",
    group: "V. Thanh toán",
    title: "Thanh toán thiếu/chưa đủ",
    businessSummary:
      "Business rule bắt buộc là không xuất hóa đơn hoàn tất khi chưa thu đủ tiền theo chính sách hiện hành.",
    flow: [
      "Nhân viên nhập tổng tiền đã thu.",
      "Hệ thống so sánh với tổng phải thanh toán.",
      "Cảnh báo thiếu và chặn hoàn tất đơn nếu chưa đạt điều kiện."
    ],
    inputs: ["Tổng tiền thanh toán nhỏ hơn tổng đơn"],
    expected: ["Cảnh báo rõ ràng", "Không cho hoàn tất đơn khi chưa đủ điều kiện"],
    adjustmentDirection:
      "Có thể mở ngoại lệ cho vai trò quản lý khi xử lý đặt cọc theo chính sách riêng.",
    confirm: "pending",
    note: ""
  },
  {
    id: 21,
    code: "KB21",
    group: "VI. Ngoại lệ/xử lý tại quầy",
    title: "Hủy đơn trước khi hoàn tất thanh toán",
    businessSummary:
      "Khách đổi ý là tình huống bình thường. Business cần hủy đơn nháp sạch sẽ để không làm sai doanh thu và tồn kho.",
    flow: [
      "Nhân viên chọn hủy đơn đang tạo.",
      "Xác nhận hành động hủy.",
      "Đơn chuyển trạng thái đã hủy, không ghi nhận doanh thu/tồn."
    ],
    inputs: ["Đơn chưa thanh toán xong"],
    expected: ["Hủy đơn tạm", "Không ghi nhận doanh thu", "Không trừ tồn"],
    adjustmentDirection:
      "Nên bắt buộc chọn lý do hủy để hỗ trợ phân tích tỷ lệ thất thoát đơn.",
    confirm: "pending",
    note: ""
  },
  {
    id: 22,
    code: "KB22",
    group: "VI. Ngoại lệ/xử lý tại quầy",
    title: "Xóa một dòng hàng khỏi đơn trước thanh toán",
    businessSummary:
      "Khách thường đổi lựa chọn ngay tại quầy. Hệ thống cần cập nhật lại tiền và ưu đãi tức thì sau khi bỏ bớt hàng.",
    flow: [
      "Nhân viên xóa dòng hàng theo yêu cầu khách.",
      "Hệ thống tính lại tổng đơn.",
      "Tính lại khuyến mãi/hàng tặng nếu điều kiện thay đổi."
    ],
    inputs: ["Giỏ có nhiều dòng hàng"],
    expected: ["Cập nhật tổng đơn", "Cập nhật lại ưu đãi liên quan"],
    adjustmentDirection:
      "Nên highlight các ưu đãi bị mất sau khi xóa hàng để nhân viên tư vấn lại.",
    confirm: "pending",
    note: ""
  },
  {
    id: 23,
    code: "KB23",
    group: "VI. Ngoại lệ/xử lý tại quầy",
    title: "Sửa số lượng trong khi bán",
    businessSummary:
      "Điều chỉnh quantity là thao tác liên tục. Business cần đảm bảo mọi công thức giảm giá bậc thang cập nhật ngay khi quantity thay đổi.",
    flow: [
      "Nhân viên tăng/giảm số lượng tại dòng hàng.",
      "Tự động cập nhật thành tiền từng dòng và toàn đơn.",
      "Tính lại khuyến mãi nếu rule phụ thuộc số lượng hoặc giá trị đơn."
    ],
    inputs: ["Dòng hàng cần điều chỉnh số lượng"],
    expected: ["Tính lại tổng tiền", "Tính lại khuyến mãi nếu cần"],
    adjustmentDirection:
      "Có thể giới hạn max quantity theo chính sách anti-reseller tại cửa hàng.",
    confirm: "pending",
    note: ""
  },
  {
    id: 24,
    code: "KB24",
    group: "VI. Ngoại lệ/xử lý tại quầy",
    title: "Sản phẩm không đủ tồn để bán",
    businessSummary:
      "Thiếu tồn là tình huống ảnh hưởng trải nghiệm khách. Business cần chọn rõ chính sách: chặn bán, bán phần còn lại, hay tạo đơn giữ hàng/chuyển kho.",
    flow: [
      "Hệ thống so sánh số lượng khách mua với tồn khả dụng.",
      "Thông báo thiếu tồn và đề xuất các nhánh xử lý theo policy.",
      "Nhân viên chọn phương án phù hợp và chốt tiếp quy trình."
    ],
    inputs: ["Số lượng mua > tồn khả dụng"],
    expected: ["Xử lý theo policy của doanh nghiệp"],
    adjustmentDirection:
      "Nên bật cấu hình linh hoạt theo từng cửa hàng vì năng lực luân chuyển kho khác nhau.",
    confirm: "pending",
    note: ""
  },
  {
    id: 25,
    code: "KB25",
    group: "VI. Ngoại lệ/xử lý tại quầy",
    title: "Sản phẩm không tìm thấy mã/barcode lỗi",
    businessSummary:
      "Mã quét lỗi gây tắc nghẽn quầy thu ngân. Business yêu cầu thông báo lỗi rõ ràng và cung cấp cách tìm hàng thay thế để không mất đơn.",
    flow: [
      "Nhân viên quét barcode hoặc nhập mã.",
      "Nếu không tìm thấy, hiển thị thông báo có hướng dẫn.",
      "Cho phép tìm lại theo tên, nhóm, thuộc tính hoặc danh sách gợi ý."
    ],
    inputs: ["Barcode sai hoặc không tồn tại"],
    expected: ["Báo lỗi rõ", "Cho tìm sản phẩm bằng cách khác"],
    adjustmentDirection:
      "Nên lưu log mã lỗi để bộ phận hàng hóa xử lý chuẩn hóa dữ liệu barcode.",
    confirm: "pending",
    note: ""
  },
  {
    id: 26,
    code: "KB26",
    group: "VII. Thường gặp ở cửa hàng thời trang",
    title: "Giữ hàng cho khách tại quầy",
    businessSummary:
      "Khách chọn trước, lấy sau là case rất thường gặp. Business cần cơ chế giữ hàng có thời hạn để tránh bán trùng và tránh khóa tồn quá lâu.",
    flow: [
      "Nhân viên tạo phiếu giữ hàng từ giỏ.",
      "Gán thời gian hết hiệu lực giữ hàng.",
      "Theo dõi trạng thái đã lấy/chưa lấy/hết hạn."
    ],
    inputs: ["Khách chưa nhận hàng ngay"],
    expected: ["Có trạng thái giữ hàng rõ ràng"],
    adjustmentDirection:
      "Nên cho phép tự nhả giữ hàng sau khi quá hạn nếu chưa đặt cọc.",
    confirm: "pending",
    note: ""
  },
  {
    id: 27,
    code: "KB27",
    group: "VII. Thường gặp ở cửa hàng thời trang",
    title: "Giao hàng sau/ship hàng cho khách",
    businessSummary:
      "Khách mua tại quầy nhưng cần giao sau đòi hỏi POS hỗ trợ địa chỉ giao, trạng thái vận chuyển và chính sách thanh toán trước/sau.",
    flow: [
      "Tạo đơn bán tại quầy và nhập thông tin nhận hàng.",
      "Chọn hình thức giao và theo dõi trạng thái fulfillment.",
      "Quản lý đối soát thanh toán theo chính sách prepay hoặc COD nội bộ."
    ],
    inputs: ["Có thông tin giao hàng"],
    expected: ["Có địa chỉ giao", "Có trạng thái giao hàng", "Quản lý được thanh toán trước/sau"],
    adjustmentDirection:
      "Nên chuẩn hóa SLA giao hàng để tránh khiếu nại khi giao trễ.",
    confirm: "pending",
    note: ""
  },
  {
    id: 28,
    code: "KB28",
    group: "VII. Thường gặp ở cửa hàng thời trang",
    title: "Tách đơn hàng",
    businessSummary:
      "Tách đơn giúp khách chia thanh toán hoặc tách người nhận. Business cần giữ nguyên logic giá/ưu đãi theo từng đơn mới sau tách.",
    flow: [
      "Chọn các dòng hàng cần tách.",
      "Sinh các đơn mới từ đơn gốc.",
      "Tính lại tiền và ưu đãi cho từng đơn sau tách."
    ],
    inputs: ["Đơn có nhiều dòng hàng"],
    expected: ["Tách được thành nhiều đơn độc lập"],
    adjustmentDirection:
      "Cần định nghĩa rõ ưu đãi toàn đơn có được giữ sau tách hay không.",
    confirm: "pending",
    note: ""
  },
  {
    id: 29,
    code: "KB29",
    group: "VII. Thường gặp ở cửa hàng thời trang",
    title: "Gộp đơn hàng",
    businessSummary:
      "Gộp đơn dùng khi khách chọn rời rạc nhưng muốn thanh toán chung. Business cần tránh trùng SKU và tính lại điều kiện ưu đãi trên đơn gộp.",
    flow: [
      "Chọn các đơn nháp hoặc giỏ tạm của cùng khách.",
      "Hợp nhất dòng hàng và loại bỏ trùng lặp hợp lệ.",
      "Tính lại tổng tiền/khuyến mãi trên đơn gộp cuối cùng."
    ],
    inputs: ["Nhiều đơn/giỏ cần gom"],
    expected: ["Gộp thành một đơn cuối cùng"],
    adjustmentDirection:
      "Nên giới hạn gộp trong cùng ca bán để dễ đối soát cuối ngày.",
    confirm: "pending",
    note: ""
  },
  {
    id: 30,
    code: "KB30",
    group: "VII. Thường gặp ở cửa hàng thời trang",
    title: "Đặt cọc trước cho đơn hàng",
    businessSummary:
      "Đặt cọc giúp giữ doanh thu tiềm năng cho hàng chưa nhận đủ. Business cần quản lý số tiền cọc, số còn phải thu và trạng thái đơn cọc.",
    flow: [
      "Tạo đơn cọc với tổng giá trị đơn.",
      "Thu và ghi nhận số tiền đặt cọc.",
      "Theo dõi công nợ còn lại cho lần thanh toán sau."
    ],
    inputs: ["Khách chưa thanh toán đủ"],
    expected: ["Quản lý được tiền cọc và phần còn lại"],
    adjustmentDirection:
      "Nên đặt hạn hiệu lực cọc và chính sách hoàn cọc rõ ràng theo pháp lý nội bộ.",
    confirm: "pending",
    note: ""
  },
  {
    id: 31,
    code: "KB31",
    group: "VII. Thường gặp ở cửa hàng thời trang",
    title: "Bán hàng cho nhân viên/nội bộ",
    businessSummary:
      "Nghiệp vụ nội bộ cần chính sách giá riêng để kiểm soát phúc lợi và tránh lạm dụng. POS phải phân biệt đơn nhân viên với đơn khách thường.",
    flow: [
      "Xác thực đối tượng nhân viên.",
      "Áp giá hoặc mức chiết khấu nội bộ.",
      "Ghi nhận loại đơn nội bộ để tách báo cáo."
    ],
    inputs: ["Thông tin nhân viên hợp lệ"],
    expected: ["Áp đúng chính sách riêng cho nhân viên"],
    adjustmentDirection:
      "Nên giới hạn quota mua nội bộ theo tháng để quản trị chi phí phúc lợi.",
    confirm: "pending",
    note: ""
  },
  {
    id: 32,
    code: "KB32",
    group: "VII. Thường gặp ở cửa hàng thời trang",
    title: "Áp dụng giá đặc biệt theo cửa hàng/khu vực/sự kiện",
    businessSummary:
      "Chuỗi cửa hàng thường có chiến dịch cục bộ. Business cần cho phép giá/khuyến mãi riêng theo địa điểm hoặc thời gian mà không ảnh hưởng toàn hệ thống.",
    flow: [
      "Xác định context cửa hàng/khu vực/sự kiện tại thời điểm bán.",
      "Nạp bảng giá/chương trình tương ứng context.",
      "Áp vào giỏ hàng và lưu dấu chính sách đã dùng."
    ],
    inputs: ["Cấu hình giá/KM theo phạm vi"],
    expected: ["Áp đúng giá đặc biệt theo ngữ cảnh"],
    adjustmentDirection:
      "Cần cơ chế hết hạn tự động sau sự kiện để tránh áp sai giá sau campaign.",
    confirm: "pending",
    note: ""
  },
  {
    id: 33,
    code: "KB33",
    group: "VIII. Kết thúc đơn",
    title: "Hoàn tất đơn và in bill",
    businessSummary:
      "Khi thanh toán xong, khâu in bill là điểm chạm cuối với khách. Business cần hỗ trợ cả in tự động, in thủ công hoặc không in tùy vận hành cửa hàng.",
    flow: [
      "Chốt thanh toán và chuyển trạng thái đơn hoàn tất.",
      "Kích hoạt tùy chọn in theo cấu hình (auto/manual/no print).",
      "Lưu dấu đã in để kiểm soát in lại."
    ],
    inputs: ["Đơn đã thanh toán thành công"],
    expected: ["Hỗ trợ đầy đủ biến thể in bill"],
    adjustmentDirection:
      "Nên có watermark khi in lại để tránh lợi dụng bill cũ.",
    confirm: "pending",
    note: ""
  },
  {
    id: 34,
    code: "KB34",
    group: "VIII. Kết thúc đơn",
    title: "Hoàn tất đơn và gửi hóa đơn điện tử",
    businessSummary:
      "Một số khách cần hóa đơn điện tử ngay sau mua. Business cần luồng phát hành và gửi hóa đơn tuân thủ quy định hiện hành.",
    flow: [
      "Thu thập thông tin xuất hóa đơn điện tử.",
      "Phát hành hóa đơn theo chuẩn tích hợp.",
      "Gửi hóa đơn qua email/SMS và lưu trạng thái gửi."
    ],
    inputs: ["Thông tin hóa đơn điện tử hợp lệ"],
    expected: ["Gửi hóa đơn điện tử thành công"],
    adjustmentDirection:
      "Nên có cơ chế retry gửi hóa đơn khi dịch vụ thuế/đối tác tạm lỗi.",
    confirm: "pending",
    note: ""
  },
  {
    id: 35,
    code: "KB35",
    group: "VIII. Kết thúc đơn",
    title: "Hoàn tất đơn và cập nhật lịch sử khách hàng",
    businessSummary:
      "Sau bán, dữ liệu lịch sử khách là nền tảng cho CRM, remarketing và phân tích hành vi. Business cần đồng bộ lịch sử ngay khi đơn hoàn tất.",
    flow: [
      "Xác định khách gắn với đơn.",
      "Ghi nhận danh sách hàng đã mua, giá trị, ưu đãi, điểm.",
      "Đồng bộ vào hồ sơ khách để dùng cho chăm sóc lần sau."
    ],
    inputs: ["Đơn hoàn tất, có thông tin khách"],
    expected: ["Lịch sử khách hàng được cập nhật đúng"],
    adjustmentDirection:
      "Nên đồng bộ thêm phân loại hành vi mua để hỗ trợ chiến dịch marketing tự động.",
    confirm: "pending",
    note: ""
  }
];

let scenarios = loadScenarios();
let selectedId = scenarios.length ? scenarios[0].id : null;

const searchInput = document.getElementById("searchInput");
const groupFilter = document.getElementById("groupFilter");
const statusFilter = document.getElementById("statusFilter");
const scenarioList = document.getElementById("scenarioList");
const detailPanel = document.getElementById("detailPanel");
const addDialog = document.getElementById("addDialog");
const addScenarioBtn = document.getElementById("addScenarioBtn");
const cancelAddBtn = document.getElementById("cancelAddBtn");
const addForm = document.getElementById("addForm");
const exportBtn = document.getElementById("exportBtn");
const resetBtn = document.getElementById("resetBtn");

const sumTotal = document.getElementById("sumTotal");
const sumApply = document.getElementById("sumApply");
const sumNotApply = document.getElementById("sumNotApply");
const sumPending = document.getElementById("sumPending");

init();

function init() {
  // Persist once after boot to save migrated detailed flows for legacy local data.
  persist();
  renderGroupFilter();
  bindEvents();
  renderAll();
}

function bindEvents() {
  searchInput.addEventListener("input", renderAll);
  groupFilter.addEventListener("change", renderAll);
  statusFilter.addEventListener("change", renderAll);

  addScenarioBtn.addEventListener("click", () => addDialog.showModal());
  cancelAddBtn.addEventListener("click", () => addDialog.close());

  addForm.addEventListener("submit", handleAddScenario);
  exportBtn.addEventListener("click", exportData);
  resetBtn.addEventListener("click", handleReset);
}

function renderAll() {
  renderSummary();
  renderList();
  renderDetail();
}

function renderSummary() {
  const total = scenarios.length;
  const apply = scenarios.filter((x) => x.confirm === "apply").length;
  const notApply = scenarios.filter((x) => x.confirm === "not_apply").length;
  const pending = scenarios.filter((x) => x.confirm === "pending").length;

  sumTotal.textContent = String(total);
  sumApply.textContent = String(apply);
  sumNotApply.textContent = String(notApply);
  sumPending.textContent = String(pending);
}

function renderGroupFilter() {
  const groups = [...new Set(defaultScenarios.map((x) => x.group))];
  groupFilter.innerHTML = `<option value="all">Tất cả nhóm</option>${groups
    .map((g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`)
    .join("")}`;
}

function getFilteredScenarios() {
  const query = searchInput.value.trim().toLowerCase();
  const group = groupFilter.value;
  const status = statusFilter.value;

  return scenarios.filter((item) => {
    const stepText = (item.processSteps || [])
      .map((step) => `${step.role || ""} ${step.action || ""} ${step.decision || ""}`)
      .join(" ")
      .toLowerCase();

    const hitQuery =
      !query ||
      item.code.toLowerCase().includes(query) ||
      item.title.toLowerCase().includes(query) ||
      item.businessSummary.toLowerCase().includes(query) ||
      item.flow.join(" ").toLowerCase().includes(query) ||
      stepText.includes(query);
    const hitGroup = group === "all" || item.group === group;
    const hitStatus = status === "all" || item.confirm === status;
    return hitQuery && hitGroup && hitStatus;
  });
}

function renderList() {
  const list = getFilteredScenarios();

  if (!list.length) {
    scenarioList.innerHTML = `
      <div class="empty-state">
        <h3>Không có kịch bản phù hợp bộ lọc</h3>
        <p>Thử đổi điều kiện tìm kiếm hoặc thêm kịch bản mới.</p>
      </div>
    `;
    return;
  }

  if (!list.some((x) => x.id === selectedId)) {
    selectedId = list[0].id;
  }

  scenarioList.innerHTML = list
    .map(
      (item, idx) => `
      <article class="scenario-item ${item.id === selectedId ? "active" : ""}" data-id="${item.id}" style="animation-delay:${Math.min(
        idx * 16,
        220
      )}ms">
        <div class="code-row">
          <span class="code">${escapeHtml(item.code)}</span>
          <span class="group-chip">${escapeHtml(shortGroup(item.group))}</span>
        </div>
        <h4 class="item-title">${escapeHtml(item.title)}</h4>
        <span class="item-status ${item.confirm}">${statusLabel(item.confirm)}</span>
      </article>
    `
    )
    .join("");

  scenarioList.querySelectorAll(".scenario-item").forEach((node) => {
    node.addEventListener("click", () => {
      selectedId = Number(node.dataset.id);
      renderAll();
    });
  });
}

function renderDetail() {
  const item = scenarios.find((x) => x.id === selectedId);
  if (!item) {
    detailPanel.innerHTML = `
      <div class="empty-state">
        <h2>Danh sách hiện chưa có kịch bản</h2>
        <p>Hãy thêm kịch bản mới để bắt đầu xác nhận nghiệp vụ.</p>
      </div>
    `;
    return;
  }

  detailPanel.innerHTML = `
    <div class="detail-head">
      <h2>${escapeHtml(item.code)} - ${escapeHtml(item.title)}</h2>
      <span class="item-status ${item.confirm}">${statusLabel(item.confirm)}</span>
    </div>

    <div class="detail-grid">
      <div>
        <label for="fTitle">Tên kịch bản</label>
        <input id="fTitle" value="${escapeHtml(item.title)}" />
      </div>

      <div>
        <label for="fGroup">Nhóm nghiệp vụ</label>
        <input id="fGroup" value="${escapeHtml(item.group)}" />
      </div>

      <div>
        <label for="fBusiness">Diễn giải ngôn ngữ business</label>
        <textarea id="fBusiness">${escapeHtml(item.businessSummary)}</textarea>
      </div>

      <div>
        <label for="fFlow">Luồng xử lý nghiệp vụ chi tiết (mỗi dòng 1 bước)</label>
        <textarea id="fFlow">${escapeHtml(item.flow.join("\n"))}</textarea>
      </div>

      <div>
        <label>Ma trận xử lý theo bước (Vai trò | Điều kiện IF/ELSE | SLA)</label>
        <div class="steps-table-wrap">
          <table class="steps-table">
            <thead>
              <tr>
                <th>Bước</th>
                <th>Vai trò</th>
                <th>Cách xử lý business</th>
                <th>Điều kiện rẽ nhánh IF/ELSE</th>
                <th>SLA (giây)</th>
              </tr>
            </thead>
            <tbody>
              ${(item.processSteps || [])
                .map(
                  (step, idx) => `
                <tr data-step-row="${idx}">
                  <td><input class="step-id" value="${escapeHtml(step.step || `B${idx + 1}`)}" readonly /></td>
                  <td><input class="step-role" value="${escapeHtml(step.role || "")}" /></td>
                  <td><textarea class="step-action">${escapeHtml(step.action || "")}</textarea></td>
                  <td><textarea class="step-decision">${escapeHtml(step.decision || "")}</textarea></td>
                  <td><input type="number" class="step-sla" min="5" value="${Number(step.slaSec) || 30}" /></td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <label for="fInput">Đầu vào nghiệp vụ (mỗi dòng 1 ý)</label>
        <textarea id="fInput">${escapeHtml(item.inputs.join("\n"))}</textarea>
      </div>

      <div>
        <label for="fExpected">Kết quả mong đợi (mỗi dòng 1 ý)</label>
        <textarea id="fExpected">${escapeHtml(item.expected.join("\n"))}</textarea>
      </div>

      <div>
        <label for="fAdjust">Hướng điều chỉnh (thêm/sửa/xóa policy)</label>
        <textarea id="fAdjust">${escapeHtml(item.adjustmentDirection || "")}</textarea>
      </div>

      <div>
        <label>Cần user xác nhận</label>
        <div class="radio-wrap">
          <label><input type="radio" name="confirm" value="apply" ${item.confirm === "apply" ? "checked" : ""} /> Có áp dụng</label>
          <label><input type="radio" name="confirm" value="not_apply" ${item.confirm === "not_apply" ? "checked" : ""} /> Không áp dụng</label>
          <label><input type="radio" name="confirm" value="pending" ${item.confirm === "pending" ? "checked" : ""} /> Chưa xác nhận</label>
        </div>
      </div>

      <div>
        <label for="fNote">Ghi chú triển khai</label>
        <textarea id="fNote">${escapeHtml(item.note || "")}</textarea>
      </div>
    </div>

    <div class="detail-actions">
      <button id="saveBtn" class="btn primary">Lưu cập nhật kịch bản</button>
      <button id="deleteBtn" class="btn danger">Xóa kịch bản này</button>
    </div>
  `;

  document.getElementById("saveBtn").addEventListener("click", () => {
    const processSteps = readProcessStepsFromForm(item);

    const updated = {
      ...item,
      title: document.getElementById("fTitle").value.trim(),
      group: document.getElementById("fGroup").value.trim(),
      businessSummary: document.getElementById("fBusiness").value.trim(),
      flow: textToLines(document.getElementById("fFlow").value),
      processSteps,
      inputs: textToLines(document.getElementById("fInput").value),
      expected: textToLines(document.getElementById("fExpected").value),
      adjustmentDirection: document.getElementById("fAdjust").value.trim(),
      confirm:
        document.querySelector('input[name="confirm"]:checked')?.value ||
        "pending",
      note: document.getElementById("fNote").value.trim()
    };

    if (!updated.title || !updated.group || !updated.businessSummary) {
      window.alert("Vui lòng nhập tối thiểu: Tên kịch bản, Nhóm, Diễn giải business.");
      return;
    }

    if (!updated.processSteps.length) {
      window.alert("Vui lòng giữ tối thiểu 1 bước trong ma trận xử lý.");
      return;
    }

    scenarios = scenarios.map((x) => (x.id === item.id ? updated : x));
    persist();
    renderAll();
  });

  document.getElementById("deleteBtn").addEventListener("click", () => {
    const ok = window.confirm("Bạn chắc chắn muốn xóa kịch bản này?");
    if (!ok) return;

    scenarios = scenarios.filter((x) => x.id !== item.id);
    selectedId = scenarios.length ? scenarios[0].id : null;
    persist();
    renderAll();
  });
}

function handleAddScenario(event) {
  event.preventDefault();

  const title = document.getElementById("newTitle").value.trim();
  const group = document.getElementById("newGroup").value.trim();
  const businessSummary = document.getElementById("newBusiness").value.trim();

  if (!title || !group || !businessSummary) {
    window.alert("Vui lòng nhập đủ thông tin bắt buộc.");
    return;
  }

  const newId = scenarios.length
    ? Math.max(...scenarios.map((x) => x.id)) + 1
    : 1;

  const scenario = {
    id: newId,
    code: `KB${String(newId).padStart(2, "0")}`,
    group,
    title,
    businessSummary,
    flow: buildDetailedFlow({
      code: `KB${String(newId).padStart(2, "0")}`,
      title,
      businessSummary,
      inputs: ["Điều kiện đầu vào 1"],
      expected: ["Kết quả mong đợi 1"],
      adjustmentDirection: "Nêu hướng điều chỉnh thêm/sửa/xóa policy nếu cần.",
      flow: [
        "Nhân viên tiếp nhận yêu cầu mua hàng của khách.",
        "Hệ thống kiểm tra điều kiện nghiệp vụ liên quan.",
        "Nhân viên chốt đơn theo chính sách cửa hàng."
      ]
    }),
    processSteps: buildProcessSteps({
      code: `KB${String(newId).padStart(2, "0")}`,
      title,
      businessSummary,
      inputs: ["Điều kiện đầu vào 1"],
      expected: ["Kết quả mong đợi 1"],
      adjustmentDirection: "Nêu hướng điều chỉnh thêm/sửa/xóa policy nếu cần.",
      flow: [
        "Nhân viên tiếp nhận yêu cầu mua hàng của khách.",
        "Hệ thống kiểm tra điều kiện nghiệp vụ liên quan.",
        "Nhân viên chốt đơn theo chính sách cửa hàng."
      ]
    }),
    inputs: ["Điều kiện đầu vào 1"],
    expected: ["Kết quả mong đợi 1"],
    adjustmentDirection: "Nêu hướng điều chỉnh thêm/sửa/xóa policy nếu cần.",
    confirm: "pending",
    note: ""
  };

  scenarios.push(scenario);
  selectedId = newId;
  persist();
  addDialog.close();
  addForm.reset();
  renderAll();
}

function exportData() {
  const payload = {
    exportedAt: new Date().toISOString(),
    total: scenarios.length,
    scenarios
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json"
  });
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = href;
  a.download = "pos-fashion-scenarios.json";
  a.click();
  URL.revokeObjectURL(href);
}

function handleReset() {
  const ok = window.confirm(
    "Khôi phục toàn bộ 35 kịch bản gốc? Dữ liệu chỉnh sửa hiện tại sẽ bị thay thế."
  );
  if (!ok) return;

  scenarios = ensureDetailedFlow(clone(defaultScenarios));
  selectedId = scenarios[0]?.id ?? null;
  persist();
  renderAll();
}

function loadScenarios() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return ensureDetailedFlow(clone(defaultScenarios));

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) {
      return ensureDetailedFlow(clone(defaultScenarios));
    }
    return ensureDetailedFlow(parsed);
  } catch (error) {
    return ensureDetailedFlow(clone(defaultScenarios));
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scenarios));
}

function textToLines(value) {
  return value
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
}

function ensureDetailedFlow(list) {
  return list.map((item) => {
    const normalized = {
      ...item,
      inputs: Array.isArray(item.inputs) ? item.inputs : [],
      expected: Array.isArray(item.expected) ? item.expected : [],
      flow: Array.isArray(item.flow) ? item.flow : []
    };

    normalized.flow = shouldUpgradeFlow(normalized.flow)
      ? buildDetailedFlow(normalized)
      : normalized.flow;

    normalized.processSteps = shouldUpgradeProcessSteps(item.processSteps)
      ? buildProcessSteps(normalized)
      : normalizeProcessSteps(item.processSteps, normalized);

    return normalized;
  });
}

function shouldUpgradeFlow(flow) {
  if (!Array.isArray(flow) || flow.length === 0) return true;
  if (flow.length < 5) return true;
  return !flow.some((step) => /^B\d+\./.test(step));
}

function shouldUpgradeProcessSteps(processSteps) {
  if (!Array.isArray(processSteps) || processSteps.length < 5) return true;
  return processSteps.some(
    (step) =>
      typeof step !== "object" ||
      !step ||
      !step.step ||
      !step.role ||
      !step.action ||
      !step.decision ||
      typeof step.slaSec !== "number"
  );
}

function buildDetailedFlow(item) {
  const baseFlow = Array.isArray(item.flow) ? item.flow.filter(Boolean) : [];
  const inputLines = Array.isArray(item.inputs) ? item.inputs.filter(Boolean) : [];
  const expectedLines = Array.isArray(item.expected)
    ? item.expected.filter(Boolean)
    : [];

  const step2 =
    baseFlow[0] ||
    "Nhân viên nhập/chọn sản phẩm hoặc thông tin cần thiết theo yêu cầu khách.";
  const step3 =
    baseFlow[1] ||
    "Hệ thống chạy kiểm tra điều kiện, tính giá và xác định quyền lợi áp dụng.";
  const step5 =
    baseFlow[2] ||
    "Nhân viên chốt giao dịch và xác nhận thanh toán theo phương thức phù hợp.";

  const inputSummary = inputLines.length
    ? inputLines.join("; ")
    : "đủ dữ liệu giao dịch theo chính sách cửa hàng";
  const expectedSummary = expectedLines.length
    ? expectedLines.join("; ")
    : "giao dịch được ghi nhận đúng và đầy đủ";
  const exceptionSummary = item.adjustmentDirection
    ? item.adjustmentDirection
    : "Khi có ngoại lệ, nhân viên escalates cho quản lý để quyết định xử lý.";

  return [
    `B1. Tiếp nhận yêu cầu: Nhân viên xác nhận nhu cầu khách và phạm vi nghiệp vụ của kịch bản ${item.code}.`,
    `B2. Thao tác tại quầy: ${step2}`,
    `B3. Xử lý hệ thống: ${step3}`,
    `B4. Điểm kiểm soát: Hệ thống bắt buộc đối chiếu điều kiện đầu vào (${inputSummary}), đồng thời kiểm tra tồn kho, giá bán, ưu đãi và quyền thao tác trước khi chốt.`,
    `B5. Hoàn tất giao dịch: ${step5}`,
    `B6. Hậu kiểm dữ liệu: Ghi nhận kết quả mong đợi gồm ${expectedSummary}.`,
    `B7. Nhánh ngoại lệ và điều chỉnh: ${exceptionSummary}`
  ];
}

function buildProcessSteps(item) {
  const detailedFlow = shouldUpgradeFlow(item.flow)
    ? buildDetailedFlow(item)
    : item.flow;

  const actions = detailedFlow.map((line, idx) => {
    const raw = String(line || "").trim();
    if (!raw) return `Thực hiện bước nghiệp vụ ${idx + 1}.`;
    return raw.replace(/^B\d+\.\s*/, "");
  });

  const decisions = buildDefaultDecisions(item);

  return actions.map((action, idx) => ({
    step: `B${idx + 1}`,
    role: DEFAULT_STEP_ROLES[idx] || "Hệ thống POS",
    action,
    decision:
      decisions[idx] ||
      "IF có ngoại lệ THEN chuyển quản lý xử lý ELSE tiếp tục theo luồng chuẩn.",
    slaSec: DEFAULT_STEP_SLAS[idx] || 30
  }));
}

function normalizeProcessSteps(processSteps, item) {
  const fallback = buildProcessSteps(item);
  return processSteps.map((step, idx) => {
    const fb = fallback[idx] || {
      step: `B${idx + 1}`,
      role: "Hệ thống POS",
      action: `Thực hiện bước nghiệp vụ ${idx + 1}.`,
      decision: "IF có ngoại lệ THEN chuyển quản lý xử lý ELSE tiếp tục theo luồng chuẩn.",
      slaSec: 30
    };

    const parsedSla = Number(step.slaSec);
    return {
      step: String(step.step || fb.step),
      role: String(step.role || fb.role),
      action: String(step.action || fb.action),
      decision: String(step.decision || fb.decision),
      slaSec: Number.isFinite(parsedSla) && parsedSla > 0 ? parsedSla : fb.slaSec
    };
  });
}

function buildDefaultDecisions(item) {
  const inputSummary =
    item.inputs && item.inputs.length
      ? item.inputs.join("; ")
      : "đủ dữ liệu đầu vào cần thiết";

  return [
    "IF khách chưa có thông tin định danh THEN áp luồng khách lẻ ELSE gắn hồ sơ khách hàng.",
    "IF mã hàng/biến thể không hợp lệ THEN yêu cầu chọn lại ELSE thêm vào giỏ hàng.",
    "IF điều kiện ưu đãi không đạt THEN bỏ qua ưu đãi ELSE áp chính sách hợp lệ.",
    `IF không đạt điều kiện kiểm soát (${inputSummary}) THEN chặn bước chốt ELSE cho phép tiếp tục.`,
    "IF tổng thanh toán chưa đủ THEN không cho hoàn tất ELSE chuyển trạng thái đơn đã thanh toán.",
    "IF đối soát dữ liệu sau chốt có sai lệch THEN tạo cảnh báo kiểm tra ELSE xác nhận dữ liệu chuẩn.",
    "IF có yêu cầu điều chỉnh đặc biệt THEN quản lý phê duyệt ELSE kết thúc kịch bản."
  ];
}

function readProcessStepsFromForm(item) {
  const rows = Array.from(detailPanel.querySelectorAll("tr[data-step-row]"));
  if (!rows.length) return buildProcessSteps(item);

  return rows
    .map((row, idx) => {
      const step = row.querySelector(".step-id")?.value?.trim() || `B${idx + 1}`;
      const role = row.querySelector(".step-role")?.value?.trim() || "Hệ thống POS";
      const action = row.querySelector(".step-action")?.value?.trim() || "";
      const decision =
        row.querySelector(".step-decision")?.value?.trim() ||
        "IF có ngoại lệ THEN chuyển quản lý xử lý ELSE tiếp tục theo luồng chuẩn.";
      const slaRaw = Number(row.querySelector(".step-sla")?.value);
      const slaSec = Number.isFinite(slaRaw) && slaRaw > 0 ? slaRaw : 30;

      return {
        step,
        role,
        action,
        decision,
        slaSec
      };
    })
    .filter((x) => x.action);
}

function statusLabel(status) {
  if (status === "apply") return "Có áp dụng";
  if (status === "not_apply") return "Không áp dụng";
  return "Chưa xác nhận";
}

function shortGroup(group) {
  const cut = group.split(".")[0]?.trim();
  return cut || group;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}
