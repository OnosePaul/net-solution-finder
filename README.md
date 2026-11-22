# ConnectWise Solutions

WiFi Store Engineering Instruction



1. Product objective



Build wifistore.ng as a solution-led e-commerce platform for home and enterprise internet devices.



The platform should not function as a basic product catalogue. It must help users:



1. Describe their connectivity problem.





2. Find the correct solution.





3. Identify compatible devices and accessories.





4. Purchase the recommended products.





5. Request installation or technical support where necessary.







The store should target searches around routers, MiFi, modems, WiFi extenders, Starlink accessories, access points, switches, backup power and business networking.





---



2. Primary customer journeys



Journey A: Customer knows the product



Example:



> “I want to buy a 5G router.”







Flow:



Search or homepage

→ Product category

→ Filters

→ Product comparison

→ Product page

→ Add to cart

→ Checkout



Journey B: Customer knows the problem



Example:



> “WiFi does not reach my bedroom.”







Flow:



Search

→ Problem/solution page

→ Short diagnostic questions

→ Recommended solution

→ Recommended products or bundle

→ Checkout or consultation



Journey C: Customer needs a complete setup



Example:



> “I need internet for my office.”







Flow:



Use case page

→ Office requirements form

→ Recommended network setup

→ Equipment list

→ Installation request

→ Quote or checkout





---



3. Website navigation



Create the following main navigation:



Home

Shop

Solutions

Home Networking

Business Networking

Starlink

Accessories

Installation Services

Guides

Contact/WhatsApp



Shop categories



Home Networking



4G routers



5G routers



Home WiFi routers



MiFi and pocket WiFi



WiFi mesh systems



WiFi extenders



Router backup power



Ethernet cables





Business Networking



Business routers



Wireless access points



Network switches



PoE switches



Firewalls



Fibre and GPON equipment



Network racks



Patch panels



Structured cabling



Network tools





Starlink



Starlink mounting accessories



Ethernet and networking accessories



Starlink cable extensions



Power backup



Mesh WiFi equipment



Installation services



Relocation and troubleshooting services







---



4. Homepage requirements



The homepage should immediately communicate what the store solves.



Hero section



Suggested copy:



> Find the right internet device for your home or business.







Supporting text:



> Shop routers, MiFi, Starlink accessories, WiFi systems and professional networking equipment in Nigeria.







Primary buttons:



Find My Solution



Shop Devices





Secondary option:



Talk to a Network Specialist





Homepage sections



Build the homepage in this order:



1. Hero section





2. Quick problem selector





3. Popular categories





4. “Find the right device” diagnostic tool





5. Home networking solutions





6. Business networking solutions





7. Starlink solutions





8. Popular products





9. Installation services





10. Educational guides





11. Customer reviews





12. WhatsApp/contact CTA









---



5. Problem-based solution system



Create a dedicated /solutions/ section.



Initial solution pages:



/solutions/weak-wifi



/solutions/wifi-for-large-house



/solutions/wifi-for-two-storey-house



/solutions/internet-backup



/solutions/starlink-wifi-extension



/solutions/portable-internet



/solutions/office-network



/solutions/school-network



/solutions/hotel-wifi



/solutions/connect-multiple-buildings



/solutions/wifi-during-power-outage





Each solution page must contain:



1. The customer’s problem.





2. Common causes.





3. Recommended solution.





4. Suitable products.





5. Optional installation service.





6. Frequently asked questions.





7. Internal links to related products and guides.





8. WhatsApp consultation button.







Example heading:



> WiFi does not reach every room?







Example recommendation:



> A mesh WiFi system or professionally installed access points may be more suitable than buying another basic router.







The system must avoid recommending products solely because they have higher prices.





---



6. “Find My Device” diagnostic tool



Create an interactive recommendation tool accessible from the homepage and navigation.



Questions



Ask the user:



1. Is this for a home, office or outdoor location?





2. What internet source do you currently have?



MTN



Airtel



Glo



9mobile



Starlink



Fibre



Not sure







3. How many people will connect?





4. How many rooms or floors need coverage?





5. Do you need a portable device?





6. Do you need internet during power outages?





7. Do you need outdoor or building-to-building coverage?





8. What is your approximate budget?





9. Do you want installation?







Recommendation output



Display:



Recommended solution type



Recommended products



Reason for recommendation



Estimated coverage



Approximate number of users



Required accessories



Installation recommendation



Warnings or limitations



Alternative options





Example:



> Recommended: 5G SIM router + mini UPS

Why: You need fixed home internet for 6–15 users and require connectivity during short power outages.

Add: External antenna if signal strength is weak in your location.







The recommendation engine should be rule-based initially. Do not introduce AI complexity until enough customer data has been collected.





---



7. Product data model



Every product must support the following fields:



Basic information



Product name



Brand



Model



SKU



Category



Product images



Video URL



Price



Discount price



Stock status



Warranty



Delivery information





Technical information



Device type



Network generation: 3G, 4G, 5G, fibre or satellite



SIM support



Supported network bands



WiFi standard



Maximum theoretical speed



Recommended user range



Recommended coverage



Number of LAN ports



WAN support



PoE support



Mesh support



Outdoor/indoor rating



Power input



Power consumption



Battery support



Compatibility





Commercial information



Best for



Not suitable for



Required accessories



Compatible products



Recommended bundles



Installation available



Related guides



Frequently asked questions







---



8. Product page requirements



Every product page must answer practical customer questions before displaying technical specifications.



Required sections:



1. Product title





2. Short benefit statement





3. Price and stock status





4. Add to cart





5. Buy now





6. WhatsApp consultation





7. “Best for” section





8. “What problem does it solve?” section





9. Compatibility details





10. Coverage and user guidance





11. Technical specifications





12. What is included in the box





13. Recommended accessories





14. Alternative products





15. Installation option





16. Delivery and warranty





17. Reviews





18. FAQs





19. Related guides







Use clear labels such as:



Best for



Not ideal for



You may also need



Before you buy



Installation recommended





Avoid making unsupported claims such as “covers the whole house” or “supports unlimited users.”





---



9. Product bundles



Allow administrators to create bundles based on use cases.



Examples:



Home Backup Internet Bundle



4G router



Mini UPS



Ethernet cable



SIM setup support





Large House WiFi Bundle



Mesh WiFi system



Ethernet cable



Installation service





Small Office Bundle



Business router



Access point



PoE switch



Cat6 cables



Configuration service





Starlink Extension Bundle



Compatible router or mesh system



Ethernet accessories



Outdoor cable



Mounting accessories



Installation service





Bundles must display:



Individual product prices



Bundle price



Savings



What the bundle solves



Installation status



Compatibility warnings







---



10. SEO architecture



The platform must support SEO-friendly, readable URLs.



Category URLs



/4g-routers

/5g-routers

/mifi

/pocket-wifi

/wifi-routers

/mesh-wifi

/wifi-extenders

/starlink-accessories

/network-switches

/access-points

/ethernet-cables

/router-ups



Solution URLs



/solutions/weak-wifi

/solutions/internet-backup

/solutions/office-network



Guide URLs



/guides/best-4g-router-in-nigeria

/guides/best-router-for-mtn-5g

/guides/how-to-extend-wifi

/guides/best-wifi-for-large-house



Every indexable page must have:



Unique title tag



Unique meta description



One clear H1



Canonical URL



Open Graph metadata



Product or article structured data



Internal links



Breadcrumbs



Optimised images with alt text



FAQ schema where appropriate





Do not create thousands of thin filter pages. Filter combinations should use canonical tags or remain non-indexable unless they have meaningful search demand and unique content.





---



11. Search functionality



Implement site search with autocomplete.



Search should recognise:



Router



WiFi router



4G router



5G router



MiFi



Modem



Pocket WiFi



Hotspot



WiFi extender



WiFi booster



Mesh WiFi



Starlink accessories



Access point



Network switch



PoE switch



Ethernet cable



UPS for router





Add synonym mapping so that:



mifi → MiFi products



pocket wifi → MiFi products



modem → routers and modems



wifi booster → extenders and mesh systems



internet backup → UPS, 4G routers and backup bundles





If no product is found, show:



Related categories



Relevant solution pages



Relevant guides



WhatsApp consultation option







---



12. Filters



Filters should differ by category.



Router filters



4G



5G



SIM-supported



MTN-compatible



Airtel-compatible



Indoor



Outdoor



Number of users



Coverage



WiFi standard



Price



Brand





Enterprise filters



Number of ports



Gigabit



PoE



Managed/unmanaged



Indoor/outdoor



Ceiling/wall mount



WiFi standard



Controller support



Fibre support



Price



Brand





Filters must work on mobile and update results without creating confusing duplicate URLs.





---



13. Installation and consultation services



Products should allow the customer to add:



Installation



Configuration



Site survey



Troubleshooting



Relocation



Network expansion



Annual support





Create a service request form capturing:



Customer name



Phone number



WhatsApp number



Location



Property type



Number of rooms or floors



Number of users



Existing internet service



Main problem



Preferred date



Photos or videos



Requested service





The form should support Lagos initially, then additional service areas.





---



14. Admin dashboard



The admin system must allow staff to manage:



Products



Categories



Brands



Inventory



Prices



Product specifications



Compatibility



Bundles



Solution pages



Guides



FAQs



Customer enquiries



Installation requests



Reviews



Orders



SEO metadata



Recommendation rules





Administrators must be able to mark products as:



Recommended



Best value



Best for homes



Best for offices



Portable



Requires installation



Compatible with Starlink



Compatible with MTN/Airtel/Glo/9mobile







---



15. Analytics and tracking



Track the following events:



Search performed



Search with no results



Category viewed



Product viewed



Diagnostic tool started



Diagnostic tool completed



Recommendation clicked



WhatsApp button clicked



Installation request submitted



Add to cart



Checkout started



Purchase completed



Guide viewed



Product comparison used





Create reports showing:



Most searched devices



Most common customer problems



Searches with no results



Most clicked recommendations



Products frequently viewed together



Products with high views but low sales



Solution pages generating purchases



Locations generating enquiries





The “no results” search report should directly inform new product sourcing and new SEO pages.





---



16. Performance and mobile requirements



The store must be mobile-first.



Requirements:



Fast loading on Nigerian mobile networks



Compressed WebP/AVIF images



Lazy-loaded images



Optimised checkout



WhatsApp CTA visible on mobile



Minimal pop-ups



Simple product comparison



Clear prices in naira



Delivery information by location



Mobile money/card/bank transfer/payment gateway support



Accessible buttons and readable text





Target:



Core Web Vitals within Google’s recommended thresholds



Product page usable on low-bandwidth connections



Checkout completed without requiring a desktop browser







---



17. Trust and accuracy rules



The system must not exaggerate device capabilities.



Product content must clearly distinguish:



Theoretical speed versus expected real-world speed



Indoor coverage versus outdoor coverage



Maximum users versus recommended users



Router capability versus network-provider capability



WiFi coverage versus internet signal strength



Device-only purchase versus installation-inclusive service





Every product should have a “Before you buy” section explaining limitations.





---



18. MVP build order



Phase 1: Commerce foundation



Homepage



Product catalogue



Categories



Product pages



Search



Filters



Cart



Checkout



Payment



Delivery



WhatsApp support



Admin product management





Phase 2: SEO and education



Solution pages



Guides



FAQs



Breadcrumbs



Structured data



Internal linking



Search-query tracking





Phase 3: Recommendation engine



Find My Device tool



Rule-based recommendations



Compatibility logic



Product bundles



Comparison tool





Phase 4: Services and enterprise



Installation request system



Site survey forms



Enterprise quote requestst



Office network planner



Customer dashboard



Technical support tracking







---



19. Acceptance criteria



The first release is successful when:



A user can search for “4G router” and receive relevant results.



A user searching for “WiFi booster” is directed to extenders and mesh products.



A user can identify a solution without knowing the technical product name.



Every product page explains who the product is for.



Customers can request installation through WhatsApp or a structured form.



Admins can create products, bundles, solution pages and SEO metadata.



Search queries with no results are recorded.



Product recommendations explain why they were made.



The website works effectively on mobile networks.



The store can serve both residential and enterprise customers without confusing the two.





Core instruction to the engineering team



Build WiFi Store as a search-driven connectivity marketplace and solution adviser.



The platform should answer the customer’s question:



> “What device will solve my internet problem?”







It should then guide them to the right product, accessories, bundle or professional service.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://net-solution-finder.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/78425392-23f9-4d14-b644-77204a442794).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
