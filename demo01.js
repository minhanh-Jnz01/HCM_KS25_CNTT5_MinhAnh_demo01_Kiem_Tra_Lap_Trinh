for (var i = 0; i < 3; i++){
    setTimeout(()=> console.log(i), 100);
}

// cơ chế của settimeout là không chạy ngay mà đợi 100ms mới chạy, tuy nhiên
//trong thời gian đó thì vòng lặp for đã chay xong rồi, do đó khi in ra màn hình là kết quả cuối 
// cùng của lòng lặp for 3 3 3 

// Viết lại: 

for (let i =0 ; i< 3; i++){
        setTimeout(()=> console.log(i), 1100);
}