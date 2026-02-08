// ============================================
// STEP 1: HTML elements ko select karna (DOM Selection)
// ============================================
// Example: Jaise aap kisi book mein pages ko bookmark karte ho,
// waise hi yahan hum HTML elements ko variables mein store kar rahe hain

const filterItems = document.querySelectorAll('.nav .item');
// Ye sare filter buttons ko select karega (All, Crochet, Painting, etc.)
// querySelectorAll = sabhi matching elements ko select karo

const galleryImages = document.querySelectorAll('.gallery .image');
// Ye gallery ki saari images ko select karega (24 images)

const searchInput = document.querySelector('.search');
// Ye search input box ko select karega

const previewBox = document.querySelector('.preview-box');
// Ye woh bada popup box hai jo image click karne par dikhta hai

const previewImg = previewBox.querySelector('.main-img');
// Preview box ke andar ki main image

const closeIcon = previewBox.querySelector('.icon');
// Close button (X wala icon)

const currentImgSpan = previewBox.querySelector('.current-img');
// Current image number dikhane wala element (jaise: "4")

const totalImgSpan = previewBox.querySelector('.total-img');
// Total images dikhane wala element (jaise: "24")

const categorySpan = previewBox.querySelector('.catagory p');
// Category name dikhane wala element (jaise: "Crochet")

const prevBtn = previewBox.querySelector('.slide.prev');
// Previous arrow button (←)

const nextBtn = previewBox.querySelector('.slide.next');
// Next arrow button (→)

// Variables to track state
let currentImageIndex = 0;
// Currently konsi image dikha rahe hain (0 se start hota hai)

let visibleImages = [];
// Abhi konsi images visible hain (filter/search ke baad)

// ============================================
// STEP 2: Visible images ko update karna
// ============================================
// Example: Jab aap filter lagate ho (sirf Crochet dikhao), 
// to yeh function count karega ki kitni images visible hain

function updateVisibleImages() {
  // Array.from() = NodeList ko array mein convert karta hai
  // filter() = sirf woh elements rakho jo condition match karein
  
  visibleImages = Array.from(galleryImages).filter(img => {
    // Agar image ka display 'none' nahi hai, to use include karo
    return img.style.display !== 'none';
  });
  
  // Total count update karo preview box mein
  totalImgSpan.textContent = visibleImages.length;
  // Example: Agar 8 Crochet images hain, to "8" likha jayega
}

// ============================================
// STEP 3: Category Filter (All, Crochet, Painting, etc.)
// ============================================
// Example: Jab aap "Crochet" button par click karte ho,
// to sirf Crochet ki images dikhni chahiye

filterItems.forEach(item => {
  // Har filter button par click event add karo
  
  item.addEventListener('click', () => {
    // addEventListener = "jab is button par click ho, to yeh karo"
    
    // STEP 3.1: Pehle sabhi buttons se 'active' class hatao
    filterItems.forEach(filterItem => {
      filterItem.classList.remove('active');
    });
    // Example: Agar "Painting" active tha, to uska highlight hat jayega
    
    // STEP 3.2: Jis button par click hua, use 'active' banao
    item.classList.add('active');
    // Ye button ab yellow color mein highlight hoga (CSS se)
    
    // STEP 3.3: Button ka data-filter value nikalo
    const filterValue = item.getAttribute('data-filter');
    // Example: Agar "Crochet" button par click hua, to filterValue = "Crochet"
    
    // STEP 3.4: Sari images ko loop karo aur filter lagao
    galleryImages.forEach(image => {
      if (filterValue === 'all') {
        // Agar "All" button click hua, to sabhi images dikhao
        image.style.display = 'block';
      } else {
        // Check karo ki image ki class filterValue se match karti hai
        if (image.classList.contains(filterValue)) {
          // Agar match ho (jaise: image.classList mein "Crochet" hai)
          image.style.display = 'block'; // Dikhao
        } else {
          // Agar match nahi (jaise: ye "Painting" ki image hai)
          image.style.display = 'none'; // Chhupao
        }
      }
    });
    
    // Count update karo
    updateVisibleImages();
    // "No results" message check karo
    checkNoResults();
  });
});

// ============================================
// STEP 4: Search Functionality
// ============================================
// Example: Jab aap search box mein "paint" likhte ho,
// to sirf Painting ki images dikhni chahiye

searchInput.addEventListener('input', (e) => {
  // 'input' event = jab bhi kuch type ho (har letter par trigger hoga)
  
  const searchValue = e.target.value.toLowerCase();
  // e.target.value = jo aapne type kiya
  // toLowerCase() = sab kuch lowercase mein convert karo
  // Example: "PAINT" ban jayega "paint"
  
  // Har image ko check karo
  galleryImages.forEach(image => {
    const imageCategory = image.getAttribute('data-name').toLowerCase();
    // Image ka category naam nikalo aur lowercase mein convert karo
    // Example: data-name="Crochet" ban jayega "crochet"
    
    // Check karo ki search value category mein include hai ya nahi
    if (imageCategory.includes(searchValue)) {
      // includes() = kya "imageCategory" mein "searchValue" hai?
      // Example: "crochet".includes("cro") = true
      image.style.display = 'block'; // Agar match ho, to dikhao
    } else {
      image.style.display = 'none'; // Agar match na ho, to chhupao
    }
  });
  
  updateVisibleImages();
  checkNoResults();
});

// ============================================
// STEP 5: "No Images Found" Message
// ============================================
// Example: Agar aap "xyz" search karte ho aur koi image nahi milti,
// to "No images found" message dikhana chahiye

function checkNoResults() {
  const textElement = document.querySelector('.gallery .text');
  // Ye empty div hai jismein hum message daalenge
  
  // Kitni images visible hain count karo
  const visibleCount = Array.from(galleryImages).filter(img => {
    return img.style.display !== 'none';
  }).length;
  
  if (visibleCount === 0) {
    // Agar ek bhi image visible nahi hai
    textElement.textContent = 'No images found';
    textElement.style.fontSize = '24px';
    textElement.style.color = '#b4953f';
    textElement.style.fontWeight = 'bold';
  } else {
    // Agar koi image visible hai, to message ko clear karo
    textElement.textContent = '';
  }
}

// ============================================
// STEP 6: Image Click karne par Preview Box Kholna
// ============================================
// Example: Jab aap kisi image par click karte ho,
// to woh badi popup window mein khul jani chahiye

galleryImages.forEach((image, index) => {
  // Har image par click event lagao
  // index = 0, 1, 2, 3... (pehli image ka index 0 hoga)
  
  image.addEventListener('click', () => {
    // Visible images ka array update karo
    updateVisibleImages();
    
    // Current image ka index nikalo visible images mein se
    currentImageIndex = visibleImages.indexOf(image);
    // indexOf() = is image ka position visible images mein kya hai?
    // Example: Agar Crochet filter lagaya aur 3rd Crochet image click ki,
    // to currentImageIndex = 2 (0 se start hota hai)
    
    // Preview box ko show karo
    showPreview(image);
  });
});

// ============================================
// STEP 7: Preview Box ko Show karna (Details ke sath)
// ============================================
// Example: Image ko bada dikhana aur uski details (category, number) show karna

function showPreview(imageElement) {
  // Image ka src (path) nikalo
  const imgSrc = imageElement.querySelector('img').src;
  // Example: imgSrc = "image/cro1.jpg"
  
  // Image ka category name nikalo
  const imgCategory = imageElement.getAttribute('data-name');
  // Example: imgCategory = "Crochet"
  
  // Preview box ki main image ko set karo
  previewImg.src = imgSrc;
  // Ab badi image popup mein dikhai degi
  
  // Category name dikhao
  categorySpan.textContent = ': ' + imgCategory;
  // Example: ": Crochet" likha jayega
  
  // Current image number dikhao
  currentImgSpan.textContent = currentImageIndex + 1;
  // +1 kyunki index 0 se start hota hai, lekin hum "1" se dikhana chahte hain
  // Example: Agar index = 3 hai, to "4" dikhega
  
  // Preview box ko visible banao
  previewBox.style.opacity = '1';
  // CSS mein opacity 0 thi, ab 1 karke visible kar rahe hain
  
  previewBox.style.pointerEvents = 'auto';
  // Ab is box par click kar sakte hain
  
  // Page ko scroll hone se rokna (jab popup open ho)
  document.body.style.overflow = 'hidden';
  // Ye scroll bar ko disable kar dega
}

// ============================================
// STEP 8: Preview Box ko Close karna (X button)
// ============================================
// Example: Jab aap X icon par click karte ho,
// to popup band hona chahiye

closeIcon.addEventListener('click', () => {
  // Preview box ko chhupao
  previewBox.style.opacity = '0';
  // Opacity 0 = invisible
  
  previewBox.style.pointerEvents = 'none';
  // Ab is box par click nahi kar sakte
  
  // Page scrolling ko wapas enable karo
  document.body.style.overflow = 'auto';
  // Ab page scroll kar sakta hai
});

// ============================================
// STEP 9: Previous Image Button (← Arrow)
// ============================================
// Example: Jab aap left arrow par click karte ho,
// to pichli image dikhni chahiye

prevBtn.addEventListener('click', () => {
  // Index ko ek kam karo (pichli image par jao)
  currentImageIndex--;
  
  // Agar index negative ho gaya (pehli image se pehle chale gaye)
  if (currentImageIndex < 0) {
    // To last image par chale jao (circular navigation)
    currentImageIndex = visibleImages.length - 1;
    // Example: Agar 8 images hain aur aap image 1 se peeche jate ho,
    // to image 8 par pahunch jaoge
  }
  
  // Us index ki image ko nikalo
  const currentImage = visibleImages[currentImageIndex];
  
  // Uska preview dikhao
  showPreview(currentImage);
});

// ============================================
// STEP 10: Next Image Button (→ Arrow)
// ============================================
// Example: Jab aap right arrow par click karte ho,
// to agli image dikhni chahiye

nextBtn.addEventListener('click', () => {
  // Index ko ek zyada karo (agli image par jao)
  currentImageIndex++;
  
  // Agar index total images se zyada ho gaya (last image ke baad)
  if (currentImageIndex >= visibleImages.length) {
    // To pehli image par wapas chale jao (circular navigation)
    currentImageIndex = 0;
    // Example: Agar 8 images hain aur aap image 8 se aage jate ho,
    // to image 1 par wapas aa jaoge
  }
  
  // Us index ki image ko nikalo
  const currentImage = visibleImages[currentImageIndex];
  
  // Uska preview dikhao
  showPreview(currentImage);
});

// ============================================
// STEP 11: Keyboard Navigation (Arrow Keys + ESC)
// ============================================
// Example: Keyboard ke arrow keys se bhi navigate kar sakte ho
// aur ESC key se close kar sakte ho

document.addEventListener('keydown', (e) => {
  // 'keydown' = jab keyboard par koi key press ho
  
  // Pehle check karo ki preview box open hai ya nahi
  if (previewBox.style.opacity === '1') {
    // e.key = konsi key press hui
    
    if (e.key === 'ArrowLeft') {
      // Left arrow key press hui = pichli image dikhao
      prevBtn.click();
      // Ye automatically prevBtn ke click event ko trigger karega
    } 
    else if (e.key === 'ArrowRight') {
      // Right arrow key press hui = agli image dikhao
      nextBtn.click();
    } 
    else if (e.key === 'Escape') {
      // ESC key press hui = preview box band karo
      closeIcon.click();
    }
  }
});

// ============================================
// STEP 12: Preview Box ke bahar click karne par close karna
// ============================================
// Example: Agar aap image ke bahar (black background par) click karte ho,
// to popup band hona chahiye

previewBox.addEventListener('click', (e) => {
  // e.target = jis element par click hua
  
  if (e.target === previewBox) {
    // Agar previewBox (background) par click hua hai
    // (aur image par nahi)
    closeIcon.click();
    // Preview box ko band karo
  }
});

// ============================================
// STEP 13: Initialize (Shuruat mein count set karna)
// ============================================
// Example: Jab page load ho, to "24 of 24" dikhana chahiye

updateVisibleImages();
// Ye function call karega aur total images count ko set kar dega

/* 
============================================
CODE KAISE KAAM KARTA HAI - FLOW EXPLANATION
============================================

1. PAGE LOAD HOTA HAI:
   - Sabhi elements select hote hain
   - Total images count set hota hai (24)

2. JAB AAP FILTER BUTTON CLICK KARTE HO:
   - "Crochet" button par click → sirf Crochet images dikhti hain
   - Baaki sab images ka display: none ho jata hai
   - Count update hota hai (jaise: "8" Crochet images)

3. JAB AAP SEARCH BOX MEIN TYPE KARTE HO:
   - "paint" type kiya → sirf Painting images dikhti hain
   - Matching na karne wali images hide ho jati hain

4. JAB AAP IMAGE PAR CLICK KARTE HO:
   - Preview box open hota hai
   - Image badi dikhai deti hai
   - Category aur number show hota hai (jaise: "Image 3 of 8 : Crochet")

5. JAB AAP ARROWS PAR CLICK KARTE HO:
   - Previous arrow → pichli image
   - Next arrow → agli image
   - Last image ke baad → pehli image (circular)

6. JAB AAP PREVIEW BOX BAND KARTE HO:
   - X icon par click
   - ESC key press
   - Bahar (background) par click
   - Preview box gayab ho jata hai

============================================
IMPORTANT TERMS:
============================================

querySelector() = Ek element ko select karo
querySelectorAll() = Sare matching elements ko select karo
addEventListener() = Jab koi event ho (click, input, keydown), to function chalao
forEach() = Har element par loop chalao
classList.add/remove() = CSS class ko add/remove karo
style.display = 'block'/'none' = Element ko show/hide karo
innerHTML/textContent = Text ko set karo
getAttribute() = HTML attribute ki value nikalo
includes() = Kya string ke andar ye word hai?
indexOf() = Array mein ye element ka position kya hai?

*/