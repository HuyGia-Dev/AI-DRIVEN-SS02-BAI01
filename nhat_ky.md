# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `70b7452` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` ở `src/filters.js`; 3 test phần A qua; thử `' Done '` ra `T3`, `null` trả mảng mới 6 việc, `done: 'false'`/`1` vào nhóm chưa xong. |
| 2 | B | `1190fbf` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm hàm `countOverdueByAssignee` trong `src/report.js` dùng `todayLocal`; 2 test phần B qua; thử `08/12 00:30` ở giờ máy và `America/New_York` đều ra `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }`, `now` sai ném `Thời điểm không hợp lệ`. |
| 3 | C | `d899be1` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm `renameTask` trong `src/tasks.js`; 3 test phần C qua; thử `'   '` và 61 ký tự ném đúng thông báo lỗi, `' ' + 60 ký tự + ' '` cắt khoảng trắng còn 60 ký tự và không đổi danh sách gốc. |
| - | D | `ea7213e` | Không dùng agent | `-` | tests 14, pass 14, fail 0 | Giữ | Tự viết `renderTabs` trong `src/tabs.js` dùng `filterByStatus`; toàn bộ 14/14 test qua; thử `'ACTIVE'` ra `Tất cả (6) · [Đang làm (5)] · Đã xong (1)`, `null` chọn `[Tất cả (6)]`. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Hoàn thiện hàm `filterByStatus(tasks, status)` trong `src/filters.js`: `'done'` lấy việc `done === true`, `'active'` lấy việc `done !== true` (kể cả `'false'`, `1`, thiếu trường), `'all'` hoặc giá trị khác (kể cả `null`, số, không truyền) trả mảng mới gồm mọi việc giữ nguyên thứ tự; `status` bỏ khoảng trắng hai đầu và không phân biệt hoa thường; không đổi dữ liệu gốc.

### Lượt 2
Hoàn thiện hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js`: kiểm tra `now` hợp lệ (sai thì ném `Error('Thời điểm không hợp lệ')`), dùng `todayLocal(now)` để đếm việc có `done !== true` và `due < today` (bỏ qua `due` rỗng/`null`), chuẩn hóa `assignee` (trim hoặc `'Chưa giao'`), chỉ giữ người có ít nhất 1 việc quá hạn.

### Lượt 3
Hoàn thiện hàm `renameTask(list, id, newTitle)` trong `src/tasks.js`: bỏ khoảng trắng hai đầu `newTitle`; ném đúng `Error` nếu không phải chuỗi/rỗng (`Tiêu đề phải là chuỗi khác rỗng`), dài hơn 60 ký tự (`Tiêu đề tối đa 60 ký tự`), hoặc không có `id` (`Không có việc <id>`); trả mảng mới, không đổi `list` gốc.
