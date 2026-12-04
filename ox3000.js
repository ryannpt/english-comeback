/* Oxford 3000 (A1–B2) · danh sách do Ryan cung cấp · từ|loại từ|cấp|chủ đề|nghĩa */
const OX_TOPICS=["Cách thức & Mức độ", "Công việc & Kinh doanh", "Cơ thể & Sức khỏe", "Cảm xúc & Tính cách", "Du lịch & Giao thông", "Gia đình & Con người", "Giải trí, Nghệ thuật & Thể thao", "Hành động thông dụng", "Học tập & Giáo dục", "Khoa học & Công nghệ", "Khái niệm thông dụng", "Mua sắm & Tiền bạc", "Mô tả & Tính chất", "Nhà cửa & Đồ dùng", "Quần áo & Thời trang", "Thiên nhiên & Động vật", "Thời gian & Số đếm", "Từ chức năng & Giao tiếp", "Xã hội & Pháp luật", "Ăn uống & Nấu nướng"];
const OX=`a, an|article|A1|17|một, một chiếc
about|prep., adv.|A1|17|về / khoảng
above|prep., adv.|A1|17|ở trên
across|prep., adv.|A1|17|băng qua
action|n.|A1|10|hành động
activity|n.|A1|10|hoạt động
actress|n.|A1|10|nữ diễn viên
add|v.|A1|7|thêm vào
address|n.|A1|10|địa chỉ
adult|n.|A1|5|người lớn
advice|n.|A1|10|lời khuyên
afraid|adj.|A1|3|sợ hãi
after|prep.|A1|17|sau khi
afternoon|n.|A1|16|buổi chiều
again|adv.|A1|0|lại, một lần nữa
age|n.|A1|16|tuổi tác
ago|adv.|A1|16|trước đây
agree|v.|A1|7|đồng ý
air|n.|A1|15|không khí
airport|n.|A1|4|sân bay
all|det., pron.|A1|17|tất cả
also|adv.|A1|0|cũng vậy
always|adv.|A1|16|luôn luôn
amazing|adj.|A1|3|kinh ngạc
and|conj.|A1|17|và
angry|adj.|A1|3|tức giận
animal|n.|A1|15|động vật
July|n.|A1|16|tháng 7
June|n.|A1|16|tháng 6
just|adv.|A1|0|chỉ / vừa mới
keep|v.|A1|7|giữ
key|n., adj.|A1|13|chìa khóa / mấu chốt
kilometre|n.|A1|10|ki lô mét
kind (type)|n.|A1|10|loại, hạng
kitchen|n.|A1|19|nhà bếp
know|v.|A1|7|biết
land|n.|A1|10|đất, đất liền
language|n.|A1|8|ngôn ngữ
large|adj.|A1|12|rộng lớn
last (final)|adj.|A1|12|cuối cùng, gần đây nhất
late|adj., adv.|A1|16|muộn, trễ
later|adv.|A1|16|sau đó
laugh|v., n.|A1|7|cười
learn|v.|A1|8|học tập
leave|v.|A1|7|rời đi / bỏ lại
left|adj., adv., n.|A1|12|bên trái
leg|n.|A1|2|cái chân
lesson|n.|A1|8|bài học
let|v.|A1|7|để cho, cho phép
letter|n.|A1|10|bức thư / chữ cái
library|n.|A1|8|thư viện
lie|v.|A1|7|nằm / nói dối
another|det., pron.|A1|17|khác / một cái nữa
answer|n., v.|A1|8|trả lời
any|det., pron.|A1|17|bất kỳ
anyone|pron.|A1|17|bất kỳ ai
anything|pron.|A1|17|bất cứ điều gì
apartment|n.|A1|13|căn hộ
apple|n.|A1|19|quả táo
April|n.|A1|16|tháng 4
area|n.|A1|10|khu vực
arm|n.|A1|2|cánh tay
around|prep., adv.|A1|17|xung quanh
arrive|v.|A1|7|đến nơi
art|n.|A1|6|nghệ thuật
article|n.|A1|8|bài báo
artist|n.|A1|6|họa sĩ, nghệ sĩ
as|prep.|A1|17|như là
ask|v.|A1|7|hỏi / yêu cầu
at|prep.|A1|17|tại
August|n.|A1|16|tháng 8
aunt|n.|A1|5|dì, cô, bác gái
autumn|n.|A1|15|mùa thu
away|adv.|A1|0|xa, đi xa
baby|n.|A1|5|em bé
back|n., adv.|A1|10|phía sau / lưng
bad|adj.|A1|3|tồi tệ
bag|n.|A1|13|cái túi
ball|n.|A1|10|quả bóng
banana|n.|A1|19|quả chuối
band|n.|A1|6|ban nhạc
bank (money)|n.|A1|11|ngân hàng
bath|n.|A1|13|bồn tắm
bathroom|n.|A1|13|phòng tắm
be|v., auxiliary v.|A1|7|thì, là, ở
beach|n.|A1|15|bãi biển
life|n.|A1|10|cuộc sống
light (from the sun/a lamp)|n.|A1|9|ánh sáng
like (find sb/sth pleasant)|v.|A1|3|thích
like (similar)|prep.|A1|17|giống như
line|n.|A1|10|đường thẳng / dòng
lion|n.|A1|15|con sư tử
list|n., v.|A1|10|danh sách
listen|v.|A1|7|lắng nghe
little|adj., det., pron.|A1|12|nhỏ, ít
live|v.|A1|7|sống
local|adj.|A1|4|địa phương
long|adj., adv.|A1|12|dài
look|v.|A1|7|nhìn xem
lose|v.|A1|7|đánh mất / thua
machine|n.|A1|9|máy móc
magazine|n.|A1|10|tạp chí
main|adj.|A1|12|chính, chủ yếu
make|v.|A1|7|làm, chế tạo
man|n.|A1|5|người đàn ông
many|det., pron.|A1|17|nhiều
map|n.|A1|4|bản đồ
March|n.|A1|16|tháng 3
market|n.|A1|11|chợ
married|adj.|A1|5|đã kết hôn
match (contest/ correspond)|n., v.|A1|6|trận đấu / phù hợp
May|n.|A1|16|tháng 5
maybe|adv.|A1|0|có lẽ
me|pron.|A1|17|tôi (tân ngữ)
meal|n.|A1|19|bữa ăn
mean|v.|A1|7|có nghĩa là
meaning|n.|A1|10|ý nghĩa
meat|n.|A1|19|thịt
beautiful|adj.|A1|12|đẹp
because|conj.|A1|17|bởi vì
become|v.|A1|7|trở nên, trở thành
bed|n.|A1|13|cái giường
bedroom|n.|A1|13|phòng ngủ
beer|n.|A1|19|bia
before|prep.|A1|17|trước khi
begin|v.|A1|7|bắt đầu
beginning|n.|A1|10|phần đầu
behind|prep., adv.|A1|17|phía sau
believe|v.|A1|7|tin tưởng
below|adv., prep.|A1|0|phía dưới
best|adj.|A1|12|tốt nhất
better|adj.|A1|12|tốt hơn
between|prep.|A1|17|ở giữa
bicycle|n.|A1|4|xe đạp
big|adj.|A1|12|to lớn
bike|n.|A1|4|xe máy/xe đạp
bill|n.|A1|11|hóa đơn
bird|n.|A1|15|con chim
birthday|n.|A1|16|sinh nhật
black|adj., n.|A1|12|màu đen
blog|n.|A1|9|trang nhật ký điện tử
blonde|adj.|A1|12|vàng hoe
blue|adj., n.|A1|12|màu xanh dương
boat|n.|A1|4|con thuyền
body|n.|A1|2|cơ thể
boot|n.|A1|14|giày ủng
bored|adj.|A1|3|chán nản
boring|adj.|A1|3|tẻ nhạt
born|v.|A1|7|sinh ra
both|det., pron.|A1|17|cả hai
bottle|n.|A1|19|cái chai
meet|v.|A1|7|gặp gỡ
meeting|n.|A1|1|cuộc họp
member|n.|A1|5|thành viên
menu|n.|A1|19|thực đơn
message|n.|A1|10|tin nhắn
metre|n.|A1|10|mét
midnight|n.|A1|16|nửa đêm
mile|n.|A1|10|dặm
milk|n.|A1|19|sữa
million|number|A1|16|triệu
minute|n.|A1|16|phút
miss|v.|A1|7|bỏ lỡ / nhớ
mistake|n.|A1|10|lỗi lầm
model|n.|A1|10|người mẫu / hình mẫu
modern|adj.|A1|12|hiện đại
moment|n.|A1|16|khoảnh khắc
Monday|n.|A1|16|thứ Hai
money|n.|A1|11|tiền bạc
month|n.|A1|16|tháng
more|det., pron., adv.|A1|17|nhiều hơn
morning|n.|A1|16|buổi sáng
most|det., pron., adv.|A1|17|nhất / phần lớn
mother|n.|A1|5|mẹ
mountain|n.|A1|15|ngọn núi
mouse|n.|A1|15|con chuột
mouth|n.|A1|2|cái miệng
move|v.|A1|7|di chuyển
movie|n.|A1|6|phim bộ/phim truyện
much|det., pron., adv.|A1|17|nhiều
mum|n.|A1|5|mẹ
museum|n.|A1|6|bảo tàng
music|n.|A1|6|âm nhạc
box|n.|A1|13|cái hộp
boy|n.|A1|5|cậu bé
boyfriend|n.|A1|5|bạn trai
bread|n.|A1|19|bánh mì
break|v., n.|A1|7|bẻ gãy / giờ nghỉ
breakfast|n.|A1|19|bữa sáng
brown|adj., n.|A1|12|màu nâu
build|v.|A1|7|xây dựng
building|n.|A1|13|tòa nhà
bus|n.|A1|4|xe buýt
business|n.|A1|1|kinh doanh
busy|adj.|A1|12|bận rộn
but|conj.|A1|17|nhưng
butter|n.|A1|19|bơ
buy|v.|A1|11|mua
by|prep.|A1|17|bởi, bằng
bye|exclam.|A1|17|tạm biệt
cafe|n.|A1|19|quán cà phê
cake|n.|A1|19|bánh ngọt
call|v., n.|A1|7|gọi điện / cuộc gọi
camera|n.|A1|10|máy ảnh
can|modal v.|A1|17|có thể
cannot|modal v.|A1|17|không thể
capital|n., adj.|A1|4|thủ đô / vốn
car|n.|A1|4|ô tô
card|n.|A1|10|thẻ, danh thiếp
career|n.|A1|1|sự nghiệp
carrot|n.|A1|19|củ cà rốt
carry|v.|A1|7|mang, vác
cat|n.|A1|15|con mèo
CD|n.|A1|6|đĩa CD
cent|n.|A1|11|xu
centre|n.|A1|10|trung tâm
century|n.|A1|16|thế kỷ
must|modal v.|A1|17|phải (bắt buộc)
my|det.|A1|17|của tôi
name|n., v.|A1|10|tên
natural|adj.|A1|15|tự nhiên
near|prep., adj., adv.|A1|17|gần
need|v.|A1|7|cần thiết
negative|adj.|A1|12|tiêu cực / phủ định
neighbour|n.|A1|5|hàng xóm
never|adv.|A1|16|không bao giờ
new|adj.|A1|12|mới
news|n.|A1|10|tin tức
newspaper|n.|A1|10|báo giấy
next|adj., adv.|A1|12|tiếp theo
next|prep.|A1|17|bên cạnh
nice|adj.|A1|3|đẹp / tử tế
night|n.|A1|16|ban đêm
nine|number|A1|16|số chín
nineteen|number|A1|16|số mười chín
ninety|number|A1|16|số chín mươi
no|exclam., det.|A1|17|không
no|pron.|A1|17|không một ai
nobody|pron.|A1|17|không ai
north|n., adj., adv.|A1|10|phía bắc
nose|n.|A1|2|cái mũi
not|adv.|A1|0|không
note|n.|A1|10|ghi chú
nothing|pron.|A1|17|không có gì
November|n.|A1|16|tháng 11
now|adv.|A1|0|bây giờ
number|n.|A1|10|số
nurse|n., v.|A1|2|tá
o'clock|adv.|A1|16|giờ đúng
chair|n.|A1|13|cái ghế
change|v., n.|A1|7|thay đổi
chart|n.|A1|10|biểu đồ
cheap|adj.|A1|11|rẻ
check|v.|A1|7|kiểm tra
cheese|n.|A1|19|phô mai
chicken|n.|A1|19|con gà / thịt gà
child|n.|A1|5|đứa trẻ
chocolate|n.|A1|19|sô-cô-la
choose|v.|A1|7|lựa chọn
cinema|n.|A1|6|rạp chiếu phim
city|n.|A1|4|thành phố
class|n.|A1|8|lớp học
classroom|n.|A1|8|phòng học
clean|adj., v.|A1|13|sạch sẽ
climb|v.|A1|7|leo trèo
clock|n.|A1|13|đồng hồ
close|v.|A1|7|đóng / gần
clothes|n.|A1|14|quần áo
club|n.|A1|6|câu lạc bộ
coat|n.|A1|14|áo khoác
coffee|n.|A1|19|cà phê
cold|adj., n.|A1|12|lạnh
college|n.|A1|8|trường cao đẳng/ đại học
colour|n.|A1|10|màu sắc
come|v.|A1|7|đến
common|adj.|A1|12|phổ biến / chung
company|n.|A1|1|công ty
compare|v.|A1|7|so sánh
computer|n.|A1|9|máy tính
conversation|n.|A1|10|cuộc hội thoại
cook|v.|A1|19|nấu ăn
cooking|n.|A1|19|việc nấu ăn
cool|adj.|A1|12|mát mẻ / ngầu
object|n.|A1|10|vật thể / đối tượng
October|n.|A1|16|tháng 10
of|prep.|A1|17|của
off|adv., prep.|A1|0|tắt, rời khỏi
office|n.|A1|1|văn phòng
often|adv.|A1|16|thường xuyên
oh|exclam.|A1|17|ồ
OK|exclam., adj., adv.|A1|17|ổn, đồng ý
old|adj.|A1|12|già, cũ
on|prep., adv.|A1|17|trên, ở trên
once|adv.|A1|16|một lần
one|number, det., pron.|A1|16|số một
onion|n.|A1|19|củ hành tây
online|adj., adv.|A1|9|trực tuyến
only|adj., adv.|A1|12|chỉ có
open|adj., v.|A1|12|mở
opinion|n.|A1|10|ý kiến, quan điểm
opposite|adj., n., prep., adv.|A1|12|đối diện, ngược lại
or|conj.|A1|17|hoặc
orange|n., adj.|A1|19|quả cam / màu cam
other|adj., pron.|A1|12|khác
our|det.|A1|17|của chúng tôi
out|adv., prep.|A1|0|ra ngoài
outside|adv.|A1|0|phía ngoài
over|prep., adv.|A1|17|quá / vượt qua
own|adj., pron.|A1|12|sở hữu / riêng
paint|v., n.|A1|6|sơn, vẽ
painting|n.|A1|6|bức họa
pair|n.|A1|10|một đôi, cặp
paper|n.|A1|10|giấy
correct|adj., v.|A1|12|chính xác
cost|n., v.|A1|11|chi phí / giá
could|modal v.|A1|17|có thể
country|n.|A1|4|quốc gia / vùng quê
course|n.|A1|8|khóa học
cousin|n.|A1|5|anh em họ
cow|n.|A1|15|con bò
cream|n.|A1|19|kem
create|v.|A1|7|tạo ra
culture|n.|A1|18|văn hóa
cup|n.|A1|19|cái cốc
customer|n.|A1|11|khách hàng
cut|v.|A1|7|cắt
dad|n.|A1|5|bố, cha
dance|n., v.|A1|6|nhảy múa
dancer|n.|A1|6|vũ công
dancing|n.|A1|6|sự nhảy múa
dangerous|adj.|A1|12|nguy hiểm
dark|adj.|A1|12|tối tăm
date|n.|A1|16|ngày / hẹn hò
daughter|n.|A1|5|con gái
day|n.|A1|16|ngày
dear|adj.|A1|12|thân mến
December|n.|A1|16|tháng 12
decide|v.|A1|7|quyết định
delicious|adj.|A1|19|ngon miệng
describe|v.|A1|7|miêu tả
description|n.|A1|10|sự miêu tả
design|n., v.|A1|10|thiết kế
desk|n.|A1|13|bàn học/làm việc
detail|n.|A1|10|chi tiết
dialogue|n.|A1|8|đoạn hội thoại
dictionary|n.|A1|8|từ điển
die|v.|A1|7|chết
paragraph|n.|A1|8|đoạn văn
parent|n.|A1|5|cha mẹ
park|n., v.|A1|10|công viên / đỗ xe
part|n.|A1|10|phần, bộ phận
partner|n.|A1|5|đối tác / bạn đời
party|n.|A1|6|bữa tiệc / đảng phái
passport|n.|A1|4|hộ chiếu
past|adj., n., prep.|A1|16|quá khứ
pay|v.|A1|11|thanh toán
place|n.|A1|10|nơi chốn, địa điểm
plan|n., v.|A1|10|kế hoạch
plane|n.|A1|4|máy bay
plant|n.|A1|15|thực vật / nhà máy
play|v., n.|A1|6|chơi / vở kịch
player|n.|A1|6|người chơi
please|exclam.|A1|17|làm ơn / xin vui lòng
point|n.|A1|10|điểm / chỉ tay
police|n.|A1|18|cảnh sát
policeman|n.|A1|18|nam cảnh sát
pool|n.|A1|10|bể bơi
poor|adj.|A1|11|nghèo khổ
popular|adj.|A1|12|phổ biến, được yêu thích
positive|adj.|A1|12|tích cực
possible|adj.|A1|12|có khả năng, khả thi
post|n., v.|A1|10|bài đăng / bưu điện
potato|n.|A1|19|khoai tây
pound|n.|A1|11|bảng Anh / pao
practice|n.|A1|10|sự luyện tập
practise|v.|A1|7|luyện tập
prefer|v.|A1|7|thích hơn
diet|n.|A1|2|chế độ ăn kiêng
difference|n.|A1|10|sự khác biệt
different|adj.|A1|12|khác biệt
difficult|adj.|A1|12|khó khăn
dinner|n.|A1|19|bữa tối
dirty|adj.|A1|13|bẩn thỉu
discuss|v.|A1|7|thảo luận
dish|n.|A1|19|món ăn / đĩa
doctor|n.|A1|2|bác sĩ
dog|n.|A1|15|con chó
dollar|n.|A1|11|đô la
door|n.|A1|13|cánh cửa
down|adv., prep.|A1|0|xuống
downstairs|adv.|A1|13|tầng dưới
draw|v.|A1|7|vẽ
dress|n., v.|A1|14|váy / mặc quần áo
drink|n., v.|A1|19|uống / đồ uống
drive|v.|A1|4|lái xe
driver|n.|A1|4|tài xế
during|prep.|A1|17|trong suốt
DVD|n.|A1|6|đĩa DVD
each|det., pron., adv.|A1|17|mỗi
early|adj., adv.|A1|16|sớm
east|n., adj., adv.|A1|10|phía đông
easy|adj.|A1|12|dễ dàng
eat|v.|A1|7|ăn
egg|n.|A1|19|quả trứng
eight|number|A1|16|số tám
eighteen|number|A1|16|số mười tám
eighty|number|A1|16|số tám mươi
elephant|n.|A1|15|con voi
eleven|number|A1|16|số mười một
else|adv.|A1|0|khác
prepare|v.|A1|7|chuẩn bị
present|adj., n.|A1|16|hiện tại / món quà
pretty|adj., adv.|A1|12|khá / xinh xắn
price|n.|A1|11|giá cả
probably|adv.|A1|0|có lẽ, có thể
problem|n.|A1|10|vấn đề
product|n.|A1|10|sản phẩm
programme|n.|A1|9|chương trình
project|n.|A1|1|dự án
purple|adj., n.|A1|12|màu tím
put|v.|A1|7|đặt, để
quarter|n.|A1|16|một phần tư
question|n.|A1|8|câu hỏi
quick|adj.|A1|12|nhanh chóng
quickly|adv.|A1|0|một cách nhanh chóng
quiet|adj.|A1|12|yên tĩnh
quite|adv.|A1|0|khá
radio|n.|A1|6|đài phát thanh
rain|n., v.|A1|15|mưa
read|v.|A1|7|đọc
reader|n.|A1|8|người đọc
reading|n.|A1|8|việc đọc
ready|adj.|A1|12|sẵn sàng
real|adj.|A1|12|thật, có thực
really|adv.|A1|0|thực sự, rất
reason|n.|A1|10|lý do
red|adj., n.|A1|12|màu đỏ
relax|v.|A1|3|thư giãn
remember|v.|A1|7|ghi nhớ
repeat|v.|A1|7|lặp lại
report|n.|A1|10|báo cáo
restaurant|n.|A1|19|nhà hàng
Saturday|n.|A1|16|thứ Bảy
email|n., v.|A1|9|thư điện tử
end|n., v.|A1|10|kết thúc
enjoy|v.|A1|3|thưởng thức / thích
enough|det., pron., adv.|A1|17|đủ
euro|n.|A1|11|đồng Euro
even|adv.|A1|0|thậm chí
evening|n.|A1|16|buổi tối
event|n.|A1|10|sự kiện
ever|adv.|A1|0|đã từng
every|det.|A1|17|mọi, mỗi
everybody|pron.|A1|17|mọi người
everyone|pron.|A1|17|mọi người
everything|pron.|A1|17|mọi thứ
exam|n.|A1|8|kỳ thi
example|n.|A1|10|ví dụ
excited|adj.|A1|3|hào hứng
exciting|adj.|A1|3|thú vị
exercise|n., v.|A1|2|bài tập / thể dục
expensive|adj.|A1|11|đắt đỏ
explain|v.|A1|7|giải thích
extra|adj.|A1|12|thêm, bổ sung
eye|n.|A1|2|con mắt
face|n.|A1|2|khuôn mặt
fact|n.|A1|10|sự thật
fall|v.|A1|7|rơi, ngã / mùa thu
false|adj.|A1|12|sai
family|n., adj.|A1|5|gia đình
famous|adj.|A1|12|nổi tiếng
fantastic|adj.|A1|12|tuyệt diệu
far|adv.|A1|0|xa
farmer|n.|A1|15|nông dân
fast|adj., adv.|A1|12|nhanh
fat|adj.|A1|2|béo, mỡ
father|n.|A1|5|cha, bố
favourite|adj., n.|A1|12|yêu thích
say|v.|A1|7|nói
school|n.|A1|8|trường học
science|n.|A1|9|khoa học
scientist|n.|A1|9|nhà khoa học
sea|n.|A1|15|biển
second (next after the first)|det.|A1|16|thứ hai
second (unit of time)|n.|A1|16|giây (thời gian)
section|n.|A1|10|phần, mục
see|v.|A1|7|nhìn thấy
sell|v.|A1|11|bán
send|v.|A1|7|gửi đi
sentence|n.|A1|8|câu
September|n.|A1|16|tháng 9
seven|number|A1|16|số bảy
seventeen|number|A1|16|số mười bảy
seventy|number|A1|16|số bảy mươi
share|v.|A1|7|chia sẻ
she|pron.|A1|17|cô ấy
sheep|n.|A1|15|con cừu
shirt|n.|A1|14|áo sơ mi
shoe|n.|A1|14|chiếc giày
shop|n., v.|A1|11|cửa hàng
shopping|n.|A1|11|việc mua sắm
short|adj.|A1|12|ngắn, thấp
should|modal v.|A1|17|nên
show|v., n.|A1|6|chỉ ra / chương trình
shower|n.|A1|13|vòi hoa sen / mưa rào
similar|adj.|A1|12|tương tự
sing|v.|A1|6|ca hát
singer|n.|A1|6|ca sĩ
sister|n.|A1|5|chị em gái
sit|v.|A1|7|ngồi
February|n.|A1|16|tháng 2
feel|v.|A1|3|cảm thấy
feeling|n.|A1|3|cảm xúc
festival|n.|A1|6|lễ hội
few|det., adj., pron.|A1|17|một vài
fifteen|number|A1|16|số mười lăm
fifth|number|A1|16|thứ năm
fifty|number|A1|16|số năm mươi
fill|v.|A1|7|lấp đầy
film|n.|A1|6|phim điện ảnh
final|adj.|A1|12|cuối cùng
find|v.|A1|7|tìm thấy
fine|adj.|A1|12|tốt / ổn
finish|v.|A1|7|hoàn thành
fire|n.|A1|15|lửa / hỏa hoạn
first|det., number, adv.|A1|17|đầu tiên
five|number|A1|16|số năm
flat|n.|A1|13|căn hộ / bằng phẳng
flight|n.|A1|4|chuyến bay
floor|n.|A1|13|tầng / sàn nhà
fly|v.|A1|4|bay / con ruồi
follow|v.|A1|7|đi theo / theo dõi
food|n.|A1|19|thức ăn
football|n.|A1|6|bóng đá
for|prep.|A1|17|vì, cho, đối với
forget|v.|A1|7|quên
form|n., v.|A1|10|hình thức / mẫu đơn
forty|number|A1|16|số bốn mươi
four|number|A1|16|số bốn
fourteen|number|A1|16|số mười bốn
fourth|number|A1|16|thứ tư
free|adj.|A1|12|tự do / miễn phí
Friday|n.|A1|16|thứ Sáu
situation|n.|A1|10|tình huống
six|number|A1|16|số sáu
sixteen|number|A1|16|số mười sáu
sixty|number|A1|16|số sáu mươi
skill|n.|A1|10|kỹ năng
skirt|n.|A1|14|chân váy
sleep|v.|A1|2|ngủ
slow|adj.|A1|12|chậm chạp
small|adj.|A1|12|nhỏ bé
snake|n.|A1|15|con rắn
snow|n., v.|A1|15|tuyết / tuyết rơi
so|adv., conj.|A1|0|vì vậy, thế nên
some|det., pron.|A1|17|một vài
somebody|pron.|A1|17|ai đó
someone|pron.|A1|17|ai đó
sometimes|adv.|A1|16|thỉnh thoảng
son|n.|A1|5|con trai
song|n.|A1|6|bài hát
statement|n.|A1|10|tuyên bố / lời phát biểu
station|n.|A1|4|nhà ga, trạm
stay|v.|A1|7|ở lại
still|adv.|A1|0|vẫn, vẫn còn
stop|v., n.|A1|7|dừng lại
story|n.|A1|6|câu chuyện
street|n.|A1|4|con đường, tuyến phố
strong|adj.|A1|12|mạnh mẽ
student|n.|A1|8|học sinh, sinh viên
study|n., v.|A1|8|học tập / nghiên cứu
style|n.|A1|10|phong cách
subject|n.|A1|8|môn học / chủ đề
friend|n.|A1|5|người bạn
friendly|adj.|A1|5|thân thiện
from|prep.|A1|17|từ
front|n., adj.|A1|10|phía trước
fruit|n.|A1|19|trái cây
full|adj.|A1|12|đầy
fun|n.|A1|6|niềm vui / vui vẻ
funny|adj.|A1|6|buồn cười
future|n.|A1|16|tương lai
game|n.|A1|6|trò chơi
garden|n.|A1|13|khu vườn
geography|n.|A1|10|địa lý
get|v.|A1|7|nhận được / có được
girl|n.|A1|5|cô gái
girlfriend|n.|A1|5|bạn gái
give|v.|A1|7|cho, tặng
glass|n.|A1|19|thủy tinh / cái cốc
go|v.|A1|7|đi
good|adj.|A1|12|tốt
goodbye|exclam., n.|A1|17|tạm biệt
grandfather|n.|A1|5|ông nội/ngoại
grandmother|n.|A1|5|bà nội/ngoại
grandparent|n.|A1|5|ông bà
great|adj.|A1|12|tuyệt vời
green|adj., n.|A1|12|màu xanh lá
grey|adj., n.|A1|12|màu xám
group|n.|A1|10|nhóm
grow|v.|A1|7|lớn lên / trồng
guitar|n.|A1|6|đàn ghi-ta
gym|n.|A1|6|phòng tập thể hình
hair|n.|A1|2|tóc
half|n., det., pron.|A1|16|một nửa
hand|n.|A1|2|bàn tay
success|n.|A1|10|sự thành công
sugar|n.|A1|19|đường
summer|n.|A1|15|mùa hè
sun|n.|A1|15|mặt trời
Sunday|n.|A1|16|chủ Nhật
supermarket|n.|A1|19|siêu thị
sure|adj.|A1|12|chắc chắn
sweater|n.|A1|14|áo len
swim|v.|A1|6|bơi lội
swimming|n.|A1|6|việc bơi lội
T-shirt|n.|A1|14|áo thun cổ tròn
table|n.|A1|13|cái bàn
take|v.|A1|7|cầm, lấy, tốn thời gian
talk|v.|A1|7|nói chuyện
tall|adj.|A1|12|cao
taxi|n.|A1|4|xe tắc-xi
tea|n.|A1|19|trà
teach|v.|A1|8|giảng dạy
team|n.|A1|6|đội, nhóm
teenager|n.|A1|5|thanh thiếu niên
telephone|n., v.|A1|9|điện thoại
television|n.|A1|6|ti vi
tell|v.|A1|7|kể, bảo, nói
ten|number|A1|16|số mười
tennis|n.|A1|6|môn quần vượt
terrible|adj.|A1|3|kinh khủng
test|n., v.|A1|8|bài kiểm tra
text|n.|A1|10|văn bản / tin nhắn
than|conj.|A1|17|hơn (so sánh)
thank|v.|A1|7|cảm ơn
thanks|exclam., n.|A1|17|lời cảm ơn
that|det., pron., conj.|A1|17|người kia, vật kia
happen|v.|A1|7|xảy ra
happy|adj.|A1|3|hạnh phúc
hard|adj., adv.|A1|12|khó / chăm chỉ
hat|n.|A1|14|cái mũ
hate|v.|A1|3|ghét
have|v.|A1|7|có
have|modal v.|A1|17|phải làm gì
he|pron.|A1|17|anh ấy
head|n.|A1|2|cái đầu
health|n.|A1|2|sức khỏe
healthy|adj.|A1|2|khỏe mạnh
hear|v.|A1|7|nghe thấy
hello|exclam., n.|A1|17|xin chào
help|v.|A1|7|, n. giúp đỡ
her|pron., det.|A1|17|cô ấy (tân ngữ/ sở hữu)
here|adv.|A1|0|ở đây
hey|exclam.|A1|17|này, ê
hi|exclam.|A1|17|xin chào
high|adj.|A1|12|cao
him|pron.|A1|17|anh ấy (tân ngữ)
his|det.|A1|17|của anh ấy
hobby|n.|A1|6|sở thích
holiday|n.|A1|4|ngày lễ / kỳ nghỉ
home|n., adv.|A1|13|nhà
homework|n.|A1|8|bài tập về nhà
hope|v.|A1|3|hy vọng
horse|n.|A1|15|con ngựa
hospital|n.|A1|2|bệnh viện
hot|adj.|A1|12|nóng
hotel|n.|A1|4|khách sạn
hour|n.|A1|16|giờ, tiếng
house|n.|A1|13|ngôi nhà
how|adv.|A1|0|như thế nào
the|article|A1|17|mạo từ xác định
the|n.|A1|10|nhà hát
their|det.|A1|17|của họ
them|pron.|A1|17|họ, chúng (tân ngữ)
then|adv.|A1|0|sau đó, lúc đó
there|adv.|A1|0|ở đó
they|pron.|A1|17|họ, chúng
thing|n.|A1|10|vật, thứ, điều
think|v.|A1|7|suy nghĩ
third|number|A1|16|thứ ba
thirsty|adj.|A1|2|khát nước
thirteen|number|A1|16|số mười ba
thirty|number|A1|16|số ba mươi
this|det., pron.|A1|17|người này, vật này
thousand|number|A1|16|nghìn, ngàn
three|number|A1|16|số ba
through|prep., adv.|A1|17|xuyên qua, thông qua
Thursday|n.|A1|16|thứ Năm
ticket|n.|A1|4|vé
time|n.|A1|10|thời gian / lần
tired|adj.|A1|2|mệt mỏi
title|n.|A1|8|tiêu đề / danh hiệu
to|prep., infinitive marker|A1|17|đến / để
today|adv., n.|A1|16|hôm nay
together|adv.|A1|0|cùng nhau
toilet|n.|A1|13|nhà vệ sinh
tomato|n.|A1|19|quả cà chua
tomorrow|adv., n.|A1|16|ngày mai
tonight|adv., n.|A1|16|đêm nay
too|adv.|A1|0|cũng vậy / quá
tooth|n.|A1|2|chiếc răng
however|adv.|A1|0|tuy nhiên
hundred|number|A1|16|trăm
hungry|adj.|A1|2|đói bụng
husband|n.|A1|5|người chồng
I|pron.|A1|17|tôi (chủ ngữ)
ice|n.|A1|19|đá (lạnh)
ice|n.|A1|19|kem
idea|n.|A1|10|ý tưởng
if|conj.|A1|17|nếu
imagine|v.|A1|7|tưởng tượng
important|adj.|A1|12|quan trọng
improve|v.|A1|7|cải thiện
in|prep., adv.|A1|17|trong, ở trong
include|v.|A1|7|bao gồm
information|n.|A1|10|thông tin
interest|n., v.|A1|10|sự quan tâm / sở thích
interested|adj.|A1|12|có hứng thú
interesting|adj.|A1|12|thú vị
internet|n.|A1|9|mạng internet
interview|n., v.|A1|1|phỏng vấn
into|prep.|A1|17|vào trong
introduce|v.|A1|7|giới thiệu
island|n.|A1|15|hòn đảo
it|pron.|A1|17|nó
its|det.|A1|17|của nó
jacket|n.|A1|14|áo khoác ngắn
January|n.|A1|16|tháng 1
jeans|n.|A1|14|quần bò
job|n.|A1|1|công việc
join|v.|A1|7|tham gia
journey|n.|A1|4|hành trình
juice|n.|A1|19|nước ép
topic|n.|A1|8|chủ đề
tourist|n.|A1|4|khách du lịch
town|n.|A1|4|thị trấn
traffic|n.|A1|4|giao thông
train|n.|A1|4|tàu hỏa / huấn luyện
travel|v., n.|A1|4|du lịch
tree|n.|A1|15|cái cây
trip|n.|A1|4|chuyến đi
trousers|n.|A1|14|quần dài
true|adj.|A1|12|đúng, sự thật
try|v.|A1|7|cố gắng / thử
Tuesday|n.|A1|16|thứ Ba
turn|v., n.|A1|7|rẽ, quay / lượt
TV|n.|A1|6|ti vi
twelve|number|A1|16|số mười hai
twenty|number|A1|16|số hai mươi
twice|adv.|A1|16|hai lần
two|number|A1|16|số hai
type|n.|A1|10|loại / gõ máy
umbrella|n.|A1|13|cái ô, cây dù
uncle|n.|A1|5|chú, bác, cậu
under|prep., adv.|A1|17|phía dưới
understand|v.|A1|7|hiểu
university|n.|A1|8|trường đại học
until|conj., prep.|A1|17|cho đến khi
up|adv., prep.|A1|0|lên, phía trên
upstairs|adv.|A1|13|tầng trên
who|pron.|A1|17|ai
why|adv.|A1|0|tại sao
wife|n.|A1|5|người vợ
will|modal v.|A1|17|sẽ
win|v.|A1|6|chiến thắng
window|n.|A1|13|cửa sổ
wine|n.|A1|19|rượu vang
winter|n.|A1|15|mùa đông
with|prep.|A1|17|với, cùng với
wonderful|adj.|A1|12|tuyệt vời
word|n.|A1|10|từ ngữ
work|v., n.|A1|7|làm việc / công việc
worker|n.|A1|1|công nhân
world|n.|A1|10|thế giới
would|modal v.|A1|17|sẽ (quá khứ của will)
write|v.|A1|8|viết
writer|n.|A1|8|nhà văn
writing|n.|A1|8|việc viết / bài viết
wrong|adj.|A1|12|sai lầm
yeah|exclam.|A1|17|vâng, ừ
year|n.|A1|16|năm
yellow|adj., n.|A1|12|màu vàng
yes|exclam.|A1|17|vâng, đúng
yesterday|adv., n.|A1|16|hôm qua
you|pron.|A1|17|bạn, các bạn
young|adj.|A1|12|trẻ tuổi
your|det.|A1|17|của bạn
yourself|pron.|A1|17|chính bạn
ability|n.|A2|10|khả năng, năng lực
able|adj.|A2|12|có thể, có tài
abroad|adv.|A2|4|ở nước ngoài
accept|v.|A2|7|chấp nhận, đón nhận
accident|n.|A2|10|tai nạn, rủi ro
according|prep.|A2|17|theo như, dựa vào
curly|adj.|A2|12|xoăn (tóc)
cycle|n., v.|A2|10|chu kỳ, xe đạp, đi xe đạp
daily|adj.|A2|16|hàng ngày
danger|n.|A2|10|mối nguy hiểm
dark|n.|A2|10|bóng tối
data|n.|A2|9|dữ liệu, thông tin số liệu
achieve|v.|A2|7|đạt được, giành được
act|v.|A2|7|hành động, diễn xuất
active|adj.|A2|12|năng động, chủ động
actually|adv.|A2|0|thực ra, quả thực
adult|adj.|A2|5|trưởng thành, người lớn
advantage|n.|A2|10|lợi thế, ưu điểm
adventure|n.|A2|10|cuộc phiêu lưu
advertise|v.|A2|7|quảng cáo
advertisement|n.|A2|10|bài quảng cáo, tờ rơi
advertising|n.|A2|10|ngành quảng cáo, sự quảng cáo
affect|v.|A2|7|ảnh hưởng, tác động đến
after|conj., adv.|A2|17|sau khi, sau đó
against|prep.|A2|17|chống lại, phản đối
ah|exclam.|A2|17|à, ô kìa
airline|n.|A2|4|hãng hàng không
alive|adj.|A2|12|còn sống, sống động
all right|adj., adv., exclam.|A2|12|ổn, được rồi
all right|adj., adv., exclam.|A2|12|ổn, được rồi
allow|v.|A2|7|cho phép, chấp nhận
almost|adv.|A2|0|hầu như, gần như
alone|adj., adv.|A2|12|một mình, cô độc
along|prep., adv.|A2|17|dọc theo, đi cùng
already|adv.|A2|16|đã... rồi
alternative|n.|A2|10|sự thay thế, phương án khác
although|conj.|A2|17|mặc dù, dẫu cho
among|prep.|A2|17|giữa những, trong số
dead|adj.|A2|12|đã chết
deal|v.|A2|11|đối phó, giải quyết, giao dịch
dear|exclam.|A2|17|trời đất ơi!
death|n.|A2|10|cái chết, sự tử vong
decision|n.|A2|10|quyết định
deep|adj.|A2|12|sâu, sâu sắc
definitely|adv.|A2|0|chắc chắn, rạch ròi
degree|n.|A2|8|bằng cấp, học vị, mức độ
dentist|n.|A2|2|nha sĩ
department|n.|A2|10|bộ phận, phòng ban, khoa
depend|v.|A2|7|phụ thuộc vào, tùy thuộc
desert|n.|A2|15|sa mạc
designer|n.|A2|10|nhà thiết kế
destroy|v.|A2|7|phá hủy, tiêu diệt
detective|n.|A2|10|thám tử, trinh sát
develop|v.|A2|7|phát triển, mở rộng
device|n.|A2|9|thiết bị, công cụ
diary|n.|A2|10|nhật ký
differently|adv.|A2|0|một cách khác biệt
digital|adj.|A2|9|kỹ thuật số
direct|adj.|A2|12|trực tiếp, thẳng thắn
direction|n.|A2|4|hướng đi, sự hướng dẫn
director|n.|A2|1|giám đốc, đạo diễn
disagree|v.|A2|7|không đồng ý, bất đồng
disappear|v.|A2|7|biến mất
disaster|n.|A2|10|thảm họa, tai ương
discover|v.|A2|7|phát hiện, khám phá
discovery|n.|A2|10|sự khám phá, phát hiện
discussion|n.|A2|10|cuộc thảo luận
amount|n.|A2|10|số lượng, khoản tiền
ancient|adj.|A2|12|cổ xưa, cổ đại
ankle|n.|A2|2|mắt cá chân
any|adv.|A2|0|chút nào, một tí nào
any|adv.|A2|0|nữa, không còn nữa
anybody|pron.|A2|17|bất kỳ ai
anyway|adv.|A2|0|dù sao đi nữa, thế nào cũng được
anywhere|adv., pron.|A2|0|bất kỳ nơi đâu
app|n.|A2|9|ứng dụng điện thoại/máy tính
appear|v.|A2|7|xuất hiện, có vẻ như
appearance|n.|A2|10|diện mạo, sự xuất hiện
apply|v.|A2|1|áp dụng, nộp đơn ứng tuyển
architect|n.|A2|10|kiến trúc sư
architecture|n.|A2|10|kiến trúc, công trình kiến trúc
argue|v.|A2|7|tranh luận, cãi cọ
argument|n.|A2|10|sự tranh luận, lý lẽ
army|n.|A2|18|quân đội
arrange|v.|A2|7|sắp xếp, thu xếp
arrangement|n.|A2|10|sự sắp xếp, thỏa thuận
as|adv., conj.|A2|0|như là, khi mà, bởi vì
asleep|adj.|A2|12|đang ngủ, thiếp đi
assistant|n., adj.|A2|1|trợ lý, người phụ giúp
athlete|n.|A2|6|vận động viên
attack|n., v.|A2|18|tấn công, cuộc tấn công
attend|v.|A2|7|tham dự, có mặt
attention|n., exclam.|A2|10|sự chú ý, chú ý!
disease|n.|A2|2|căn bệnh, dịch bệnh
distance|n.|A2|10|khoảng cách
divorced|adj.|A2|5|đã ly hôn
document|n.|A2|10|tài liệu, văn kiện
double|adj., det., pron., v.|A2|16|gấp đôi, đôi
download|v., n.|A2|9|tải xuống, bản tải xuống
downstairs|adj.|A2|13|thuộc tầng dưới
drama|n.|A2|6|kịch, vở kịch, kịch tính
drawing|n.|A2|10|bản vẽ, bức vẽ
dream|n., v.|A2|10|giấc mơ, mơ mộng
drive|n.|A2|4|chuyến đi bằng xe, sự thúc đẩy
driving|n.|A2|4|việc lái xe
drop|v.|A2|7|làm rơi, sụt giảm, bỏ qua
drug|n.|A2|2|thuốc, ma túy, dược phẩm
dry|adj., v.|A2|12|khô ráo, làm khô
earn|v.|A2|11|kiếm (tiền), giành được
earth|n.|A2|15|trái đất, mặt đất
easily|adv.|A2|0|một cách dễ dàng
education|n.|A2|8|nền giáo dục
effect|n.|A2|10|tác dụng, hiệu quả
either|det., pron., adv.|A2|17|hoặc cái này hoặc cái kia
electric|adj.|A2|9|thuộc về điện, chạy bằng điện
electrical|adj.|A2|9|thuộc ngành điện, liên quan đến điện
electricity|n.|A2|9|điện, điện năng
electronic|adj.|A2|9|thuộc về điện tử
employ|v.|A2|1|thuê làm, tuyển dụng
attractive|adj.|A2|12|thu hút, hấp dẫn, lôi cuốn
audience|n.|A2|6|khán giả, thính giả
author|n.|A2|6|tác giả
available|adj.|A2|12|có sẵn, sẵn sàng để dùng
average|adj., n.|A2|12|trung bình, mức trung bình
avoid|v.|A2|7|tránh né, ngăn ngừa
award|n.|A2|10|giải thưởng, phần thưởng
awful|adj.|A2|3|tồi tệ, khủng khiếp
back|adj.|A2|12|phía sau, đằng sau
background|n.|A2|10|lý lịch, nền tảng, hình nền
badly|adv.|A2|0|một cách tồi tệ, rất nhiều
bar|n.|A2|10|thanh, thỏi, quầy bar
baseball|n.|A2|6|môn bóng chày
based|adj.|A2|12|dựa trên, căn cứ vào
basketball|n.|A2|6|môn bóng rổ
bean|n.|A2|19|hạt đậu
bear (animal)|n.|A2|15|con gấu
beat|v.|A2|6|đánh bại, đánh đập, nhịp đập
beef|n.|A2|19|thịt bò
before|conj., adv.|A2|17|trước khi, trước đây
behave|v.|A2|7|cư xử, đối xử
behaviour|n.|A2|10|hành vi, cách ứng xử
belong|v.|A2|7|thuộc về, thuộc thành viên của
belt|n.|A2|14|thắt lưng, dây đai
benefit|n.|A2|10|lợi ích, phúc lợi
best|adv., n.|A2|0|tốt nhất, một cách tốt nhất
employee|n.|A2|1|người lao động, nhân viên
employer|n.|A2|1|người sử dụng lao động, chủ
empty|adj.|A2|12|trống rỗng, trống không
ending|n.|A2|10|phần kết, sự kết thúc
energy|n.|A2|9|năng lượng, sinh lực
engine|n.|A2|9|động cơ
engineer|n.|A2|1|kỹ sư
enormous|adj.|A2|12|khổng lồ, to lớn
enter|v.|A2|7|đi vào, nhập dữ liệu
environment|n.|A2|15|môi trường
equipment|n.|A2|9|trang thiết bị
error|n.|A2|10|sai sót, lỗi kỹ thuật
especially|adv.|A2|0|đặc biệt là, nhất là
essay|n.|A2|8|bài tiểu luận, văn nghị luận
everyday|adj.|A2|12|thường ngày, thông thường
everywhere|adv.|A2|0|khắp mọi nơi
evidence|n.|A2|10|bằng chứng, chứng cứ
exact|adj.|A2|12|chính xác, xác đáng
exactly|adv.|A2|0|một cách chính xác, hoàn toàn đúng
excellent|adj.|A2|12|xuất sắc, tuyệt vời
except|prep.|A2|17|ngoại trừ, trừ ra
exist|v.|A2|7|tồn tại, sống sót
expect|v.|A2|7|kỳ vọng, mong đợi
experience|n.|A2|10|kinh nghiệm, trải nghiệm
experiment|n.|A2|9|cuộc thí nghiệm
expert|n., adj.|A2|10|chuyên gia, mang tính chuyên môn
better|adv.|A2|0|tốt hơn, một cách tốt hơn
between|adv.|A2|0|giữa, giữa hai vật ở
billion|number|A2|16|tỷ (1,000,000,000)
bin|n.|A2|13|thùng rác
biology|n.|A2|9|sinh học
birth|n.|A2|10|sự sinh đẻ, sự ra đời
biscuit|n.|A2|19|bánh quy
bit|n.|A2|10|một chút, một mảnh nhỏ
blank|adj., n.|A2|12|để trống, chỗ trống
blood|n.|A2|2|máu
blow|v.|A2|7|thổi, quét qua
board|n.|A2|10|bảng, ban quản trị, tấm ván
boil|v.|A2|19|đun sôi, luộc chín
bone|n.|A2|2|xương
book|v.|A2|7|đặt lịch, đặt chỗ trước
borrow|v.|A2|11|vay, mượn
boss|n.|A2|1|sếp, ông chủ
bottom|n., adj.|A2|10|phần dưới cùng, đáy
bowl|n.|A2|19|cái bát, tô
brain|n.|A2|2|bộ não, trí tuệ
bridge|n.|A2|4|cây cầu
bright|adj.|A2|12|tươi sáng, thông minh
brilliant|adj.|A2|3|rực rỡ, xuất sắc, thông minh
broken|adj.|A2|12|bị gãy, bị hỏng, tan vỡ
brush|v., n.|A2|13|bàn chải, chải tóc/răng
burn|v.|A2|7|đốt cháy, bị bỏng
businessman|n.|A2|10|doanh nhân
button|n.|A2|13|nút bấm, khuy áo
explanation|n.|A2|10|sự giải thích
express|v.|A2|7|bày tỏ, biểu lộ, hỏa tốc
expression|n.|A2|10|sự bày tỏ, biểu cảm khuôn mặt
extreme|adj.|A2|12|vô cùng, cực đoan, khắc nghiệt
extremely|adv.|A2|0|vô cùng, cực kỳ
factor|n.|A2|10|yếu tố, nhân tố
factory|n.|A2|1|nhà máy, xưởng chế tạo
fail|v.|A2|7|thất bại, hỏng thi, không làm được gì
fair|adj.|A2|12|công bằng, hội chợ, khá tốt
fall|n.|A2|10|cú ngã, sự sụt giảm, mùa thu (Mỹ)
fan|n.|A2|10|người hâm mộ, cái quạt
farm|v.|A2|15|canh tác, làm ruộng
farming|n.|A2|15|công việc đồng áng, nghề nông
fashion|n.|A2|14|thời trang, mốt
fat|n.|A2|2|chất béo, mỡ
fear|n.|A2|3|nỗi sợ hãi
feature|n.|A2|10|đặc điểm, tính năng, nét mặt
feed|v.|A2|7|cho ăn, nuôi dưỡng
female|adj., n.|A2|5|thuộc phái nữ, giống cái
fiction|n.|A2|6|viễn tưởng, tiểu thuyết hư cấu
field|n.|A2|15|cánh đồng, lĩnh vực chuyên môn
fight|v., n.|A2|7|chiến đấu, cuộc ẩu đả
figure|n.|A2|10|con số, nhân vật, hình dáng
film|v.|A2|6|quay phim
camp|n., v.|A2|4|trại, cắm trại
camping|n.|A2|4|hoạt động cắm trại
can|n.|A2|10|cái lon, hộp thiếc
care|n., v.|A2|10|sự chăm sóc, quan tâm
careful|adj.|A2|3|cẩn thận, chu đáo
carefully|adv.|A2|0|một cách cẩn thận
carpet|n.|A2|13|tấm thảm
cartoon|n.|A2|6|phim hoạt hình, tranh biếm họa
case|n.|A2|10|trường hợp, vụ việc, vali
cash|n.|A2|11|tiền mặt
castle|n.|A2|10|lâu đài
catch|v.|A2|7|bắt lấy, đuổi kịp, nhiễm bệnh
cause|n., v.|A2|10|nguyên nhân, gây ra
celebrate|v.|A2|6|ăn mừng, kỷ niệm
celebrity|n.|A2|6|người nổi tiếng
certain|adj.|A2|12|chắc chắn, nào đó
certainly|adv.|A2|0|chắc chắn, dĩ nhiên
chance|n.|A2|10|cơ hội, sự tình cờ
character|n.|A2|6|nhân vật, tính cách
charity|n.|A2|18|từ thiện, hội từ thiện
chat|v., n.|A2|7|tán gẫu, trò chuyện
check|n.|A2|10|sự kiểm tra, hóa đơn (Mỹ)
chef|n.|A2|19|đầu bếp trưởng
chemistry|n.|A2|9|hóa học
chip|n.|A2|10|khoai tây chiên, mảnh nứt, chíp điện tử
choice|n.|A2|10|sự lựa chọn
church|n.|A2|10|nhà thờ
cigarette|n.|A2|10|điếu thuốc lá
final|n.|A2|10|trận chung kết, cuộc thi cuối kỳ
finally|adv.|A2|0|cuối cùng thì, kết luận lại
finger|n.|A2|2|ngón tay
finish|n.|A2|10|phần kết thúc, vạch đích
first|n.|A2|16|người/vật đầu tiên
firstly|adv.|A2|0|trước tiên, đầu tiên là
fish|v.|A2|15|câu cá, đánh cá
fishing|n.|A2|10|hoạt động câu cá
fit|v., adj.|A2|7|vừa vặn, khỏe mạnh, phù hợp
fix|v.|A2|7|sửa chữa, cố định
flat|adj.|A2|13|bằng phẳng, xẹp (lốp)
flu|n.|A2|2|bệnh cúm
fly|n.|A2|4|con ruồi
flying|n., adj.|A2|4|sự bay, đang bay
focus|v., n.|A2|7|tập trung, tiêu điểm
following|adj.|A2|12|tiếp theo, sau đây
foreign|adj.|A2|4|thuộc nước ngoài, lạ lẫm
forest|n.|A2|15|khu rừng
fork|n.|A2|19|cái nĩa, dĩa, ngã ba đường
formal|adj.|A2|12|trang trọng, chính thức, nghi thức
fortunately|adv.|A2|0|may mắn thay
forward|adv.|A2|0|về phía trước, tiến bộ
free|adv.|A2|0|một cách tự do, miễn phí
fresh|adj.|A2|19|tươi mới, mát mẻ, trong lành
fridge|n.|A2|13|tủ lạnh
frog|n.|A2|15|con ếch
circle|n., v.|A2|10|hình tròn, khoanh tròn
classical|adj.|A2|12|cổ điển
clear|adj.|A2|12|rõ ràng, trong sạch
clearly|adv.|A2|0|một cách rõ ràng
clever|adj.|A2|3|thông minh, khéo léo
climate|n.|A2|15|khí hậu
closed|adj.|A2|12|đã đóng cửa
close|adj.|A2|12|gần gũi, thân thiết
clothing|n.|A2|14|quần áo, trang phục
cloud|n.|A2|15|đám mây
coach|n.|A2|4|huấn luyện viên, xe khách đường dài
coast|n.|A2|15|bờ biển
code|n.|A2|9|mã, mật mã, bộ quy tắc
colleague|n.|A2|1|đồng nghiệp
collect|v.|A2|7|thu thập, sưu tầm, đón ai đó
column|n.|A2|10|cột (báo, nhà), mục
comedy|n.|A2|6|phim hài, kịch hài
comfortable|adj.|A2|12|thoải mái, dễ chịu
comment|n.|A2|10|lời bình luận, nhận xét
communicate|v.|A2|7|giao tiếp, truyền đạt
community|n.|A2|18|cộng đồng
compete|v.|A2|6|cạnh tranh, thi đấu
competition|n.|A2|6|cuộc thi, sự cạnh tranh
complain|v.|A2|7|phàn nàn, khiếu nại
completely|adv.|A2|0|hoàn toàn, trọn vẹn
condition|n.|A2|10|điều kiện, tình trạng
conference|n.|A2|10|hội nghị, hội thảo
connect|v.|A2|9|kết nối, liên kết
fun|adj.|A2|6|vui vẻ, thú vị
furniture|n.|A2|13|đồ nội thất, đồ đạc
further|adj.|A2|12|xa hơn nữa, sâu hơn nữa
future|adj.|A2|16|thuộc tương lai
gallery|n.|A2|6|phòng triển lãm tranh
gap|n.|A2|10|khoảng trống, kẽ hở, sự khác biệt
gas|n.|A2|9|khí gas, xăng dầu (Mỹ)
gate|n.|A2|13|cổng, cửa khẩu
general|adj.|A2|12|chung chung, phổ quát, tổng quát
gift|n.|A2|10|món quà, năng khiếu
goal|n.|A2|6|mục tiêu, bàn thắng
god|n.|A2|10|thần linh, thượng đế
gold|n., adj.|A2|10|vàng, bằng vàng
golf|n.|A2|6|môn đánh gôn
good|n.|A2|10|điều tốt, lợi ích
government|n.|A2|18|chính phủ, chính quyền
grass|n.|A2|15|bãi cỏ
greet|v.|A2|7|chào đón, đón tiếp
ground|n.|A2|10|mặt đất, sân bãi
guest|n.|A2|5|khách mời, khách khứa
guide|n., v.|A2|4|người hướng dẫn, hướng dẫn
gun|n.|A2|18|khẩu súng
guy|n.|A2|5|gã, anh bạn
habit|n.|A2|10|thói quen
half|adv.|A2|16|một nửa, rưỡi
hall|n.|A2|13|đại sảnh, hội trường
happily|adv.|A2|0|một cách hạnh phúc, vui vẻ
connected|adj.|A2|9|có kết nối, có liên quan
consider|v.|A2|7|xem xét, cân nhắc, coi như
contain|v.|A2|7|chứa đựng, bao gồm
context|n.|A2|10|bối cảnh, ngữ cảnh
continent|n.|A2|4|lục địa, đại lục
continue|v.|A2|7|tiếp tục
control|n., v.|A2|10|sự kiểm soát, kiểm soát
cook|n.|A2|19|người nấu ăn, đầu bếp
cooker|n.|A2|19|bếp nấu, nồi nấu
copy|n., v.|A2|10|bản sao, sao chép
corner|n.|A2|10|góc (tường, đường)
correctly|adv.|A2|0|một cách chính xác
count|v.|A2|7|đếm, tính vào
couple|n.|A2|5|một cặp, đôi vợ chồng
cover|v.|A2|7|che phủ, bao bọc, bảo hiểm
crazy|adj.|A2|3|điên rồ, quái gở
creative|adj.|A2|12|sáng tạo
credit|n.|A2|11|tín dụng, danh tiếng, lòng tin
crime|n.|A2|18|tội phạm, tội ác
criminal|n.|A2|18|kẻ phạm tội, tội phạm
cross|v., n.|A2|7|băng qua, cây thánh giá
crowd|n.|A2|18|đám đông
crowded|adj.|A2|12|đông đúc
cry|v.|A2|7|khóc, kêu la
cupboard|n.|A2|13|tủ chén, tủ đựng đồ
have|auxiliary v.|A2|17|trợ động từ hoàn thành
headache|n.|A2|2|chứng đau đầu
heart|n.|A2|2|trái tim, tâm điểm
heat|n., v.|A2|10|nhiệt độ, làm nóng
heavy|adj.|A2|12|nặng nề, dữ dội
height|n.|A2|10|chiều cao, đỉnh cao
helpful|adj.|A2|12|hữu ích, hay giúp đỡ
hero|n.|A2|10|anh hùng
hers|pron.|A2|17|của cô ấy
herself|pron.|A2|17|chính cô ấy
hide|v.|A2|7|che giấu, trốn tránh
high|adv.|A2|0|ở trên cao
hill|n.|A2|15|ngọn đồi
himself|pron.|A2|17|chính anh ấy
his|pron.|A2|17|của anh ấy (đại từ sở hữu)
hit|v., n.|A2|7|đánh, đụng trúng, cú hích
hockey|n.|A2|6|môn khúc côn cầu
hold|v.|A2|7|cầm, nắm, giữ, tổ chức
hole|n.|A2|10|cái lỗ, cái hố
home|adj.|A2|13|thuộc về gia đình, nội địa
hope|n.|A2|3|niềm hy vọng
huge|adj.|A2|12|khổng lồ, to lớn
human|adj., n.|A2|5|thuộc về con người, loài người
hurt|v., adj.|A2|2|làm đau, bị thương, đau lòng
ideal|adj.|A2|12|lý tưởng, hoàn hảo
identify|v.|A2|7|nhận dạng, xác định
ill|adj.|A2|2|bị bệnh, đau ốm
illness|n.|A2|2|sự đau ốm, căn bệnh
image|n.|A2|10|hình ảnh, biểu tượng
absolutely|adv.|B1|0|tuyệt đối, hoàn toàn
academic|adj.|B1|8|thuộc học thuật, giáo dục
access|n., v.|B1|10|sự tiếp cận, truy cập
accommodation|n.|B1|4|chỗ ở, nơi trú ngụ
account|n.|B1|11|tài khoản, bản báo cáo
achievement|n.|B1|10|thành tựu, sự đạt được
act|n.|B1|10|đạo luật, hành vi, hồi (kịch)
ad|n.|B1|10|quảng cáo (viết tắt)
addition|n.|B1|10|sự thêm vào, phép cộng
admire|v.|B1|7|ngưỡng mộ, khâm phục
admit|v.|B1|18|thừa nhận, cho vào
advanced|adj.|B1|12|tiên tiến, nâng cao
advise|v.|B1|7|khuyên bảo, tư vấn
afford|v.|B1|11|có đủ khả năng chi trả
age|v.|B1|16|già đi, lão hóa
aged|adj.|B1|12|độ tuổi... ở
agent|n.|B1|1|đại lý, người đại diện
agreement|n.|B1|10|sự thỏa thuận, hợp đồng
ahead|adv.|B1|0|về phía trước, tiến bộ hơn
aim|v., n.|B1|7|mục tiêu, nhắm vào
limit|n., v.|B1|10|giới hạn, hạn chế
lip|n.|B1|2|môi
liquid|n., adj.|B1|9|chất lỏng, lỏng
literature|n.|B1|8|văn học
live|adj., adv.|B1|12|trực tiếp (phát sóng), sống động
living|adj., n.|B1|12|đang sống, cuộc sống, sinh kế
local|n.|B1|4|người dân địa phương
locate|v.|B1|7|định vị, xác định vị trí
located|adj.|B1|12|nằm ở, tọa lạc tại
location|n.|B1|4|vị trí, địa điểm
lonely|adj.|B1|3|cô đơn, lẻ loi
loss|n.|B1|10|sự mất mát, thua lỗ, tổn thất
luxury|n.|B1|11|sự xa xỉ, hàng xa xỉ
mad|adj.|B1|3|điên tiết, nổi điên
magic|n., adj.|B1|6|phép thuật, ma thuật, kỳ diệu
mainly|adv.|B1|0|chủ yếu là, phần lớn là
mall|n.|B1|11|trung tâm thương mại
management|n.|B1|1|sự quản lý, ban quản lý
market|v.|B1|11|tiếp thị, đưa ra thị trường
alarm|n.|B1|10|thiết bị báo động, sự hốt hoảng
album|n.|B1|6|tuyển tập nhạc, album ảnh
alcohol|n.|B1|2|chất cồn, rượu bia
alcoholic|adj.|B1|2|chứa cồn, người nghiện rượu
alternative|adj.|B1|12|thay thế, mang tính lựa chọn khác
amazed|adj.|B1|3|kinh ngạc, sửng sốt
ambition|n.|B1|3|tham vọng, hoài bão
ambitious|adj.|B1|3|đầy tham vọng, giàu hoài bão
analyse|v.|B1|9|phân tích
analysis|n.|B1|9|sự phân tích, bài phân tích
announce|v.|B1|7|thông báo, tuyên bố
announcement|n.|B1|10|lời thông báo, cáo thị
annoy|v.|B1|3|làm phiền, làm bực mình
annoyed|adj.|B1|3|bị bực mình, khó chịu
annoying|adj.|B1|3|đáng ghét, gây khó chịu
apart|adv.|B1|0|tách rời, cách xa nhau
apologize|v.|B1|7|xin lỗi
application|n.|B1|1|đơn xin (việc), sự ứng dụng
appointment|n.|B1|10|cuộc hẹn, sự bổ nhiệm
appreciate|v.|B1|7|trân trọng, đánh giá cao
approximately|adv.|B1|0|xấp xỉ, khoảng chừng
arrest|v., n.|B1|18|bắt giữ, vụ bắt giữ
marketing|n.|B1|1|ngành tiếp thị, marketing
marriage|n.|B1|5|hôn nhân, đám cưới
meanwhile|adv.|B1|16|trong khi đó
measure|v., n.|B1|7|đo lường, biện pháp
medium|adj.|B1|12|vừa, trung bình
mental|adj.|B1|2|thuộc tâm thần, tinh thần
mention|n.|B1|10|sự nhắc đến, đề cập
mess|n.|B1|13|sự bừa bộn, mớ hỗn độn
mild|adj.|B1|12|nhẹ nhàng, ôn hòa, dịu nhẹ
mix|v., n.|B1|7|trộn lẫn, hỗn hợp pha trộn
mixture|n.|B1|10|hỗn hợp, sự pha trộn
mood|n.|B1|3|tâm trạng, hứng thú
move|n.|B1|10|bước đi, sự di chuyển, nước cờ
mud|n.|B1|15|bùn lầy
murder|n., v.|B1|18|vụ giết người, sát hại
muscle|n.|B1|2|cơ bắp, bắp thịt
musical|n.|B1|6|vở nhạc kịch
mystery|n.|B1|10|điều bí ẩn, huyền bí
nail|n.|B1|2|móng tay, móng chân, chiếc đinh
narrative|n., adj.|B1|6|văn tự sự, có tính kể chuyện
nation|n.|B1|4|quốc gia, dân tộc
native|adj., n.|B1|12|bản xứ, bản địa, người bản xứ
arrival|n.|B1|4|sự đến nơi, người mới đến
assignment|n.|B1|8|nhiệm vụ được giao, bài tập lớn
assist|v.|B1|7|hỗ trợ, giúp sức
atmosphere|n.|B1|10|bầu không khí, khí quyển
attach|v.|B1|7|đính kèm, gắn vào
attitude|n.|B1|3|thái độ
attract|v.|B1|7|thu hút, hấp dẫn
attraction|n.|B1|10|điểm thu hút, sức hút
authority|n.|B1|18|chính quyền, người có thẩm quyền
average|v.|B1|7|đạt mức trung bình là
award|v.|B1|7|trao giải thưởng, ban tặng
aware|adj.|B1|12|có nhận thức, biết được
backwards|adv.|B1|0|ngược về phía sau, thụt lùi
bake|v.|B1|19|nướng (bánh)
balance|n., v.|B1|10|sự cân bằng, làm cân bằng
ban|v., n.|B1|18|lệnh cấm, cấm đoán
bank (river)|n.|B1|15|bờ sông
base|n., v.|B1|10|căn cứ, đặt nền móng
basic|adj.|B1|12|cơ bản, cơ cốt lõi
basis|n.|B1|10|nền tảng, căn cứ
battery|n.|B1|13|pin, ắc quy
battle|n.|B1|18|trận chiến, cuộc giao tranh
beauty|n.|B1|10|vẻ đẹp, nhan sắc
bee|n.|B1|15|con ong
belief|n.|B1|10|lòng tin, tín ngưỡng
bell|n.|B1|13|cái chuông
naturally|adv.|B1|0|một cách tự nhiên, dĩ nhiên
necessarily|adv.|B1|0|nhất thiết, bắt buộc
need|modal v.|B1|17|trợ động từ khuyết thiếu "cần"
needle|n.|B1|13|cây kim khâu, kim tiêm
neighbourhood|n.|B1|5|khu phố, vùng lân cận
neither|adv.|B1|0|cũng không (dùng cho hai đối tượng)
net|n.|B1|10|tấm lưới, mạng lưới
next|n.|B1|10|người tiếp theo, vật kế tiếp
nor|conj., adv.|B1|17|cũng không
normal|n.|B1|10|trạng thái bình thường, mức chuẩn
northern|adj.|B1|12|thuộc phía bắc
note|v.|B1|7|ghi chú lại, lưu ý
now|conj.|B1|17|vì rằng, giờ đây khi mà
nuclear|adj.|B1|9|thuộc hạt nhân
obvious|adj.|B1|12|rõ ràng, hiển nhiên
obviously|adv.|B1|0|hiển nhiên là, rõ ràng là
occasion|n.|B1|10|dịp, cơ hội đặc biệt
occur|v.|B1|7|xảy ra, lóe lên trong đầu
odd|adj.|B1|12|kỳ lạ, số lẻ, cộc lệch
official|adj.|B1|18|chính thức, trịnh trọng
old-fashioned|adj.|B1|12|lỗi mốt, cổ hủ
once|conj.|B1|17|một khi mà
operation|n.|B1|2|ca phẫu thuật, sự vận hành, chiến dịch
bend|v., n.|B1|7|uốn cong, chỗ rẽ
benefit|v.|B1|7|có lợi, mang lại lợi ích cho
better|n.|B1|10|người tốt hơn, cải thiện hơn
bite|v.|B1|2|, n. cắn, miếng cắn
block|n., v.|B1|10|khối, tòa nhà, chặn lại
board|v.|B1|7|lên (tàu, máy bay)
bomb|n., v.|B1|18|quả bom, đánh bom
border|n.|B1|4|biên giới, ranh giới
bother|v.|B1|7|làm phiền, bận tâm
branch|n.|B1|10|chi nhánh, cành cây
brand|n., v.|B1|10|thương hiệu, gắn mác
brave|adj.|B1|3|dũng cảm
breath|n.|B1|2|hơi thở
breathe|v.|B1|2|thở, hít thở
breathing|n.|B1|2|sự hô hấp, việc hít thở
bride|n.|B1|5|cô dâu
bubble|n.|B1|10|bong bóng, bọt khí
bury|v.|B1|7|chôn cất, mai táng
by|adv.|B1|0|đi ngang qua, ở gần
calm|adj., v., n.|B1|3|bình tĩnh, làm dịu đi
campaign|n., v.|B1|18|chiến dịch, mở chiến dịch
campus|n.|B1|8|khuôn viên trường đại học
candidate|n.|B1|1|ứng cử viên, thí sinh
cap|n.|B1|14|mũ lưỡi trai, nắp chai
captain|n.|B1|10|đội trưởng, thuyền trưởng, đại úy
careless|adj.|B1|3|bất cẩn, cẩu thả
organized|adj.|B1|1|có tổ chức, ngăn nắp
organizer|n.|B1|1|người tổ chức, nhà hoạch định
original|n.|B1|10|bản gốc
originally|adv.|B1|16|ban đầu, khởi thủy
ought|modal v.|B1|17|nên (làm gì)
ours|pron.|B1|17|của chúng tôi (đại từ sở hữu)
outdoor|adj.|B1|12|ngoài trời
outdoors|adv.|B1|0|ở ngoài trời
pack|n.|B1|13|gói, bọc, đàn (chó sói)
package|n.|B1|13|bưu kiện, gói dịch vụ
painful|adj.|B1|2|đau đớn, đau khổ
pale|adj.|B1|12|nhợt nhạt, tái mét
pan|n.|B1|19|cái chảo nấu ăn
participate|v.|B1|7|tham gia, góp mặt
particularly|adv.|B1|0|một cách đặc biệt, nhất là
pass|n.|B1|10|thẻ thông hành, đường chuyền bóng
passion|n.|B1|3|niềm đam mê
path|n.|B1|4|con đường mòn, lối đi
payment|n.|B1|11|sự thanh toán, tiền lương
peaceful|adj.|B1|12|thanh bình, hòa bình
percentage|n.|B1|10|tỷ lệ phần trăm
perfectly|adv.|B1|0|một cách hoàn hảo, hoàn toàn
performance|n.|B1|6|buổi biểu diễn, hiệu suất làm việc
personally|adv.|B1|0|đích thân, đứng trên góc độ cá nhân
persuade|v.|B1|7|thuyết phục (ai làm gì)
category|n.|B1|10|hạng mục, thể loại
ceiling|n.|B1|13|trần nhà, mức trần
celebration|n.|B1|6|lễ kỷ niệm, sự ăn mừng
central|adj.|B1|12|trung tâm, trọng tâm
centre|v.|B1|7|tập trung vào vào trung tâm
ceremony|n.|B1|6|nghi lễ, nghi thức
chain|n.|B1|10|chuỗi, dây xích
challenge|n.|B1|10|thử thách, thách thức
champion|n.|B1|6|nhà vô địch
channel|n.|B1|10|kênh truyền hình, eo biển
chapter|n.|B1|8|chương (sách)
charge|n., v.|B1|10|phí, tiền phạt, sạc điện, buộc tội
cheap|adv.|B1|11|một cách rẻ tiền
cheat|v., n.|B1|7|gian lận, kẻ lừa đảo
cheerful|adj.|B1|3|vui vẻ, hớn hở
chemical|adj., n.|B1|9|thuộc hóa chất, chất hóa học
chest|n.|B1|2|lồng ngực, hòm xiểng
childhood|n.|B1|5|thời thơ ấu
claim|v., n.|B1|18|khẳng định, đòi quyền lợi, sự tuyên bố
clause|n.|B1|8|mệnh đề (ngữ pháp), điều khoản
clear|v.|B1|7|dọn sạch, khai thông
click|v.|B1|9|, n. tiếng lách cách, nhấp chuột
client|n.|B1|1|khách hàng (của dịch vụ)
climb|n.|B1|10|sự leo trèo, chặng leo núi
photographer|n.|B1|6|nhiếp ảnh gia
photography|n.|B1|6|nghệ thuật nhiếp ảnh
pin|n., v.|B1|13|chiếc ghim, ghim lại
pipe|n.|B1|10|đường ống dẫn nước/ga, tẩu thuốc
place|v.|B1|7|đặt, để vào vị trí, xếp hạng
planning|n.|B1|10|sự lập kế hoạch, quy hoạch
pleasant|adj.|B1|3|dễ chịu, thân thiện
pleasure|n.|B1|3|niềm vui thích, sự hân hạnh
plenty|pron.|B1|17|sự phong phú, rất nhiều
plot|n.|B1|6|cốt truyện, mảnh đất nhỏ, âm mưu
plus|prep.|B1|17|cộng thêm với
poem|n.|B1|6|bài thơ
poet|n.|B1|6|nhà thơ
poetry|n.|B1|6|thi ca, thơ văn
poison|n., v.|B1|2|chất độc, thuốc độc, đánh thuốc độc
poisonous|adj.|B1|2|có độc, độc hại
policy|n.|B1|18|chính sách, đường lối
political|adj.|B1|18|thuộc về chính trị
politician|n.|B1|18|chính trị gia
politics|n.|B1|18|chính trị, hoạt động chính trị
port|n.|B1|4|cảng biển
portrait|n.|B1|6|bức chân dung
possibly|adv.|B1|0|có khả năng, có thể
pot|n.|B1|19|cái nồi, cái hũ
pour|v.|B1|19|rót, đổ, mưa như trút
close|adv.|B1|0|gần, sát nút
cloth|n.|B1|14|vải vóc, khăn lau
clue|n.|B1|10|manh mối, gợi ý
coach|v.|B1|4|huấn luyện, dạy kèm
coal|n.|B1|15|than đá
coin|n.|B1|11|đồng tiền xu
collection|n.|B1|10|bộ sưu tập
coloured|adj.|B1|12|có màu sắc, sặc sỡ
combine|v.|B1|7|kết hợp, phối hợp
comment|v.|B1|7|bình luận, nhận xét
commercial|adj., n.|B1|1|thuộc thương mại, quảng cáo TV
commit|v.|B1|7|cam kết, phạm (tội)
communication|n.|B1|10|sự giao tiếp, truyền thông
comparison|n.|B1|10|sự so sánh
competitive|adj.|B1|12|mang tính cạnh tranh, đua chen
competitor|n.|B1|6|đối thủ cạnh tranh
complaint|n.|B1|10|đơn phàn nàn, lời khiếu nại
complex|adj.|B1|12|phức tạp, tổ hợp
concentrate|v.|B1|7|tập trung tinh thần
conclude|v.|B1|7|kết luận, bế mạc
conclusion|n.|B1|10|sự kết luận, phần kết bài
confident|adj.|B1|3|tự tin
confirm|v.|B1|7|xác nhận, chứng thực
confuse|v.|B1|7|làm lầm lẫn, bối rối
confused|adj.|B1|3|bị lầm lẫn, hoang mang
connection|n.|B1|9|sự kết nối, mối liên hệ
consequence|n.|B1|10|hậu quả, hệ quả
consist|v.|B1|7|bao gồm, gồm có
consume|v.|B1|1|tiêu thụ, tiêu dùng
poverty|n.|B1|11|sự nghèo đói, nghèo khổ
powder|n.|B1|10|bột, phấn
powerful|adj.|B1|12|hùng mạnh, đầy quyền lực
practical|adj.|B1|12|thực tế, thực tiễn
pray|v.|B1|7|cầu nguyện
prayer|n.|B1|10|lời cầu nguyện
prediction|n.|B1|10|sự dự đoán
prepared|adj.|B1|12|đã chuẩn bị sẵn sàng
presentation|n.|B1|10|bài thuyết trình, sự trình diện
press|n., v.|B1|10|báo chí, sự nhấn, ấn, ép
pressure|n.|B1|10|áp lực, sức ép
pretend|v.|B1|7|giả vờ, giả bộ
previous|adj.|B1|12|trước đó, tiền nhiệm
previously|adv.|B1|16|trước đây, trước đó
priest|n.|B1|5|linh mục, thầy tế
primary|adj.|B1|8|tiểu học, căn bản, hàng đầu
prince|n.|B1|5|hoàng tử
princess|n.|B1|5|công chúa
printing|n.|B1|9|việc in ấn, ngành in
prisoner|n.|B1|18|tù nhân
private|adj.|B1|12|tư nhân, riêng tư, bí mật
producer|n.|B1|1|nhà sản xuất
production|n.|B1|1|sự sản xuất, sản lượng
profession|n.|B1|1|nghề nghiệp (yêu cầu học vấn cao)
profit|n.|B1|11|lợi nhuận, tiền lãi
program|v.|B1|9|lập trình (máy tính)
consumer|n.|B1|1|người tiêu dùng
contact|n., v.|B1|10|sự liên lạc, tiếp xúc
container|n.|B1|13|thùng chứa, công- ten-nơ
content|n.|B1|10|nội dung, hàm lượng
continuous|adj.|B1|12|liên tục, không ngừng
contrast|n., v.|B1|10|sự tương phản, làm tương phản
convenient|adj.|B1|12|tiện lợi, thuận tiện
convince|v.|B1|7|thuyết phục (ai tin vào điều gì)
cool|v.|B1|7|làm mát, nguội đi
costume|n.|B1|14|trang phục, quần áo hóa trang
cottage|n.|B1|13|nhà tranh, nhà nhỏ quê ở
cotton|n.|B1|14|bông, vải bông
count|n.|B1|10|sự tổng số, lần đếm
countryside|n.|B1|15|vùng nông thôn
court|n.|B1|18|tòa án, sân đấu (tennis)
cover|n.|B1|10|vỏ bọc, tấm bìa sách, mái che
covered|adj.|B1|12|được che phủ, bao phủ bởi
cream|adj.|B1|19|có màu kem, mịn như kem
criminal|adj.|B1|18|có tội, mang tính tội phạm
cruel|adj.|B1|3|độc ác, tàn nhẫn
cultural|adj.|B1|12|thuộc về văn hóa
currency|n.|B1|11|tiền tệ
current|adj.|B1|12|hiện hành, hiện tại
currently|adv.|B1|16|hiện nay, lúc này
curtain|n.|B1|13|tấm rèm cửa, màn kịch
promote|v.|B1|1|thăng chức, quảng bá, thúc đẩy
proper|adj.|B1|12|đúng đắn, thích đáng, phù hợp
properly|adv.|B1|0|một cách đúng đắn, ra trò
property|n.|B1|10|tài sản, bất động sản, đặc tính
protest|n., v.|B1|18|sự phản đối, cuộc biểu tình, phản đối
proud|adj.|B1|3|tự hai, kiêu hãnh
prove|v.|B1|7|chứng minh, tỏ ra là
pull|n.|B1|10|cú kéo, sức hút
punish|v.|B1|18|xử phạt, trừng trị
punishment|n.|B1|18|hình phạt, sự trừng phạt
push|n.|B1|10|cú đẩy, sự thúc đẩy
qualification|n.|B1|1|bằng cấp, trình độ chuyên môn
qualified|adj.|B1|1|có đủ năng lực, đủ điều kiện
qualify|v.|B1|1|đủ tiêu chuẩn, đủ điều kiện
queue|n., v.|B1|4|hàng dài, xếp hàng chờ
quit|v.|B1|7|từ bỏ, nghỉ việc, bỏ cuộc
quotation|n.|B1|8|đoạn trích dẫn, bảng báo giá
quote|v., n.|B1|8|trích dẫn, lời trích dẫn
race (people)|n.|B1|6|chủng tộc
racing|n.|B1|6|cuộc đua tốc độ
range|n.|B1|10|phạm vi, dãy (núi)
rare|adj.|B1|12|hiếm có, quý hiếm, tái (thịt)
rarely|adv.|B1|16|hiếm khi, ít khi
reaction|n.|B1|10|sự phản ứng lại
custom|n.|B1|18|phong tục, tập quán, hải quan
cut|n.|B1|10|vết cắt, sự cắt giảm
daily|adv.|B1|16|hàng ngày, mỗi ngày
damage|n., v.|B1|10|sự thiệt hại, gây tổn thất
deal|n.|B1|11|thỏa thuận, giao dịch
decade|n.|B1|16|thập kỷ (10 năm)
decorate|v.|B1|13|trang trí, trang hoàng
deep|adv.|B1|0|sâu, vào sâu bên trong
define|v.|B1|8|định nghĩa, vạch rõ ranh giới
definite|adj.|B1|12|rõ ràng, xác định dứt khoát
definition|n.|B1|8|định nghĩa, sự xác định rõ
deliver|v.|B1|7|giao hàng, phát biểu, đỡ đẻ
departure|n.|B1|4|sự khởi hành, chuyến bay đi
despite|prep.|B1|17|mặc dù, bất chấp
destination|n.|B1|4|điểm đến, mục tiêu hành trình
determine|v.|B1|7|quyết định, xác định rõ
determined|adj.|B1|3|quyết tâm, kiên định
development|n.|B1|10|sự phát triển, tiến triển
diagram|n.|B1|8|sơ đồ, lược đồ
diamond|n.|B1|14|kim cương
difficulty|n.|B1|10|sự khó khăn, điều trở ngại
direct|v., adv.|B1|7|chỉ đường, hướng dẫn, trực tiếp
reality|n.|B1|10|thực tế, thực tại
receipt|n.|B1|11|hóa đơn mua hàng, biên lai
recommendation|n.|B1|10|lời khuyến nghị, sự tiến cử
record|n., v.|B1|9|kỷ lục, hồ sơ lưu trữ, ghi âm
recording|n.|B1|9|bản ghi âm, sự thu âm
recycle|v.|B1|7|tái chế
reduce|v.|B1|7|cắt giảm, làm giảm bớt
refer|v.|B1|7|tham chiếu, ám chỉ đến
refuse|v.|B1|18|từ chối, khước từ
region|n.|B1|4|vùng, miền, khu vực
regular|adj.|B1|12|đều đặn, thông thường, chính quy
relationship|n.|B1|5|mối quan hệ
relative|adj., n.|B1|5|tương đối, họ hàng, người thân
relaxed|adj.|B1|3|thư thả, thoải mái
relaxing|adj.|B1|3|đem lại sự thư giãn
release|v., n.|B1|7|giải phóng, phát hành, sự phóng thích
reliable|adj.|B1|12|đáng tin cậy
religion|n.|B1|18|tôn giáo
religious|adj.|B1|18|thuộc về tôn giáo, sùng đạo
remain|v.|B1|7|vẫn duy trì, còn lại
remind|v.|B1|7|nhắc nhở, gợi nhớ
remote|adj.|B1|12|xa xôi, hẻo lánh, điều khiển từ xa
rent|n., v.|B1|11|tiền thuê nhà, thuê mướn
repair|n.|B1|13|sự sửa chữa
repeat|n.|B1|10|sự lặp lại, chương trình phát lại
directly|adv.|B1|0|một cách trực tiếp, ngay lập tức
dirt|n.|B1|13|bụi bẩn, đất bẩn
disadvantage|n.|B1|10|nhược điểm, thế bất lợi
disappointed|adj.|B1|3|thất vọng
disappointing|adj.|B1|3|đáng thất vọng, gây hụt hẫng
discount|n.|B1|11|sự giảm giá, chiết khấu
dislike|v.|B1|7|, n. không thích, sự ghét bỏ
divide|v.|B1|7|chia ra, phân chia
documentary|n.|B1|6|phim tài liệu
donate|v.|B1|7|quyên góp, hiến tặng
double|adv.|B1|16|gấp hai lần
doubt|n., v.|B1|10|sự nghi ngờ, nghi ngờ
dressed|adj.|B1|14|ăn mặc, ăn vận trang phục
drop|n.|B1|10|giọt nước, sự sụt giảm
drum|n.|B1|6|cái trống
drunk|adj.|B1|19|say rượu
due|adj.|B1|12|đến hạn, được sắp xếp xảy ra
dust|n.|B1|13|bụi bặm
duty|n.|B1|18|nghĩa vụ, nhiệm vụ, thuế hải quan
earthquake|n.|B1|15|trận động đất
eastern|adj.|B1|12|thuộc phương đông
economic|adj.|B1|11|thuộc về kinh tế
economy|n.|B1|11|nền kinh tế, sự tiết kiệm
edge|n.|B1|10|bìa, rìa, cạnh, lưỡi dao
editor|n.|B1|10|biên tập viên
educate|v.|B1|8|giáo dục, giáo huấn
repeated|adj.|B1|12|được lặp đi lặp lại
represent|v.|B1|7|đại diện cho, thay mặt
request|v.|B1|7|yêu cầu, đề nghị
require|v.|B1|7|đòi hỏi, yêu cầu bắt buộc
reservation|n.|B1|4|sự đặt chỗ trước, sự dè dặt
resource|n.|B1|10|tài nguyên, nguồn lực
respect|n., v.|B1|10|sự tôn trọng, kính trọng
responsibility|n.|B1|18|trách nhiệm, nghĩa vụ
responsible|adj.|B1|18|chịu trách nhiệm
result|v.|B1|7|dẫn đến, kết quả là
retire|v.|B1|1|nghỉ hưu
retired|adj.|B1|1|đã nghỉ hưu
revise|v.|B1|8|ôn tập bài thi, sửa đổi tài liệu
ring|n.|B1|10|chiếc nhẫn, vòng tròn, tiếng chuông
rise|n.|B1|10|sự tăng lên, sự mọc lên
risk|n., v.|B1|10|rủi ro, liều lĩnh, nguy cơ
robot|n.|B1|9|người máy, rô-bốt
roll|v., n.|B1|7|lăn, cuốn, cuộn, danh sách
romantic|adj.|B1|12|lãng mạn
rope|n.|B1|13|dây thừng, dây cáp
rough|adj.|B1|12|gồ ghề, dữ dội, nháp, ráp
row|n.|B1|10|hàng, dãy ghế, hàng cây
royal|adj.|B1|12|thuộc hoàng gia, hoàng tộc
rugby|n.|B1|6|môn bóng bầu dục
educated|adj.|B1|8|có giáo dục, có học thức
educational|adj.|B1|8|mang tính giáo dục, sư phạm
effective|adj.|B1|12|có hiệu quả, có hiệu lực
effectively|adv.|B1|0|một cách hiệu quả
effort|n.|B1|10|nỗ lực, sự cố gắng
election|n.|B1|18|cuộc bầu cử
element|n.|B1|10|thành tố, yếu tố cấu thành
embarrassed|adj.|B1|3|ngượng ngùng, xấu hổ
embarrassing|adj.|B1|3|gây xấu hổ, khó xử
emergency|n.|B1|10|trường hợp khẩn cấp
emotion|n.|B1|3|cảm xúc, sự xúc động
employment|n.|B1|1|việc làm, sự thuê mướn
empty|v.|B1|7|đổ rác, làm rỗng
encourage|v.|B1|7|khuyến khích, cổ vũ
enemy|n.|B1|18|kẻ thù, quân địch
engaged|adj.|B1|5|đã đính hôn, bận rộn
engineering|n.|B1|1|ngành kỹ nghệ, công nghệ kỹ thuật
entertain|v.|B1|6|giải trí, tiêu khiển
entertainment|n.|B1|6|sự giải trí, ngành giải trí
entrance|n.|B1|4|lối vào, cổng vào
entry|n.|B1|10|sự đi vào, bài dự thi, mục ghi sổ
environmental|adj.|B1|12|thuộc về môi trường
episode|n.|B1|6|tập phim, tình tiết
equal|adj., v.|B1|18|ngang bằng, bằng nhau
rule|v.|B1|18|cai trị, thống trị, phán quyết
safety|n.|B1|10|sự an toàn, bảo hiểm
sail|n.|B1|4|cánh buồm, chuyến đi biển
sailor|n.|B1|4|thủy thủ
sample|n.|B1|10|mẫu thử, hàng mẫu
sand|n.|B1|15|cát
scan|v.|B1|9|quét mã, quét tài liệu, nhìn lướt
scientific|adj.|B1|9|thuộc về khoa học, có tính khoa học
script|n.|B1|8|kịch bản văn bản
sculpture|n.|B1|6|bức tượng điêu khắc, ngành điêu khắc
secondary|adj.|B1|8|trung học (cấp 2), thứ yếu
security|n.|B1|18|an ninh, sự bảo mật
seed|n.|B1|15|hạt giống
sensible|adj.|B1|3|khôn ngoan, hợp lý, biết điều
separate|v.|B1|7|chia tách, ly thân
seriously|adv.|B1|0|một cách nghiêm túc, trầm trọng
servant|n.|B1|5|người hầu, người đầy tớ
set (put)|v.|B1|7|đặt, để, thiết lập
set (group)|n.|B1|10|bộ, tập hợp
setting|n.|B1|10|bối cảnh, sự cài đặt
sex|n.|B1|10|giới tính, tình dục
sexual|adj.|B1|12|thuộc tình dục, giới tính
shake|n.|B1|10|sự rung lắc, cú bắt tay
share|n.|B1|10|cổ phần, phần chia sẻ
equally|adv.|B1|0|một cách ngang bằng, đều nhau
escape|v., n.|B1|7|trốn thoát, cuộc đào tẩu
essential|adj.|B1|12|thiết yếu, cốt lõi
eventually|adv.|B1|16|cuối cùng thì, rốt cuộc
examine|v.|B1|2|khám bệnh, kiểm tra, tra hỏi
except|conj.|B1|17|trừ khi, ngoại trừ
exchange|n., v.|B1|10|sự trao đổi, trao đổi
excitement|n.|B1|3|sự hào hứng, kích động
exhibition|n.|B1|6|cuộc triển lãm
expand|v.|B1|7|mở rộng, phát triển quy mô
expected|adj.|B1|12|được kỳ vọng, đoán trước
expedition|n.|B1|4|cuộc thám hiểm, viễn chinh
experience|v.|B1|7|trải qua, nếm trải
experienced|adj.|B1|12|giàu kinh nghiệm
experiment|v.|B1|9|tiến hành thí nghiệm
explode|v.|B1|7|nổ tung, bùng nổ
explore|v.|B1|7|thám hiểm, khám phá
explosion|n.|B1|10|vụ nổ, sự bùng nổ
export|n., v.|B1|11|
extra|n., adv.|B1|10|phần thêm, một cách thêm vào
face|v.|B1|2|đối mặt với, quay mặt về phía
fairly|adv.|B1|0|khá là, tương đối
familiar|adj.|B1|12|quen thuộc, thân thuộc
fancy|v., adj.|B1|7|thích, mến, sang trọng, cầu kỳ
sharp|adj.|B1|12|sắc bén, nhọn, đột ngột
shelf|n.|B1|13|cái kệ, giá sách
shell|n.|B1|15|vỏ ốc, vỏ trứng, mai rùa
shift|n.|B1|1|ca làm việc, sự dịch chuyển
shine|v.|B1|7|tỏa sáng, chiếu sáng
shiny|adj.|B1|12|sáng bóng, bóng loáng
shoot|v.|B1|7|bắn súng, sút bóng, quay phim
shy|adj.|B1|3|bẽn lẽn, rụt rè, xấu hổ
sight|n.|B1|2|thị lực, tầm nhìn, cảnh tượng
signal|n., v.|B1|9|tín hiệu, ra tín hiệu
silent|adj.|B1|12|im lặng, tĩnh mịch
silly|adj.|B1|3|ngớ ngẩn, khờ khạo
similarity|n.|B1|10|sự tương đồng, nét giống nhau
similarly|adv.|B1|0|một cách tương tự
simply|adv.|B1|0|một cách đơn giản, chỉ là
since|adv.|B1|0|từ đó đến nay
sink|v.|B1|7|chìm xuống, đắm tàu
slice|n., v.|B1|19|lát mỏng, cắt lát
slightly|adv.|B1|0|một chút, hơi hơi
slow|v.|B1|7|làm chậm lại, giảm tốc độ
smart|adj.|B1|3|thông minh, sành điệu, lịch sự
smooth|adj.|B1|12|mượt mà, trơn láng, êm xuôi
software|n.|B1|9|phần mềm máy tính
far|adj.|B1|12|xa xôi
fascinating|adj.|B1|12|cực kỳ quyến rũ, cuốn hút
fashionable|adj.|B1|14|hợp thời trang, hợp mốt
fasten|v.|B1|14|thắt chặt, buộc chặt, đóng cài
favour|n.|B1|10|sự giúp đỡ, ân huệ, sự ủng hộ
fear|v.|B1|3|sợ hãi, lo ngại
feature|v.|B1|7|đóng vai trò chính, làm nổi bật tính năng
fence|n.|B1|13|hàng rào
fighting|n.|B1|10|sự chiến đấu, tranh đấu
file|n.|B1|9|hồ sơ, tệp tin
financial|adj.|B1|11|thuộc về tài chính
fire|v.|B1|15|sa thái, bắn súng, đốt lửa
fitness|n.|B1|2|sự sung sức, thể trạng khỏe mạnh
fixed|adj.|B1|12|cố định, không đổi
flag|n.|B1|10|lá cờ
flood|n., v.|B1|15|lũ lụt, trận lụt, làm ngập lụt
flour|n.|B1|19|bột mì, bột làm bánh
flow|v., n.|B1|7|chảy, dòng chảy
fold|v.|B1|7|gấp, tớp lại
folk|n., adj.|B1|10|người dân, thuộc dân gian
following|n.|B1|10|
force|n., v.|B1|10|lực lượng, sức mạnh, bắt buộc
forever|adv.|B1|16|mãi mãi, vĩnh viễn
frame|n., v.|B1|10|khung, đóng khung, dàn dựng
soil|n.|B1|15|đất trồng, thổ nhưỡng
solid|adj., n.|B1|9|rắn chắc, thể rắn, vững chắc
sort|v.|B1|7|phân loại, sắp xếp
southern|adj.|B1|12|thuộc phương nam, phía nam
specifically|adv.|B1|0|một cách cụ thể, riêng biệt
spending|n.|B1|11|mức chi tiêu, khoản chi dùng
spicy|adj.|B1|19|cay, có nhiều gia vị
spirit|n.|B1|10|tinh thần, tâm hồn, linh hồn
spoken|adj.|B1|8|mang tính truyền miệng, khẩu ngữ
spread|v.|B1|7|lan rộng, truyền bá, phết (bơ)
spring|v.|B1|15|nhảy lò cò, bật nảy, xuất hiện đột ngột
stadium|n.|B1|6|sân vận động
staff|n.|B1|1|đội ngũ nhân viên
standard|n., adj.|B1|10|tiêu chuẩn, chuẩn mực
state|adj., v.|B1|18|thuộc nhà nước, phát biểu, tuyên bố
statistic|n.|B1|9|con số thống kê
statue|n.|B1|10|bức tượng
stick (push into/attach)|v.|B1|7|dán vào, đâm vào, gắn chặt
stick (piece of wood)|n.|B1|15|cái gậy, nhánh củi
still|adj.|B1|12|đứng yên, tĩnh lặng
store|v.|B1|11|lưu trữ, tích trữ dữ liệu/hàng
stranger|n.|B1|5|người lạ, người không quen
freeze|v.|B1|7|đóng băng, đông lạnh
frequently|adv.|B1|16|thường xuyên, liên tục
friendship|n.|B1|5|tình bạn
frighten|v.|B1|7|làm khiếp sợ, hoảng hốt
frightened|adj.|B1|3|bị khiếp sợ, hoảng sợ
frightening|adj.|B1|3|đáng sợ, gây hãi hùng
frozen|adj.|B1|12|bị đóng băng, đông lạnh
fry|v.|B1|19|rán, chiên
fuel|n.|B1|9|nhiên liệu, chất đốt
function|n.|B1|9|chức năng, buổi lễ trang trọng
fur|n.|B1|14|lông thú, da lông thú
further|adv.|B1|0|hơn nữa, xa hơn nữa
garage|n.|B1|13|nhà xe, xưởng sửa xe ô tô
gather|v.|B1|7|tụ họp, thu thập, gặt hái
generally|adv.|B1|0|nhìn chung, thông thường
generation|n.|B1|5|thế hệ
generous|adj.|B1|3|rộng lượng, hào phóng
gentle|adj.|B1|3|dịu dàng, nhẹ nhàng
gentleman|n.|B1|5|quý ông
ghost|n.|B1|6|con ma, bóng ma
giant|adj., n.|B1|12|khổng lồ, người khổng lồ
glad|adj.|B1|3|vui mừng, hân hoan
global|adj.|B1|12|mang tính toàn cầu
glove|n.|B1|14|găng tay
strength|n.|B1|10|sức mạnh, thế mạnh
string|n.|B1|10|sợi dây sợi chỉ
strongly|adv.|B1|0|một cách mạnh mẽ, mãnh liệt
studio|n.|B1|6|phòng thu, xưởng phim, căn hộ studio
stuff|n.|B1|10|đồ đạc, thứ, chuyện vặt
substance|n.|B1|9|chất, vật chất, cốt lõi
successfully|adv.|B1|0|một cách thành công
sudden|adj.|B1|12|đột ngột, bất ngờ
suffer|v.|B1|7|chịu đựng đau đớn, đau khổ
suit|v.|B1|14|phù hợp với, vừa vặn với
suitable|adj.|B1|12|phù hợp, thích hợp
summarize|v.|B1|8|tóm tắt, sơ lược
summary|n.|B1|8|bản tóm tắt
supply|n., v.|B1|1|nguồn cung cấp, cung ứng
supporter|n.|B1|10|người ủng hộ, cổ động viên
surely|adv.|B1|0|chắc chắn là, dĩ nhiên
surface|n.|B1|10|bề mặt, diện mạo bên ngoài
survive|v.|B1|7|sống sót, tồn tại qua khó khăn
swim|n.|B1|6|đợt bơi, hoạt động bơi
switch|v.|B1|9|hoán đổi, bật tắt công tắc
symptom|n.|B1|2|triệu chứng bệnh
tail|n.|B1|15|cái đuôi
talent|n.|B1|10|tài năng, thiên bẩm
go|n.|B1|10|bàn cờ, lượt đi (trong trò chơi)
goods|n.|B1|11|hàng hóa
grade|n.|B1|8|điểm số, lớp học (cấp học)
graduate|n., v.|B1|8|người tốt nghiệp, tốt nghiệp
grain|n.|B1|19|ngũ cốc, hạt thóc
grateful|adj.|B1|3|biết ơn
growth|n.|B1|10|sự tăng trưởng, phát triển
guard|n., v.|B1|10|bảo vệ, lính canh, canh gác
guilty|adj.|B1|3|có tội, tội lỗi, áy náy
hand|v.|B1|2|đưa cho, trao tay
hang|v.|B1|7|treo lên, móc vào
happiness|n.|B1|3|sự hạnh phúc, niềm vui
hardly|adv.|B1|0|hầu như không, hiếm khi
hate|n.|B1|3|sự căm ghét, lòng thù hận
head|v.|B1|2|dẫn đầu, hướng về phía
headline|n.|B1|10|tiêu đề bài báo, tin chính
heating|n.|B1|13|hệ thống sưởi, sự sưởi ấm
heavily|adv.|B1|0|một cách nặng nề, dữ dội
helicopter|n.|B1|4|máy bay trực thăng
highlight|v., n.|B1|7|làm nổi bật, điểm nhấn
highly|adv.|B1|0|đánh giá cao, rất nhiều
hire|v.|B1|7|thuê, mướn (ngắn hạn)
historic|adj.|B1|12|có tính chất lịch sử, cổ kính
talented|adj.|B1|12|tài năng, có năng khiếu
tape|n.|B1|13|băng dính, băng dệt, băng cassette
tax|n., v.|B1|11|thuế, đánh thuế
technical|adj.|B1|9|thuộc về kỹ thuật, chuyên môn
technique|n.|B1|9|kỹ thuật, phương pháp kỹ xảo
tend|v.|B1|7|có xu hướng, chăm sóc
tent|n.|B1|13|lều trại
that|adv.|B1|0|đến mức như thế, như vậy
theirs|pron.|B1|17|của họ (đại từ sở hữu)
theme|n.|B1|10|chủ đề, đề tài chủ đạo
theory|n.|B1|9|lý thuyết, học thuyết
therefore|adv.|B1|0|vì vậy, do đó
this|adv.|B1|0|mức độ như thế này
though|conj., adv.|B1|17|mặc dù, tuy nhiên
throat|n.|B1|2|cổ họng
throughout|prep., adv.|B1|17|xuyên suốt, khắp mọi nơi
tight|adj.|B1|12|chặt chẽ, chật, khít
tin|n.|B1|13|hộp thiếc, thiếc
tiny|adj.|B1|12|nhỏ xíu, tí hon
tip|v.|B1|7|nghiêng, đổ, tiền típ
toe|n.|B1|2|ngón chân
tongue|n.|B1|2|cái lưỡi, ngôn ngữ
total|adj., n.|B1|12|tổng cộng, toàn bộ
totally|adv.|B1|0|một cách hoàn toàn
historical|adj.|B1|12|thuộc về lịch sử, liên quan lịch sử
honest|adj.|B1|3|trung thực, chân thật
horrible|adj.|B1|3|kinh khủng, đáng ghét
horror|n.|B1|6|nỗi kinh hoàng, phim kinh dị
host|n.|B1|5|chủ nhà, MC, máy chủ
hunt|v.|B1|7|săn bắn, tìm kiếm
hurricane|n.|B1|15|trận bão lớn, cuồng phong
hurry|n., v.|B1|10|sự vội vã, giục giã, làm vội
identity|n.|B1|10|danh tính, bản sắc
ignore|v.|B1|7|lờ đi, phớt lờ
illegal|adj.|B1|18|bất hợp pháp
imaginary|adj.|B1|12|tưởng tượng, không có thật
immediate|adj.|B1|16|lập tức, tức thì, trực tiếp
immigrant|n.|B1|18|dân nhập cư
impact|n., v.|B1|10|tác động, sự va chạm, ảnh hưởng mạnh
import|n., v.|B1|11|hàng nhập khẩu, nhập khẩu
importance|n.|B1|10|tầm quan trọng
impression|n.|B1|10|ấn tượng
impressive|adj.|B1|3|đầy ấn tượng, hùng vĩ
improvement|n.|B1|10|sự cải thiện, tiến bộ
incredibly|adv.|B1|0|một cách đáng kinh ngạc, vô cùng
indeed|adv.|B1|0|thực sự, quả thực
indicate|v.|B1|7|chỉ ra, biểu thị
indirect|adj.|B1|12|gián tiếp
indoor|adj.|B1|12|trong nhà
touch|n.|B1|10|sự chạm, cái chạm, sự liên lạc
tour|v.|B1|4|đi tham quan, lưu diễn
trade|n., v.|B1|11|thương mại, buôn bán, trao đổi
translate|v.|B1|8|dịch, biên dịch
translation|n.|B1|8|bản dịch, sự dịch thuật
transport|v.|B1|4|vận chuyển, chuyên chở
treat|v.|B1|7|đối xử, điều trị bệnh, thết đãi
treatment|n.|B1|2|sự điều trị, cách đối xử
trend|n.|B1|10|xu hướng, trào lưu
trick|n., v.|B1|10|mẹo, thủ thuật, trò lừa gạt
truth|n.|B1|10|sự thật, chân lý
tube|n.|B1|13|ống tuýp, đường ống
type|v.|B1|7|gõ máy chữ, đánh máy
typically|adv.|B1|0|một cách điển hình, thông thường
tyre|n.|B1|4|lốp xe
ugly|adj.|B1|12|xấu xí, tồi tệ
unable|adj.|B1|12|không thể, bất lực
uncomfortable|adj.|B1|12|không thoải mái, bất tiện
underwear|n.|B1|14|đồ lót
unemployed|adj.|B1|1|thất nghiệp
unemployment|n.|B1|1|sự thất nghiệp, nạn thất nghiệp
unfair|adj.|B1|12|bất công, không công bằng
union|n.|B1|18|liên đoàn, hiệp hội, sự hợp nhất
unless|conj.|B1|17|trừ khi, nếu không
indoors|adv.|B1|0|ở trong nhà
influence|n., v.|B1|10|sự ảnh hưởng, gây ảnh hưởng
ingredient|n.|B1|19|thành phần, nguyên liệu
injure|v.|B1|2|làm bị thương, tổn hại
injured|adj.|B1|2|bị thương
innocent|adj.|B1|12|vô tội, ngây thơ
intelligence|n.|B1|3|trí thông minh
intend|v.|B1|7|dự định, có ý muốn
intention|n.|B1|10|ý định, mục đích
invest|v.|B1|11|đầu tư
investigate|v.|B1|7|điều tra, nghiên cứu sâu
involved|adj.|B1|12|có dính líu, có tham gia
iron|n., v.|B1|13|bàn là, sắt, là quần áo
issue|n.|B1|10|vấn đề, sự phát hành, số báo
journal|n.|B1|10|tạp chí chuyên ngành, nhật ký công tác
judge|n., v.|B1|18|thẩm phán, giám khảo, đánh giá
keen|adj.|B1|3|đam mê, sắc bén, nhạy bén
key|v.|B1|13|nhập liệu bằng phím, bấm phím
keyboard|n.|B1|9|bàn phím
kick|v., n.|B1|7|đá, cú đá
killing|n.|B1|18|vụ giết người, sự tàn sát
kind (caring)|adj.|B1|3|tử tế, tốt bụng
kiss|v., n.|B1|7|hôn, nụ hôn
knock|n.|B1|10|tiếng gõ cửa, cú va chạm
label|n., v.|B1|10|nhãn mác, dán nhãn
unlike|prep.|B1|17|không giống như, khác với
unlikely|adj.|B1|12|ít có khả năng xảy ra, khó xảy ra
unnecessary|adj.|B1|12|không cần thiết
unpleasant|adj.|B1|12|khó chịu, đáng ghét
update|v., n.|B1|9|cập nhật, bản cập nhật
upon|prep.|B1|17|trên, ngay sau khi
upset|adj., v.|B1|3|buồn bã, thất vọng, làm đảo lộn
used|adj.|B1|12|đã qua sử dụng, cũ
used|adj.|B1|12|quen với việc gì
valuable|adj.|B1|11|có giá trị, quý báu
value|n.|B1|11|giá trị, ý nghĩa
various|adj.|B1|12|đa dạng, nhiều loại khác nhau
version|n.|B1|9|phiên bản
victim|n.|B1|18|nạn nhân
view|v.|B1|7|quan sát, xem xét, đánh giá
viewer|n.|B1|10|người xem, khán giả truyền hình
violent|adj.|B1|18|bạo lực, hung bạo
volunteer|n., v.|B1|18|tình nguyện viên, xung phong làm
vote|n., v.|B1|18|lá phiếu, sự bỏ phiếu, bỏ phiếu
warm|v.|B1|7|làm ấm lên
warn|v.|B1|7|cảnh báo, báo trước
warning|n.|B1|10|lời cảnh báo
waste|n., v., adj.|B1|10|chất thải, lãng phí, uổng phí
water|v.|B1|7|tưới nước (cây), chảy nước mắt
wave|v.|B1|15|vẫy tay, gợn sóng
weapon|n.|B1|18|vũ khí
laboratory|n.|B1|9|phòng thí nghiệm
lack|n., v.|B1|10|sự thiếu hụt, thiếu thốn
latest|adj.|B1|16|mới nhất, gần đây nhất
lay|v.|B1|7|đặt, để nằm, đẻ trứng
layer|n.|B1|9|lớp, tầng (vật chất)
lead|n.|B1|10|vị trí dẫn đầu, dây dắt, chì
leading|adj.|B1|12|hàng đầu, dẫn đầu
leaf|n.|B1|15|chiếc lá
leather|n.|B1|14|da thuộc, bằng da
legal|adj.|B1|18|thuộc pháp luật, hợp pháp
leisure|n.|B1|10|thời gian rảnh rỗi, giải trí
length|n.|B1|10|chiều dài, bề dài
level|adj.|B1|12|phẳng, bằng nhau
lie (tell a lie)|v., n.|B1|7|nói dối, lời nói dối
weigh|v.|B1|2|cân nặng, cân nhắc
western|adj.|B1|12|thuộc về phương tây
whatever|det., pron.|B1|17|bất cứ cái gì, sao cũng được
whenever|conj.|B1|17|bất cứ khi nào
whether|conj.|B1|17|liệu rằng... có hay không
while|n.|B1|16|một lát, một khoảng thời gian
whole|n.|B1|10|toàn thể, toàn bộ cái gì
will|n.|B1|10|ý chí, di chúc
win|n.|B1|6|chiến thắng, trận thắng
wing|n.|B1|15|cánh (chim, máy bay), phe phái
within|prep.|B1|17|trong vòng, ở trong phạm vi
wonder|v., n.|B1|7|tự hỏi, băn khoăn, kỳ quan
wool|n.|B1|14|len, sợi len
worldwide|adj., adv.|B1|12|khắp thế giới, trên toàn cầu
worry|n.|B1|3|mối lo âu, sự lo lắng
worse|adv.|B1|0|tồi tệ hơn (so sánh hơn)
worst|adv.|B1|0|tồi tệ nhất (so sánh nhất)
worth|adj.|B1|12|đáng giá, có giá trị bằng
written|adj.|B1|12|bằng văn bản, viết tay
wrong|adv.|B1|0|một cách sai lầm, trật lết
yard|n.|B1|13|cái sân, thước Anh (0.91m)
young|n.|B1|10|những người trẻ, con non (động vật)
youth|n.|B1|5|tuổi trẻ, thanh xuân, giới trẻ
abandon|v.|B2|7|từ bỏ, bỏ rơi
absolute|adj.|B2|12|tuyệt đối, hoàn toàn
academic|n.|B2|8|học giả, viện sĩ
acceptable|adj.|B2|12|có thể chấp nhận được
accompany|v.|B2|7|đi cùng, hộ tống, kèm theo
account|v.|B2|11|giải thích, chiếm tỷ lệ
accuse|v.|B2|18|buộc tội, tố cáo
acquire|v.|B2|7|gặt hái được, thu mua, có được
actual|adj.|B2|12|thực tế, thực sự
adapt|v.|B2|7|thích nghi, phỏng tác (phim)
additional|adj.|B2|12|bổ sung, thêm vào
address|v.|B2|7|giải quyết (vấn đề), phát biểu trước
administration|n.|B2|10|sự quản lý, ban quản trị, chính quyền
adopt|v.|B2|7|nhận nuôi, áp dụng phương pháp
advance|n., v., adj.|B2|10|sự tiến bộ, ứng trước, tiến lên
affair|n.|B2|10|vụ việc, công chuyện, mối quan hệ lén lút
afterwards|adv.|B2|16|về sau, sau đấy
agency|n.|B2|1|đại lý, cơ quan, môi giới
agenda|n.|B2|10|chương trình nghị sự, nhật trình
justice|n.|B2|18|sự công bằng, công lý, tư pháp
justify|v.|B2|7|bào chữa, biện minh cho hành động
labour|n.|B2|1|lao động, công việc chân tay, nhân công
landscape|n.|B2|15|phong cảnh, cảnh quan thiên nhiên
largely|adv.|B2|0|phần lớn, chủ yếu là
latest|n.|B2|16|tin tức mới nhất, sản phẩm mới ra
launch|v., n.|B2|7|hạ thủy, phóng (tên lửa), khai trương, tung ra
leadership|n.|B2|10|ban lãnh đạo, năng lực lãnh đạo
league|n.|B2|6|liên minh, giải đấu thể thao
lean|v.|B2|7|dựa vào, nghiêng người, tựa vào
leave|n.|B2|10|sự nghỉ phép, phép nghỉ việc
level|v.|B2|7|san bằng, làm phẳng, đưa về mức ngang
licence|n.|B2|10|giấy phép, bằng lái, sự cấp phép
limited|adj.|B2|12|bị hạn chế, có giới hạn, hữu hạn
line|v.|B2|7|lót vải, kẻ dòng, xếp hàng dọc
lively|adj.|B2|12|sống động, tràn đầy sinh lực, náo nhiệt
aggressive|adj.|B2|3|hung hăng, tháo vát, xông xáo
aid|n., v.|B2|10|sự viện trợ, viện trợ, giúp đỡ
aircraft|n.|B2|4|máy bay, phi cơ (nói chung)
alarm|v.|B2|7|làm cho hoảng sợ, báo động
alter|v.|B2|7|thay đổi, sửa đổi (quần áo)
amount|v.|B2|7|lên tới, chung quy là
anger|n.|B2|3|sự tức giận, phẫn nộ
angle|n.|B2|10|góc độ, khía cạnh nhìn nhận
anniversary|n.|B2|16|ngày kỷ niệm
annual|adj.|B2|16|hàng năm, thường niên
anxious|adj.|B2|3|lo lắng, bồn chồn, khao khát
apparent|adj.|B2|12|rõ ràng, bề ngoài có vẻ
apparently|adv.|B2|0|hình như, nghe có vẻ là
appeal|n., v.|B2|10|sự kháng cáo, sức hút, kêu gọi
approach|n., v.|B2|10|sự tiếp cận, tiếp cận, lại gần
appropriate|adj.|B2|12|thích hợp, thích đáng
approval|n.|B2|10|sự phê duyệt, tán thành
approve|v.|B2|7|phê chuẩn, tán thành
arise|v.|B2|7|phát sinh, nảy sinh
armed|adj.|B2|18|có vũ trang
arms|n.|B2|18|vũ khí, binh giới
artificial|adj.|B2|12|nhân tạo, giả tạo
artistic|adj.|B2|12|mang tính nghệ thuật, có khiếu thẩm mỹ
load|n., v.|B2|10|vật nặng, gánh nặng, chất lên, tải dữ liệu
loan|n.|B2|11|khoản vay, tiền cho vay
logical|adj.|B2|12|hợp lô-gíc, hợp lý
long-term|adj., adv.|B2|12|dài hạn, lâu dài
loose|adj.|B2|12|lỏng lẻo, rộng thùng thình, thả rông
lord|n.|B2|10|chúa tể, quý tộc, vương gia
low|n.|B2|10|mức thấp, kỷ lục thấp điểm
lower|v.|B2|7|hạ thấp xuống, giảm bớt giá trị
lung|n.|B2|2|lá phổi
maintain|v.|B2|7|duy trì, bảo dưỡng máy móc
majority|n.|B2|10|đa số, phần lớn
make|n.|B2|10|nhãn hiệu, kiểu dáng chế tạo
map|v.|B2|4|vẽ bản đồ, hoạch định sơ đồ
mass|n., adj.|B2|10|quần chúng, khối, số đông, đại trà
massive|adj.|B2|12|khổng lồ, sừng sững, to lớn
master|n., v.|B2|10|bậc thầy, thạc sĩ, làm chủ, tinh thông
matching|adj.|B2|12|trùng khớp, đồng bộ, vừa vặn nhau
material|adj.|B2|12|thuộc vật chất, hữu hình
maximum|adj., n.|B2|12|tối đa, mức cực đại
means|n.|B2|10|phương tiện, cách thức để làm gì
measurement|n.|B2|10|sự đo lường, kích thước đo được
ashamed|adj.|B2|3|xấu hổ, hổ thẹn
aspect|n.|B2|10|khía cạnh, diện mạo
assess|v.|B2|7|đánh giá, định giá
assessment|n.|B2|10|sự đánh giá, bài kiểm tra đánh giá
associate|v.|B2|7|liên tưởng, kết giao, cộng tác
associated|adj.|B2|12|có liên quan, gắn liền với
association|n.|B2|10|hiệp hội, sự liên kết
assume|v.|B2|7|giả định, cho là, đảm nhận (trách nhiệm)
attempt|n., v.|B2|10|sự cố gắng, nỗ lực làm gì
back|v.|B2|7|lùi lại, ủng hộ, chống lưng
bacteria|n.|B2|2|vi khuẩn
bar|v.|B2|7|chặn đường, ngăn cấm
barrier|n.|B2|10|rào cản, chướng ngại vật
basically|adv.|B2|0|về cơ bản, chủ yếu là
battle|v.|B2|18|chiến đấu, đánh vật với khó khăn
beat|n.|B2|6|nhịp điệu, tiếng đập, tuyến đường tuần tra
beg|v.|B2|7|van xin, ăn xin
being|n.|B2|10|sinh vật, sự tồn tại, con người
bent|adj.|B2|12|bị cong, khiếu, xu hướng
bet|v., n.|B2|7|cá cược, tiền cá độ
beyond|prep., adv.|B2|17|vượt ra ngoài, vượt quá
bill|v.|B2|11|gửi hóa đơn, lập danh mục
medium|n.|B2|10|phương tiện truyền thông, môi trường nuôi cấy
melt|v.|B2|7|tan chảy, nung chảy
military|adj., n.|B2|18|thuộc quân đội, binh nghiệp
mineral|n.|B2|9|khoáng chất, khoáng sản
minimum|adj., n.|B2|12|tối thiểu, mức cực tiểu
minister|n.|B2|18|bộ trưởng, mục sư
minor|adj.|B2|12|nhỏ, thứ yếu, không quan trọng
minority|n.|B2|18|thiểu số, nhóm thiểu số
mission|n.|B2|10|sứ mệnh, nhiệm vụ đặc phái
mistake|v.|B2|7|nhầm lẫn ai/cái gì với ai
mixed|adj.|B2|12|lẫn lộn, hỗn hợp pha trộn
model|v.|B2|7|làm mẫu, tạo dáng, mô hình hóa
modify|v.|B2|7|sửa đổi, thay đổi nhẹ để phù hợp
monitor|n., v.|B2|9|màn hình máy tính, lớp trưởng, giám sát
moral|adj., n.|B2|12|thuộc đạo đức, luân lý, bài học đạo đức
motor|n., adj.|B2|4|động cơ, thuộc về mô-tơ
mount|v.|B2|7|gắn vào, cưỡi ngựa, leo lên, tăng dần
multiple|adj.|B2|12|nhiều, phức tạp, đa dạng
multiply|v.|B2|7|nhân lên, làm tăng lên số lượng, phép nhân
mysterious|adj.|B2|12|huyền bí, thần bí, bí ẩn
bitter|adj.|B2|12|đắng cay, cay cú, rét buốt
blame|v., n.|B2|7|đổ lỗi, lời khiến trách
blind|adj.|B2|2|mù lòa, mù quáng
bond|n.|B2|10|mối liên kết, trái phiếu, giao kèo
border|v.|B2|4|giáp ranh, cận kề biên giới
breast|n.|B2|2|ngực (phụ nữ), bầu vú
brief|adj.|B2|12|ngắn gọn, vắn tắt
broad|adj.|B2|12|rộng lớn, bao quát
broadcast|v., n.|B2|7|phát sóng, chương trình phát thanh
budget|n.|B2|11|ngân sách, quỹ chi tiêu
bullet|n.|B2|10|đầu đạn, viên đạn súng
bunch|n.|B2|10|chùm, bó, nải (chuối)
burn|n.|B2|10|vết bỏng, vết cháy
bush|n.|B2|15|bụi cây, bụi rậm
but|prep.|B2|17|ngoại trừ, trừ ra (dùng sau all/no)
cable|n.|B2|9|dây cáp, cáp điện quang
calculate|v.|B2|9|tính toán, dự tính
cancel|v.|B2|7|hủy bỏ, xóa lịch
capable|adj.|B2|12|có năng lực, có tài thừa hành
capacity|n.|B2|10|sức chứa, dung tích, năng suất
capture|v., n.|B2|7|bắt giữ, đoạt lấy, thu giữ hình ảnh
cast|n., v.|B2|6|dàn diễn viên, đúc khuôn, quăng ném
catch|n.|B2|10|mớ cá đánh được, sự bắt lấy, chốt cài
narrow|v.|B2|7|thu hẹp lại, giảm phạm vi
national|n.|B2|18|công dân của một nước
neat|adj.|B2|12|ngăn nắp, gọn gàng, tinh khiết
negative|n.|B2|10|lời phủ định, phim âm bản, mặt tiêu cực
nerve|n.|B2|10|dây thần kinh, lòng dũng cảm, sự to gan
nevertheless|adv.|B2|0|tuy nhiên, dù vậy
nightmare|n.|B2|10|cơn ác mộng, điều kinh hoàng
notion|n.|B2|10|quan niệm, ý niệm, khái niệm khái quát
numerous|adj.|B2|12|đông đảo, nhiều vô kể
obey|v.|B2|7|vâng lời, tuân theo quy định
object|v.|B2|7|phản đối, chống đối
objective|n., adj.|B2|10|mục tiêu, khách quan
obligation|n.|B2|10|nghĩa vụ, bổn phận bắt buộc
observation|n.|B2|10|sự quan sát, lời nhận xét theo dõi
observe|v.|B2|7|quan sát, tuân thủ (luật), cử hành lễ
obtain|v.|B2|7|đạt được, có được bằng nỗ lực
occasionally|adv.|B2|16|thỉnh thoảng, đôi khi
offence|n.|B2|10|hành vi phạm tội, sự xúc phạm
offend|v.|B2|7|xúc phạm, làm mếch lòng, phạm luật
offensive|adj.|B2|12|gây xúc phạm, thô lỗ, sự tấn công
official|n.|B2|18|viên chức, công chức nhà nước
cell|n.|B2|2|tế bào, phòng giam, phòng nhỏ
chain|v.|B2|7|xích lại, trói buộc vào nhau
chair|v.|B2|13|chủ trì (cuộc họp)
chairman|n.|B2|10|chủ tịch (hội đồng)
challenge|v.|B2|7|thách thức, phản đối tính đúng đắn
characteristic|n., adj.|B2|10|đặc trưng, nét đặc thù
chart|v.|B2|7|vẽ biểu đồ, lập kế hoạch lộ trình
chief|adj., n.|B2|12|chính, yếu nhân, thủ lĩnh
circumstance|n.|B2|10|hoàn cảnh, trường hợp tình huống
cite|v.|B2|7|trích dẫn (luận cứ), biểu dương
citizen|n.|B2|18|công dân
civil|adj.|B2|18|thuộc dân sự, lịch sự, công dân
classic|adj., n.|B2|12|kinh điển, tác phẩm kinh điển
close|n.|B2|10|phần kết thúc, sự bế mạc
closely|adv.|B2|0|một cách chặt chẽ, kỹ lưỡng
collapse|v., n.|B2|7|sụp đổ, đổ sụp, sự suy sụp
combination|n.|B2|10|sự kết hợp, tổ hợp
comfort|n., v.|B2|10|sự an ủi, tiện nghi, an ủi
command|n., v.|B2|10|mệnh lệnh, quyền chỉ huy, ra lệnh
commission|n., v.|B2|10|tiền hoa hồng, ủy ban, ủy nhiệm
commitment|n.|B2|10|sự cam kết, tận tụy
committee|n.|B2|10|ủy ban, hội đồng ban ngành
commonly|adv.|B2|0|một cách phổ biến, thông thường
opening|n.|B2|10|khe hở, lễ khai mạc, vị trí việc làm trống
operate|v.|B2|7|
opponent|n.|B2|18|đối thủ, người phản đối
oppose|v.|B2|18|phản đối, kháng cự
opposed|adj.|B2|12|tương phản, chống đối lại
opposition|n.|B2|18|sự phản đối, phe đối lập
organ|n.|B2|2|cơ quan (trong cơ thể), đàn phong cầm
origin|n.|B2|10|nguồn gốc, căn nguyên
otherwise|adv.|B2|0|nếu không thì, mặt khác
outcome|n.|B2|10|kết quả, đầu ra
outer|adj.|B2|12|thuộc bên ngoài, ngoài rìa
outline|n., v.|B2|10|đề cương, phác thảo, dàn ý
overall|adj., adv.|B2|12|tổng thể, nhìn chung toàn bộ
owe|v.|B2|7|mắc nợ, biết ơn ai vì điều gì
pace|n., v.|B2|10|tốc độ bước đi, nhịp độ, đi qua đi lại
package|v.|B2|13|đóng gói, đóng kiện hàng
panel|n.|B2|10|bảng điều khiển, hội đồng chuyên gia
parliament|n.|B2|18|nghị viện, quốc hội
participant|n.|B2|10|người tham gia, thành viên tham dự
partly|adv.|B2|0|một cách phần nào đó, không hoàn toàn
passage|n.|B2|10|lối đi, đoạn văn trích dẫn, sự trôi qua
complex|n.|B2|10|tổ hợp, khu phức hợp
complicated|adj.|B2|12|phức tạp, rắc rối
component|n.|B2|10|thành phần, linh kiện
concentration|n.|B2|10|sự tập trung cao độ, nồng độ
concept|n.|B2|10|khái niệm, ý tưởng chủ đạo
concern|n., v.|B2|10|mối lo ngại, liên quan đến, làm lo lắng
concerned|adj.|B2|12|có liên quan, lo lắng quan tâm
conduct|v., n.|B2|7|tiến hành (khảo sát), tư cách đạo đức
confidence|n.|B2|10|lòng tự tin, sự tin cậy, bí mật
conflict|n., v.|B2|18|cuộc xung đột, mâu thuẫn, xung đột
confusing|adj.|B2|12|gây bối rối, dễ gây nhầm lẫn
conscious|adj.|B2|12|có tỉnh táo, nhận thức được
conservative|adj., n.|B2|12|bảo thủ, người theo phái bảo thủ
consideration|n.|B2|10|sự cân nhắc, sự đền bù
consistent|adj.|B2|12|nhất quán, kiên định trước sau
constant|adj.|B2|12|liên tục không đổi, hằng số
constantly|adv.|B2|0|một cách liên tục, luôn luôn
construct|v.|B2|7|xây dựng công trình, kiến tạo
construction|n.|B2|10|sự xây dựng, công trình xây dựng
contemporary|adj.|B2|12|đương đại, cùng thời
patient|adj.|B2|2|kiên nhẫn, nhẫn nại
pension|n.|B2|11|tiền lương hưu
permanent|adj.|B2|16|lâu dài, vĩnh viễn, thường trú
permit|v., n.|B2|7|cho phép, cấp phép, giấy phép
perspective|n.|B2|10|góc nhìn, viễn cảnh, luật xa gần
phase|n.|B2|10|giai đoạn, thời kỳ tiến triển
phenomenon|n.|B2|10|hiện tượng (tự nhiên/xã hội)
philosophy|n.|B2|10|triết học, triết lý sống
pick|n.|B2|10|sự lựa chọn, cái cuốc chim
picture|v.|B2|6|hình dung ra, vẽ nên bức tranh
pile|n., v.|B2|10|chồng, đống, chất chồng lên
pitch|n.|B2|6|sân cỏ đấu bóng, cao độ giọng, hắc ín
plain|adj.|B2|12|đơn giản, trơn (không họa tiết), đồng bằng
plot|v.|B2|6|âm mưu, vẽ sơ đồ, lập cốt truyện
pointed|adj.|B2|12|nhọn, sắc sảo, châm biếm
popularity|n.|B2|10|sự phổ biến, tính đại chúng
pose|v.|B2|7|tạo dáng chụp ảnh, đặt ra (thử thách/ nguy cơ)
position|v.|B2|7|đặt vào vị trí, định vị
positive|n.|B2|10|mặt tích cực, lời khẳng định
possess|v.|B2|7|sở hữu, chiếm hữu, ám ảnh
contest|n., v.|B2|6|cuộc thi, tranh đấu giành quyền
contract|n., v.|B2|1|hợp đồng, co lại, nhiễm bệnh
contribute|v.|B2|7|đóng góp, cống hiến
contribution|n.|B2|10|sự đóng góp, phần cống hiến
convert|v.|B2|7|chuyển đổi (tiền, dạng), cải đạo
convinced|adj.|B2|12|tin chắc, được thuyết phục hoàn toàn
core|n., adj.|B2|10|lõi, cốt lõi, trọng tâm
corporate|adj.|B2|1|thuộc về doanh nghiệp, tập đoàn
council|n.|B2|18|hội đồng
county|n.|B2|18|hạt, quận (đơn vị hành chính)
courage|n.|B2|3|lòng dũng cảm, sự can đảm
crash|n., v.|B2|10|vụ va chạm, sập mạng, đâm sầm vào
creation|n.|B2|10|sự tạo ra, tác phẩm sáng tạo
creature|n.|B2|15|sinh vật, tạo vật
credit|v.|B2|11|tin rằng, gán cho, cộng tiền vào tài khoản
crew|n.|B2|10|phi hành đoàn, tổ lái, đội thợ
crisis|n.|B2|18|cuộc khủng hoảng
criterion|n.|B2|10|tiêu chí, tiêu chuẩn xét duyệt
critic|n.|B2|10|nhà phê bình
critical|adj.|B2|12|chỉ trích, nguy cấp, mang tính phản biện
criticism|n.|B2|10|sự phê bình, lời chỉ trích
criticize|v.|B2|7|chỉ trích, phê phán
potential|adj., n.|B2|12|tiềm năng, khả năng triển vọng
power|v.|B2|7|cấp năng lượng cho máy móc
praise|n., v.|B2|10|lời khen ngợi, ca ngợi, tán dương
pregnant|adj.|B2|2|mang thai, có bầu
preparation|n.|B2|10|sự chuẩn bị, chất pha chế sẵn
presence|n.|B2|10|sự hiện diện, có mặt, phong thái uy nghi
preserve|v.|B2|7|bảo tồn, giữ gìn, mứt quả
price|v.|B2|11|định giá cả, gắn mác giá
prime|adj.|B2|12|chủ yếu, hàng đầu, thời kỳ hoàng kim
principle|n.|B2|10|nguyên tắc, đạo lý cốt lõi
print|n.|B2|9|chữ in, bản in, dấu vết in ấn
priority|n.|B2|10|sự ưu tiên, quyền ưu tiên trước
privacy|n.|B2|10|sự riêng tư, đời tư bí mật
procedure|n.|B2|10|thủ tục, quy trình thực hiện
process|v.|B2|7|xử lý dữ liệu/hồ sơ, chế biến thức ăn
produce|n.|B2|10|nông sản, sản vật sản xuất
professional|n.|B2|1|chuyên gia, người làm việc chuyên nghiệp
progress|v.|B2|7|tiến triển, tiến bộ, phát triển
project|v.|B2|1|phóng hình ảnh, dự kiến con số
proof|n.|B2|10|bằng chứng, chứng cứ, bản in thử
proposal|n.|B2|10|đề xuất, lời cầu hôn
crop|n.|B2|15|vụ mùa, thu hoạch, cắt xén (ảnh)
crucial|adj.|B2|12|cốt yếu, quyết định, mang tính sống còn
cure|v., n.|B2|2|chữa trị, phương thuốc điều trị
current|n.|B2|10|dòng chảy (nước, điện), luồng tư tưởng
curve|n., v.|B2|10|đường cong, uốn cong
curved|adj.|B2|12|cong, được uốn cong
date|v.|B2|16|ghi ngày tháng, hẹn hò với ai
debate|n., v.|B2|10|cuộc tranh luận, tranh biện
debt|n.|B2|11|món nợ
decent|adj.|B2|12|lịch sự, tử tế, đứng đắn, khá tốt
declare|v.|B2|7|tuyên bố, khai báo hải quan
decline|v., n.|B2|7|suy giảm, từ chối khéo, sự sa sút
decoration|n.|B2|10|đồ trang trí, sự trang hoàng
decrease|v., n.|B2|7|giảm bớt, sự suy giảm
deeply|adv.|B2|0|một cách sâu sắc, vô cùng
defeat|v., n.|B2|7|đánh bại, trận thua, thất bại
defence|n.|B2|10|sự phòng thủ, lời biện hộ, quốc phòng
defend|v.|B2|7|phòng thủ, bảo vệ, biện hộ
delay|v., n.|B2|7|trì hoãn, sự chậm trễ
deliberate|adj.|B2|12|cố ý, có tính toán, thong thả
deliberately|adv.|B2|0|một cách cố ý, chủ tâm
propose|v.|B2|7|đề xuất, kiến nghị, cầu hôn
prospect|n.|B2|10|triển vọng, viễn cảnh tương lai
protection|n.|B2|10|sự bảo vệ, che chở
psychologist|n.|B2|2|nhà tâm lý học
psychology|n.|B2|2|tâm lý học, tâm lý
publication|n.|B2|1|sự xuất bản, ấn phẩm
pupil|n.|B2|5|học sinh tiểu học, con ngươi mắt
purchase|n., v.|B2|11|sự mua sắm, hàng mua được, mua
pure|adj.|B2|12|tinh khiết, trong lành, thuần túy
pursue|v.|B2|7|theo đuổi mục tiêu, đuổi bắt tội phạm
range|v.|B2|7|biến động trong phạm vi, sắp xếp thành dãy
rank|n., v.|B2|10|thứ hạng, xếp hạng, cấp bậc
rapid|adj.|B2|12|nhanh chóng, mau lẹ
rapidly|adv.|B2|0|một cách nhanh chóng, mau chóng
rate|v.|B2|7|đánh giá, xếp hạng cấp độ
raw|adj.|B2|19|sống (chưa nấu), thô (chưa chế biến)
reach|n.|B2|10|tầm với, phạm vi ảnh hưởng
realistic|adj.|B2|12|thực tế, thực tế khả thi
reasonable|adj.|B2|12|hợp lý, phải chăng (giá cả)
recall|v.|B2|7|gợi nhớ lại, triệu hồi hàng lỗi
recover|v.|B2|2|bình phục, lấy lại được vốn
reduction|n.|B2|10|sự cắt giảm, hạ giá
delight|v., n.|B2|7|làm vui lòng, niềm hân hoan
delighted|adj.|B2|3|rất vui mừng, vui sướng
delivery|n.|B2|10|sự giao hàng, sự phát biểu bài nói
demand|n., v.|B2|10|nhu cầu, đòi hỏi, yêu cầu gay gắt
demonstrate|v.|B2|7|chứng minh, thể hiện, biểu tình phản đối
deny|v.|B2|7|phủ nhận, từ chối cấp quyền
depressed|adj.|B2|3|chán nản, bị trầm cảm, trì trệ (kinh tế)
depressing|adj.|B2|3|gây thất vọng, làm nản lòng
depth|n.|B2|10|độ sâu, chiều sâu trí tuệ
desert|v.|B2|15|ruồng bỏ, đào ngũ, rời bỏ chỗ trống
deserve|v.|B2|7|xứng đáng
desire|n., v.|B2|3|niềm khao khát, thèm muốn, ước ao
desperate|adj.|B2|12|tuyệt vọng, liều mạng, rất khẩn thiết
detail|v.|B2|7|trình bày chi tiết, kể tỉ mỉ
detailed|adj.|B2|12|cặn kẽ, chi tiết
detect|v.|B2|7|phát hiện ra, dò tìm thấy
dig|v.|B2|7|đào bới, xới đất
disc|n.|B2|10|đĩa tròn, đĩa đệm
discipline|n.|B2|10|kỷ luật, phương pháp rèn luyện, ngành học
discount|v.|B2|11|giảm giá, coi nhẹ thông tin
dishonest|adj.|B2|3|không trung thực, bất lương
dismiss|v.|B2|7|sa thái, giải tán, gạt bỏ ý nghĩ
regard|v., n.|B2|7|coi trọng, cái nhìn, sự quan tâm tôn trọng
regional|adj.|B2|12|thuộc vùng, miền, địa phương
register|v., n.|B2|7|đăng ký, sổ đăng ký, công-tơ-mét
regret|v., n.|B2|3|hối tiếc, lòng hối hận
regulation|n.|B2|10|quy định, điều tiết quy tắc
relatively|adv.|B2|0|tương đối, khá là
relevant|adj.|B2|12|có liên quan, thích hợp
relief|n.|B2|10|sự nhẹ nhõm, cứu trợ thiên tai
rely|v.|B2|7|dựa vào, tin cậy vào
remark|n., v.|B2|10|lời nhận xét, phê bình, nhận định
representative|n., adj.|B2|10|người đại diện, mang tính tiêu biểu
reputation|n.|B2|10|danh tiếng, uy tín
requirement|n.|B2|10|yêu cầu, điều kiện tiên quyết
rescue|v., n.|B2|18|giải cứu, sự cứu nạn
reserve|n., v.|B2|10|khu bảo tồn, dự trữ, đặt chỗ trước
resident|n., adj.|B2|10|cư dân, thuộc cư trú
resist|v.|B2|7|kháng cự, chống lại, cưỡng lại cám dỗ
resolve|v.|B2|7|giải quyết dứt điểm, kiên quyết dứt khoát
resort|n.|B2|10|khu nghỉ dưỡng, phương kế cuối cùng
retain|v.|B2|7|giữ lại, duy trì quyền sở hữu
reveal|v.|B2|7|tiết lộ, bật mí, hé lộ
display|v., n.|B2|7|trưng bày, hiển thị, cuộc triển lãm
distribute|v.|B2|7|phân phối, phân phát
distribution|n.|B2|10|sự phân phối, phân bổ
district|n.|B2|4|quận, huyện, địa hạt
divide|n.|B2|10|đường phân tách, sự chia rẽ
division|n.|B2|10|sự phân chia, phép chia, sư đoàn, phòng ban
document|v.|B2|7|ghi chép tư liệu, chứng minh bằng tài liệu
domestic|adj.|B2|12|thuộc nội địa, trong gia đình, gia cầm
dominate|v.|B2|7|thống trị, thống trị, vượt trội hơn
downwards|adv.|B2|0|hướng xuống dưới
dozen|n., det.|B2|16|một tá (12 cái)
draft|n., v.|B2|10|bản phác thảo, phác thảo, dự thảo
drag|v.|B2|7|kéo lê, kéo kéo chuột
dramatic|adj.|B2|12|kịch tính, đột ngột, gây ấn tượng sâu sắc
edit|v.|B2|7|biên tập, chỉnh sửa văn bản
edition|n.|B2|10|ấn bản, phiên bản xuất bản
efficient|adj.|B2|12|
elderly|adj.|B2|5|cao tuổi, già cả
elect|v.|B2|7|bầu cử, tuyển lựa bằng bỏ phiếu
elsewhere|adv.|B2|0|ở một nơi nào khác
emerge|v.|B2|7|nổi lên, xuất hiện từ trong
revolution|n.|B2|10|cuộc cách mạng
reward|n., v.|B2|10|phần thưởng, ban thưởng
rhythm|n.|B2|10|nhịp điệu, tiết tấu
rid|v.|B2|7|giải thoát, tống khứ đi
root|n.|B2|10|rễ cây, nguồn gốc cốt lõi
round|n.|B2|10|hiệp đấu, vòng thi, loạt đạn
routine|adj.|B2|12|thường nhật, làm theo thói quen định kỳ
rub|v.|B2|7|cọ xát, chà xát, lau chùi
rubber|n., adj.|B2|10|cao su, cục tẩy, bằng cao su
rural|adj.|B2|15|thuộc nông thôn, làng quê
rush|v., n.|B2|7|lao vào, vội vã, sự đổ xô, giờ cao điểm
sample|v.|B2|7|thử mẫu, lấy mẫu kiểm nghiệm
satellite|n.|B2|9|vệ tinh, vệ tinh nhân tạo
satisfied|adj.|B2|3|cảm thấy hài lòng, thỏa mãn
satisfy|v.|B2|7|làm hài lòng, đáp ứng nhu cầu
saving|n.|B2|11|tiền tiết kiệm, sự cứu rỗi
scale|n.|B2|10|quy mô, cái cân, tỷ lệ bản đồ, vảy cá
schedule|v.|B2|16|lên lịch trình, sắp xếp thời gian
scheme|n.|B2|10|kế hoạch, đề án, mưu đồ lén lút
scream|v.|B2|7|sút bóng kêu lớn, tiếng thét, hét lên
screen|v.|B2|9|sàng lọc, che chở, chiếu phim
emotional|adj.|B2|3|thuộc cảm xúc, dễ cảm động, sướt mướt
emphasis|n.|B2|10|sự nhấn mạnh, tầm trọng tâm
emphasize|v.|B2|7|nhấn mạnh, làm nổi bật
enable|v.|B2|7|cho phép, kích hoạt khả năng làm gì
encounter|v., n.|B2|7|chạm chán, bắt gặp, cuộc đụng độ tình cờ
engage|v.|B2|7|thu hút tâm trí, đính hôn, tham gia vào
enhance|v.|B2|7|nâng cao, tăng cường chất lượng
enquiry|n.|B2|10|sự yêu cầu thông tin, thẩm vấn
ensure|v.|B2|7|đảm bảo, chắc chắn bảo đảm
enthusiasm|n.|B2|3|sự nhiệt huyết, lòng hăng hái
enthusiastic|adj.|B2|3|nhiệt tình, say mê
entire|adj.|B2|12|toàn bộ, trọn vẹn
entirely|adv.|B2|0|một cách hoàn toàn, trọn vẹn
equal|n.|B2|18|người/vật ngang hàng, đối thủ xứng tầm
establish|v.|B2|7|thành lập, thiết lập vững chắc
estate|n.|B2|10|điền trang, di sản, bất động sản lớn
estimate|v., n.|B2|7|ước tính, bảng dự toán ước lượng
ethical|adj.|B2|12|thuộc đạo đức, hợp luân thường đạo lý
evaluate|v.|B2|7|đánh giá giá trị, định lượng
even|adj.|B2|12|chẵn (số), bằng phẳng, thậm chí
evil|adj., n.|B2|12|độc ác, xấu xa, điều ác
seat|v.|B2|7|xếp chỗ ngồi cho ai
sector|n.|B2|10|mảng, khu vực kinh tế
secure|v., adj.|B2|7|siết chặt an ninh, bảo đảm, an toàn chắc chắn
seek|v.|B2|7|tìm kiếm, mưu cầu lợi ích
select|v.|B2|7|lựa chọn cẩn thận, tuyển chọn
selection|n.|B2|10|sự tuyển chọn, bộ tuyển tập
self|n.|B2|10|bản thân, cái tôi
senior|adj.|B2|12|cấp trên, thâm niên, người lớn tuổi hơn
sense|v.|B2|7|cảm nhận được, nhận biết lờ mờ
sensitive|adj.|B2|12|nhạy cảm, dễ bị tổn thương
sentence|v.|B2|8|kết án, tuyên án phạt
sequence|n.|B2|10|trình tự, chuỗi tiến trình
session|n.|B2|10|phiên họp, buổi làm việc/học tập
settle|v.|B2|7|định cư, giải quyết ổn thỏa tranh chấp
severe|adj.|B2|12|khốc liệt, nghiêm trọng, dữ dội
shade|n.|B2|10|bóng râm, sắc thái màu
shadow|n.|B2|10|bóng râm, cái bóng
shallow|adj.|B2|12|nông cạn, cạn, hời hợt
shame|n.|B2|3|sự xấu hổ, điều đáng tiếc
shape|v.|B2|7|định hình, nhào nặn tính cách
shelter|n., v.|B2|10|nơi trú ẩn, che chở, tị nạn
shift|v.|B2|1|dịch chuyển, thay đổi quan điểm
examination|n.|B2|8|kỳ thi, sự xem xét kiểm tra kỹ
excuse|n., v.|B2|10|lời xin lỗi, lý do bào chữa, tha thứ
executive|n., adj.|B2|1|ủy viên ban điều hành, thuộc cấp điều hành
existence|n.|B2|10|sự tồn tại, đời sống sống còn
expectation|n.|B2|10|sự kỳ vọng, mong mỏi
expense|n.|B2|11|chi phí, khoản chi tiêu
exploration|n.|B2|10|sự thám hiểm, thăm dò
expose|v.|B2|7|phơi bày, vạch trần, tiếp xúc với nguy cơ
extend|v.|B2|7|mở rộng, gia hạn, kéo dài thời gian
extent|n.|B2|10|mức độ, quy mô, phạm vi
external|adj.|B2|12|thuộc bên ngoài, ngoại vụ
extraordinary|adj.|B2|12|phi thường, khác thường, kỳ lạ
extreme|n.|B2|10|thái cực, mức độ cực đoan
facility|n.|B2|10|cơ sở vật chất, điều kiện thuận lợi
failure|n.|B2|10|sự thất bại, người thất bại, lỗi kỹ thuật
faith|n.|B2|10|niềm tin, sự trung thành, đức tin tôn giáo
fault|n.|B2|10|khuyết điểm, lỗi lầm, đường đứt gãy
favour|v.|B2|7|thiên vị, ủng hộ ai đó
feather|n.|B2|10|lông vũ, lông chim
fee|n.|B2|11|học phí, lệ phí dịch vụ
ship|v.|B2|4|vận chuyển hàng hóa, giao hàng
shock|n., v.|B2|3|sự cú sốc, làm sửng sốt kinh hoàng
shocked|adj.|B2|3|bị sốc, bàng hoàng
shooting|n.|B2|10|vụ nổ súng, buổi bắn súng/quay phim
shot|n.|B2|10|phát súng, cú sút bóng, liều tiêm, ngụm rượu
significant|adj.|B2|12|quan trọng, đáng kể, có ý nghĩa lớn
significantly|adv.|B2|0|một cách đáng kể, rõ rệt
silence|n.|B2|10|sự im lặng, sự tĩnh mịch
silk|n.|B2|14|lụa, tơ lụa
sincere|adj.|B2|3|chân thành, thật lòng
slave|n.|B2|10|nô lệ
slide|v., n.|B2|7|trượt, cầu trượt, slide thuyết trình
slight|adj.|B2|12|nhỏ nhặt, mỏng manh, thon gầy
slip|v.|B2|7|trượt chân, lẻn vào, sơ suất nhỏ
slope|n., v.|B2|10|dốc, độ dốc, nghiêng dốc
solar|adj.|B2|9|thuộc mặt trời, thái dương
somewhat|adv.|B2|0|phần nào, hơi hơi một chút
soul|n.|B2|10|tâm hồn, linh hồn
specialist|n., adj.|B2|10|chuyên gia, thuộc chuyên khoa
species|n.|B2|15|loài (sinh vật)
speed|v.|B2|7|chạy quá tốc độ, làm tăng tốc nhanh
spiritual|adj.|B2|12|thuộc tâm linh, tinh thần
feed|n.|B2|10|nguồn cấp dữ liệu, thức ăn chăn nuôi
feedback|n.|B2|10|ý kiến phản hồi, nhận xét
feel|n.|B2|3|cảm giác, xúc cảm chạm vào
fellow|adj.|B2|5|đồng nghiệp, đồng chí, bạn đồng hành
finance|n., v.|B2|11|tài chính, cấp vốn, tài trợ
finding|n.|B2|10|phát hiện, kết quả nghiên cứu
firm|n.|B2|10|hãng, công ty sở tại
fix|n.|B2|10|tình huống khó khăn, giải pháp tạm thời
flame|n.|B2|15|ngọn lửa, ngọn lửa tình
flash|n., v.|B2|10|ánh chớp, đèn nháy, lóe sáng
flexible|adj.|B2|12|linh hoạt, mềm dẻo
float|v.|B2|7|nổi trên mặt nước, trôi nổi
fold|n.|B2|10|nếp gấp, nếp nhăn
folding|adj.|B2|12|có thể gấp gọn lại được
following|prep.|B2|17|sau khi, theo sau sự kiện
forgive|v.|B2|7|tha thứ, thứ lỗi
former|adj.|B2|12|cựu, trước đây, người đi trước
fortune|n.|B2|10|sự may mắn, vận mệnh, gia tài lớn
forward|adj.|B2|12|tiến về phía trước, táo bạo
found|v.|B2|7|thành lập, sáng lập cơ sở
free|v.|B2|7|giải phóng, trả tự do
freedom|n.|B2|18|quyền tự do, sự tự do
split|v., n.|B2|7|chia rẽ, tách ra, vết nứt
sponsor|v., n.|B2|7|nhà tài trợ, tài trợ
spot|v.|B2|7|phát hiện ra, nhận ra dấu vết
spread|n.|B2|10|sự lan rộng, độ phủ rộng, bơ phết
stable|adj.|B2|12|ổn định, vững chắc (tính cách/kinh tế)
stage|v.|B2|7|dàn dựng, tổ chức sự kiện/biểu tình
stand|n.|B2|10|lập trường, quầy hàng, khán đài
stare|v.|B2|7|nhìn chằm chằm, giương mắt nhìn
status|n.|B2|10|trạng thái, địa vị xã hội
steady|adj.|B2|12|đều đặn, vững vàng, kiên định
steel|n.|B2|10|thép, bằng thép
steep|adj.|B2|12|dốc đứng, dốc ngược, đắt cắt cổ
step|v.|B2|7|bước đi, giẫm chân lên
sticky|adj.|B2|12|dính, nhớt, tình huống khó xử
stiff|adj.|B2|12|cứng đơ, cứng nhắc, khó nhằn
stock|n.|B2|10|cổ phiếu, kho dự trữ hàng, nước dùng
stream|n.|B2|10|con suối, dòng chảy dữ liệu/người
stretch|v., n.|B2|7|kéo dãn, căng ra, dải đất/khoảng thời gian
strict|adj.|B2|12|nghiêm khắc, chặt chẽ
strike|v., n.|B2|7|đình công, đánh đập, cuộc bãi công
structure|v.|B2|9|cấu trúc hóa, sắp đặt cơ cấu
frequency|n.|B2|16|tần suất, tần số sóng
fuel|v.|B2|9|tiếp nhiên liệu, kích động tình hình
function|v.|B2|9|hoạt động, chạy, vận hành chức năng
fund|n., v.|B2|11|quỹ, tiền quỹ, cấp vốn tài trợ
fundamental|adj.|B2|12|cơ bản, chủ yếu, nền tảng
funding|n.|B2|11|kinh phí, việc cấp vốn
furthermore|adv.|B2|0|hơn nữa, vả lại
gain|v., n.|B2|7|giành được, thu lợi, sự tăng tiến
gang|n.|B2|18|băng đảng, băng nhóm tội phạm
generate|v.|B2|7|tạo ra, phát điện, tạo doanh thu
genre|n.|B2|6|thể loại (sách, nhạc, phim)
govern|v.|B2|7|cai trị, quản lý, điều hành nhà nước
grab|v.|B2|7|vồ lấy, chộp lấy, thu hút sự chú ý
grade|v.|B2|8|phân loại, chấm điểm
gradually|adv.|B2|0|dần dần, từng bước một
grand|adj.|B2|12|hùng vĩ, trang trọng, vĩ đại
grant|v., n.|B2|7|ban cấp, ban cho, khoản trợ cấp nhà nước
guarantee|v., n.|B2|7|bảo hành, bảo đảm, sự cam kết
handle|v., n.|B2|7|xử lý, giải quyết, tay cầm
harm|n., v.|B2|10|tác hại, làm hại, gây tổn thương
harmful|adj.|B2|12|có hại, gây tổn hại
struggle|v., n.|B2|7|đấu tranh, vật lộn khó khăn
stuff|v.|B2|7|nhồi nhét, nhồi bông
subject|adj.|B2|8|lệ thuộc vào, tùy thuộc vào
submit|v.|B2|7|nộp bài/hồ sơ, khuất phục
sum|n., v.|B2|10|tổng số, tóm tắt, chung quy là
surgery|n.|B2|2|ca phẫu thuật, phòng khám bệnh
surround|v.|B2|7|bao quanh, vây quanh
surrounding|adj.|B2|12|bao quanh, phụ cận vây quanh
survey|v.|B2|7|khảo sát, điều tra nghiên cứu
suspect|v., n.|B2|7|nghi ngờ, kẻ tình nghi
swear|v.|B2|7|thề thốt, chửi thề
sweep|v.|B2|7|quét dọn, quét qua, càn quét
switch|n.|B2|9|công tắc, sự hoán đổi thay thế
sympathy|n.|B2|3|sự thông cảm, lòng trắc ẩn
tale|n.|B2|6|câu chuyện kể, chuyện cổ tích
tank|n.|B2|10|xe tăng, bình chứa lớn, bể chứa
target|v.|B2|7|nhắm tới mục tiêu, hướng tới khách hàng
tear|v., n.|B2|7|xé rách, giọt nước mắt
tear|n.|B2|10|nước mắt, giọt nước mắt
temporary|adj.|B2|16|tạm thời, nhất thời
term|v.|B2|7|gọi tên là, đặt thuật ngữ là
therapy|n.|B2|2|liệu pháp điều trị, trị liệu
hearing|n.|B2|2|thính giác, phiên điều trần
heaven|n.|B2|10|thiên đường, thiên đàng
heel|n.|B2|2|gót chân, gót giày
hell|n.|B2|10|địa ngục
hesitate|v.|B2|7|do dự, lưỡng lự
high|n.|B2|10|mức cao, kỷ lục cao, đỉnh điểm
hire|n.|B2|10|sự thuê mướn, người được thuê
hold|n.|B2|10|sự cầm nắm, quyền kiểm soát, hầm tàu
hollow|adj.|B2|12|rỗng tuếch, rỗng tuếch, hõm sâu
holy|adj.|B2|12|thiêng liêng, thánh thiện
honour|n., v.|B2|10|vinh dự, danh dự, tôn kính
host|v.|B2|5|đăng cai tổ chức, làm chủ nhà
house|v.|B2|13|cung cấp chỗ ở, chứa đựng vật
household|n.|B2|5|hộ gia đình
housing|n.|B2|13|việc cung cấp nhà ở, khu nhà ở
humorous|adj.|B2|6|hài hước, dí dỏm
humour|n.|B2|6|sự hài hước, tính khôi hài
hunt|n.|B2|10|cuộc săn lùng, tìm kiếm cuộc đi săn
hunting|n.|B2|10|hoạt động săn bắn
hurt|n.|B2|2|sự tổn thương, nỗi đau lòng
ideal|n.|B2|10|điều lý tưởng, hình mẫu hoàn hảo
illustrate|v.|B2|7|minh họa bằng hình ảnh/ví dụ
illustration|n.|B2|10|tranh minh họa, sự minh họa
imagination|n.|B2|10|trí tưởng tượng
threat|n.|B2|10|mối đe dọa, hiểm họa
threaten|v.|B2|7|đe dọa, hăm dọa
thus|adv.|B2|0|do đó, như vậy, theo cách này
time|v.|B2|7|bấm giờ, chọn thời điểm thích hợp
title|v.|B2|8|đặt tiêu đề, ban danh hiệu cho
tone|n.|B2|10|giọng điệu, tông giọng, sắc thái màu
tough|adj.|B2|12|cứng rắn, dai (thịt), khó khăn gay gắt
track|v.|B2|7|theo dõi dấu vết, lần theo tiến độ
transfer|v., n.|B2|7|chuyển nhượng, di chuyển, sự thuyên chuyển
transform|v.|B2|7|biến đổi hoàn toàn, cải biến
transition|n.|B2|10|sự chuyển giao, thời kỳ quá độ
trial|n.|B2|18|phiên tòa xét xử, sự thử nghiệm
trip|v.|B2|4|vấp ngã, sẩy chân
tropical|adj.|B2|15|thuộc nhiệt đới
trouble|v.|B2|7|làm bận tâm, gây lo lắng cho ai
truly|adv.|B2|0|thực sự, chân thành
trust|n., v.|B2|10|lòng tin, sự tín nhiệm, tin tưởng
try|n.|B2|10|sự cố gắng, lần thử làm gì
tune|n.|B2|6|giai điệu, điệu nhạc
tunnel|n.|B2|4|đường hầm
ultimately|adv.|B2|16|suy cho cùng, rốt cuộc thì
unconscious|adj.|B2|2|bất tỉnh, vô thức, không tự chủ
unexpected|adj.|B2|12|bất ngờ, không đoán trước được
impatient|adj.|B2|3|mất kiên nhẫn, nóng lòng
imply|v.|B2|7|ngụ ý, ám chỉ
impose|v.|B2|7|áp đặt, đánh thuế bắt buộc
impress|v.|B2|7|gây ấn tượng mạnh với ai
impressed|adj.|B2|3|bị ấn tượng, khâm phục
inch|n.|B2|10|inh (đơn vị đo: 2.54cm)
incident|n.|B2|10|sự cố, vụ việc rắc rối
income|n.|B2|11|thu nhập, lợi tức
increasingly|adv.|B2|0|ngày càng nhiều hơn, tăng dần
industrial|adj.|B2|1|thuộc về công nghiệp
infection|n.|B2|2|sự nhiễm trùng, sự lây bệnh
inform|v.|B2|7|thông báo, báo tin cho ai biết
initial|adj.|B2|12|ban đầu, lúc đầu
initially|adv.|B2|16|vào lúc đầu, ban đầu thì
initiative|n.|B2|10|sáng kiến, sự chủ động đề xuất
inner|adj.|B2|12|thuộc bên trong, thầm kín
insight|n.|B2|10|sự hiểu biết sâu sắc, cái nhìn thấu đáo
insist|v.|B2|7|khăng khăng, quả quyết đòi hỏi
inspire|v.|B2|7|truyền cảm hứng, khơi gợi
install|v.|B2|9|lắp đặt thiết bị, cài đặt phần mềm
instance|n.|B2|10|thí dụ, trường hợp điển hình
institute|n.|B2|10|học viện, viện nghiên cứu
unique|adj.|B2|12|độc nhất vô nhị, độc đáo
universe|n.|B2|9|vũ trụ
unknown|adj.|B2|12|không vô danh, chưa được biết đến
upper|adj.|B2|12|phía trên, thuộc tầng lớp trên
upwards|adv.|B2|0|hướng ngược lên trên
urban|adj.|B2|12|thuộc thành thị, đô thị
urge|v.|B2|7|thúc giục, hối thúc, thôi thúc gay gắt
value|v.|B2|11|định giá, trân trọng giá trị
vary|v.|B2|7|thay đổi, biến đổi theo từng tình huống
vast|adj.|B2|12|bao la, rộng lớn, bát ngát
venue|n.|B2|10|địa điểm tổ chức sự kiện
very|adj.|B2|12|chính là (dùng nhấn mạnh danh từ)
via|prep.|B2|17|thông qua, qua con đường
victory|n.|B2|10|chiến thắng, thắng lợi khải hoàn
violence|n.|B2|18|bạo lực, sự hung bạo
virtual|adj.|B2|9|thực tế ảo, hầu như hoàn toàn là
vision|n.|B2|10|tầm nhìn, thị lực, viễn cảnh
visual|adj.|B2|12|thuộc thị giác, hình ảnh trực quan
vital|adj.|B2|12|mang tính sống còn, cực kỳ quan trọng
vitamin|n.|B2|2|vitamin
volume|n.|B2|10|thể tích, âm lượng, tập sách
institution|n.|B2|10|tổ chức lớn, thể chế, cơ quan ban ngành
insurance|n.|B2|11|bảo hiểm, tiền bảo hiểm
intended|adj.|B2|12|được định sẵn, dành riêng cho ai
intense|adj.|B2|12|cực kỳ dữ dội, mãnh liệt
internal|adj.|B2|12|thuộc nội bộ, nội tại bên trong
interpret|v.|B2|7|thông dịch, giải thích, phiên dịch nghĩa
interrupt|v.|B2|7|làm gián đoạn, ngắt lời ai đang nói
investigation|n.|B2|10|cuộc điều tra, dò xét kỹ lưỡng
investment|n.|B2|11|sự đầu tư, vốn đầu tư
issue|v.|B2|7|phát hành, cấp bách, đưa ra tuyên bố
joy|n.|B2|3|niềm vui, sự hân hoan
judgement|n.|B2|10|sự phán quyết, óc phán đoán
junior|adj.|B2|12|cấp dưới, ít tuổi hơn, sinh viên năm ba
wage|n.|B2|11|tiền công, tiền lương tuần/giờ
way|adv.|B2|0|xa, rất nhiều (nhấn mạnh tính từ)
weakness|n.|B2|10|điểm yếu, sự yếu đuối
wealth|n.|B2|11|sự giàu có, sự phong phú tài sản
wealthy|adj.|B2|11|giàu có, phong lưu
whereas|conj.|B2|17|trong khi đó, trái lại
wherever|conj.|B2|17|bất cứ nơi đâu
whisper|v., n.|B2|7|thì thầm, tiếng nói nhỏ
whom|pron.|B2|17|ai (làm tân ngữ trong câu)
widely|adv.|B2|0|một cách rộng rãi, phổ biến
wildlife|n.|B2|15|động vật hoang dã, thế giới tự nhiên
willing|adj.|B2|3|sẵn lòng, tự nguyện
wind|v.|B2|15|cuộn lại, lên dây cót, uốn lượn
wire|n.|B2|13|dây kẽm, dây điện
wise|adj.|B2|3|khôn ngoan, sáng suốt
witness|n., v.|B2|18|nhân chứng, chứng kiến vụ việc
worse|n.|B2|10|điều tồi tệ hơn
worst|n.|B2|10|điều tồi tệ nhất
worth|n.|B2|10|giá trị, trị giá bằng tiền
wound|n., v.|B2|2|vết thương, làm bị thương
wrap|v.|B2|7|gói, bọc lại
wrong|n.|B2|10|điều sai trái, sự bất công
yet|conj.|B2|17|tuy nhiên, nhưng mà
zone|n.|B2|4|khu vực, vành đai, vùng`.split('\n').map(l=>l.split('|'));
