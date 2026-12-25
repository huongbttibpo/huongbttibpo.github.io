// Toàn bộ nội dung website nằm ở file này. Sửa chữ ở đây, không cần đụng vào giao diện.

export const profile = {
  name: 'Bùi Thị Thanh Hương',
  title: 'Chuyên gia tư vấn hệ thống quy trình, ISO và quản trị nhân sự',
  position: 'Co-Founder, Chủ tịch HĐQT Công ty Cổ phần iBPO',
  tagline: 'Giúp doanh nghiệp vận hành bằng quy trình rõ ràng, đo được và số hóa được.',
  intro:
    '22 năm làm quản trị chất lượng, từng giữ vai trò giám đốc chất lượng, nhân sự, an ninh thông tin và phó tổng giám đốc tại các công ty công nghệ. Hiện tôi cùng iBPO xây dựng hệ thống quy trình cho doanh nghiệp ở nhiều ngành.',
  email: 'huongbtt.ibpo@gmail.com',
  phone: '0904211755',
  phoneLabel: '0904 211 755',
  facebook: 'https://www.facebook.com/iBPO.Dichvuquytrinh',
  company: 'http://ibpo.vn',
};

export const stats = [
  { value: '22', label: 'năm quản trị chất lượng', note: 'ISO 9001, ISO/IEC 27001, CMMI, CSA STAR' },
  { value: '19', label: 'năm quản trị doanh nghiệp', note: 'và chuyển đổi số' },
  { value: '18', label: 'năm quản trị nhân sự', note: 'tuyển dụng, đào tạo, phát triển đội ngũ' },
  { value: '41', label: 'dự án đã tham gia', note: 'thuộc 5 nhóm ngành' },
];

export const services = [
  { icon: 'flow', title: 'Xây dựng hệ thống quy trình', desc: 'Khảo sát và xây dựng tổng thể quy trình từ điều hành, sản xuất, kinh doanh đến vận hành.' },
  { icon: 'shield', title: 'Tư vấn theo chuẩn quốc tế', desc: 'Xây dựng hệ thống đáp ứng yêu cầu ISO 9001, ISO/IEC 27001, CMMI và CSA STAR.' },
  { icon: 'target', title: 'KPI, OKR và cơ chế thu nhập', desc: 'Chuẩn hóa tổ chức, xây dựng chỉ tiêu đánh giá, lương và thu nhập gắn với kết quả công việc.' },
  { icon: 'screen', title: 'Chuyển đổi số quy trình', desc: 'Đưa quy trình lên phần mềm quản trị như MISA AMIS, Base, 1Office, Fastwork.' },
  { icon: 'people', title: 'Nhân sự và đào tạo quản lý', desc: 'Hệ thống quản trị nhân sự, đánh giá năng lực, đào tạo kỹ năng quản lý và cán bộ nguồn.' },
  { icon: 'loop', title: 'Đánh giá, giám sát định kỳ', desc: 'Kiểm tra hiệu lực của quy trình sau khi ban hành để hệ thống tiếp tục được áp dụng.' },
];

export const featured = [
  { tag: 'Phần mềm', org: 'Công ty Cổ phần MISA', title: 'Hệ thống quy trình theo ISO, CMMI và CSA STAR', points: ['Quy trình điều hành, sản xuất, vận hành', 'Đáp ứng ISO 9000, ISO 27000, CMMI, CSA STAR'] },
  { tag: 'Tài chính số', org: 'Viettel Digital', title: 'Khảo sát hệ thống quy trình cho Viettel Money', points: ['Khảo sát, tư vấn tổng thể', 'Xây dựng một số quy trình vận hành'] },
  { tag: 'Giải trí', org: 'Sun Group', title: 'Quy trình quản lý dịch vụ giải trí', points: ['Tổ hợp giải trí cao cấp', 'Xây dựng một số quy trình quản lý dịch vụ'] },
  { tag: 'Y tế', org: 'Ban CNTT, Tập đoàn Medlatec', title: 'Hệ thống quy trình vận hành CNTT toàn tập đoàn', points: ['Quy trình điều hành, kinh doanh, vận hành', 'Đánh giá, giám sát hiệu lực định kỳ'] },
  { tag: 'Thương mại điện tử', org: 'Công ty Cổ phần ICHIBA Việt Nam', title: 'Hệ thống quy trình và quản trị nhân sự ngành CNTT', points: ['Quy trình điều hành, sản xuất, vận hành', 'Hệ thống quản trị nhân sự ngành CNTT'] },
  { tag: 'Y tế', org: 'Trung tâm IVF BV Đông Đô', title: 'Quy trình, cơ chế thu nhập và KPI', points: ['Quy trình vận hành, kinh doanh', 'Cơ chế thu nhập và KPI'] },
];

const full = 'Tổng thể hệ thống quy trình điều hành, kinh doanh, vận hành';
const fullProd = 'Tổng thể hệ thống quy trình điều hành, sản xuất, vận hành';
const audit = 'đánh giá, giám sát hiệu lực định kỳ';

export const industries = [
  {
    id: 'cong-nghe', name: 'Phần mềm, công nghệ thông tin',
    highlight: 'MISA, Tinh Vân, Viettel Digital, Kyanon, NAL',
    items: [
      { org: 'Công ty Cổ phần Tinh Vân', field: 'Phần mềm', scope: `${fullProd}, đáp ứng ISO 9000, ISO 27000, CMMI` },
      { org: 'Nhật Cường Software', field: 'Phần mềm', scope: 'Hệ thống quy trình điều hành, sản xuất, vận hành, đáp ứng ISO 9000, ISO 27000, CMMI' },
      { org: 'Công ty Cổ phần MISA', field: 'Phần mềm', scope: `${fullProd}, đáp ứng ISO 9000, ISO 27000, CMMI, CSA STAR` },
      { org: 'Viettel Digital', field: 'Phần mềm Viettel Money', scope: 'Khảo sát, tư vấn tổng thể hệ thống quy trình; xây dựng một số quy trình vận hành' },
      { org: 'Công ty Cổ phần ITS', field: 'Phần mềm, giao thông thông minh', scope: 'Tổng thể hệ thống quy trình điều hành, vận hành' },
      { org: 'Công ty TNHH Kyanon', field: 'Phần mềm, gia công phần mềm', scope: `${fullProd}, đáp ứng ISO 9000, ISO 27000` },
      { org: 'Công ty Cổ phần NAL', field: 'Phần mềm, gia công phần mềm', scope: `${fullProd}, đáp ứng ISO 9000, ISO 27000` },
      { org: 'Công ty Cổ phần Trí Nghĩa', field: 'Phần mềm, gia công phần mềm', scope: `${fullProd}, đáp ứng ISO 9000, ISO 27000` },
      { org: 'Trung tâm phần mềm, Tổng Công ty Công nghệ - Viễn thông toàn cầu', field: 'Phần mềm, gia công phần mềm', scope: `${fullProd}, đáp ứng ISO 9000, ISO 27000` },
      { org: 'Công ty Cổ phần ICHIBA Việt Nam', field: 'Phần mềm, thương mại điện tử, logistics', scope: `${fullProd}; hệ thống quản trị nhân sự ngành CNTT` },
      { org: 'Công ty OMT', field: 'Phần mềm giáo dục', scope: 'Hệ thống đánh giá năng lực nhân viên IT' },
      { org: 'Công ty Cổ phần Jprotech', field: 'Quản trị, khai thác cơ sở dữ liệu lớn', scope: 'Tổng thể quy trình kiểm soát an ninh thông tin, đáp ứng ISO 27000' },
      { org: 'Công ty Autotech Service', field: 'Tự động hóa, robot trong sản xuất', scope: `${fullProd}, đáp ứng ISO 9000` },
      { org: 'Ban CNTT, Tập đoàn Medlatec', field: 'Vận hành CNTT toàn tập đoàn', scope: `${full}; ${audit}` },
      { org: 'Công ty HoaLac Tech', field: 'Hệ thống CNTT tích hợp', scope: full },
      { org: 'Công ty TNHH Ánh Dương', field: 'Hệ thống CNTT tích hợp', scope: full },
    ],
  },
  {
    id: 'thuong-mai', name: 'Thương mại và dịch vụ',
    highlight: 'Sun Group, Capital House, Omkar Yoga, Tân Thái Sơn (NewSun)',
    items: [
      { org: 'Công ty TNHH Thành Đạt', field: 'Máy bơm nước công nghiệp', scope: 'Chuẩn hóa tổ chức, thu nhập, lương, KPI' },
      { org: 'Sun Group', field: 'Tổ hợp giải trí cao cấp', scope: 'Một số quy trình quản lý dịch vụ giải trí' },
      { org: 'Công ty FRA', field: 'Xây dựng, lắp đặt tủ điện', scope: `${full}; ${audit}` },
      { org: 'Công ty Authonly Luxury', field: 'Ký gửi, spa hàng hiệu', scope: `${full}; ${audit}` },
      { org: 'Công ty Tân Thái Sơn (NewSun)', field: 'Điện máy', scope: `${full}; ${audit}` },
      { org: 'Công ty Omkar Yoga', field: 'Thời trang, phụ kiện Yoga', scope: `${full}; ${audit}` },
      { org: 'Công ty Cổ phần Renai', field: 'Điều hòa, thông gió, môi trường', scope: `${full}; ${audit}` },
      { org: 'Trạm quan trắc và phân tích môi trường lao động', field: 'Quan trắc môi trường lao động', scope: 'Tư vấn xây dựng OKR, KPI, chuyển đổi số trên Base Goal' },
      { org: 'Công ty STD', field: 'Mỹ phẩm cao cấp', scope: 'Quy trình, cơ chế quản lý đại lý, cộng tác viên' },
      { org: 'Công ty AVINA', field: 'Dịch vụ logistics', scope: full },
      { org: 'Thành Vinh', field: 'Thiết bị, dịch vụ khu công nghiệp', scope: full },
      { org: 'Capital House', field: 'Đầu tư bất động sản', scope: 'Quy trình đầu tư xây dựng bất động sản' },
    ],
  },
  {
    id: 'san-xuat', name: 'Sản xuất',
    highlight: 'HEM, Autotech Machinery, POSHACO, cơ khí chính xác Hải Vân',
    items: [
      { org: 'Công ty sản xuất thương mại XNK Chất lượng', field: 'Tuýp nhôm, chai nhôm', scope: 'Tổng thể hệ thống quy trình điều hành, sản xuất, kinh doanh, vận hành' },
      { org: 'Công ty Cổ phần HEM', field: 'Động cơ điện', scope: 'Hỗ trợ chuyển đổi số lên phần mềm MISA AMIS, Base' },
      { org: 'Công ty Autotech Machinery', field: 'Tự động hóa thông minh', scope: 'Tổng thể hệ thống quy trình điều hành, sản xuất, kinh doanh, vận hành' },
      { org: 'Công ty Cổ phần POSHACO', field: 'Tôn mát xây dựng', scope: 'Quy trình kinh doanh, vận hành' },
      { org: 'Công ty Sâm VN', field: 'Nuôi trồng, chế biến sâm', scope: 'Quy trình kinh doanh, sản xuất' },
      { org: 'Công ty TNHH cơ khí chính xác Hải Vân', field: 'Cơ khí chính xác', scope: 'Hệ thống quản lý chất lượng theo ISO 9001:2015, triển khai 5S' },
    ],
  },
  {
    id: 'y-duoc', name: 'Y dược, thực phẩm chức năng',
    highlight: 'Mediplus, Dược Đông Đô, Trung tâm IVF BV Đông Đô, Obiphar',
    items: [
      { org: 'Công ty Cổ phần Dược Đông Đô', field: 'Thuốc, thực phẩm chức năng', scope: 'Hệ thống quy trình kinh doanh' },
      { org: 'Trung tâm IVF BV Đông Đô', field: 'Hỗ trợ sinh sản', scope: 'Hệ thống quy trình vận hành, kinh doanh; cơ chế thu nhập, KPI' },
      { org: 'Công ty Obiphar', field: 'Thực phẩm chức năng', scope: 'Hệ thống quy trình vận hành, kinh doanh; cơ chế thu nhập, KPI' },
      { org: 'Mediplus', field: 'Tổ hợp y tế cao cấp', scope: 'Quy trình đón tiếp, quản lý bệnh nhân' },
      { org: 'Phòng khám VIP12', field: 'Khám, điều trị chất lượng cao', scope: 'Quy định KPI và thu nhập' },
    ],
  },
  {
    id: 'xay-dung', name: 'Xây dựng',
    highlight: 'Vũ Phát, Sun Việt',
    items: [
      { org: 'Công ty Cổ phần đầu tư và xây dựng Vũ Phát', field: 'Tòa nhà thấp tầng', scope: 'Tổng thể hệ thống quy trình điều hành, sản xuất, kinh doanh, vận hành' },
      { org: 'Công ty Sun Việt', field: 'Cầu đường', scope: 'Giám sát hiệu lực quy trình; chuyển đổi số lên phần mềm MISA AMIS' },
    ],
  },
];

export const trainings = [
  { title: 'Chuẩn hóa quy trình', items: ['Kinh nghiệm triển khai quy trình', 'Giải phóng lãnh đạo bằng chuẩn hóa quy trình'] },
  { title: 'Quản lý và nhân sự', items: ['Kỹ năng quản lý', 'Kỹ năng mềm', 'Đào tạo cán bộ nguồn'] },
  { title: 'Nghề quản lý chất lượng', items: ['Nghề QA và đặc điểm nghề'] },
];

export const videos = [
  { title: 'Kinh nghiệm triển khai quy trình', kind: 'Webinar', url: 'https://www.youtube.com/watch?v=iPv6TEQkMpM&t=2893s' },
  { title: 'Giải phóng lãnh đạo bằng chuẩn hóa quy trình', kind: 'Webinar', url: 'https://www.youtube.com/watch?v=m-KQbCKmPXg' },
  { title: 'Nghề QA và đặc điểm nghề', kind: 'Video', url: 'https://www.youtube.com/watch?v=JkO9fleXZZk&list=PL843XXZ7A8EQ44Uyw8pbOLniacXVCWbsM&index=1' },
];

export const articles = [
  { source: 'Báo Phụ nữ Việt Nam', title: 'Chuyên gia “gỡ khó” cho các doanh nghiệp vừa và nhỏ', url: 'https://phunuvietnam.vn/chuyen-gia-go-kho-cho-cac-doanh-nghiep-vua-va-nho-20200716094604417.htm' },
  { source: 'Kyanon Digital', title: 'Kyanon Digital đạt chứng chỉ ISO 9001:2015', url: 'https://kyanon.digital/kyanon-digital-dat-chung-chi-iso-9001-2015-tu-quacert/' },
  { source: 'Kyanon Digital', title: 'Kyanon Digital nhận chứng chỉ ISO 27001', url: 'https://kyanon.digital/kyanon-digital-nhan-chung-chi-iso-270012013/' },
  { source: 'MISA', title: 'MISA đón nhận chứng chỉ ISO 27000', url: 'https://sme.misa.vn/27221/misa-don-nhan-chung-chi-iso-27000/' },
  { source: 'Báo Hànộimới', title: 'Tinh Vân đón nhận chứng chỉ ISO/IEC 27001', url: 'https://hanoimoi.vn/tinh-van-don-nhan-chung-chi-iso-iec-27001-2005-252293.html' },
];

export const roles = [
  { title: 'Co-Founder, Chủ tịch HĐQT', org: 'Công ty Cổ phần iBPO', note: 'Hiện tại' },
  { title: 'Các vị trí lãnh đạo tại doanh nghiệp công nghệ', org: 'Tinh Vân, MISA (2011 – 2016), ELCOM, Nhật Cường Software', note: 'Trước đây' },
];

export const positions = ['Phó Tổng Giám đốc', 'Giám đốc Quản lý chất lượng', 'Giám đốc Nhân sự', 'Giám đốc An ninh thông tin', 'Trưởng ban ISO'];

export const education = [
  'Tốt nghiệp Khoa Công nghệ thông tin, Đại học Bách khoa Hà Nội, năm 2002',
  'Các khóa đào tạo tại Úc, Nhật Bản, Thái Lan về CMMI, ISO, lãnh đạo, quản trị dự án và quản trị nhân sự cao cấp',
];

export const tools = ['ISO 9001', 'ISO/IEC 27001', 'CMMI', 'CSA STAR', '5S', 'KPI', 'OKR', 'MISA AMIS', 'Base', '1Office', 'Fastwork'];
