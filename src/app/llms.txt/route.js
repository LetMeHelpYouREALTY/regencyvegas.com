const body = `# Regency at Summerlin | Dr. Jan Duffy, Luxury REALTOR®

> Dr. Jan Duffy helps buyers and sellers with Toll Brothers resale homes in Regency at Summerlin — guard-gated 55+ living in The Cliffs, Summerlin Las Vegas. Live MLS listings, private tours, listing consultations.

## Primary services
- Find and tour Regency resale homes (Summit, Palisades, Pinnacle collections)
- Buyer consultations and Regency market strategy calls
- Listing consultations and 55+ seller marketing

## Key pages
- [Home](https://www.regencyvegas.com/)
- [Homes for sale](https://www.regencyvegas.com/homes-for-sale)
- [Floor plans](https://www.regencyvegas.com/floor-plans)
- [Buying guide](https://www.regencyvegas.com/buying-guide)
- [Selling](https://www.regencyvegas.com/selling)
- [About Dr. Jan Duffy](https://www.regencyvegas.com/about)
- [FAQ](https://www.regencyvegas.com/faq)
- [Contact & scheduling](https://www.regencyvegas.com/contact)

## Contact
- Phone: 702-500-1955
- Email: DrDuffySells@RegencyVegas.com
- Office: 6739 Regency Ridge Ct, Las Vegas, NV 89148
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}