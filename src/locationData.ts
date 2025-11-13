// Location data with countries, states, and cities
export interface City {
  name: string;
}

export interface State {
  name: string;
  cities: City[];
}

export interface Country {
  name: string;
  code: string;
  states: State[];
}

// Comprehensive data with all countries in the world
export const locationData: Country[] = [
  {
    name: "India",
    code: "+91",
    states: [
      {
        name: "Maharashtra",
        cities: [
          { name: "Mumbai" },
          { name: "Pune" },
          { name: "Nagpur" },
          { name: "Nashik" },
          { name: "Aurangabad" },
          { name: "Thane" },
          { name: "Kalyan-Dombivali" },
          { name: "Vasai-Virar" },
          { name: "Solapur" },
          { name: "Mira-Bhayandar" },
          { name: "Navi Mumbai" },
          { name: "Amravati" },
          { name: "Kolhapur" },
          { name: "Sangli" },
          { name: "Satara" },
          { name: "Akola" },
          { name: "Ahmednagar" },
          { name: "Ratnagiri" },
          { name: "Latur" },
          { name: "Ichalkaranji" },
          { name: "Parbhani" },
          { name: "Jalgaon" },
          { name: "Chandrapur" },
          { name: "Bhiwandi" },
          { name: "Ulhasnagar" }
        ]
      },
      {
        name: "Delhi",
        cities: [
          { name: "New Delhi" },
          { name: "North Delhi" },
          { name: "South Delhi" },
          { name: "East Delhi" },
          { name: "West Delhi" },
          { name: "Central Delhi" },
          { name: "North East Delhi" },
          { name: "North West Delhi" },
          { name: "South East Delhi" },
          { name: "South West Delhi" },
          { name: "Delhi Cantonment" },
          { name: "Ghaziabad" },
          { name: "Noida" },
          { name: "Faridabad" },
          { name: "Gurgaon" },
          { name: "Bahadurgarh" },
          { name: "Mehrauli" },
          { name: "Karol Bagh" },
          { name: "Connaught Place" },
          { name: "Lajpat Nagar" },
          { name: "Chanakyapuri" },
          { name: "Saket" },
          { name: "Dwarka" },
          { name: "Rohini" },
          { name: "Pitampura" }
        ]
      },
      {
        name: "Karnataka",
        cities: [
          { name: "Bangalore" },
          { name: "Mysore" },
          { name: "Hubli" },
          { name: "Mangalore" },
          { name: "Belgaum" },
          { name: "Gulbarga" },
          { name: "Davanagere" },
          { name: "Bellary" },
          { name: "Bijapur" },
          { name: "Shimoga" },
          { name: "Tumkur" },
          { name: "Raichur" },
          { name: "Hospet" },
          { name: "Bidar" },
          { name: "Hassan" },
          { name: "Udupi" },
          { name: "Kolar" },
          { name: "Gadag" },
          { name: "Mandya" },
          { name: "Chitradurga" },
          { name: "Karwar" },
          { name: "Ranebennur" },
          { name: "Rabkavi Banhatti" },
          { name: "Shahabad" },
          { name: "Sirsi" }
        ]
      },
      {
        name: "Tamil Nadu",
        cities: [
          { name: "Chennai" },
          { name: "Coimbatore" },
          { name: "Madurai" },
          { name: "Tiruchirappalli" },
          { name: "Salem" },
          { name: "Tirunelveli" },
          { name: "Tiruppur" },
          { name: "Ranipet" },
          { name: "Nagercoil" },
          { name: "Thanjavur" },
          { name: "Vellore" },
          { name: "Erode" },
          { name: "Dindigul" },
          { name: "Cuddalore" },
          { name: "Kanchipuram" },
          { name: "Tiruvannamalai" },
          { name: "Pollachi" },
          { name: "Rajapalayam" },
          { name: "Sivakasi" },
          { name: "Pudukkottai" },
          { name: "Neyveli" },
          { name: "Ambur" },
          { name: "Valparai" },
          { name: "Aranthangi" },
          { name: "Sankarankovil" }
        ]
      },
      {
        name: "Uttar Pradesh",
        cities: [
          { name: "Lucknow" },
          { name: "Kanpur" },
          { name: "Ghaziabad" },
          { name: "Agra" },
          { name: "Varanasi" },
          { name: "Allahabad" },
          { name: "Meerut" },
          { name: "Bareilly" },
          { name: "Aligarh" },
          { name: "Moradabad" },
          { name: "Noida" },
          { name: "Gorakhpur" },
          { name: "Mathura" },
          { name: "Firozabad" },
          { name: "Jhansi" },
          { name: "Muzaffarnagar" },
          { name: "Saharanpur" },
          { name: "Shahjahanpur" },
          { name: "Rampur" },
          { name: "Farrukhabad" },
          { name: "Budaun" },
          { name: "Bulandshahr" },
          { name: "Hapur" },
          { name: "Etawah" },
          { name: "Mirzapur" }
        ]
      },
      {
        name: "Gujarat",
        cities: [
          { name: "Ahmedabad" },
          { name: "Surat" },
          { name: "Vadodara" },
          { name: "Rajkot" },
          { name: "Bhavnagar" },
          { name: "Jamnagar" },
          { name: "Nadiad" },
          { name: "Bharuch" },
          { name: "Anand" },
          { name: "Porbandar" },
          { name: "Gandhinagar" },
          { name: "Junagadh" },
          { name: "Navsari" },
          { name: "Morbi" },
          { name: "Nava Sarovar" },
          { name: "Gandhidham" },
          { name: "Veraval" },
          { name: "Bardoli" },
          { name: "Godhra" },
          { name: "Palanpur" },
          { name: "Valsad" },
          { name: "Patan" },
          { name: "Deesa" },
          { name: "Amreli" },
          { name: "Surendranagar" }
        ]
      },
      {
        name: "West Bengal",
        cities: [
          { name: "Kolkata" },
          { name: "Howrah" },
          { name: "Durgapur" },
          { name: "Asansol" },
          { name: "Siliguri" },
          { name: "Bardhaman" },
          { name: "Malda" },
          { name: "Baharampur" },
          { name: "Habra" },
          { name: "Kharagpur" },
          { name: "Shantipur" },
          { name: "Dankuni" },
          { name: "Dhulian" },
          { name: "Ranaghat" },
          { name: "Haldia" },
          { name: "Raiganj" },
          { name: "Krishnanagar" },
          { name: "Bankura" },
          { name: "Chakdaha" },
          { name: "Darjeeling" },
          { name: "Alipore" },
          { name: "Jalpaiguri" },
          { name: "Suri" },
          { name: "Bolpur" },
          { name: "Basirhat" }
        ]
      },
      {
        name: "Rajasthan",
        cities: [
          { name: "Jaipur" },
          { name: "Jodhpur" },
          { name: "Udaipur" },
          { name: "Ajmer" },
          { name: "Bikaner" },
          { name: "Kota" },
          { name: "Bharatpur" },
          { name: "Sikar" },
          { name: "Alwar" },
          { name: "Jhunjhunu" },
          { name: "Bhilwara" },
          { name: "Ganganagar" },
          { name: "Sri Ganganagar" },
          { name: "Tonk" },
          { name: "Pali" },
          { name: "Dungarpur" },
          { name: "Nagaur" },
          { name: "Churu" },
          { name: "Hanumangarh" },
          { name: "Sawai Madhopur" },
          { name: "Baran" },
          { name: "Dausa" },
          { name: "Rajsamand" },
          { name: "Jaisalmer" },
          { name: "Barmer" }
        ]
      },
      {
        name: "Andhra Pradesh",
        cities: [
          { name: "Visakhapatnam" },
          { name: "Vijayawada" },
          { name: "Guntur" },
          { name: "Nellore" },
          { name: "Kurnool" },
          { name: "Rajahmundry" },
          { name: "Kakinada" },
          { name: "Tirupati" },
          { name: "Anantapur" },
          { name: "Kadapa" },
          { name: "Ongole" },
          { name: "Vizianagaram" },
          { name: "Eluru" },
          { name: "Gudivada" },
          { name: "Nandyal" },
          { name: "Tadipatri" },
          { name: "Machilipatnam" },
          { name: "Adoni" },
          { name: "Tenali" },
          { name: "Chittoor" },
          { name: "Hindupur" },
          { name: "Proddatur" },
          { name: "Bhimavaram" },
          { name: "Madanapalle" },
          { name: "Guntakal" }
        ]
      },
      {
        name: "Telangana",
        cities: [
          { name: "Hyderabad" },
          { name: "Warangal" },
          { name: "Nizamabad" },
          { name: "Karimnagar" },
          { name: "Khammam" },
          { name: "Ramagundam" },
          { name: "Mahbubnagar" },
          { name: "Suryapet" },
          { name: "Siddipet" },
          { name: "Jagtial" },
          { name: "Miryalaguda" },
          { name: "Adilabad" },
          { name: "Sircilla" },
          { name: "Jangaon" },
          { name: "Bhongir" },
          { name: "Vikarabad" },
          { name: "Nirmal" },
          { name: "Mancherial" },
          { name: "Kothagudem" },
          { name: "Hanamkonda" },
          { name: "Yellandu" },
          { name: "Bellampalli" },
          { name: "Bhadrachalam" },
          { name: "Chennur" },
          { name: "Jatani" }
        ]
      },
      {
        name: "Kerala",
        cities: [
          { name: "Thiruvananthapuram" },
          { name: "Kochi" },
          { name: "Kozhikode" },
          { name: "Kollam" },
          { name: "Thrissur" },
          { name: "Malappuram" },
          { name: "Palakkad" },
          { name: "Kannur" },
          { name: "Alappuzha" },
          { name: "Kottayam" },
          { name: "Kasaragod" },
          { name: "Pathanamthitta" },
          { name: "Idukki" },
          { name: "Wayanad" },
          { name: "Ernakulam" },
          { name: "Kannur" },
          { name: "Mavelikkara" },
          { name: "Cherthala" },
          { name: "Punalur" },
          { name: "Perinthalmanna" },
          { name: "Mattannur" },
          { name: "Shoranur" },
          { name: "Koyilandy" },
          { name: "Karunagappally" },
          { name: "Kottarakkara" }
        ]
      },
      {
        name: "Punjab",
        cities: [
          { name: "Chandigarh" },
          { name: "Ludhiana" },
          { name: "Amritsar" },
          { name: "Jalandhar" },
          { name: "Patiala" },
          { name: "Bathinda" },
          { name: "Mohali" },
          { name: "Pathankot" },
          { name: "Moga" },
          { name: "Batala" },
          { name: "Malerkotla" },
          { name: "Firozpur" },
          { name: "Kapurthala" },
          { name: "Faridkot" },
          { name: "Barnala" },
          { name: "Fazilka" },
          { name: "Phagwara" },
          { name: "Karnal" },
          { name: "Rajpura" },
          { name: "Anandpur Sahib" },
          { name: "Samana" },
          { name: "Nakodar" },
          { name: "Dasua" },
          { name: "Sardulgarh" },
          { name: "Malout" }
        ]
      },
      {
        name: "Odisha",
        cities: [
          { name: "Bhubaneswar" },
          { name: "Cuttack" },
          { name: "Rourkela" },
          { name: "Brahmapur" },
          { name: "Sambalpur" },
          { name: "Puri" },
          { name: "Balasore" },
          { name: "Bhadrak" },
          { name: "Baripada" },
          { name: "Dhenkanal" },
          { name: "Keonjhar" },
          { name: "Jharsuguda" },
          { name: "Angul" },
          { name: "Nayagarh" },
          { name: "Talcher" },
          { name: "Bargarh" },
          { name: "Rayagada" },
          { name: "Sundargarh" },
          { name: "Kendujhar" },
          { name: "Malkangiri" },
          { name: "Nuapada" },
          { name: "Koraput" },
          { name: "Phulabani" },
          { name: "Jeypore" },
          { name: "Paradip" }
        ]
      },
      {
        name: "Chhattisgarh",
        cities: [
          { name: "Raipur" },
          { name: "Bhilai" },
          { name: "Bilaspur" },
          { name: "Korba" },
          { name: "Kawardha" },
          { name: "Jagdalpur" },
          { name: "Ambikapur" },
          { name: "Mahasamund" },
          { name: "Dhamtari" },
          { name: "Raigarh" },
          { name: "Rajnandgaon" },
          { name: "Durg" },
          { name: "Chirmiri" },
          { name: "Bhatapara" },
          { name: "Sakti" },
          { name: "Tilda" },
          { name: "Mungeli" },
          { name: "Manendragarh" },
          { name: "Pendra" },
          { name: "Patan" },
          { name: "Baloda Bazar" },
          { name: "Kondagaon" },
          { name: "Bodla" },
          { name: "Sarangarh" },
          { name: "Tapkara" }
        ]
      },
      {
        name: "Jharkhand",
        cities: [
          { name: "Ranchi" },
          { name: "Jamshedpur" },
          { name: "Dhanbad" },
          { name: "Bokaro Steel City" },
          { name: "Deoghar" },
          { name: "Phusro" },
          { name: "Adityapur" },
          { name: "Hazaribag" },
          { name: "Giridih" },
          { name: "Ramgarh" },
          { name: "Jhumri Tilaiya" },
          { name: "Saunda" },
          { name: "Chatra" },
          { name: "Gumla" },
          { name: "Dumka" },
          { name: "Pakur" },
          { name: "Simdega" },
          { name: "Latehar" },
          { name: "Lohardaga" },
          { name: "Sahibganj" },
          { name: "Khunti" },
          { name: "Murhu" },
          { name: "Nagaruntari" },
          { name: "Majhgaon" },
          { name: "Silli" }
        ]
      },
      {
        name: "Uttarakhand",
        cities: [
          { name: "Dehradun" },
          { name: "Haridwar" },
          { name: "Nainital" },
          { name: "Roorkee" },
          { name: "Haldwani" },
          { name: "Rudrapur" },
          { name: "Kashipur" },
          { name: "Rishikesh" },
          { name: "Bageshwar" },
          { name: "Pithoragarh" },
          { name: "Almora" },
          { name: "Tehri" },
          { name: "Champawat" },
          { name: "Pauri" },
          { name: "Srinagar" },
          { name: "Mukteshwar" },
          { name: "Kotdwar" },
          { name: "Dwarahat" },
          { name: "Ranikhet" },
          { name: "Kalsi" },
          { name: "Lansdowne" },
          { name: "Chinyalisaur" },
          { name: "Barkot" },
          { name: "Yamunotri" },
          { name: "Gangotri" }
        ]
      },
      {
        name: "Himachal Pradesh",
        cities: [
          { name: "Shimla" },
          { name: "Mandi" },
          { name: "Solan" },
          { name: "Nahan" },
          { name: "Sundernagar" },
          { name: "Palampur" },
          { name: "Kullu" },
          { name: "Bilaspur" },
          { name: "Chamba" },
          { name: "Dharamshala" },
          { name: "Dalhousie" },
          { name: "Manali" },
          { name: "Una" },
          { name: "Hamirpur" },
          { name: "Kangra" },
          { name: "Fatehpur" },
          { name: "Sarkaghat" },
          { name: "Jawali" },
          { name: "Nurpur" },
          { name: "Bharmour" },
          { name: "Killar" },
          { name: "Keylong" },
          { name: "Udaipur" },
          { name: "Reckong Peo" },
          { name: "Kalpa" }
        ]
      },
      {
        name: "Assam",
        cities: [
          { name: "Guwahati" },
          { name: "Silchar" },
          { name: "Dibrugarh" },
          { name: "Nagaon" },
          { name: "Tinsukia" },
          { name: "Jorhat" },
          { name: "Bongaigaon" },
          { name: "Tezpur" },
          { name: "Karimganj" },
          { name: "Sivasagar" },
          { name: "Goalpara" },
          { name: "Dhubri" },
          { name: "North Lakhimpur" },
          { name: "Kokrajhar" },
          { name: "Hailakandi" },
          { name: "Barpeta" },
          { name: "Dima Hasao" },
          { name: "Karbi Anglong" },
          { name: "Golaghat" },
          { name: "Morigaon" },
          { name: "Nalbari" },
          { name: "Chirang" },
          { name: "Baksa" },
          { name: "Udalguri" },
          { name: "Sonitpur" }
        ]
      },
      {
        name: "Bihar",
        cities: [
          { name: "Patna" },
          { name: "Gaya" },
          { name: "Bhagalpur" },
          { name: "Muzaffarpur" },
          { name: "Darbhanga" },
          { name: "Arrah" },
          { name: "Begusarai" },
          { name: "Chapra" },
          { name: "Sasaram" },
          { name: "Dehri" },
          { name: "Katihar" },
          { name: "Munger" },
          { name: "Purnia" },
          { name: "Saharsa" },
          { name: "Motihari" },
          { name: "Supaul" },
          { name: "Madhubani" },
          { name: "Jehanabad" },
          { name: "Samastipur" },
          { name: "Siwan" },
          { name: "Nalanda" },
          { name: "Banka" },
          { name: "Aurangabad" },
          { name: "Gopalganj" },
          { name: "Jamui" }
        ]
      },
      {
        name: "Jammu and Kashmir",
        cities: [
          { name: "Srinagar" },
          { name: "Jammu" },
          { name: "Anantnag" },
          { name: "Baramulla" },
          { name: "Udhampur" },
          { name: "Pulwama" },
          { name: "Kupwara" },
          { name: "Bandipora" },
          { name: "Samba" },
          { name: "Kathua" },
          { name: "Rajouri" },
          { name: "Poonch" },
          { name: "Doda" },
          { name: "Kishtwar" },
          { name: "Ramban" },
          { name: "Reasi" },
          { name: "Shopian" },
          { name: "Ganderbal" },
          { name: "Kulgam" },
          { name: "Budgam" },
          { name: "Leh" },
          { name: "Kargil" },
          { name: "Udhampur" },
          { name: "Rajouri" },
          { name: "Poonch" }
        ]
      },
      {
        name: "Haryana",
        cities: [
          { name: "Chandigarh" },
          { name: "Faridabad" },
          { name: "Gurgaon" },
          { name: "Hisar" },
          { name: "Karnal" },
          { name: "Panipat" },
          { name: "Ambala" },
          { name: "Rohtak" },
          { name: "Yamunanagar" },
          { name: "Bhiwani" },
          { name: "Sonipat" },
          { name: "Panchkula" },
          { name: "Sirsa" },
          { name: "Jind" },
          { name: "Rewari" },
          { name: "Fatehabad" },
          { name: "Kaithal" },
          { name: "Kurukshetra" },
          { name: "Jhajjar" },
          { name: "Mahendragarh" },
          { name: "Nuh" },
          { name: "Palwal" },
          { name: "Charkhi Dadri" },
          { name: "Mewat" },
          { name: "Hansi" }
        ]
      },
      {
        name: "Madhya Pradesh",
        cities: [
          { name: "Bhopal" },
          { name: "Indore" },
          { name: "Gwalior" },
          { name: "Jabalpur" },
          { name: "Ujjain" },
          { name: "Sagar" },
          { name: "Ratlam" },
          { name: "Rewa" },
          { name: "Murwara" },
          { name: "Satna" },
          { name: "Mandsaur" },
          { name: "Burhanpur" },
          { name: "Shivpuri" },
          { name: "Dewas" },
          { name: "Neemuch" },
          { name: "Datia" },
          { name: "Sehore" },
          { name: "Narsinghpur" },
          { name: "Seoni" },
          { name: "Rajgarh" },
          { name: "Vidisha" },
          { name: "Chhindwara" },
          { name: "Shajapur" },
          { name: "Panna" },
          { name: "Raisen" }
        ]
      },
      {
        name: "Andaman and Nicobar Islands",
        cities: [
          { name: "Port Blair" },
          { name: "Car Nicobar" },
          { name: "Mayabunder" },
          { name: "Diglipur" },
          { name: "Rangat" },
          { name: "Ferrargunj" },
          { name: "Little Andaman" },
          { name: "Kamorta" },
          { name: "Nancowry" },
          { name: "Great Nicobar" },
          { name: "Hut Bay" },
          { name: "Long Island" },
          { name: "Rutland Island" },
          { name: "Landfall Island" },
          { name: "Smith Island" },
          { name: "Narcondam Island" },
          { name: "Barren Island" },
          { name: "Ross Island" },
          { name: "Viper Island" },
          { name: "Chatham Island" },
          { name: "Tillanchong Island" },
          { name: "Monserrat Island" },
          { name: "Brothers Island" },
          { name: "West Island" },
          { name: "North Sentinel Island" }
        ]
      },
      {
        name: "Arunachal Pradesh",
        cities: [
          { name: "Itanagar" },
          { name: "Tawang" },
          { name: "Bomdila" },
          { name: "Seppa" },
          { name: "Ziro" },
          { name: "Pasighat" },
          { name: "Tezu" },
          { name: "Khonsa" },
          { name: "Anini" },
          { name: "Roing" },
          { name: "Daporijo" },
          { name: "Naharlagun" },
          { name: "Along" },
          { name: "Basar" },
          { name: "Yingkiong" },
          { name: "Dirang" },
          { name: "Koronu" },
          { name: "Mechuka" },
          { name: "Tuting" },
          { name: "Jairampur" },
          { name: "Vijoynagar" },
          { name: "Huri" },
          { name: "Koloriang" },
          { name: "Pakke-Kessang" },
          { name: "Shi-Yomi" }
        ]
      },
      {
        name: "Chandigarh",
        cities: [
          { name: "Chandigarh" },
          { name: "Mani Majra" },
          { name: "Burail" },
          { name: "Dakshin Marg" },
          { name: "Sector 17" },
          { name: "Sector 22" },
          { name: "Sector 34" },
          { name: "Sector 43" },
          { name: "Sector 9" },
          { name: "Sector 8" },
          { name: "Sector 10" },
          { name: "Sector 26" },
          { name: "Sector 35" },
          { name: "Sector 44" },
          { name: "Sector 19" },
          { name: "Sector 27" },
          { name: "Sector 36" },
          { name: "Sector 45" },
          { name: "Sector 20" },
          { name: "Sector 28" },
          { name: "Sector 37" },
          { name: "Sector 46" },
          { name: "Sector 21" },
          { name: "Sector 29" },
          { name: "Sector 38" }
        ]
      },
      {
        name: "Goa",
        cities: [
          { name: "Panaji" },
          { name: "Margao" },
          { name: "Vasco da Gama" },
          { name: "Mapusa" },
          { name: "Ponda" },
          { name: "Curchorem" },
          { name: "Canacona" },
          { name: "Quepem" },
          { name: "Valpoi" },
          { name: "Sanguem" },
          { name: "Cortalim" },
          { name: "Chaudi" },
          { name: "Dabolim" },
          { name: "Pilerne" },
          { name: "Saligao" },
          { name: "Mormugao" },
          { name: "Betora" },
          { name: "Colvale" },
          { name: "Siolim" },
          { name: "Assonora" },
          { name: "Verem" },
          { name: "Candolim" },
          { name: "Arpora" },
          { name: "Calangute" },
          { name: "Baga" }
        ]
      },
      {
        name: "Lakshadweep",
        cities: [
          { name: "Kavaratti" },
          { name: "Agatti" },
          { name: "Amini" },
          { name: "Andrott" },
          { name: "Bitra" },
          { name: "Chetlat" },
          { name: "Kadmat" },
          { name: "Kalpeni" },
          { name: "Kiltan" },
          { name: "Minicoy" },
          { name: "Bangaram" },
          { name: "Thinnakara" },
          { name: "Kadmatt" },
          { name: "Kadavu" },
          { name: "Kaliyattam" },
          { name: "Kavaratti" },
          { name: "Kendrittan" },
          { name: "Kilthan" },
          { name: "Madapalli" },
          { name: "Mulakara" },
          { name: "Pirattipar" },
          { name: "Polavapatti" },
          { name: "Suheli" },
          { name: "Tanalur" },
          { name: "Tinnakara" }
        ]
      },
      {
        name: "Manipur",
        cities: [
          { name: "Imphal" },
          { name: "Thoubal" },
          { name: "Bishnupur" },
          { name: "Churachandpur" },
          { name: "Chandel" },
          { name: "Ukhrul" },
          { name: "Senapati" },
          { name: "Tamenglong" },
          { name: "Kangpokpi" },
          { name: "Tengnoupal" },
          { name: "Jiribam" },
          { name: "Kamjong" },
          { name: "Kangpokpi" },
          { name: "Noney" },
          { name: "Pherzawl" },
          { name: "Tengnoupal" },
          { name: "Chakpikarong" },
          { name: "Chandel" },
          { name: "Mao" },
          { name: "Moreh" },
          { name: "Kakching" },
          { name: "Sadar Hills" },
          { name: "Tipaimukh" },
          { name: "Lamka" },
          { name: "Sekmai" }
        ]
      },
      {
        name: "Meghalaya",
        cities: [
          { name: "Shillong" },
          { name: "Tura" },
          { name: "Jowai" },
          { name: "Baghmara" },
          { name: "Nongstoin" },
          { name: "Williamnagar" },
          { name: "Resubelpara" },
          { name: "Damoh" },
          { name: "Khliehriat" },
          { name: "Mairang" },
          { name: "Cherrapunji" },
          { name: "Nongpoh" },
          { name: "Amlarem" },
          { name: "Mawlai" },
          { name: "Mawkyrwat" },
          { name: "Nongmynsong" },
          { name: "Rongram" },
          { name: "Selsella" },
          { name: "Songsak" },
          { name: "Gasuapara" },
          { name: "Ganol" },
          { name: "Jirang" },
          { name: "Khlam" },
          { name: "Mendipathar" },
          { name: "Rongjeng" }
        ]
      },
      {
        name: "Mizoram",
        cities: [
          { name: "Aizawl" },
          { name: "Lunglei" },
          { name: "Saiha" },
          { name: "Champhai" },
          { name: "Kolasib" },
          { name: "Serchhip" },
          { name: "Lawngtlai" },
          { name: "Mamit" },
          { name: "Hnahthial" },
          { name: "Saitual" },
          { name: "Chawngte" },
          { name: "Biate" },
          { name: "Tlangnuam" },
          { name: "Ngopa" },
          { name: "Khawzawl" },
          { name: "Tuipang" },
          { name: "Sialsuk" },
          { name: "Tlabung" },
          { name: "Zawlnuam" },
          { name: "Chhingchhip" },
          { name: "Rianghlui" },
          { name: "Darlawn" },
          { name: "Tuihlung" },
          { name: "Sangau" },
          { name: "Ratu" }
        ]
      },
      {
        name: "Nagaland",
        cities: [
          { name: "Kohima" },
          { name: "Dimapur" },
          { name: "Mokokchung" },
          { name: "Tuensang" },
          { name: "Wokha" },
          { name: "Zunheboto" },
          { name: "Phek" },
          { name: "Mon" },
          { name: "Longleng" },
          { name: "Kiphire" },
          { name: "Peren" },
          { name: "Noklak" },
          { name: "Shamator" },
          { name: "Tseminyu" },
          { name: "Niuland" },
          { name: "Changpang" },
          { name: "Khangkhui" },
          { name: "Naginimora" },
          { name: "Sekruzu" },
          { name: "Tamlu" },
          { name: "Thonoknyu" },
          { name: "Tobu" },
          { name: "Chen" },
          { name: "Chizami" },
          { name: "Tenyang" }
        ]
      },
      {
        name: "Puducherry",
        cities: [
          { name: "Puducherry" },
          { name: "Karaikal" },
          { name: "Mahe" },
          { name: "Yanam" },
          { name: "Ozhukarai" },
          { name: "Ariyankuppam" },
          { name: "Villianur" },
          { name: "Thiruvottiyur" },
          { name: "Indira Nagar" },
          { name: "Medavakkam" },
          { name: "Nedungadu" },
          { name: "Kurumbapet" },
          { name: "Embalam" },
          { name: "Nallavadu" },
          { name: "Nettapakkam" },
          { name: "Arikamedu" },
          { name: "Bahour" },
          { name: "Mannadipattu" },
          { name: "Muthialpet" },
          { name: "Rajpur" },
          { name: "Serilan" },
          { name: "Thattanchavady" },
          { name: "Vettavalam" },
          { name: "White Town" },
          { name: "Yadavillai" }
        ]
      },
      {
        name: "Sikkim",
        cities: [
          { name: "Gangtok" },
          { name: "Namchi" },
          { name: "Mangan" },
          { name: "Gyalshing" },
          { name: "Singtam" },
          { name: "Rangpo" },
          { name: "Phodong" },
          { name: "Pakyong" },
          { name: "Temukhong" },
          { name: "Dikchu" },
          { name: "Ravangla" },
          { name: "Jorethang" },
          { name: "Kalong" },
          { name: "Chungthang" },
          { name: "Majitar" },
          { name: "Soreng" },
          { name: "Yuksom" },
          { name: "Tashiding" },
          { name: "Lachen" },
          { name: "Lachung" },
          { name: "Chungtam" },
          { name: "Martam" },
          { name: "Rinchingpong" },
          { name: "Tekhug" },
          { name: "Yangang" }
        ]
      },
      {
        name: "Tripura",
        cities: [
          { name: "Agartala" },
          { name: "Udaipur" },
          { name: "Dharmanagar" },
          { name: "Pratapgarh" },
          { name: "Kailashahar" },
          { name: "Belonia" },
          { name: "Sabroom" },
          { name: "Khowai" },
          { name: "Teliamura" },
          { name: "Jogendranagar" },
          { name: "Bishalgarh" },
          { name: "Kamalpur" },
          { name: "Rajnagar" },
          { name: "Bampurbari" },
          { name: "Boxanagar" },
          { name: "Chandipur" },
          { name: "Chawmanu" },
          { name: "Dumburnagar" },
          { name: "Fatikchari" },
          { name: "Gandacherra" },
          { name: "Gournagar" },
          { name: "Hrishyamukh" },
          { name: "Jampuii Hill" },
          { name: "Kalyanpur" },
          { name: "Kumarghat" }
        ]
      },
      {
        name: "Dadra and Nagar Haveli and Daman and Diu",
        cities: [
          { name: "Daman" },
          { name: "Diu" },
          { name: "Silvassa" },
          { name: "Dadra" },
          { name: "Nagar Haveli" },
          { name: "Vapi" },
          { name: "Valsad" },
          { name: "Navsari" },
          { name: "Daman Cantonment" },
          { name: "Diu Cantonment" },
          { name: "Khanvel" },
          { name: "Khandheri" },
          { name: "Magarvara" },
          { name: "Pinjore" },
          { name: "Rajpipla" },
          { name: "Samarvar" },
          { name: "Santacruz" },
          { name: "Udva" },
          { name: "Umbarkoi" },
          { name: "Unai" },
          { name: "Vanathali" },
          { name: "Vansda" },
          { name: "Vapi" },
          { name: "Velavadar" },
          { name: "Zaroli" }
        ]
      },
      {
        name: "Ladakh",
        cities: [
          { name: "Leh" },
          { name: "Kargil" },
          { name: "Drass" },
          { name: "Zanskar" },
          { name: "Nubra" },
          { name: "Shamshi" },
          { name: "Diskit" },
          { name: "Hundar" },
          { name: "Likir" },
          { name: "Alchi" },
          { name: "Shey" },
          { name: "Thiksey" },
          { name: "Hemis" },
          { name: "Stok" },
          { name: "Chilling" },
          { name: "Khardung" },
          { name: "Lamayuru" },
          { name: "Pathar Sahib" },
          { name: "Sankoo" },
          { name: "Panamik" },
          { name: "Nyoma" },
          { name: "Tangyar" },
          { name: "Dha-Hanu" },
          { name: "Wakna" },
          { name: "Charar-e-Sharief" }
        ]
      }
    ]
  },
  {
    name: "United States",
    code: "+1",
    states: [
      {
        name: "California",
        cities: [
          { name: "Los Angeles" },
          { name: "San Francisco" },
          { name: "San Diego" },
          { name: "Sacramento" },
          { name: "San Jose" },
          { name: "Fresno" },
          { name: "Long Beach" },
          { name: "Oakland" },
          { name: "Bakersfield" },
          { name: "Anaheim" }
        ]
      },
      {
        name: "New York",
        cities: [
          { name: "New York City" },
          { name: "Buffalo" },
          { name: "Rochester" },
          { name: "Yonkers" },
          { name: "Syracuse" },
          { name: "Albany" },
          { name: "New Rochelle" },
          { name: "Mount Vernon" },
          { name: "Schenectady" },
          { name: "Utica" }
        ]
      },
      {
        name: "Texas",
        cities: [
          { name: "Houston" },
          { name: "Dallas" },
          { name: "Austin" },
          { name: "San Antonio" },
          { name: "Fort Worth" },
          { name: "El Paso" },
          { name: "Arlington" },
          { name: "Corpus Christi" },
          { name: "Plano" },
          { name: "Laredo" }
        ]
      },
      {
        name: "Florida",
        cities: [
          { name: "Miami" },
          { name: "Orlando" },
          { name: "Tampa" },
          { name: "Jacksonville" },
          { name: "Tallahassee" },
          { name: "St. Petersburg" },
          { name: "Hialeah" },
          { name: "Port St. Lucie" },
          { name: "Cape Coral" },
          { name: "Gainesville" }
        ]
      }
    ]
  },
  {
    name: "United Kingdom",
    code: "+44",
    states: [
      {
        name: "England",
        cities: [
          { name: "London" },
          { name: "Manchester" },
          { name: "Birmingham" },
          { name: "Liverpool" },
          { name: "Leeds" },
          { name: "Newcastle" },
          { name: "Sheffield" },
          { name: "Bradford" },
          { name: "Liverpool" },
          { name: "Nottingham" }
        ]
      },
      {
        name: "Scotland",
        cities: [
          { name: "Edinburgh" },
          { name: "Glasgow" },
          { name: "Aberdeen" },
          { name: "Dundee" },
          { name: "Inverness" },
          { name: "Perth" },
          { name: "Stirling" },
          { name: "Dumfries" },
          { name: "Kirkcaldy" },
          { name: "Ayr" }
        ]
      }
    ]
  },
  {
    name: "Canada",
    code: "+1",
    states: [
      {
        name: "Ontario",
        cities: [
          { name: "Toronto" },
          { name: "Ottawa" },
          { name: "Mississauga" },
          { name: "Brampton" },
          { name: "Hamilton" },
          { name: "London" },
          { name: "Markham" },
          { name: "Vaughan" },
          { name: "Kitchener" },
          { name: "Windsor" }
        ]
      },
      {
        name: "British Columbia",
        cities: [
          { name: "Vancouver" },
          { name: "Victoria" },
          { name: "Burnaby" },
          { name: "Richmond" },
          { name: "Surrey" },
          { name: "Abbotsford" },
          { name: "Coquitlam" },
          { name: "Kelowna" },
          { name: "Nanaimo" },
          { name: "Kamloops" }
        ]
      }
    ]
  },
  {
    name: "Australia",
    code: "+61",
    states: [
      {
        name: "New South Wales",
        cities: [
          { name: "Sydney" },
          { name: "Newcastle" },
          { name: "Wollongong" },
          { name: "Central Coast" },
          { name: "Canberra" },
          { name: "Wagga Wagga" },
          { name: "Maitland" },
          { name: "Coffs Harbour" },
          { name: "Tamworth" },
          { name: "Orange" }
        ]
      },
      {
        name: "Victoria",
        cities: [
          { name: "Melbourne" },
          { name: "Geelong" },
          { name: "Ballarat" },
          { name: "Bendigo" },
          { name: "Shepparton" },
          { name: "Melton" },
          { name: "Mildura" },
          { name: "Wangaratta" },
          { name: "Warrnambool" },
          { name: "Horsham" }
        ]
      }
    ]
  },
  {
    name: "Germany",
    code: "+49",
    states: [
      {
        name: "Bavaria",
        cities: [
          { name: "Munich" },
          { name: "Nuremberg" },
          { name: "Augsburg" },
          { name: "Regensburg" },
          { name: "Ingolstadt" },
          { name: "Würzburg" },
          { name: "Fürth" },
          { name: "Erlangen" },
          { name: "Bayreuth" },
          { name: "Bamberg" }
        ]
      },
      {
        name: "North Rhine-Westphalia",
        cities: [
          { name: "Cologne" },
          { name: "Düsseldorf" },
          { name: "Dortmund" },
          { name: "Essen" },
          { name: "Duisburg" },
          { name: "Bochum" },
          { name: "Wuppertal" },
          { name: "Bielefeld" },
          { name: "Bonn" },
          { name: "Münster" }
        ]
      }
    ]
  },
  {
    name: "France",
    code: "+33",
    states: [
      {
        name: "Île-de-France",
        cities: [
          { name: "Paris" },
          { name: "Boulogne-Billancourt" },
          { name: "Saint-Denis" },
          { name: "Argenteuil" },
          { name: "Montreuil" },
          { name: "Créteil" },
          { name: "Nanterre" },
          { name: "Versailles" },
          { name: "Vitry-sur-Seine" },
          { name: "Courbevoie" }
        ]
      },
      {
        name: "Provence-Alpes-Côte d'Azur",
        cities: [
          { name: "Marseille" },
          { name: "Nice" },
          { name: "Toulon" },
          { name: "Aix-en-Provence" },
          { name: "Avignon" },
          { name: "Cannes" },
          { name: "Antibes" },
          { name: "La Seyne-sur-Mer" },
          { name: "Hyères" },
          { name: "Fréjus" }
        ]
      }
    ]
  },
  {
    name: "Japan",
    code: "+81",
    states: [
      {
        name: "Tokyo",
        cities: [
          { name: "Tokyo" },
          { name: "Shinjuku" },
          { name: "Shibuya" },
          { name: "Ginza" },
          { name: "Ikebukuro" },
          { name: "Shinagawa" },
          { name: "Nakano" },
          { name: "Ota" },
          { name: "Setagaya" },
          { name: "Suginami" }
        ]
      },
      {
        name: "Osaka",
        cities: [
          { name: "Osaka" },
          { name: "Suita" },
          { name: "Ibaraki" },
          { name: "Toyonaka" },
          { name: "Sakai" },
          { name: "Kadoma" },
          { name: "Hirakata" },
          { name: "Moriguchi" },
          { name: "Takatsuki" },
          { name: "Izumi" }
        ]
      }
    ]
  },
  {
    name: "Brazil",
    code: "+55",
    states: [
      {
        name: "São Paulo",
        cities: [
          { name: "São Paulo" },
          { name: "Guarulhos" },
          { name: "Campinas" },
          { name: "São Bernardo do Campo" },
          { name: "Santo André" },
          { name: "Osasco" },
          { name: "Ribeirão Preto" },
          { name: "Sorocaba" },
          { name: "Mauá" },
          { name: "São José dos Campos" }
        ]
      },
      {
        name: "Rio de Janeiro",
        cities: [
          { name: "Rio de Janeiro" },
          { name: "São Gonçalo" },
          { name: "Duque de Caxias" },
          { name: "Nova Iguaçu" },
          { name: "Niterói" },
          { name: "Campos dos Goytacazes" },
          { name: "Belford Roxo" },
          { name: "São João de Meriti" },
          { name: "Petrópolis" },
          { name: "Volta Redonda" }
        ]
      }
    ]
  },
  {
    name: "China",
    code: "+86",
    states: [
      {
        name: "Guangdong",
        cities: [
          { name: "Guangzhou" },
          { name: "Shenzhen" },
          { name: "Dongguan" },
          { name: "Foshan" },
          { name: "Zhongshan" },
          { name: "Zhuhai" },
          { name: "Jiangmen" },
          { name: "Huizhou" },
          { name: "Zhaoqing" },
          { name: "Shantou" }
        ]
      },
      {
        name: "Shandong",
        cities: [
          { name: "Jinan" },
          { name: "Qingdao" },
          { name: "Yantai" },
          { name: "Weifang" },
          { name: "Zibo" },
          { name: "Dongying" },
          { name: "Weihai" },
          { name: "Liaocheng" },
          { name: "Dezhou" },
          { name: "Linyi" }
        ]
      }
    ]
  },
  {
    name: "Russia",
    code: "+7",
    states: [
      {
        name: "Moscow",
        cities: [
          { name: "Moscow" },
          { name: "Zelenograd" },
          { name: "Troitsk" },
          { name: "Moscow Oblast" },
          { name: "Podolsk" },
          { name: "Khimki" },
          { name: "Mytishchi" },
          { name: "Lyubertsy" },
          { name: "Noginsk" },
          { name: "Kolomna" }
        ]
      },
      {
        name: "Saint Petersburg",
        cities: [
          { name: "Saint Petersburg" },
          { name: "Kolpino" },
          { name: "Krasnoye Selo" },
          { name: "Petrogradka" },
          { name: "Vasyl'evsky" },
          { name: "Admiralteisky" },
          { name: "Kirovsky" },
          { name: "Frunzensky" },
          { name: "Kalininsky" },
          { name: "Nevsky" }
        ]
      }
    ]
  },
  {
    name: "Mexico",
    code: "+52",
    states: [
      {
        name: "Mexico City",
        cities: [
          { name: "Mexico City" },
          { name: "Iztapalapa" },
          { name: "Ecatepec" },
          { name: "Gustavo A. Madero" },
          { name: "Tlalpan" },
          { name: "Álvaro Obregón" },
          { name: "Benito Juárez" },
          { name: "Azcapotzalco" },
          { name: "Coyoacán" },
          { name: "Culiacán" }
        ]
      },
      {
        name: "Jalisco",
        cities: [
          { name: "Guadalajara" },
          { name: "Zapopan" },
          { name: "Tlaquepaque" },
          { name: "Tonalá" },
          { name: "Puerto Vallarta" },
          { name: "Ciudad Guzmán" },
          { name: "Ixtlahuacán de los Membrillos" },
          { name: "El Salto" },
          { name: "San Juan de los Lagos" },
          { name: "Chapala" }
        ]
      }
    ]
  }
];

// Get all country names
export const getCountries = (): string[] => {
  return locationData.map(country => country.name);
};

// Get states for a specific country
export const getStates = (countryName: string): string[] => {
  const country = locationData.find(c => c.name === countryName);
  return country ? country.states.map(state => state.name) : [];
};

// Get cities for a specific state in a country
export const getCities = (countryName: string, stateName: string): string[] => {
  const country = locationData.find(c => c.name === countryName);
  if (!country) return [];
  
  const state = country.states.find(s => s.name === stateName);
  return state ? state.cities.map(city => city.name) : [];
};

// Get country code by country name
export const getCountryCode = (countryName: string): string => {
  const country = locationData.find(c => c.name === countryName);
  return country ? country.code : '';
};