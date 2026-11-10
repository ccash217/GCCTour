/* Offline city database: Name|Country|IANA time zone|latitude|longitude
   Add your own lines anywhere — the app picks them up automatically. */
window.CITY_DATA = `
Orlando|United States|America/New_York|28.54|-81.38
Miami|United States|America/New_York|25.76|-80.19
Tampa|United States|America/New_York|27.95|-82.46
Jacksonville|United States|America/New_York|30.33|-81.66
Atlanta|United States|America/New_York|33.75|-84.39
New York|United States|America/New_York|40.71|-74.01
Boston|United States|America/New_York|42.36|-71.06
Philadelphia|United States|America/New_York|39.95|-75.17
Washington DC|United States|America/New_York|38.91|-77.04
Charlotte|United States|America/New_York|35.23|-80.84
Raleigh|United States|America/New_York|35.78|-78.64
Nashville|United States|America/Chicago|36.16|-86.78
Detroit|United States|America/Detroit|42.33|-83.05
Indianapolis|United States|America/Indiana/Indianapolis|39.77|-86.16
Columbus|United States|America/New_York|39.96|-83.00
Pittsburgh|United States|America/New_York|40.44|-79.99
Chicago|United States|America/Chicago|41.88|-87.63
Dallas|United States|America/Chicago|32.78|-96.80
Houston|United States|America/Chicago|29.76|-95.37
Austin|United States|America/Chicago|30.27|-97.74
San Antonio|United States|America/Chicago|29.42|-98.49
New Orleans|United States|America/Chicago|29.95|-90.07
Minneapolis|United States|America/Chicago|44.98|-93.27
Kansas City|United States|America/Chicago|39.10|-94.58
St. Louis|United States|America/Chicago|38.63|-90.20
Oklahoma City|United States|America/Chicago|35.47|-97.52
Memphis|United States|America/Chicago|35.15|-90.05
Denver|United States|America/Denver|39.74|-104.99
Salt Lake City|United States|America/Denver|40.76|-111.89
Albuquerque|United States|America/Denver|35.08|-106.65
Phoenix|United States|America/Phoenix|33.45|-112.07
Las Vegas|United States|America/Los_Angeles|36.17|-115.14
Los Angeles|United States|America/Los_Angeles|34.05|-118.24
San Diego|United States|America/Los_Angeles|32.72|-117.16
San Francisco|United States|America/Los_Angeles|37.77|-122.42
San Jose|United States|America/Los_Angeles|37.34|-121.89
Sacramento|United States|America/Los_Angeles|38.58|-121.49
Portland|United States|America/Los_Angeles|45.52|-122.68
Seattle|United States|America/Los_Angeles|47.61|-122.33
Anchorage|United States|America/Anchorage|61.22|-149.90
Honolulu|United States|Pacific/Honolulu|21.31|-157.86
San Juan|Puerto Rico|America/Puerto_Rico|18.47|-66.11
Toronto|Canada|America/Toronto|43.65|-79.38
Ottawa|Canada|America/Toronto|45.42|-75.70
Montreal|Canada|America/Toronto|45.50|-73.57
Halifax|Canada|America/Halifax|44.65|-63.58
St. John's|Canada|America/St_Johns|47.56|-52.71
Winnipeg|Canada|America/Winnipeg|49.90|-97.14
Calgary|Canada|America/Edmonton|51.05|-114.07
Edmonton|Canada|America/Edmonton|53.55|-113.49
Vancouver|Canada|America/Vancouver|49.28|-123.12
Mexico City|Mexico|America/Mexico_City|19.43|-99.13
Guadalajara|Mexico|America/Mexico_City|20.66|-103.35
Monterrey|Mexico|America/Monterrey|25.69|-100.32
Cancún|Mexico|America/Cancun|21.16|-86.85
Tijuana|Mexico|America/Tijuana|32.51|-117.04
Guatemala City|Guatemala|America/Guatemala|14.63|-90.51
San Salvador|El Salvador|America/El_Salvador|13.69|-89.22
Tegucigalpa|Honduras|America/Tegucigalpa|14.07|-87.19
Managua|Nicaragua|America/Managua|12.11|-86.24
San José|Costa Rica|America/Costa_Rica|9.93|-84.08
Panama City|Panama|America/Panama|8.98|-79.52
Havana|Cuba|America/Havana|23.11|-82.37
Kingston|Jamaica|America/Jamaica|18.02|-76.80
Port-au-Prince|Haiti|America/Port-au-Prince|18.59|-72.31
Santo Domingo|Dominican Republic|America/Santo_Domingo|18.49|-69.93
Nassau|Bahamas|America/Nassau|25.04|-77.35
Port of Spain|Trinidad and Tobago|America/Port_of_Spain|10.65|-61.52
Bogotá|Colombia|America/Bogota|4.71|-74.07
Medellín|Colombia|America/Bogota|6.24|-75.58
Caracas|Venezuela|America/Caracas|10.48|-66.90
Quito|Ecuador|America/Guayaquil|-0.18|-78.47
Guayaquil|Ecuador|America/Guayaquil|-2.17|-79.92
Lima|Peru|America/Lima|-12.05|-77.04
La Paz|Bolivia|America/La_Paz|-16.50|-68.15
Santa Cruz|Bolivia|America/La_Paz|-17.78|-63.18
Santiago|Chile|America/Santiago|-33.45|-70.67
Buenos Aires|Argentina|America/Argentina/Buenos_Aires|-34.60|-58.38
Córdoba|Argentina|America/Argentina/Cordoba|-31.42|-64.18
Montevideo|Uruguay|America/Montevideo|-34.90|-56.16
Asunción|Paraguay|America/Asuncion|-25.26|-57.58
São Paulo|Brazil|America/Sao_Paulo|-23.55|-46.63
Rio de Janeiro|Brazil|America/Sao_Paulo|-22.91|-43.17
Brasília|Brazil|America/Sao_Paulo|-15.79|-47.88
Salvador|Brazil|America/Bahia|-12.97|-38.50
Recife|Brazil|America/Recife|-8.05|-34.88
Fortaleza|Brazil|America/Fortaleza|-3.73|-38.53
Manaus|Brazil|America/Manaus|-3.12|-60.02
Georgetown|Guyana|America/Guyana|6.80|-58.16
Paramaribo|Suriname|America/Paramaribo|5.85|-55.20
Reykjavík|Iceland|Atlantic/Reykjavik|64.15|-21.94
Nuuk|Greenland|America/Nuuk|64.18|-51.72
Azores|Portugal|Atlantic/Azores|37.74|-25.68
London|United Kingdom|Europe/London|51.51|-0.13
Manchester|United Kingdom|Europe/London|53.48|-2.24
Birmingham|United Kingdom|Europe/London|52.49|-1.89
Edinburgh|United Kingdom|Europe/London|55.95|-3.19
Glasgow|United Kingdom|Europe/London|55.86|-4.25
Belfast|United Kingdom|Europe/London|54.60|-5.93
Dublin|Ireland|Europe/Dublin|53.35|-6.26
Lisbon|Portugal|Europe/Lisbon|38.72|-9.14
Porto|Portugal|Europe/Lisbon|41.15|-8.61
Madrid|Spain|Europe/Madrid|40.42|-3.70
Barcelona|Spain|Europe/Madrid|41.39|2.17
Seville|Spain|Europe/Madrid|37.39|-5.98
Valencia|Spain|Europe/Madrid|39.47|-0.38
Canary Islands|Spain|Atlantic/Canary|28.12|-15.43
Paris|France|Europe/Paris|48.86|2.35
Lyon|France|Europe/Paris|45.76|4.84
Marseille|France|Europe/Paris|43.30|5.37
Nice|France|Europe/Paris|43.70|7.27
Brussels|Belgium|Europe/Brussels|50.85|4.35
Amsterdam|Netherlands|Europe/Amsterdam|52.37|4.90
Rotterdam|Netherlands|Europe/Amsterdam|51.92|4.48
Luxembourg|Luxembourg|Europe/Luxembourg|49.61|6.13
Berlin|Germany|Europe/Berlin|52.52|13.40
Hamburg|Germany|Europe/Berlin|53.55|9.99
Munich|Germany|Europe/Berlin|48.14|11.58
Frankfurt|Germany|Europe/Berlin|50.11|8.68
Cologne|Germany|Europe/Berlin|50.94|6.96
Stuttgart|Germany|Europe/Berlin|48.78|9.18
Düsseldorf|Germany|Europe/Berlin|51.23|6.77
Leipzig|Germany|Europe/Berlin|51.34|12.37
Zurich|Switzerland|Europe/Zurich|47.38|8.54
Geneva|Switzerland|Europe/Zurich|46.20|6.15
Bern|Switzerland|Europe/Zurich|46.95|7.45
Vienna|Austria|Europe/Vienna|48.21|16.37
Salzburg|Austria|Europe/Vienna|47.81|13.06
Rome|Italy|Europe/Rome|41.90|12.50
Milan|Italy|Europe/Rome|45.46|9.19
Naples|Italy|Europe/Rome|40.85|14.27
Florence|Italy|Europe/Rome|43.77|11.26
Venice|Italy|Europe/Rome|45.44|12.32
Valletta|Malta|Europe/Malta|35.90|14.51
Copenhagen|Denmark|Europe/Copenhagen|55.68|12.57
Oslo|Norway|Europe/Oslo|59.91|10.75
Bergen|Norway|Europe/Oslo|60.39|5.32
Tromsø|Norway|Europe/Oslo|69.65|18.96
Stockholm|Sweden|Europe/Stockholm|59.33|18.07
Gothenburg|Sweden|Europe/Stockholm|57.71|11.97
Helsinki|Finland|Europe/Helsinki|60.17|24.94
Tallinn|Estonia|Europe/Tallinn|59.44|24.75
Riga|Latvia|Europe/Riga|56.95|24.11
Vilnius|Lithuania|Europe/Vilnius|54.69|25.28
Warsaw|Poland|Europe/Warsaw|52.23|21.01
Kraków|Poland|Europe/Warsaw|50.06|19.94
Prague|Czechia|Europe/Prague|50.08|14.44
Bratislava|Slovakia|Europe/Bratislava|48.15|17.11
Budapest|Hungary|Europe/Budapest|47.50|19.04
Ljubljana|Slovenia|Europe/Ljubljana|46.06|14.51
Zagreb|Croatia|Europe/Zagreb|45.81|15.98
Split|Croatia|Europe/Zagreb|43.51|16.44
Belgrade|Serbia|Europe/Belgrade|44.79|20.45
Sarajevo|Bosnia and Herzegovina|Europe/Sarajevo|43.86|18.41
Podgorica|Montenegro|Europe/Podgorica|42.43|19.26
Skopje|North Macedonia|Europe/Skopje|42.00|21.43
Tirana|Albania|Europe/Tirane|41.33|19.82
Pristina|Kosovo|Europe/Belgrade|42.66|21.17
Athens|Greece|Europe/Athens|37.98|23.73
Thessaloniki|Greece|Europe/Athens|40.64|22.94
Sofia|Bulgaria|Europe/Sofia|42.70|23.32
Bucharest|Romania|Europe/Bucharest|44.43|26.10
Cluj-Napoca|Romania|Europe/Bucharest|46.77|23.60
Chișinău|Moldova|Europe/Chisinau|47.01|28.86
Kyiv|Ukraine|Europe/Kyiv|50.45|30.52
Lviv|Ukraine|Europe/Kyiv|49.84|24.03
Odesa|Ukraine|Europe/Kyiv|46.48|30.72
Minsk|Belarus|Europe/Minsk|53.90|27.56
Moscow|Russia|Europe/Moscow|55.76|37.62
St. Petersburg|Russia|Europe/Moscow|59.93|30.36
Kaliningrad|Russia|Europe/Kaliningrad|54.71|20.51
Samara|Russia|Europe/Samara|53.20|50.15
Yekaterinburg|Russia|Asia/Yekaterinburg|56.84|60.61
Novosibirsk|Russia|Asia/Novosibirsk|55.01|82.93
Krasnoyarsk|Russia|Asia/Krasnoyarsk|56.01|92.89
Irkutsk|Russia|Asia/Irkutsk|52.29|104.28
Vladivostok|Russia|Asia/Vladivostok|43.12|131.89
Istanbul|Turkey|Europe/Istanbul|41.01|28.98
Ankara|Turkey|Europe/Istanbul|39.93|32.86
Izmir|Turkey|Europe/Istanbul|38.42|27.14
Antalya|Turkey|Europe/Istanbul|36.90|30.70
Nicosia|Cyprus|Asia/Nicosia|35.19|33.38
Tbilisi|Georgia|Asia/Tbilisi|41.72|44.79
Yerevan|Armenia|Asia/Yerevan|40.18|44.51
Baku|Azerbaijan|Asia/Baku|40.41|49.87
Beirut|Lebanon|Asia/Beirut|33.89|35.50
Damascus|Syria|Asia/Damascus|33.51|36.29
Amman|Jordan|Asia/Amman|31.95|35.93
Jerusalem|Israel|Asia/Jerusalem|31.77|35.21
Tel Aviv|Israel|Asia/Jerusalem|32.09|34.78
Gaza|Palestine|Asia/Gaza|31.50|34.47
Ramallah|Palestine|Asia/Hebron|31.90|35.20
Baghdad|Iraq|Asia/Baghdad|33.31|44.36
Erbil|Iraq|Asia/Baghdad|36.19|44.01
Kuwait City|Kuwait|Asia/Kuwait|29.38|47.99
Riyadh|Saudi Arabia|Asia/Riyadh|24.71|46.68
Jeddah|Saudi Arabia|Asia/Riyadh|21.49|39.19
Mecca|Saudi Arabia|Asia/Riyadh|21.39|39.86
Manama|Bahrain|Asia/Bahrain|26.23|50.59
Doha|Qatar|Asia/Qatar|25.29|51.53
Abu Dhabi|United Arab Emirates|Asia/Dubai|24.45|54.38
Dubai|United Arab Emirates|Asia/Dubai|25.20|55.27
Muscat|Oman|Asia/Muscat|23.59|58.41
Sana'a|Yemen|Asia/Aden|15.37|44.19
Aden|Yemen|Asia/Aden|12.79|45.02
Tehran|Iran|Asia/Tehran|35.69|51.39
Mashhad|Iran|Asia/Tehran|36.30|59.61
Kabul|Afghanistan|Asia/Kabul|34.56|69.21
Karachi|Pakistan|Asia/Karachi|24.86|67.01
Lahore|Pakistan|Asia/Karachi|31.55|74.34
Islamabad|Pakistan|Asia/Karachi|33.68|73.05
Peshawar|Pakistan|Asia/Karachi|34.01|71.58
New Delhi|India|Asia/Kolkata|28.61|77.21
Mumbai|India|Asia/Kolkata|19.08|72.88
Kolkata|India|Asia/Kolkata|22.57|88.36
Chennai|India|Asia/Kolkata|13.08|80.27
Bengaluru|India|Asia/Kolkata|12.97|77.59
Hyderabad|India|Asia/Kolkata|17.39|78.49
Ahmedabad|India|Asia/Kolkata|23.02|72.57
Pune|India|Asia/Kolkata|18.52|73.86
Jaipur|India|Asia/Kolkata|26.91|75.79
Lucknow|India|Asia/Kolkata|26.85|80.95
Guwahati|India|Asia/Kolkata|26.14|91.74
Shillong|India|Asia/Kolkata|25.58|91.89
Imphal|India|Asia/Kolkata|24.82|93.94
Kochi|India|Asia/Kolkata|9.93|76.27
Goa|India|Asia/Kolkata|15.50|73.83
Kathmandu|Nepal|Asia/Kathmandu|27.72|85.32
Pokhara|Nepal|Asia/Kathmandu|28.21|83.99
Thimphu|Bhutan|Asia/Thimphu|27.47|89.64
Colombo|Sri Lanka|Asia/Colombo|6.93|79.86
Malé|Maldives|Indian/Maldives|4.18|73.51
Dhaka|Bangladesh|Asia/Dhaka|23.81|90.41
Chittagong|Bangladesh|Asia/Dhaka|22.36|91.78
Sylhet|Bangladesh|Asia/Dhaka|24.89|91.87
Rajshahi|Bangladesh|Asia/Dhaka|24.37|88.60
Khulna|Bangladesh|Asia/Dhaka|22.85|89.54
Rangpur|Bangladesh|Asia/Dhaka|25.74|89.28
Cox's Bazar|Bangladesh|Asia/Dhaka|21.43|92.01
Tashkent|Uzbekistan|Asia/Tashkent|41.30|69.24
Samarkand|Uzbekistan|Asia/Samarkand|39.65|66.96
Dushanbe|Tajikistan|Asia/Dushanbe|38.56|68.79
Bishkek|Kyrgyzstan|Asia/Bishkek|42.87|74.59
Almaty|Kazakhstan|Asia/Almaty|43.24|76.89
Astana|Kazakhstan|Asia/Almaty|51.17|71.45
Ashgabat|Turkmenistan|Asia/Ashgabat|37.96|58.33
Ulaanbaatar|Mongolia|Asia/Ulaanbaatar|47.89|106.91
Yangon|Myanmar|Asia/Yangon|16.87|96.20
Mandalay|Myanmar|Asia/Yangon|21.96|96.09
Naypyidaw|Myanmar|Asia/Yangon|19.76|96.08
Bangkok|Thailand|Asia/Bangkok|13.76|100.50
Chiang Mai|Thailand|Asia/Bangkok|18.79|98.98
Chiang Rai|Thailand|Asia/Bangkok|19.91|99.83
Phuket|Thailand|Asia/Bangkok|7.88|98.39
Pattaya|Thailand|Asia/Bangkok|12.93|100.88
Udon Thani|Thailand|Asia/Bangkok|17.41|102.79
Nong Khai|Thailand|Asia/Bangkok|17.88|102.74
Vientiane|Laos|Asia/Vientiane|17.97|102.63
Luang Prabang|Laos|Asia/Vientiane|19.89|102.13
Vang Vieng|Laos|Asia/Vientiane|18.92|102.45
Pakse|Laos|Asia/Vientiane|15.12|105.80
Savannakhet|Laos|Asia/Vientiane|16.56|104.75
Phnom Penh|Cambodia|Asia/Phnom_Penh|11.56|104.92
Siem Reap|Cambodia|Asia/Phnom_Penh|13.36|103.86
Hanoi|Vietnam|Asia/Ho_Chi_Minh|21.03|105.85
Ho Chi Minh City|Vietnam|Asia/Ho_Chi_Minh|10.82|106.63
Da Nang|Vietnam|Asia/Ho_Chi_Minh|16.05|108.20
Hue|Vietnam|Asia/Ho_Chi_Minh|16.46|107.59
Hai Phong|Vietnam|Asia/Ho_Chi_Minh|20.84|106.69
Nha Trang|Vietnam|Asia/Ho_Chi_Minh|12.24|109.19
Sapa|Vietnam|Asia/Ho_Chi_Minh|22.34|103.84
Kuala Lumpur|Malaysia|Asia/Kuala_Lumpur|3.14|101.69
Penang|Malaysia|Asia/Kuala_Lumpur|5.41|100.33
Kota Kinabalu|Malaysia|Asia/Kuching|5.98|116.07
Kuching|Malaysia|Asia/Kuching|1.55|110.36
Singapore|Singapore|Asia/Singapore|1.35|103.82
Bandar Seri Begawan|Brunei|Asia/Brunei|4.90|114.94
Jakarta|Indonesia|Asia/Jakarta|-6.21|106.85
Surabaya|Indonesia|Asia/Jakarta|-7.25|112.75
Bandung|Indonesia|Asia/Jakarta|-6.92|107.62
Medan|Indonesia|Asia/Jakarta|3.60|98.67
Bali (Denpasar)|Indonesia|Asia/Makassar|-8.65|115.22
Makassar|Indonesia|Asia/Makassar|-5.15|119.43
Jayapura|Indonesia|Asia/Jayapura|-2.53|140.72
Dili|Timor-Leste|Asia/Dili|-8.56|125.57
Manila|Philippines|Asia/Manila|14.60|120.98
Cebu|Philippines|Asia/Manila|10.32|123.89
Davao|Philippines|Asia/Manila|7.19|125.46
Hong Kong|Hong Kong|Asia/Hong_Kong|22.32|114.17
Macau|Macau|Asia/Macau|22.20|113.54
Shenzhen|China|Asia/Shanghai|22.54|114.06
Guangzhou|China|Asia/Shanghai|23.13|113.26
Shanghai|China|Asia/Shanghai|31.23|121.47
Beijing|China|Asia/Shanghai|39.90|116.41
Chengdu|China|Asia/Shanghai|30.57|104.07
Chongqing|China|Asia/Shanghai|29.56|106.55
Kunming|China|Asia/Shanghai|25.04|102.71
Xi'an|China|Asia/Shanghai|34.34|108.94
Wuhan|China|Asia/Shanghai|30.59|114.31
Hangzhou|China|Asia/Shanghai|30.27|120.16
Nanjing|China|Asia/Shanghai|32.06|118.80
Harbin|China|Asia/Shanghai|45.80|126.53
Urumqi|China|Asia/Urumqi|43.83|87.62
Lhasa|China|Asia/Shanghai|29.65|91.17
Taipei|Taiwan|Asia/Taipei|25.03|121.57
Kaohsiung|Taiwan|Asia/Taipei|22.63|120.30
Seoul|South Korea|Asia/Seoul|37.57|126.98
Busan|South Korea|Asia/Seoul|35.18|129.08
Pyongyang|North Korea|Asia/Pyongyang|39.04|125.76
Tokyo|Japan|Asia/Tokyo|35.68|139.69
Osaka|Japan|Asia/Tokyo|34.69|135.50
Kyoto|Japan|Asia/Tokyo|35.01|135.77
Nagoya|Japan|Asia/Tokyo|35.18|136.91
Sapporo|Japan|Asia/Tokyo|43.06|141.35
Fukuoka|Japan|Asia/Tokyo|33.59|130.40
Okinawa (Naha)|Japan|Asia/Tokyo|26.21|127.68
Guam|Guam|Pacific/Guam|13.44|144.79
Port Moresby|Papua New Guinea|Pacific/Port_Moresby|-9.44|147.18
Sydney|Australia|Australia/Sydney|-33.87|151.21
Melbourne|Australia|Australia/Melbourne|-37.81|144.96
Brisbane|Australia|Australia/Brisbane|-27.47|153.03
Gold Coast|Australia|Australia/Brisbane|-28.02|153.40
Canberra|Australia|Australia/Sydney|-35.28|149.13
Adelaide|Australia|Australia/Adelaide|-34.93|138.60
Perth|Australia|Australia/Perth|-31.95|115.86
Darwin|Australia|Australia/Darwin|-12.46|130.84
Hobart|Australia|Australia/Hobart|-42.88|147.33
Cairns|Australia|Australia/Brisbane|-16.92|145.77
Auckland|New Zealand|Pacific/Auckland|-36.85|174.76
Wellington|New Zealand|Pacific/Auckland|-41.29|174.78
Christchurch|New Zealand|Pacific/Auckland|-43.53|172.64
Queenstown|New Zealand|Pacific/Auckland|-45.03|168.66
Suva|Fiji|Pacific/Fiji|-18.14|178.44
Nouméa|New Caledonia|Pacific/Noumea|-22.28|166.46
Port Vila|Vanuatu|Pacific/Efate|-17.73|168.32
Honiara|Solomon Islands|Pacific/Guadalcanal|-9.43|159.95
Apia|Samoa|Pacific/Apia|-13.83|-171.76
Nuku'alofa|Tonga|Pacific/Tongatapu|-21.14|-175.20
Papeete|French Polynesia|Pacific/Tahiti|-17.54|-149.57
Tarawa|Kiribati|Pacific/Tarawa|1.45|173.03
Majuro|Marshall Islands|Pacific/Majuro|7.12|171.18
Cairo|Egypt|Africa/Cairo|30.04|31.24
Alexandria|Egypt|Africa/Cairo|31.20|29.92
Sharm El Sheikh|Egypt|Africa/Cairo|27.92|34.33
Tripoli|Libya|Africa/Tripoli|32.89|13.19
Tunis|Tunisia|Africa/Tunis|36.81|10.18
Algiers|Algeria|Africa/Algiers|36.75|3.06
Casablanca|Morocco|Africa/Casablanca|33.57|-7.59
Rabat|Morocco|Africa/Casablanca|34.02|-6.84
Marrakesh|Morocco|Africa/Casablanca|31.63|-8.01
Khartoum|Sudan|Africa/Khartoum|15.50|32.56
Juba|South Sudan|Africa/Juba|4.85|31.58
Addis Ababa|Ethiopia|Africa/Addis_Ababa|9.03|38.74
Asmara|Eritrea|Africa/Asmara|15.32|38.93
Djibouti|Djibouti|Africa/Djibouti|11.59|43.15
Mogadishu|Somalia|Africa/Mogadishu|2.05|45.32
Nairobi|Kenya|Africa/Nairobi|-1.29|36.82
Mombasa|Kenya|Africa/Nairobi|-4.04|39.67
Kampala|Uganda|Africa/Kampala|0.35|32.58
Kigali|Rwanda|Africa/Kigali|-1.95|30.06
Bujumbura|Burundi|Africa/Bujumbura|-3.38|29.36
Dar es Salaam|Tanzania|Africa/Dar_es_Salaam|-6.79|39.21
Arusha|Tanzania|Africa/Dar_es_Salaam|-3.39|36.68
Zanzibar|Tanzania|Africa/Dar_es_Salaam|-6.17|39.20
Lusaka|Zambia|Africa/Lusaka|-15.39|28.32
Lilongwe|Malawi|Africa/Blantyre|-13.96|33.79
Harare|Zimbabwe|Africa/Harare|-17.83|31.05
Maputo|Mozambique|Africa/Maputo|-25.97|32.57
Gaborone|Botswana|Africa/Gaborone|-24.63|25.92
Windhoek|Namibia|Africa/Windhoek|-22.56|17.08
Johannesburg|South Africa|Africa/Johannesburg|-26.20|28.05
Pretoria|South Africa|Africa/Johannesburg|-25.75|28.19
Cape Town|South Africa|Africa/Johannesburg|-33.92|18.42
Durban|South Africa|Africa/Johannesburg|-29.86|31.02
Antananarivo|Madagascar|Indian/Antananarivo|-18.88|47.51
Port Louis|Mauritius|Indian/Mauritius|-20.16|57.50
Luanda|Angola|Africa/Luanda|-8.84|13.23
Kinshasa|DR Congo|Africa/Kinshasa|-4.44|15.27
Lubumbashi|DR Congo|Africa/Lubumbashi|-11.66|27.48
Brazzaville|Congo|Africa/Brazzaville|-4.26|15.24
Libreville|Gabon|Africa/Libreville|0.42|9.47
Yaoundé|Cameroon|Africa/Douala|3.87|11.52
Douala|Cameroon|Africa/Douala|4.05|9.77
Lagos|Nigeria|Africa/Lagos|6.52|3.38
Abuja|Nigeria|Africa/Lagos|9.08|7.40
Kano|Nigeria|Africa/Lagos|12.00|8.52
Accra|Ghana|Africa/Accra|5.60|-0.19
Kumasi|Ghana|Africa/Accra|6.69|-1.62
Lomé|Togo|Africa/Lome|6.13|1.22
Cotonou|Benin|Africa/Porto-Novo|6.37|2.39
Abidjan|Côte d'Ivoire|Africa/Abidjan|5.36|-4.01
Ouagadougou|Burkina Faso|Africa/Ouagadougou|12.37|-1.52
Niamey|Niger|Africa/Niamey|13.51|2.13
Bamako|Mali|Africa/Bamako|12.64|-8.00
Dakar|Senegal|Africa/Dakar|14.72|-17.47
Banjul|Gambia|Africa/Banjul|13.45|-16.58
Conakry|Guinea|Africa/Conakry|9.64|-13.58
Freetown|Sierra Leone|Africa/Freetown|8.47|-13.23
Monrovia|Liberia|Africa/Monrovia|6.30|-10.80
Nouakchott|Mauritania|Africa/Nouakchott|18.08|-15.98
N'Djamena|Chad|Africa/Ndjamena|12.13|15.06
Bangui|Central African Republic|Africa/Bangui|4.39|18.56
Praia|Cape Verde|Atlantic/Cape_Verde|14.93|-23.51
`;
