const { todayLocal } = require('./filters');

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = todayLocal(now);
  const counts = {};
  for (const t of tasks) {
    if (t.done === true) {
      continue;
    }
    if (typeof t.due !== 'string' || t.due.length === 0 || t.due >= today) {
      continue;
    }
    const raw = typeof t.assignee === 'string' ? t.assignee.trim() : '';
    const name = raw.length > 0 ? raw : 'Chưa giao';
    counts[name] = (counts[name] || 0) + 1;
  }
  return counts;
}
module.exports = { countOverdueByAssignee };
