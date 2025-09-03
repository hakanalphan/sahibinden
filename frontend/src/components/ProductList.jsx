import React, { useState, useEffect } from 'react';
import '../css/productList.css'
const ProductList = () => {
  const [listings, setListings] = useState([]);

  // Simüle edilen veri
  useEffect(() => {
    const mockData = [
      {
        id: 1,
        title: 'METROBÜSE 5DK FULL DEKORLU BALKONLU 2+1 ARAKAT DAİRE!',
        size: 110,
        rooms: '2+1',
        price: '2.249.000 TL',
        date: '14 Kasım 2024',
        location: 'İstanbul ',
        premium: false,
      },
      {
        id: 2,
        title: "ZEN YAPI'DAN 100M2 BALKONLU 2+1 SATILIK ARA KAT DAİRE!!",
        size: 100,
        rooms: '2+1',
        price: '1.629.000 TL',
        date: '09 Kasım 2024',
        location: 'İstanbul ',
        premium: false,
      },
      {
        id: 3,
        title: 'KD GRUP 🏡 GÜVENCESİYLE YÜKSEK KREDİLİ 4+1 MÜSTAKİL VİLLA',
        size: 200,
        rooms: '4+1',
        price: '3.675.000 TL',
        date: '14 Kasım 2024',
        location: 'Tekirdağ ',
        premium: false,
      },
    ];

    setListings(mockData);
  }, []);

  return (
    <div className="listings-container">
      <table border="none" style={{ width: '100%', borderCollapse: 'none' }}>
        <thead>
          <tr>
            <th>İlan Başlığı</th>
            <th>m² (Brüt)</th>
            <th>Oda Sayısı</th>
            <th>Fiyat</th>
            <th>İlan Tarihi</th>
            <th>İl / İlçe</th>
          </tr>
        </thead>
        <tbody>
          {listings.map((listing) => (
            <tr key={listing.id} style={{ backgroundColor: listing.premium ? '#d3f9d8' : 'white' }}>
              <td>
                {listing.title} {listing.premium && <span style={{ color: 'orange' }}>🌟</span>}
              </td>
              <td>{listing.size}</td>
              <td>{listing.rooms}</td>
              <td style={{ color: 'red' }}>{listing.price}</td>
              <td>{listing.date}</td>
              <td>{listing.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
