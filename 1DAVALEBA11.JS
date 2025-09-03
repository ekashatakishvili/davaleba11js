function createBook(title, author, yearPublished) {
  return {
    title: title,
    author: author,
    yearPublished: yearPublished,
    isRead: false,

    // 2. მეთოდი წასაკითხად
    readBook() {
      this.isRead = true;
      console.log(`თქვენ წაიკითხეთ ${this.title}`);
    }
  };
}

// 3. ვქმნით სამ განსხვავებულ წიგნს
const book1 = createBook("ვეფხისტყაოსანი", "შოთა რუსთაველი", 1712);
const book2 = createBook("მთვარის მოტაცება", "კონსტანტინე გამსახურდია", 1936);
const book3 = createBook("ჯინსების თაობა", "დატო ტურაშვილი", 1942);

// ვინახავთ ბიბლიოთეკაში
const library = [book1, book2, book3];

// ვთქვათ, ერთი წიგნი უკვე წავიკითხეთ
book2.readBook();

// 4. ფორ ლუპით ვპოულობთ წაუკითხავ წიგნებს
for (let i = 0; i < library.length; i++) {
  if (!library[i].isRead) {
    console.log(`წაუკითხავი წიგნი: ${library[i].title}`);
  }
}


 