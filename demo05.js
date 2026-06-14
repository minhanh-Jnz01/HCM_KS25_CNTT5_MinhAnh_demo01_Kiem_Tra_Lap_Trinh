function createOrderMessage(user, status = "pending", ... items) {
// Logic xử lý trả về chuoi thông báo
    if (items.length > 0) {
        return `Khách hàng ${user} có đơn hàng ${status} gồm các món: ${items.join(", ")}`; 
    }
    return `Khách hàng ${user} có đơn hàng ${status} nhưng giỏ hàng trống`;
// Các trường hợp gọi hàm:

}

console.log(createOrderMessage( "Tuan", undefined, "Laptop", "Chuột"));
console.log(createOrderMessage( "Lan", "completed"));
console. log(createOrderMessage( "Hải", null, "Bàn phím cơ"));

//Yêu cầu 1: Nhận định "Khi gọi createOrderMessage("Hải", null, "Bàn phím cơ"), 
// tham số status sẽ tự động nhận giá trị mặc định là "pending" do null mang ý 
// nghĩa là không có dữ liệu" là đúng hay sai? Hãy giải thích ngắn gọn nguyên 
// lý hoạt động. 
//-> sai null là giá trị rỗng chứ không mang ý nghĩa là không có dữ liệu, trong jS 
// chỉ có undefine hoặc không được truyền vào mới gọi là không mang giá trị vàc sử dụng
// giá trị mặc định