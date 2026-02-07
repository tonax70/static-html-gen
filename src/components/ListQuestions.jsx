import Disclosure from "./Disclosure";

const QUESTIONS = [
  {
    id: "dang-ky-va-dang-nhap",
    name: "Đăng ký và đăng nhập",
    questions: [
      {
        id: 1,
        question: "Dịch vụ eFAST Mobile Banking là gì?",
        answers: [
          {
            text: "eFAST mobile banking là dịch vụ ngân hàng dành cho Khách hàng tổ chức (KHTC) trên ứng dụng điện thoại di dộng do VietinBank cung cấp, cho phép Khách hàng thực hiện các giao dịch của ngân hàng ở bất kỳ đâu thông qua kết nối mạng.",
            solutions: [],
          },
        ],
      },
      {
        id: 2,
        question:
          "Tại sao tôi nên chọn sử dụng dịch vụ eFAST Mobile Banking của VietinBank",
        answers: [
          {
            text: "Sử dụng dịch vụ mọi lúc mọi nơi 24/7, dễ dàng, nhanh chóng",
            solutions: [],
          },
          {
            text: "Giao dịch đơn giản, không cần thủ tục giấy tờ.",
            solutions: [],
          },
          {
            text: "Giúp người dùng dễ dàng quản lý chi tiêu, tài khoản của doanh nghiệp.",
            solutions: [],
          },
          {
            text: "Tiết kiệm thời gian, tiết kiệm chi phí, có thể hưởng các ưu đãi về phí và lãi so với các giao dịch tại quầy.",
            solutions: [],
          },
        ],
      },
      {
        id: 3,
        question:
          "Tôi có thể đăng ký trực tuyến dịch vụ eFAST Mobile Banking được không?",
        answers: [
          {
            text: "Để thực hiện đăng ký dịch vụ eFAST, Quý khách cần liên hệ với CN/PGD VietinBank gần nhất để được hỗ trợ",
            solutions: [],
          },
        ],
      },
      {
        id: 4,
        question:
          "Tôi có nhiều tài khoản mở tại các điểm giao dịch khác nhau của VietinBank. Tôi sẽ đăng ký dịch vụ eFAST ở đâu, có cần phải đăng ký riêng cho từng tài khoản không?",
        answers: [
          {
            text: "Quý khách chỉ cần đăng ký sử dụng dịch vụ tại bất kỳ điểm giao dịch nào của VietinBank.",
            solutions: [],
          },
        ],
      },
      {
        id: 5,
        question:
          "Làm thế nào để tôi đăng nhập được dịch vụ eFAST Mobile Banking",
        answers: [
          {
            text: "Để đăng nhập dịch vụ, Khách hàng nhập Tên đăng nhập và Mật khẩu mà hệ thống gửi qua Email (đối với tên đăng nhập) và tin nhắn SMS (đối với mật khẩu) trên ứng dụng eFAST Mobile Banking.",
            solutions: [],
          },
          {
            text: "Lưu ý: Quý khách cần thiết lập mật khẩu mới để đảm bảo an toàn bảo mật cho tài khoản Mobile Banking của Quý khách cũng như quá trình giao dịch được thông suốt.",
            solutions: [],
          },
        ],
      },
      {
        id: 6,
        question: "Tài khoản eFAST của tôi bị khóa, tôi phải làm thế nào?",
        answers: [
          {
            text: "Khi đăng nhập sai thông tin đăng nhập quá 05 lần, tài khoản eFAST của Khách hàng sẽ bị khóa để đảm bảo an toàn. Để mở khóa dịch vụ trở lại, khách hàng có thể:",
            solutions: [
              "Mở ứng dụng eFAST Mobile và chọn vào phần quên tên đăng nhập hoặc mật khẩu ở màn hình đăng nhập, làm theo hướng dẫn và dịch vụ của Khách hàng sẽ hoạt động trở lại.",
              "Đến các CN/PGD của VietinBank trên toàn quốc để mở khóa lại dịch vụ.",
            ],
          },
        ],
      },
      {
        id: 7,
        question:
          "Khi tôi quên tên đăng nhập hoặc mật khẩu thì sẽ phải làm gì?",
        answers: [
          {
            text: "Khi quên tên đăng nhập hoặc mật khẩu, Khách hàng có thể:",
            solutions: [
              "Mở ứng dụng eFAST Mobile và chọn vào phần quên tên đăng nhập hoặc mật khẩu ở màn hình đăng nhập, làm theo hướng dẫn và dịch vụ của Khách hàng sẽ hoạt động trở lại.",
              "Đến các CN/PGD của VietinBank trên toàn quốc để mở khóa lại dịch vụ.",
            ],
          },
        ],
      },
      {
        id: 8,
        question:
          "Làm thế nào để tôi có thể đăng nhập dùng vân tay hoặc khuôn mặt?",
        answers: [
          {
            text: "Với các dòng điện thoại có tính năng vân tay/khuôn mặt, Khách hàng có thể đăng nhập dùng vân tay/khuôn mặt bằng 2 cách sau:",
            solutions: [
              "Nhấn vào biểu tượng vân tay/khuôn mặt trên màn hình đăng nhập eFAST, nhập tên đăng nhập và mật khẩu để đăng nhập dịch vụ và hoàn tất phần cài đặt này.",
              "Chọn vào biểu tượng Avatar để vào phần Profile và chọn vào Đăng nhập bằng vân tay/khuôn mặt nhập tên đăng nhập và mật khẩu để hoàn tất phần cài đặt này. Khách hàng sẽ tự động thoát ra để đăng nhập lại bằng vân tay/khuôn mặt.",
            ],
          },
        ],
      },
      {
        id: 9,
        question:
          "Tôi có thể nhớ tên đăng nhập và mật khẩu trên ứng dụng của mình không?",
        answers: [
          {
            text: "Sau khi đăng nhập lần đầu thành công, lần đăng nhập tiếp theo Khách hàng chỉ cần nhập mật khẩu. Trường hợp khách hàng đã cài đặt đăng nhập bằng vân tay/khuôn mặt, Khách hàng sẽ đăng nhập sử dụng vân tay/khuôn mặt mà không cần phải nhớ tên đăng nhập và mật khẩu của mình. Như vậy việc đăng nhập sẽ trở nên đơn giản mà vẫn đảm bảo an toàn, bảo mật cho Khách hàng.",
            solutions: [],
          },
        ],
      },
    ],
  },
  {
    id: "tinh-nang-ung-dung",
    name: "Các tính năng của ứng dụng eFAST Mobile",
    questions: [
      {
        id: 1,
        question:
          "Tôi có thể xem lịch sử giao dịch trong khoảng thời gian bao lâu?",
        answers: [
          {
            text: "Để hỗ trợ Khách hàng tìm kiếm lại lịch sử các giao dịch đã thực hiện trong quá khứ, VietinBank thiết kế chức năng lịch sử giao dịch cho phép Khách hàng vấn tin và tìm kiếm trong thời gian không hữu hạn trong quá khứ. Tuy nhiên do Khách hàng giao dịch trên điện thoại di động, nên khoảng thời gian Khách hàng có thể xem được lịch sử giao dịch là 31 ngày/lần (với tài khoản thanh toán và hữu hạn với tài khoản tiền gửi/tiền vay). Bên cạnh lịch sử giao dịch của Khách hàng giao dịch trên eFAST, Khách hàng có thể tìm kiếm các giao dịch trên các kênh khác như từ thanh toán trực tuyến, tai quầy hoặc các kênh khác.",
            solutions: [],
          },
        ],
      },
      {
        id: 2,
        question:
          "Tôi có thể xem thông tin các sổ tiết kiệm và khoản vay của tôi trên eFAST không?",
        answers: [
          {
            text: "Khách hàng hoàn toàn có thể vấn tin và quản lý các tài khoản mà Khách hàng đang có với VietinBank như tài khoản vay, tài khoản tiết kiệm tại quầy, thẻ tín dụng…. Việc vấn tin các tài khoản này trên eFAST Mobile giúp Khách hàng chủ động quản lý các thông tin của mình tại VietinBank mọi lúc mọi nơi. Không chỉ có thông tin sổ tiết kiệm và khoản vay tại quầy, Khách hàng còn có thể vấn tin từng giao dịch liên quan đến các tài khoản này trong quá khứ.",
            solutions: [],
          },
        ],
      },
      {
        id: 3,
        question: "Tôi có thể lưu danh bạ thụ hưởng khi chuyển khoản không?",
        answers: [
          {
            text: "Danh bạ tài khoản thụ hưởng trên eFAST Mobile được thiết kế giống như danh bạ điện thoại, giúp khách hàng có thể thêm danh bạ mới khi thực hiện giao dịch chuyển khoản lần đầu. Như vậy thay vì phải nhớ đầy đủ thông tin về số tài khoản, tên chủ tài khoản thụ hưởng, ngân hàng hoặc CN ngân hàng thụ hưởng… khách hàng chỉ cần lưu danh bạ 1 lần và các lần sau chỉ cần chọn các tài khoản từ danh bạ đã lưu để thực hiện giao dịch.",
            solutions: [],
          },
          {
            text: "Danh bạ thụ hưởng được áp dụng cho các loại hình chuyển khoản bao gồm:",
            solutions: [
              "Chuyển khoản trong VietinBank",
              "Chuyển liên ngân hàng 247 qua số tài khoản.",
              "Chuyển liên ngân hàng 247 qua số thẻ.",
              "Chuyển liên ngân hàng thường.",
            ],
          },
        ],
      },
      {
        id: 4,
        question:
          "Tôi muốn chuyển tiền cho người thân, đối tác để họ nhận tiền ngay thì có được không?",
        answers: [
          {
            text: "Với chuyển khoản liên ngân hàng, ứng dụng eFAST Mobile cho phép Khách hàng thực hiện các giao dịch chuyển khoản nhanh 247, theo đó, sau khi hoàn tất giao dịch thành công và tiền bị trừ từ tài khoản Khách hàng, người thụ hưởng sẽ nhận được tiền ngay lập tức. Khách hàng có thể sử dụng tính năng chuyển tiền nhanh qua số thẻ hoặc qua số tài khoản đến các ngân hàng theo danh sách trên màn hình để giao dịch. Các giao dịch chuyển khoản nhanh 247 này cho phép Khách hàng thực hiện giao dịch vào buổi tối, hoặc các ngày thứ 7, chủ nhật hoặc ngày nghỉ lễ. Với chuyển khoản trong hệ thống, người thụ hưởng sẽ nhận được tiền ngay khi giao dịch chuyển khoản thành công từ phía người chuyển. Các giao dịch chuyển khoản trong hệ thống này cũng cho phép Khách hàng thực hiện giao dịch vào buổi tối, hoặc các ngày thứ 7, chủ nhật hoặc ngày nghỉ lễ",
            solutions: [],
          },
        ],
      },
      {
        id: 5,
        question:
          "EFAST Mobile cung cấp dịch vụ tài chính gì cho người dùng tạo điện",
        answers: [
          {
            text: "Với phiên bản hiện tại, người dùng tạo điện có thể tạo được các giao dịch Chuyển tiền trong VietinBank và Liên ngân hàng. Trong thời gian tới, VietinBank sẽ tiếp tục cập nhật thêm các chức năng khác.",
            solutions: [],
          },
        ],
      },
      {
        id: 6,
        question:
          "EFAST Mobile cung cấp dịch vụ tài chính gì cho người dùng phê duyệt",
        answers: [
          {
            text: "Với phiên bản hiện tại, người dùng phê duyệt có thể thực hiện phê duyệt/từ chối được các giao dịch Chuyển tiền trong VietinBank và Liên ngân hàng, Lệnh chi, Chuyển tiền theo file, các chức năng thanh toán, Nộp NSNN.",
            solutions: [],
          },
          {
            text: "Trong thời gian tới, VietinBank sẽ tiếp tục cập nhật thêm các chức năng khác.",
            solutions: [],
          },
        ],
      },
    ],
  },
  {
    id: "thong-bao-bien-dong",
    name: "Thông báo biến động số dư trên eFAST Mobile",
    questions: [
      {
        id: 1,
        question: "Dịch vụ thông báo biến động số dư trên eFAST Mobile là gì?",
        answers: [
          {
            text: "Dịch vụ biến động số dư trên eFAST Mobile (gọi tắt là dịch vụ OTT) là dịch vụ gửi thông báo biến động số dư cho Khách hàng qua ứng dụng eFAST Mobile khi có phát sinh giao dịch ghi có/ghi nợ trên tài khoản thanh toán.",
            solutions: [],
          },
        ],
      },
      {
        id: 2,
        question:
          "Vì sao tôi nên sử dụng dịch vụ này thay vì dùng biến động qua SMS?",
        answers: [
          {
            text: "Dịch vụ OTT có nhiều lợi ích hơn so với dịch vụ biến động số dư qua SMS bao gồm:",
            solutions: [
              "Mức phí chưa tới 50% so với mức phí dịch vụ biến động số dư qua SMS tương đương.",
              "Tích hợp sẵn trên eFAST Mobile nên bảo mật thông tin tài khoản hơn do các thông tin giao dịch đều được xử lý và gửi tin trong nội bộ VietinBank.",
              "Không phụ thuộc vào nhà mạng viễn thông, theo đó Khách hàng chỉ cần có điện thoại kết nối internet (như wifi…) kể cả khi ở nước ngoài hoặc khi các nhà mạng viễn thông quá tải.",
              "Khách hàng có thể chủ động chuyển đổi giữa 02 hình thức OTT và tin nhắn SMS.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "phuong-thuc-xac-thuc",
    name: "Phương thức xác thực giao dịch",
    questions: [
      {
        id: 1,
        question: "Các phương thức xác thực tôi có thể sử dụng là gì?",
        answers: [
          {
            text: "Hiện nay, VietinBank đang áp dụng 02 loại phương thức xác thực cho NGƯỜI DÙNG PHÊ DUYỆT khi thực hiện phê duyệt/từ chối giao dịch trên eFAST. Khách hàng có thể sử dụng đồng thời 02 phương thức xác thực nêu trên hoặc 1 trong 2.",
            solutions: [
              "Hard token: Là một máy cầm tay để mang theo và sử dụng khi cần.",
              "Soft token: Là các phần mềm được tích hợp vào máy tính hoặc điện thoại của người sử dụng để cung cấp mã số khi cần thiết.",
            ],
          },
        ],
      },
      {
        id: 2,
        question:
          "Vì sao phương thức Soft và Hard token an toàn hơn các hình thức xác thực khác?",
        answers: [
          {
            text: "Hình thức xác thực Soft và Hard Token an toàn hơn các hình thức xác thực qua SMS OTP, RSA OTP bởi vì:",
            solutions: [
              "Mã OTP trong giải pháp nêu trên có độ bảo mật cao, được sinh từ một hệ thống sinh mã độc lập, theo thuật toán riêng, không thể làm giả, hoặc can thiệp thay đổi nội dung mã và chỉ có hiệu lực trong vòng 60s. Trường hợp người sử dụng cố ý chỉnh sửa hoặc nhập sai mã OTP quá 04 lần, phương thức xác thực sẽ tự động bị khóa trong vòng 01 giờ. Hết thời gian trên, KH cần đăng ký, kích hoạt lại Soft OTP từ đầu để tiếp tục sử dụng dịch vụ. Soft OTP cũng không cho phép cài đặt trên các máy điện thoại bị can thiệp vào phần cứng hoặc firmware (như jailbreak/ root). Thêm vào đó, giải pháp xác thực này cũng cung cấp cơ chế cài đặt thêm mã PIN mỗi lần sử dụng (là mã tĩnh, giống như mã PIN của thẻ ATM) để phòng ngừa các rủi ro do bị mất thông tin tài khoản eFAST.",
              "Khách hàng không cần lo sóng điện thoại hay phải nhớ mang theo các thiết bị xác thực vật lý như thẻ xác thực RSA Token nên rất tiện lợi cho các Khách hàng đi du lịch, công tác nước ngoài không cần sử dụng chế độ roaming mà vẫn thực hiện giao dịch một cách nhanh chóng.",
              "Bên cạnh đó, Soft và Hard token còn là giải pháp xác thực có tính an toàn cao, cho phép xác thực giao dịch loại D theo Quy định của Ngân hàng Nhà nước tại Quyết định số 630/QĐ-NHNN ngày 31/3/2017.",
            ],
          },
        ],
      },
      {
        id: 3,
        question:
          "Những thiết bị smartphone nào tôi có thể sử dụng được Soft OTP?",
        answers: [
          {
            text: "Để sử dụng Soft OTP, điện thoại thông minh của Khách hàng không phải là các dòng điện thoại bị can thiệp vào phần cứng hoặc firmware (như jailbreak/ root). Trường hợp điện thoại của Khách hàng bị jailbreak/ root, Khách hàng bắt buộc phải đổi thiết bị khác.",
            solutions: [],
          },
        ],
      },
    ],
  },
  {
    id: "chinh-sach-bao-mat",
    name: "Các chính sách bảo mật",
    questions: [
      {
        id: 1,
        question:
          "VietinBank bảo mật dịch vụ và đảm bảo an toàn dịch vụ cho khách hàng như thế nào?",
        answers: [
          {
            text: "VietinBank hợp tác với các đối tác về công nghệ bảo mật hàng đâu thế giới để trang bị các lớp bảo mật hoặc các phương thức bảo mật tiên tiến hoặc các thiết bị, hệ thống phần cứng đồng bộ, tiêu chuẩn cao.",
            solutions: [],
          },
          {
            text: "Chúng tôi áp dụng cơ chế bảo mật xác thực 2 yếu tố: tên đăng nhập, mật khẩu kết hợp với mã xác thực trong mỗi giao dịch, giúp giao dịch luôn được đảm bảo an toàn. Thêm vào đó, Khách hàng cũng có thể cài đặt đăng nhập bằng Vân tay/Khuôn mặt để đơn giản hóa việc đăng nhập nhưng vẫn đảm bảo an toàn, bảo mật cho tài khoản của mình.",
            solutions: [],
          },
          {
            text: "Với mật khẩu giao dịch, chúng tôi yêu cầu việc thiết lập mật khẩu an toàn tuân thủ theo thông tư 35 của NHNN ngày 29/12/2016 có hiệu lực từ 01/07/2019.",
            solutions: [],
          },
          {
            text: "Chúng tôi sẽ tự động đăng xuất dịch vụ của Khách hàng khi Khách hàng ngừng thao tác sử dụng dịch vụ sau 10 phút.",
            solutions: [],
          },
          {
            text: "Áp dụng cơ chế phòng chống chương trình đăng nhập tự động/dò tìm mật khẩu: sau 5 lần đăng nhập sai mật khẩu, hệ thống sẽ khóa dịch vụ VietinBank eFAST.",
            solutions: [],
          },
          {
            text: "Chúng tôi luôn thường xuyên cập nhật các chính sách bảo mật mới và trang cấp thêm các công cụ bảo mật tiên tiến giúp các giao dịch của Khách hàng đảm bảo an toàn, bảo mật theo các tiêu chuẩn quốc tế.",
            solutions: [],
          },
        ],
      },
    ],
  },
  {
    id: "quyen-truy-cap",
    name: "Chính sách quyền truy cập",
    questions: [
      {
        id: 1,
        question: "Camera",
        answers: [
          {
            text: "Ứng dụng yêu cầu quyền truy cập vào chức năng camera của thiết bị, có thể tắt, bật máy ảnh hoặc đèn flash. Điều này cần thiết cho các tính năng quét mã QR, chụp ảnh và gửi ảnh cho danh sách liên hệ của bạn trong tính năng Trao đổi thông tin.",
            solutions: [],
          },
        ],
      },
      {
        id: 2,
        question: "Thông tin thiết bị",
        answers: [
          {
            text: "Ứng dụng thu thập các thông tin thiết bị, bao gồm loại thiết bị, hệ điều hành, dòng máy, số nhận dạng thiết bị và nhà sản xuất. Điều này hỗ trợ cho việc cập nhật và quản lý thông tin trên hệ thống Mobile Banking.",
            solutions: [],
          },
        ],
      },
      {
        id: 3,
        question: "Danh bạ điện thoại",
        answers: [
          {
            text: "Ứng dụng thu thập thông tin danh bạ của bạn, yêu cầu được phép đọc và lấy danh sách số điện thoại từ danh bạ. Các thông tin này hỗ trợ cho tính năng nạp tiền điện thoại và liên lạc, chia sẻ danh bạ. Điều này giúp tối ưu hóa trải nghiệm ứng dụng và giúp bạn trao đổi thông tin tốt hơn. Danh bạ của bạn sẽ không bị công khai hoặc tiết lộ cho bất kỳ mục đích nào trừ khi có sự đồng ý của bạn.",
            solutions: [],
          },
        ],
      },
      {
        id: 4,
        question: "Vị trí của thiết bị",
        answers: [
          {
            text: "Ứng dụng sẽ yêu cầu được cấp quyền truy cập vào hệ thống định vị của thiết bị để hỗ trợ Khách hàng tìm kiếm nhanh địa điểm các cây ATM/ Chi nhánh hoặc Phòng giao dịch, các địa điểm đang có khuyến mại, ưu đãi cho Khách hàng VietinBank; hoặc để đảm bảo an toàn cho các giao dịch tài chính có xác thực bằng phương thức Soft OTP.",
            solutions: [],
          },
        ],
      },
      {
        id: 5,
        question: "Gửi thông báo",
        answers: [
          {
            text: "Ứng dụng sẽ yêu cầu quyền được gửi thông báo (tin nhắn biến động số dư, tin ưu đãi của Ngân hàng) tới thiết bị của Quý khách. Quý khách có thể lựa chọn cách các thông báo này xuất hiện trên màn hình tại phần Cài đặt của thiết bị.",
            solutions: [],
          },
        ],
      },
    ],
  },
  {
    id: "bieu-phi",
    name: "Biểu phí dịch vụ",
    questions: [
      {
        id: 1,
        question: "Sử dụng dịch vụ eFAST, tôi phải trả những loại phí gì?",
        answers: [
          {
            text: "Tùy thuộc vào gói dịch vụ hiện tại của Khách hàng, Khách hàng sẽ phải trả các khoản phí theo quy định tại đây",
            solutions: [],
          },
        ],
      },
      {
        id: 2,
        question:
          "Những loại phí nào mà VietinBank đang miễn phí cho khách hàng khi sử dụng?",
        answers: [
          {
            text: "Tùy thuộc chính sách của VietinBank theo từng thời kỳ, chính sách miễn giảm phí xem tại đây",
            solutions: [],
          },
        ],
      },
    ],
  },
  {
    id: "lien-he",
    name: "Liên hệ",
    questions: [
      {
        id: 1,
        question:
          "Tôi cần liên hệ trực tiếp với bộ phận hỗ trợ trong trường hợp nào?",
        answers: [
          {
            text: "Không thực hiện giao dịch nhưng nhận được tin nhắn xác nhận giao dịch hoặc biến động số dư ghi nợ.",
            solutions: [],
          },
          {
            text: "Được yêu cầu cung cấp thông tin tài khoản qua điện thoại/thư điện tử/website tự cho là của VietinBank.",
            solutions: [],
          },
          {
            text: "Nhận được thông báo trúng thưởng từ nguồn tự cho là của VietinBank.",
            solutions: [],
          },
          {
            text: "Các trường hợp có nghi vấn khác.",
            solutions: [],
          },
        ],
      },
      {
        id: 2,
        question: "Khi cần trợ giúp tôi có thể liên lạc bằng cách nào?",
        answers: [
          {
            text: "VietinBank sẽ tiến hành kiểm tra mọi yêu cầu của khách hàng về các giao dịch điện tử có nghi vấn và tiến hành mọi thủ tục cần thiết để ngăn chặn các rủi ro tiềm năng.",
            solutions: [],
          },
          {
            text: "Xin vui lòng liên hệ Trung tâm hỗ trợ khách hàng:",
            solutions: [
              "Điện thoại: 1900-558868 (24h/7)",
              "Email: contact@vietinbank.vn",
            ],
          },
        ],
      },
    ],
  },
];

export default function ListQuestions() {
  return (
    <div style={{ padding: "50px 10px", maxWidth: "800px", margin: "auto" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {QUESTIONS.map((groupQuestion) => (
          <Disclosure
            title={groupQuestion.name}
            isParent={true}
            key={groupQuestion.id}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              {groupQuestion.questions.map((question) => (
                <Disclosure title={question.question} key={question.id}>
                  {question.answers.map((answer, index) => (
                    <div key={index} style={{paddingBottom: '10px'}}>
                      <div>{answer.text}</div>
                      {answer.solutions && answer.solutions.length > 0 && (
                        <ul style={{ marginTop: "8px", paddingLeft: "20px" }}>
                          {answer.solutions.map((solution, sIndex) => (
                            <li key={sIndex} style={{paddingBottom: '6px'}}>{solution}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </Disclosure>
              ))}
            </div>
          </Disclosure>
        ))}
      </div>
    </div>
  );
}
