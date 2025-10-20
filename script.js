$(document).ready(function() {
    
    const nhac = $('#nhac-nen')[0];
    const nutNhac = $('#nut-nhac');
    let dangPhatNhac = false;

    nutNhac.on('click', function() {
        if (dangPhatNhac) {
            nhac.pause();
            $(this).html('<i class="fas fa-volume-mute"></i>');
        } else {
            nhac.play();
            $(this).html('<i class="fas fa-music"></i>');
        }
        dangPhatNhac = !dangPhatNhac;
    });

    const sanPhamData = [
        {
            ten: 'Mặt nạ Bí ngô',
            gia: '150,000 VNĐ',
            hinhAnh: 'img/Iconcreme-Halloween-Pumpkin.512.png',
            alt: 'Bí ngô',
            moTa: 'Chiếc mặt nạ bí ngô ma quái, phát sáng trong đêm.'
        },
        {
            ten: 'Trang phục Xác ướp',
            gia: '300,000 VNĐ',
            hinhAnh: 'img/Iconcreme-Halloween-Mummy.512.png',
            alt: 'Xác ướp',
            moTa: 'Bộ trang phục xác ướp Ai Cập cổ đại, đầy bí ẩn.'
        },
        {
            ten: 'Mặt nạ Mèo đen',
            gia: '120,000 VNĐ',
            hinhAnh: 'img/Iconcreme-Halloween-Cat.512.png',
            alt: 'Mèo đen',
            moTa: 'Mặt nạ mèo đen tinh ranh, hoàn hảo cho đêm hội.'
        }
    ];

    const $containerSP = $('.danh-sach-san-pham');

    $.each(sanPhamData, function(index, sp) {
        const htmlTheSanPham = `
            <div class="the-san-pham">
                <img src="${sp.hinhAnh}" alt="${sp.alt}">
                <h3>${sp.ten}</h3>
                <p class="gia-sp">Giá: ${sp.gia}</p>
                <div class="chi-tiet-sp" style="display: none;">
                    <p>${sp.moTa}</p>
                </div>
            </div>
        `;
        
        $containerSP.append(htmlTheSanPham);
    });

    $containerSP.on('click', '.the-san-pham', function() {
        $(this).find('.chi-tiet-sp').slideToggle('fast');
    });

});