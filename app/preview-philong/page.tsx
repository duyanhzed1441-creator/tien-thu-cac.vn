import Image from "next/image";

export const metadata = {
  title: "Chương 31 – Hàn Vân Kiếm Cốt | Tiên Thư Các",
  description: "Bản xem thử cách chèn tranh minh họa xen giữa nội dung chương Thiên Khuyết.",
};

export default function PhilongPreviewPage() {
  return (
    <main className="wrap" style={{ maxWidth: 900, padding: "38px 24px 90px" }}>
      <div style={{ borderBottom: "1px solid #e7e5df", paddingBottom: 18, marginBottom: 38 }}>
        <div className="eyebrow">THIÊN KHUYẾT · BẢN XEM THỬ MINH HỌA</div>
        <div style={{ color: "#777", fontSize: 12, marginTop: 8 }}>Tuyến Phí Gia · Chương mở đầu</div>
      </div>

      <article>
        <div style={{ textAlign: "center", marginBottom: 42 }}>
          <div className="eyebrow">THIÊN KHUYẾT</div>
          <h1 style={{ fontSize: "clamp(38px, 6vw, 54px)", margin: "12px 0" }}>Hàn Vân Kiếm Cốt</h1>
          <p style={{ color: "#8b7652", margin: 0 }}>Chương 31 · Bản minh họa thử nghiệm</p>
        </div>

        <div className="story" style={{ fontFamily: "Georgia, 'Noto Serif', serif", fontSize: 19, lineHeight: 2.05, color: "#30302d" }}>
          <p style={{ textIndent: "2em", margin: "0 0 1.25em" }}>
            Ba ngày sau, Phí Long theo chân đoàn người rời khỏi Hàn Vân Phong. Con đường núi quanh co men theo sườn đá, lúc ẩn lúc hiện giữa những tầng mây mỏng. Cậu đi ở cuối đoàn, thanh kiếm gỗ đeo sau lưng, thỉnh thoảng lại ngẩng đầu nhìn về phía trước.
          </p>
          <p style={{ textIndent: "2em", margin: "0 0 1.25em" }}>
            Phía trước là một quần thể tiên sơn nối tiếp nhau. Mây trắng cuộn quanh những đỉnh núi cao đến mức không nhìn thấy tận cùng. Giữa tầng mây, từng tòa điện các cổ kính ẩn hiện; cầu đá bắc ngang vực sâu, thác nước đổ xuống từ vách núi dựng đứng, xa xa thỉnh thoảng có kiếm quang xé gió bay qua.
          </p>

          <figure style={{ margin: "38px 0 42px" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 5, border: "1px solid #ded8cb", background: "#e8e3d8" }}>
              <Image src="/images/philong-han-van.webp" alt="Quần thể tiên sơn và kiến trúc tu luyện giữa biển mây" fill priority sizes="(max-width: 900px) 100vw, 850px" style={{ objectFit: "cover" }} />
            </div>
            <figcaption style={{ textAlign: "center", color: "#8a8173", fontSize: 11, letterSpacing: ".04em", marginTop: 10 }}>
              Hàn Vân Phong · Một góc tiên sơn trong thế giới Đông Huyền
            </figcaption>
          </figure>

          <p style={{ textIndent: "2em", margin: "0 0 1.25em" }}>
            Đây là lần đầu tiên Phí Long nhìn thấy một tông môn thực sự. Cậu từng nghĩ Hàn Vân Phong đã đủ rộng lớn; đến hôm nay mới hiểu, những gì mình từng nhìn thấy chẳng qua chỉ là một góc nhỏ của thiên địa.
          </p>
          <p style={{ textIndent: "2em", margin: "0 0 1.25em" }}>
            Một tiếng chuông trầm vọng qua biển mây. Đoàn người phía trước đồng loạt dừng bước. Trên đỉnh núi xa, cánh cổng đá cao hàng chục trượng chậm rãi mở ra, để lộ con đường lát bạch ngọc dẫn vào sơn môn.
          </p>
          <p style={{ textIndent: "2em", margin: "0 0 1.25em" }}>
            Người dẫn đường quay lại nhìn đám hậu bối, giọng không lớn nhưng đủ khiến tất cả im bặt: “Từ đây trở đi, nói ít, nhìn nhiều. Có những thứ ở nơi này, các ngươi chỉ cần nhìn một lần cũng chưa chắc hiểu được.”
          </p>
        </div>

        <div style={{ marginTop: 52, paddingTop: 22, borderTop: "1px solid #e7e5df", display: "flex", justifyContent: "space-between", color: "#8a8173", fontSize: 12 }}>
          <span>TIÊN THƯ CÁC</span>
          <span>Bản xem thử · Chưa phải chương canon</span>
        </div>
      </article>
    </main>
  );
}
