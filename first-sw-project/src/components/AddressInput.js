import React, { useState } from 'react';
import '../css/AddressInput.css';

const AddressInput = ({ address, onAddressChange, postcode, onPostcodeChange }) => {
  const [detailAddress, setDetailAddress] = useState(''); // 상세 주소 상태

  // 주소 검색 버튼 클릭 시 주소 검색 팝업 열기
  const handleAddressSearch = () => {
    const popup = window.open(
      '', 
      '주소 검색', 
      'width=500,height=600,scrollbars=yes'
    );

    // 팝업 창에서 주소 검색 실행
    popup.document.write(`
      <html>
        <head>
          <title>주소 검색</title>
          <script src="https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js"></script>
        </head>
        <body>
          <div id="postcode"></div>
          <script>
            new daum.Postcode({
              oncomplete: function(data) {
                window.opener.postMessage(
                  {
                    zonecode: data.zonecode,
                    roadAddress: data.roadAddress || '',
                  },
                  '*'
                );
                window.close();
              }
            }).embed(document.getElementById('postcode'));
          </script>
        </body>
      </html>
    `);
  };

  // 상세주소 입력 변경 핸들러
  const handleDetailAddressChange = (e) => {
    setDetailAddress(e.target.value);
    onAddressChange(address);  // 도로명주소만 업데이트, 상세주소는 detailAddress에 저장
  };

  // 부모 창에서 팝업 메시지 처리
  React.useEffect(() => {
    const handleMessage = (event) => {
      if (event.data && event.data.roadAddress) {
        onAddressChange(event.data.roadAddress); // 도로명 주소만 업데이트
        onPostcodeChange(event.data.zonecode); // 우편번호도 업데이트
      }
    };
    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [onAddressChange, onPostcodeChange]);

  return (
    <div className="address-input-container">
      <div className="address-row">
        <input
          type="text"
          className="address-postcode"
          placeholder="우편번호"
          value={postcode}  // 우편번호를 입력 필드에 출력
          readOnly
        />
        <button
          type="button"
          className="address-search-button"
          onClick={handleAddressSearch}
        >
          주소 검색
        </button>
      </div>
      <input
        type="text"
        className="address-road"
        value={address} // 도로명주소는 검색 결과에서만 입력됨
        placeholder="도로명주소"
        readOnly
      />
      <input
        type="text"
        className="address-detail"
        value={detailAddress}
        placeholder="상세주소"
        onChange={handleDetailAddressChange}  // 상세 주소 변경 처리
      />
    </div>
  );
};

export default AddressInput;