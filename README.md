# Bar-Code-Scan-App - Home, Scan, Cart, Payment, Success

Project Expo + TypeScript gồm 5 màn hình:
- Home
- Scan
- Cart
- Payment
- Success

Đã có:
- Stack Navigator
- Bottom Tabs Navigator
- layout cân giữa khi chạy trên web
- Home: vùng Scan New và icon giữa mở Scan
- Cart: nút Proceed to checkout mở Payment, mũi tên trái về Home
- Payment: Pay for the order mở Success, mũi tên xanh về Home
- Success: arrow xanh về Payment, Download Invoice về Home

## Chạy trong Visual Studio Code

```bash
cd barcode-scan-full-nav-web-balanced
npm install
npx expo start -c
```

### Chạy web
```bash
npm run web
```

## Ghi chú
- Bottom Tabs Navigator vẫn được dùng đúng yêu cầu nhưng thanh tab mặc định được ẩn để không đè lên layout ảnh.
- Điều hướng được kích hoạt bằng các vùng chạm đặt đúng theo bố cục từng màn hình.
