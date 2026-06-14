//Nhận định "Cú pháp Spread Operator (...) khi dùng để sao chép một object 
// sẽ luôn tạo ra một bản sao độc lập hoàn toàn (deep copy), kể cả đối với 
// các object hoặc mảng lồng nhau (nested properties)" là đúng hay sai? 
// -> sai vì nó chỉ tạo ra sao chép các giá trị nguyên thủy number, str, boolen..
//  còn obj, arr, func chỉ coppy địa chỉ tham chiếu chứ thực chất không tạo mới bên trong
// nói cách khác nó chỉ coppy tầng đầu tiên 

const state = { user: 'Admin', privileges: ['read', 'write']}

const newState = {
    ...state, privileges: [...state.privileges, 'delete']
};

console.log(state)
console.log(newState)