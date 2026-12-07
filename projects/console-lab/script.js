
// ภารกิจ 1: ตัวแปรและชนิดข้อมูล
console.log("ภารกิจ 1: ตัวแปรและชนิดข้อมูล");

const nickname = "อิ๊กคิว";
const favoriteGameCount = 2;
const Reading = true;

console.log(`สวัสดี ผมชื่อ ${nickname} มีเกมโปรด ${favoriteGameCount} เกม และอ่านหนังสือ (${Reading})`);
console.log(typeof nickname, typeof favoriteGameCount, typeof Reading);

// ภารกิจ 2: ฟังก์ชินคิดราคา
console.log("ภารกิจ 2: ฟังก์ชันคิดราคา");

function calculateTotal(firstProductPrice, secondProductPrice) {
    return firstProductPrice + secondProductPrice;
}

const pencilPrice = 10;
const soupPrice = 35;
const totalPrice = calculateTotal(pencilPrice, soupPrice);

console.log(`รวม ${totalPrice} บาท`);

// ภารกิจ 3: ฟังก์ชันตัดเกรดด้วย if / else
console.log("ภารกิจ 3: ฟังก์ชันตัดเกรด");

function getGrade(score) {
    if (score >= 8) {
        return "A";
    } else if (score >= 7) {
        return "B";
    } else if (score >= 6) {
        return "C";
    } else if (score >= 5) {
        return "D";
    } else {
        return "F";
    }
}

const testScores = [8, 7, 6, 5, 4];

for (const score of testScores) {
    console.log(`${score} ได้เกรด ${getGrade(score)}`);
}

// ภารกิจ 4: Array ของสิ่งที่ชอบ
console.log("ภารกิจ 4: Array สิ่งที่ชอบ");

const hobbies = ["เล่น minecraft", "อ่านหนังสือ", "ออกกําลังกาย"];

console.log(hobbies[0]);
console.log(hobbies[1]);
console.log(hobbies.length);
console.log(hobbies[2]);

hobbies.push("ลงทุนในสิ่งที่ชอบ");

console.log(hobbies[3]);
console.log(hobbies.length);

for (const activity of hobbies) {
    console.log(activity);
}

// ภารกิจ 5: Object แนะนําคัว + Array ของ Object
console.log("ภารกิจ 5: Object และ Array ของ Object");

const profile = {
    nickname: nickname,
    Reading: Reading,
    hobbies: hobbies
};

console.log(`ชื่อเล่น ${profile.nickname} ชอบอ่านหนังสือ (${profile.Reading}) และมีงานอดิเรก ${profile.hobbies.length} อย่าง`);

const friends = [
    { name: "Ae", score: 9 },
    { name: "Jeeb", score: 7 },
    { name: "Gao", score: 4 }
];

for (const friend of friends) {
    console.log(`${friend.name} ได้เกรด ${getGrade(friend.score)}`);
}



