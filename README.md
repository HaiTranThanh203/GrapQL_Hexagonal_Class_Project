# GraphQL_Hexagonal_Class_Project :Class Management System 

 Một hệ thống Backend quản lý lớp học và tuyển sinh, được xây dựng dựa trên kiến trúc Hexagonal kết hợp với GraphQL.

Tính năng chính (Key Features)

Quản lý Lớp học: Tạo lớp, gán giáo viên, xem danh sách lớp kèm thông tin chi tiết (Giáo viên + Học sinh).

Quy trình Tuyển sinh: Đăng ký nhập học (Enroll), Rút hồ sơ (Withdraw).

Vòng đời Học sinh: Quản lý trạng thái học sinh (Active, On Hold, Dropout, Onhold) 

 *** KHÁI NIỆM (What)

- GRAPHQL là một ngôn ngữ truy vấn (Query Language) dùng cho API and a server-side runtime 

 Các thành phần cốt lỗi :

  Schema (Sơ đồ) và type : miêu tả các dữ liệu bạn cần từ api

  Query : Lệnh để lấy dữ liệu (Get)

  Mutation : Lệnh để thay đổi dữ liệu (POST /PUT /DELETE )

  Resolver : Hàm logic để đi lấy dữ liệu thực tế (từ DB , từ api khác ,..)

-Cấu trúc resolver gồm có 4 tham số  (parent ,args, context , info ):

 + parent (hoặc source ):Kết quả trả về từ resolver của field cha. GraphQL thực thi theo dạng top-down . Hiểu đơn giản  query User { posts { title } }, resolver User chạy trước, trả về object user, sau đó resolver posts nhận object user đó vào biến parent để đi tìm bài viết của user đó.
Nếu resolver đang xử lý một trường ở cấp độ đầu tiên (root query/mutation), parent sẽ là undefined hoặc null.

 + args (tham số đầu vào ): Các tham số client truyền lên (ví dụ: id, filter, limit)  được định dạng trong trường .

 + context:  Đây là object dùng chung cho toàn bộ request. Dùng để chia sẻ dữ liệu giữa các resolver
Nó đi qua mọi resolver mà không đổi.
Chứa gì? Thông tin User đang đăng nhập (Auth Token đã giải mã), kết nối Database, và đặc biệt là DataLoaders (để caching).
 Chứa thông tin về cấu trúc query hiện tại (AST)

 + info : chứa thông tin về truy vấn hiện tại 


*** LỢI ÍCH (wHY )

- Sử dụng graphql giúp chống over-fetching : chỉ trả về những dữ liệu ta yêu cầu # khác rest api có thể trả hết một cục json mà ví dụ ta chỉ cần lấy 2 trường dữ liệu.

- CHống under fetching ( gọi nhiều api để lấy thông tin ): example để lấy thông tin user và bài viết của user , REST cần phải gọ 2 3 api , còn vs graphql có thể gộp vào 1 request duy nhất.

- Strongly Typed : Việc tạo schema như 1 bản hợp đồng giúp back end và front end có thể hiểu được kiểu dữ liệu của nhau. KHi front end request, front end có thể yêu cầu backend trả thông tin gi

 *** HOW

- Nó đóng vai trò là một lớp API GATEWAY 
-- Để dùng graphql ta dùng thư viện apollo 
+ Apollo GraphQl Server
+ Apollo CLient 
Lưu ý :
Điểm khác biệt cùa graphQl so vs rest thay vi code trong service như rest  dung populate trong mongoose , chúng ta dùng "Chia để trị"(Graph Resolution)bằng cách định nghĩa schema , khai báo thẳng object sau đó Resolvers sẽ xử lí tất cả 

