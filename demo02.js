const users = [
{ id: 1, role: 'admin', active: true },
{ id: 2, role: 'user', active: false },
{ id: 3, role: 'admin', active: true }
]

// Không thể dùng map vì map sẽ trả về mảg mới có số cùng số lượng phần tử
// nếu dùng if map kết hớp thì sẽ trả về indefine
// nên kết hợp filter để lọc phần tử

const indexs = users.filter(({ role, active }) => role === 'admin' && active).map(({ id }) => id);

console.log(ids);