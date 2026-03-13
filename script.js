const foodData = {

apple:52,
mango:60,
pineapple:50,
kiwi:41,
custardapple:101,
jackfruit:95,
lichi:66,
dragonfruit:60,
passionfruit:97,
blueberry:30,

carrot:41,
spinach:23,
tomato:18,
potato:77,
broccoli:34,
brinjal:24,
ladyfinger:33,
bittergourd:17,
bootlegourd:15,
cauliflower:30,
cabbage:25

};

const foodImages = {

apple:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
mango:"https://static.toiimg.com/thumb/msid-120427786,width-1280,height-720,resizemode-4/120427786.jpg",
pineapple:"https://thedailyeconomy.org/wp-content/uploads/2024/06/pineapple.jpg",
kiwi:"https://images.unsplash.com/photo-1585059895524-72359e06133a",
custardapple:"https://static.toiimg.com/photo/65270192.cms",
jackfruit:"https://upload.wikimedia.org/wikipedia/commons/b/b5/Jackfruit_hanging.JPG",
lichi:"https://indiangloriousnursery.com/wp-content/uploads/2023/04/IMG-20210816-WA0087.jpg",
dragonfruit:"https://cdn.shopify.com/s/files/1/0059/8835/2052/articles/iStock-519964100.jpg?v=1725993908",
passionfruit:"https://img.lb.wbmdstatic.com/vim/live/webmd/consumer_assets/site_images/article_thumbnails/BigBead/passion_fruit_bigbead/1800x1200_passion_fruit_bigbead.jpg?resize=750px:*&output-quality=75",
blueberry:"https://im.pluckk.in/unsafe/1500x0/uploads/34293-1.jpg",
carrot:"https://static.vecteezy.com/system/resources/previews/020/943/780/non_2x/three-fresh-orange-carrots-isolated-with-clipping-path-and-shadow-in-file-format-close-up-of-healthy-vegetable-root-with-full-focus-png.png",
spinach:"https://goodfoodtoall.com/wp-content/uploads/2025/09/spinach.jpg",
tomato:"https://upload.wikimedia.org/wikipedia/commons/8/89/Tomato_je.jpg",
potato:"https://images.unsplash.com/photo-1518977676601-b53f82aba655",
broccoli:"https://upload.wikimedia.org/wikipedia/commons/0/03/Broccoli_and_cross_section_edit.jpg",
brinjal:"https://static.wixstatic.com/media/e403f6_3ee786bdbac946e29b9bf358c7faca6c~mv2.jpg/v1/fill/w_540,h_514,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/e403f6_3ee786bdbac946e29b9bf358c7faca6c~mv2.jpg",
ladyfinger:"https://kyssafarms.com/cdn/shop/products/lady-finger.jpg?v=1600955405",
bittergourd:"https://m.media-amazon.com/images/I/51necgplvWL._AC_UF1000,1000_QL80_.jpg",
bootlegourd:"https://seedvanam.com/cdn/shop/files/BottleGourd_1200x.jpg?v=1763809283",
cauliflower:"https://www.thespruce.com/thmb/3xv-bplva31jK5D9fYL0_5c9UB0=/4696x0/filters:no_upscale():max_bytes(150000):strip_icc()/how-to-grow-cauliflower-1403494-hero-76cf5f524a564adabb1ac6adfa311482.jpg",
cabbage:"https://www.garden-products.co.uk/wp-content/uploads/2024/09/Cabbage-new.jpg"
};

function calculateCalories(){

const food=document.getElementById("food").value;

const grams=parseFloat(document.getElementById("quantity").value);

if(isNaN(grams)||grams<=0){

alert("Please enter a valid quantity");

return;

}

const calories=(foodData[food]*grams)/100;

document.getElementById("result").textContent=
`Total Calories: ${calories.toFixed(2)} kcal`;

}

function changeBackground(){

const food=document.getElementById("food").value;

if(foodImages[food]){

document.body.style.backgroundImage=`url(${foodImages[food]})`;

}

}

window.onload=changeBackground;