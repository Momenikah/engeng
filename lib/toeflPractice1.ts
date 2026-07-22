import type { Question } from "@/lib/catalog";

/**
 * Soal TOEFL Practice Test 1 — Section 1 (Listening) & Section 3 (Reading).
 * Section 2 ada di lib/toeflPractice1Structure.ts.
 *
 * Sumber naskah:
 *   Master/toefl/test1/"TOEFL Practice 1 _ Listening.docx"  (soal 1-45)
 *   Master/toefl/test1/"TOEFL Practice 1 _ Reading.docx"
 * Kunci jawaban: Master/toefl/test1/"Kunci Jawaban TOEFL Practice 1.docx".
 *
 * Listening : 50 soal (pertanyaannya hanya ada di audio, jadi yang tertulis
 *             cuma pilihan jawaban). Soal 46-50 tidak ada di docx dan diambil
 *             dari PDF booklet — teks soal 1-45 kedua sumber terbukti identik.
 * Reading   : 50 soal, 5 passage.
 *
 * CATATAN: teks passage mempertahankan penanda nomor baris (5, 10, 15, ...)
 * seperti naskah aslinya, karena sebagian soal merujuk "the word ... in line 6".
 */
export const toeflListeningQuestions: Question[] = [
  {
    "id": "tp1-l-1",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 1. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "This is the first time she's seen the piano.",
      "The photographs have not been developed.",
      "The photographs are on the piano.",
      "The man should photograph the piano."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-2",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 2. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Because he was so hungry, he rushed off to eat.",
      "He found some good buys at the store.",
      "Everybody was angry at him for leaving.",
      "He was too mad to say anything when he left."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-3",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 3. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "She's trying to find a good chair.",
      "She doesn't know where the chair is now.",
      "She thinks the chair is actually comfortable.",
      "She's never sat in that chair before."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-4",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 4. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "The gardens are on the opposite side of the park.",
      "The roses in this park are not the best.",
      "The rose gardens are located on the west side.",
      "The roses grow outside the park, not inside it."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-5",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 5. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "He doesn't know where she lives.",
      "He believes she's going to leave tonight.",
      "He doesn't know where she's going.",
      "He didn't hear what she said."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-6",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 6. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "He has finished cleaning the drain.",
      "He feels that he has wasted two days.",
      "He will start his experiment in two days.",
      "He thinks his experiment was a success."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-7",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 7. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "She is riding her brother's bicycle now.",
      "She fixed the bike for her brother.",
      "Her bicycle can't be repaired.",
      "Her brother did the repair work."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-8",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 8. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "A half hour.",
      "An hour.",
      "Ninety minutes.",
      "Two hours."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-9",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 9. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "She doesn't take her car to campus anymore.",
      "She doesn't have a long way to drive.",
      "She doesn't need to go to campus tomorrow.",
      "She doesn't have a car anymore."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-10",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 10. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Swimming is as tiring as dancing.",
      "She's taking a dancing course.",
      "Dancing provides good exercise too.",
      "She'd rather swim than dance."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-11",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 11. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "The rain has just begun.",
      "It's not raining as hard now.",
      "It only rained a little bit.",
      "It's raining too hard to go out."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-12",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 12. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Robert deserves her thanks for his help.",
      "Robert didn't help much with the project.",
      "She finished her project before Robert finished his.",
      "She and Robert hadn't finished planning their project yet."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-13",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 13. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "He makes his students work very hard.",
      "He refused to let the man take his class.",
      "He stayed home today because he was tired.",
      "He won't be teaching next semester."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-14",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 14. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Send flowers to someone.",
      "Deliver a package to the hospital.",
      "Arrange some flowers.",
      "Talk to a doctor."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-15",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 15. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Get a new watch.",
      "Run around the block.",
      "Shop for jewelry.",
      "Have his watch repaired."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-16",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 16. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "How long he'll be in Montreal.",
      "How he plans to travel to Montreal.",
      "What form of transportation he'll use there.",
      "What other cities he's planning to visit."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-17",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 17. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "He thinks the woman wants to relax.",
      "He has plans for the rest of the weekend.",
      "He believes the woman should be more patient.",
      "He wants to go to a small, quiet restaurant."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-18",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 18. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "She doesn't talk very much.",
      "She'd like to become a better skater.",
      "She skates a lot these days.",
      "She doesn't really like skating."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-19",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 19. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "He can get his money refunded.",
      "The sweater fits him perfectly.",
      "The sweater isn't available in a larger size.",
      "He can't get a refund without a receipt."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-20",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 20. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "She has never heard of the Fisherman's Grotto.",
      "She has stopped going to that restaurant.",
      "She enjoys eating at the Fisherman's Grotto.",
      "She never goes to the beach anymore."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-21",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 21. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Play the guitar while she sings.",
      "Sing a song with him.",
      "Write the music for her song.",
      "Go with her to the guitar concert."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-22",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 22. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "He should rest before he cleans the kitchen.",
      "All of his apartment needs to be cleaned.",
      "Only the kitchen needs to be cleaned up.",
      "He should wait until this afternoon to begin."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-23",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 23. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "He doesn't know much about acting.",
      "The acting seemed professional to him.",
      "Acting is a very difficult profession.",
      "He didn't think they were actors."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-24",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 24. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Paintbrushes.",
      "Some soap.",
      "A can of paint.",
      "Some milk."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-25",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 25. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "The bananas have all been eaten.",
      "He didn't buy any bananas.",
      "Those are not the right bananas.",
      "The bananas aren't ready to eat yet."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-26",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 26. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Some of the students thought the test was fair.",
      "There are only a few students in the class.",
      "Everyone thinks that Professor Murray is unfair.",
      "Most students thought that the test was too long."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-27",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 27. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "He wrote a book about great restaurants.",
      "He always makes reservations for dinner.",
      "He always finds good places to eat.",
      "He read a book while he was eating dinner."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-28",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 28. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Stay out of the garden.",
      "Protect himself from the sun.",
      "Buy another hat.",
      "Get some new gardening tools."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-29",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 29. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "No one looked out of the windows.",
      "Only one window had been locked.",
      "All the windows were locked.",
      "Some of the windows were broken."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-30",
    "sectionId": "listening-a",
    "prompt": "Part A — soal nomor 30. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "He's very friendly.",
      "He goes out a lot.",
      "He's out of town now.",
      "He's quitting his job."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-31",
    "sectionId": "listening-b",
    "prompt": "Part B — soal nomor 31. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "She didn't know about the painting exhibit.",
      "She wasn't very familiar with the name \"Reynolds Hall.\"",
      "She didn't realize the man was speaking to her.",
      "She wasn't sure where the Art Building was."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-32",
    "sectionId": "listening-b",
    "prompt": "Part B — soal nomor 32. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "The main library.",
      "A painting.",
      "A service road.",
      "A metal sculpture."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-33",
    "sectionId": "listening-b",
    "prompt": "Part B — soal nomor 33. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "She's a graduate student.",
      "She works at the library.",
      "She's waiting for the man.",
      "She teaches art."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-34",
    "sectionId": "listening-b",
    "prompt": "Part B — soal nomor 34. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Annoyed.",
      "Apologetic.",
      "Surprised.",
      "Cooperative."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-35",
    "sectionId": "listening-b",
    "prompt": "Part B — soal nomor 35. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "The possibility of life on other planets.",
      "Einstein's concept of the speed of light.",
      "Revolutionary new designs for spaceships.",
      "The distance from Earth to the closest star."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-36",
    "sectionId": "listening-b",
    "prompt": "Part B — soal nomor 36. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Only a few days.",
      "Several months.",
      "Four or five years.",
      "Hundreds of years."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-37",
    "sectionId": "listening-b",
    "prompt": "Part B — soal nomor 37. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "A new means of propelling spaceships.",
      "A deeper understanding of Einstein's theories.",
      "Another method for measuring the speed of light.",
      "A new material from which to build spaceships."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-38",
    "sectionId": "listening-b",
    "prompt": "Part B — soal nomor 38. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "As unlikely in the near future.",
      "As strongly inadvisable.",
      "As impossible at any time.",
      "As probably unnecessary."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-39",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 39. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Journalism students.",
      "Reporters.",
      "Editorial writers.",
      "Teachers."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-40",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 40. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "The International Desk.",
      "The Circulation Department.",
      "The Production Department.",
      "The City Desk."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-41",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 41. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Distributing the newspaper throughout the city.",
      "Reporting local news.",
      "Printing the newspaper.",
      "Gathering news from international sources."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-42",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 42. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "The background of the professors.",
      "Costs.",
      "Social events.",
      "The academic program."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-43",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 43. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Archaeology.",
      "History.",
      "Architecture.",
      "Language."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-44",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 44. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "The Eastern Mediterranean program.",
      "The Southeast Asian program.",
      "The North American program.",
      "The Western Mediterranean program."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-l-45",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 45. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "They are exactly like classes at Hunt University.",
      "They take up all of the participants' time.",
      "They can earn students credit at their universities.",
      "They are completely optional."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-46",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 46. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Instructors in the program.",
      "Students from the professor's class at Hunt University.",
      "Representatives of \"Semester Afloat.\"",
      "Former participants in the program."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-47",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 47. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Better types of skates.",
      "Improved conditions on ice tracks.",
      "Changes in skating techniques.",
      "New world records."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-l-48",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 48. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "They all had equal opportunities of winning.",
      "They couldn't compete in the Winter Olympics.",
      "They all wore the same kinds of skates.",
      "They had to skate on outdoor tracks."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-l-49",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 49. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "It chips easily.",
      "It becomes covered with frost.",
      "It becomes too soft.",
      "It provides too much resistance."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-l-50",
    "sectionId": "listening-c",
    "prompt": "Part C — soal nomor 50. Dengarkan audio, lalu pilih jawaban terbaik.",
    "options": [
      "Speed skating will become more popular.",
      "Speed skaters will skate faster than ever before.",
      "Speed skating events will return to outside tracks.",
      "New rules for speed skating will be needed."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  }
];

/**
 * Directions tiap part — disalin apa adanya dari
 * Master/toefl/test1/"TOEFL Practice 1 _ Listening.docx",
 * termasuk contoh soal. Artefak lembar jawaban OMR ("Sample Answer" beserta
 * huruf bulatannya) dibuang karena tidak berlaku di aplikasi.
 */
export const toeflListeningDirections: Record<string, string> = {
  "listening-a": "Directions : Each item in this part consists of a brief conversation involving\ntwo speakers. Following each conversation, a third voice will ask a question.\nYou will hear the conversations and questions only once, and they will not\nbe written out.\nWhen you have heard each conversation and question, read the four answer\nchoices and select the one - (A), (B), (C), or (D) - that best answers the\nquestion based on what is directly stated or on what can be inferred. Then\nfill in the space on your answer sheet that matches the letter of the answer\nthat you have selected.\nHere is an example.\nYou will hear :\nYou will read :\n(A) Open the window.\n(B) Move the chair.\n(C) Leave the room.\n(D) Take a seat.\nFrom the conversation you find out that the woman thinks the man should\nput the chair over by the window. The best answer to the question, \"What\ndoes the woman think the man should do?\" is (B), \"Move the chair.\" You\nshould fill in (B) on your answer sheet.",
  "listening-b": "Directions: This part of the test consists of extended conversations between\ntwo speakers. After each of these conversations there are a number of\nquestions. You will hear each conversation and question only once, and\nthe questions are not written out.\nWhen you have heard the questions, read the four answer choices and\nselect the one - (A), (B), (C), or (D) - that best answers the question based\non what is directly stated or on what can be inferred. Then fill in the space\non your answer sheet that matches the letter of the answer that you have\nselected.\nDon't forget: During actual exams, taking notes or writing in your test book\nis not permitted.",
  "listening-c": "Directions: This part of the test consists of several talks each given by a\nsingle speaker. After each of these talks, there are a number of questions.\nYou will hear each talk and question only once, and the questions are not\nwritten out.\nWhen you have heard each question, read the four answer choices and\nselect the one - (A), (B), (C), or (D) - that best answers the question based\non what is directly stated or on what can be inferred. Then fill in the space\non your answer sheet that matches the letter of the answer that you have\nselected.\nHere is an example.\nYou will hear:\nNow here is a sample question.\nYou will hear:\nYou will read:\n(A) Philosophy.\n(B) Meteorology.\n(C) Astronomy.\n(D) Photography.\nThe lecture concerns -a lunar eclipse, a topic that would typically be\ndiscussed in an astronomy class. The choice that best answers the question\n\"In what course is this lecture probably being given?\" is (C), \"Astronomy.\"\nYou should fill in (C) on your answer sheet.\nHere is another sample question.\nYou will hear:\nYou will read:\n(A) The Earth's shadow moves across the Moon.\n(B) Clouds block the view of the Moon.\n(C) The Moon moves between the Earth and the Sun.\n(D) The Sun can be observed without special equipment.\nFrom the lecture, you learn that a lunar eclipse occurs when the Earth\nmoves between the Sun and the Moon and the shadow of the Earth passes\nacross the Moon. The choice that best answers the question \"According to\nthe speaker, which of the following occurs during a lunar eclipse?\" is (A),\nThe Earth's shadow moves across the Moon.\"\nDon't forget: During actual exams, taking notes or writing in your test\nbook is not permitted."
};
/**
 * Directions Section 3 — disalin dari
 * Master/toefl/test1/"TOEFL Practice 1 _ Reading.docx", termasuk passage contoh
 * dan Example I/II. Artefak lembar jawaban OMR ("Sample Answer" + huruf
 * bulatannya) dan penanda "WAIT" dibuang karena tidak berlaku di aplikasi.
 */
export const toeflReadingDirections = `This section of the test measures your ability to comprehend written materials.

Directions: This section contains several passages, each followed by a number of questions. Read the passages and, for each question, choose the one best answer - (A), (B), (C), or (D) - based on what is stated in the passage or on what can be inferred. Then fill in the space on your answer sheet that matches the letter of the answer that you have selected.

Read the Following Passage
Like mammals, birds claim their own territories. A bird's territory may be
small or large. Some birds claim only their nest and the area right around
it, while others claim far larger territories that include their feeding areas.
Gulls, penguins, and other waterfowl nest in huge colonies, but even in
5 the biggest colonies, each male and his mate have small territories of
their own immediately around their nests.
Male birds defend their territory chiefly against other males of the
same species. In some cases, a warning call or threatening pose may be
all the defense needed, but in other cases, intruders may refuse to leave
peacefully.

Example I
What is the main topic of this passage?
(A) Birds that live in colonies
(B) Birds' mating habits
(C) The behavior of birds
(D) Territoriality in birds
The passage mainly concerns the territories of birds. You should fill in (D) on your answer sheet.

Example II
According to the passage, male birds defend their territory primarily against
(A) Female birds
(B) Birds of other species
(C) Males of their own species
(D) Mammals
The passage states that "Male birds defend their territory chiefly against other males of the same species." You should fill in (C) on your answer sheet. As soon as you understand the directions, begin work on this section.`;

export const toeflReadingQuestions: Question[] = [
  {
    "id": "tp1-r-1",
    "sectionId": "reading",
    "passageTitle": "Optical Fibers in Medicine",
    "passageText": "Just as optical fibers have transformed communication, they are also revolutionizing\nmedicine. These ultra-thin, flexible fibers have opened a window\ninto the living tissues of the body. By inserting optical fibers through natural\nopenings or small incisions and threading them along the body's established\n5 pathways, physicians can look into the lungs, intestines, heart, and other\nareas that were formerly inaccessible to them.\nThe basic fiber-optics system is called a fiberscope, which consists of\ntwo bundles of fibers. One, the illuminating bundle, carries light to the\ntissues. It is coupled to a high-intensity light source. Light enters the cores\n10 of the high-purity silicon glass and travels along the fibers. A lens at the\nend of the bundle collects the light and focuses it into the other bundle,\nthe imaging bundle. Each fiber in the bundle transmits only a tiny fraction\nof the total image. The reconstructed image can be viewed through an\neyepiece or displayed on a television screen. During the last five years,\n15 improved methods of fabricating optical fibers have led to a reduction in\nfiberscope diameter and an increase in the number of fibers, which in turn\nhas increased resolution.\nOptical fibers can also be used to deliver laser light. By use of laser\nbeams, physicians can perform surgery inside the body, sometimes eliminating\n20 the need for invasive procedures in which healthy tissue must be\ncut through to reach the site of disease. Many of these procedures do not\nrequire anesthesia and can be performed in a physician's office. These\ntechniques have reduced the risk and the cost of medical care.",
    "prompt": "What is the main subject of the passage?",
    "options": [
      "A revolution in communication",
      "The invention of optical fibers",
      "New surgical techniques",
      "The role of optical fibers in medicine"
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-2",
    "sectionId": "reading",
    "prompt": "In line 2, the author uses the expression have opened a window to indicate that the use of optical fibers",
    "options": [
      "has enabled scientists to make amazing discoveries",
      "sometimes requires a surgical incision",
      "allows doctors to see inside the body without major surgery",
      "has been unknown to the general public until quite recently"
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-3",
    "sectionId": "reading",
    "prompt": "Which of the following is closest in meaning to the word formerly in line 6?",
    "options": [
      "Previously",
      "Completely",
      "Usually",
      "Theoretically"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-4",
    "sectionId": "reading",
    "prompt": "The word them in line 6 refers to",
    "options": [
      "optical fibers",
      "pathways",
      "other areas of the body",
      "physicians"
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-5",
    "sectionId": "reading",
    "prompt": "According to the passage, what is the purpose of the illuminating bundle in a fiberscope?",
    "options": [
      "To carry light into the body",
      "To collect and focus light",
      "To reconstruct images",
      "To perform surgery inside the body"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-6",
    "sectionId": "reading",
    "prompt": "Which of the following is closest in meaning to the word cores in line 9?",
    "options": [
      "Tips",
      "Centers",
      "Clusters",
      "Lines"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-7",
    "sectionId": "reading",
    "prompt": "According to the passage, how do the fiberscopes used today differ from those used five years ago?",
    "options": [
      "They use brighter lights.",
      "They are longer.",
      "They contain more fibers.",
      "They are larger in diameter."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-8",
    "sectionId": "reading",
    "prompt": "The word resolution in line 17 is closest in meaning to which of the following?",
    "options": [
      "Strength",
      "Sharpness",
      "Inconvenience",
      "Efficiency"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-9",
    "sectionId": "reading",
    "prompt": "Which of the following is NOT mentioned by the author as one of the advantages of laser surgery techniques?",
    "options": [
      "They can be performed in a physician's office.",
      "They are safer than conventional surgery.",
      "They can often be performed . without anesthesia.",
      "They are relatively easy to teach to physicians."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-10",
    "sectionId": "reading",
    "prompt": "Where in the passage does the author provide a basic description of a fiberscope?",
    "options": [
      "Lines 1-3",
      "Lines 7 - 8",
      ". Lines 13 - 14",
      "Line 18"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-11",
    "sectionId": "reading",
    "passageTitle": "Alice Walker — The Color Purple",
    "passageText": "Alice Walker has written books of poetry and short stories, a biography,\nand several novels. She is probably best known for her novel The Color\nPurple, published in 1982. The book vividly narrates the richness and\ncomplexity of black people - especially black women - in Georgia in the\n5 1920s and 1930s. Although the novel came under bitter attack by certain\ncritics and readers, it was applauded by others and won both the American\nBook Award and the Pulitzer Prize for fiction. It became a bestseller, selling\nover 4 million copies, and it was made into a successful film by noted\ndirector Steven Spielberg. The novel reveals the horror, drudgery, and joy\n10 of black life in rural Georgia. It gets much of its special flavor from its use\nof the words, rhythm, and grammar of black English and from its epistolary\nstyle. Telling a story through letters was a narrative structure commonly\nused by eighteenth-century novelists, but it is not often used in contemporary\nfiction. Unlike most epistolary novels, which have the effect of distancing\n15 the reader from the events described by the letter writer, The Color Purple\nuses the letter form to draw the reader into absolute intimacy with the\npoor, uneducated, but wonderfully observant Celie, the main character of\nthe novel. So the reader applauds when Celie, like William Faulkner's\ncharacter Dilsey, does not simply survive, but prevails.",
    "prompt": "What is the passage mainly about?",
    "options": [
      "A film by Steven Spielberg",
      "The life of Alice Walker",
      "Characters in the novels of William Faulkner",
      "A book by Alice Walker and reactions to it"
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-12",
    "sectionId": "reading",
    "prompt": "According to the passage, The Color Purple is a book of",
    "options": [
      "poetry",
      "criticism",
      "fiction",
      "biography"
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-13",
    "sectionId": "reading",
    "prompt": "The word vividly in line 3 is closest in meaning to",
    "options": [
      "intellectually",
      "graphically",
      "surprisingly",
      "temporarily"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-14",
    "sectionId": "reading",
    "prompt": "Which of the following is closest in meaning to the word drudgery in line 9?",
    "options": [
      "Hard work",
      "Culture",
      "Uniqueness",
      "Long history"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-15",
    "sectionId": "reading",
    "prompt": "The author mentions eighteenth-century novelists (line 13) because",
    "options": [
      "their books, like The Color Purple, made use of the epistolary style",
      "The Color Purple is based on episodes in their books",
      "their novels have a sense of absolute intimacy",
      "their books, like those of Alice Walker, were attacked by critics but enjoyed by readers"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-16",
    "sectionId": "reading",
    "prompt": "Why does the author mention Dilsey in line 17?",
    "options": [
      "He is a main character in The Color Purple.",
      "He is similar to Celie in one way.",
      "He is the person on whom Celie was based.",
      "He wrote a book somewhat similar to The Color Purple."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-17",
    "sectionId": "reading",
    "prompt": "The word prevails in line 19 is closest in meaning to",
    "options": [
      "changes",
      "resists",
      "triumphs",
      "impresses"
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-18",
    "sectionId": "reading",
    "prompt": "The attitude of the author toward The Color Purple is best described as one of",
    "options": [
      "admiration",
      "alarm",
      "indifference",
      "anger"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-19",
    "sectionId": "reading",
    "passageTitle": "Color-Changing Flowers and Pollinators",
    "passageText": "Many flowering plants woo insect pollinators and gently direct them to\ntheir most fertile blossoms by changing the color of individual flowers from\nday to day. Through color cues, the plant signals to the insect that it would\nbe better off visiting one flower on its bush than another. The particular\n5 hue tells the pollinator that the flower is full of far more pollen than are\nneighboring blooms. That nectar-rich flower also happens to be fertile and\nready to disperse its pollen or to receive pollen the insect has picked up\nfrom another flower. Plants do not have to spend precious resources maintaining\nreservoirs of nectar in all their flowers. Thus, the color-coded communication\n10 system benefits both plant and insect.\nFor example, on the lantana plant, a flower starts out on the first day\nas yellow, when it is rich with pollen and nectar. Influenced by an as-yet-unidentified\nenvironmental signal, the flower changes color by triggering\nthe production of the pigment anthromyacin. It turns orange on the second\n15 day and red on the third. By the third day, it has no pollen to offer insects\nand is no longer fertile. On any given lantana bush, only 10 to 15 percent\nof the blossoms are likely to be yellow and fertile. But in tests measuring\nthe responsiveness of butterflies, it was discovered that the insects visited\nthe yellow flowers at least 100 times more than would be expected from\n20 haphazard visitation. Experiments with paper flowers and painted flowers\ndemonstrated that the butterflies were responding to color cues rather than,\nsay, the scent of the nectar.\nIn other types of plants, blossoms change from white to red, others\nfrom yellow to red, and so on. These color changes have been observed in\n25 some 74 families of plants.",
    "prompt": "The first paragraph of the passage implies that insects benefit from the color-coded communication system because",
    "options": [
      "the colors hide them from predators",
      "they can gather pollen efficiently",
      "the bright colors attract fertile females",
      "other insect species cannot understand the code"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-20",
    "sectionId": "reading",
    "prompt": "The word woo in line 1 is closest in meaning to",
    "options": [
      "frighten",
      "trap",
      "deceive",
      "attract"
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-21",
    "sectionId": "reading",
    "prompt": "The word it in line 3 refers to",
    "options": [
      "a plant",
      "an insect",
      "a signal",
      "a blossom ."
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-22",
    "sectionId": "reading",
    "prompt": "The word hue in line 5 is closest in meaning to",
    "options": [
      "smell",
      "texture",
      "color",
      "shape"
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-23",
    "sectionId": "reading",
    "prompt": "The word Thus in line 9 is closest in meaning to which of the following?",
    "options": [
      "However",
      "Therefore",
      "Probably",
      "Generally"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-24",
    "sectionId": "reading",
    "prompt": "Which of the following describes the sequence of color changes that lantana blossoms undergo?",
    "options": [
      "Red to yellow to white",
      "White to red",
      "Yellow to orange to red",
      "Red to purple"
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-25",
    "sectionId": "reading",
    "prompt": "The word triggering in line 13 is closest in meaning to",
    "options": [
      "maintaining",
      "renewing",
      "limiting",
      "activating"
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-26",
    "sectionId": "reading",
    "prompt": "The passage implies that insects would be most attracted to lantana blossoms",
    "options": [
      "on the first day that they bloom",
      "when they turn orange",
      "on the third day that they bloom",
      "after they produce anthromyacin"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-27",
    "sectionId": "reading",
    "prompt": "According to the passage, what is the purpose of the experiments involving paper flowers and painted flowers?",
    "options": [
      "To strengthen the idea that butterflies are attracted by the smell of flowers",
      "To prove that flowers do not always need pollen to reproduce",
      "To demonstrate how insects change color depending on the type of flowers they visit",
      "To support the idea that insects respond to the changing color of flowers"
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-28",
    "sectionId": "reading",
    "prompt": "The word haphazard in line 20 is closest in meaning to which of the following?",
    "options": [
      "Dangerous",
      "Random",
      "Fortunate",
      "Expected"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-29",
    "sectionId": "reading",
    "prompt": "What is known from the passage about the other types of plants mentioned in line 23?",
    "options": [
      "They follow various sequences of color changes.",
      "They use scent and other methods of attracting pollinators.",
      "They have not been studied as thoroughly as the lantana.",
      "They have exactly the same pigments as the-lantana."
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-30",
    "sectionId": "reading",
    "prompt": "According to the passage, in approximately how many families of plants has the color-changing phenomenon described in the passage been observed?",
    "options": [
      "10",
      "15",
      "74",
      "100"
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-31",
    "sectionId": "reading",
    "passageTitle": "The Rise of Post-Modernist Architecture",
    "passageText": "The 1960s, however, saw a rising dissatisfaction with the Modernist movement,\nespecially in North America where its failings were exposed in two\ninfluential books, Jane Jacobs' The Death and Life of Great American Cities\nin 1961 and Robert Venturi's Complexity and Contradiction in Architecture\n5 in 1966. Jacobs highlighted the destruction of the richness of American\ncities by massive, impersonal buildings. Venturi implied that Modernist\nstructures were without meaning because they lacked the complexity and\nintimacy of historical buildings.\nThis dissatisfaction was translated into action in 1972 with the demolition\n10 of several fourteen-story Modernist apartment blocks that only twenty years\nbefore had won architectural prizes. Similar housing developments were\ndestroyed elsewhere in North America in the following decades, but it was\nin St. Louis that the post-Modernist era began.\nPost-Modernist architects have little in common in terms of style or\n15 theory. They are united mainly in their opposition to the Modernist style.\nRobert Venturi's designs show wit, humanity, and historical reference. These\ntendencies can be seen in his bold design for the Tucker House (1975) in\nKatonah. New York, and the Brant-Johnson House (1975) in Vail, Colorado,\nwhich owes something to the Italian Renaissance. Similar characteristics\n20 are apparent in the work of Venturi's disciple Michael Graves. Graves'\nPortland Public Service Building (1982) in Portland, Oregon, and his\nHumana Tower (1986) in Louisville, Kentucky, have the bulk of skyscrapers\nbut incorporate historical souvenirs such as colonnades, belvederes, keystones,\nand decorative sculpture.\nOther post-Modernists rejected the playfulness of Venturi and his group.\nThey chose a more historically faithful classical style, as in Greenberg and\nBlateau's reception rooms at the U.S. Department of State in Washington,\nD.C. (1984-86). The most complete instance of historical accuracy is the\nJ. Paul Getty Museum in Malibu, California (1970-75), designed by Langdon\n30 and Wilson. They relied on archaeological advice to achieve the authentic\nquality of a Roman villa.",
    "prompt": "With which of the following topics did the paragraph preceding the passage probably deal?",
    "options": [
      "The Modernist movement",
      "Architecture outside America",
      "A history of post-modernism",
      "Books of the 1950s"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-32",
    "sectionId": "reading",
    "prompt": "Which of the following is closest . in meaning to the word highlighted in line 5?",
    "options": [
      "Celebrated",
      "Denied",
      "Emphasized",
      "Exaggerated"
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-33",
    "sectionId": "reading",
    "prompt": "The word they in line 7 refers to",
    "options": [
      "historical buildings",
      "Venturi and Jacobs",
      "North American cities",
      "Modernist structures"
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-34",
    "sectionId": "reading",
    "prompt": "According to the passage, what do the two books mentioned in the first paragraph have in common?",
    "options": [
      "They were both written by the same author.",
      "They both lack complexity.",
      "They are both critical of Modernism.",
      "They both outline post-Modernist theory."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-35",
    "sectionId": "reading",
    "prompt": "According to the author, which event signalled the beginning of post-Modernism?",
    "options": [
      "The publication of a book",
      "The building of a housing development",
      "The awarding of a prize",
      "The destruction of some buildings"
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-36",
    "sectionId": "reading",
    "prompt": "The author mentions that a house designed by Robert Venturi in a style influenced by the Italian Renaissance was built in",
    "options": [
      "Katonah, New York",
      "Vail, Colorado",
      "Portland, Oregon",
      "Louisville, Kentucky"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-37",
    "sectionId": "reading",
    "prompt": "Which of the following is closest in meaning to disciple in line 20?",
    "options": [
      "Adviser",
      "Follower",
      "Critic",
      "Partner"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-38",
    "sectionId": "reading",
    "prompt": "What does the author imply about the Portland Public Service Building and the Humana Building?",
    "options": [
      "They are popular places for tourists to visit and to buy souvenirs.",
      "They have great historical significance.",
      "They feature elements not generally seen in modern buildings.",
      "They are much smaller than most skyscrapers."
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-39",
    "sectionId": "reading",
    "prompt": "The J. Paul Getty Museum is given as an example of",
    "options": [
      "a massive, impersonal Modernist building",
      "a faithful reproduction of classical architecture",
      "a typical Malibu structure",
      "playful architecture"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-40",
    "sectionId": "reading",
    "passageTitle": "Nineteenth-Century Model Communities",
    "passageText": "While many nineteenth-century reformers hoped to bring about reform\nthrough education or by eliminating specific social evils, some thinkers wanted\nto start over and remake society by founding ideal, cooperative communities.\nThe United States seemed to them a spacious and unencumbered country\n5 where models of a perfect society could succeed. These communitarian thinkers\nhoped their success would lead to imitation, until communities free of crime.\npoverty, and other social ills would cover the land. A number of religious\ngroups, notably the Shakers, practiced communal living, but the main impetus\nto found model communities came from nonreligious, rationalistic thinkers.\nAmong the communitarian philosophers, three of the most influential were\nRobert Owen, Charles Fourier, and John Humphrey Noyes. Owen, famous\nfor his humanitarian policies as owner of several thriving textile mills in\nScotland, believed that faulty environment was to blame for human problems\nand that these problems could be eliminated in a rationally planned society.\n15 In 1825 he put his principles into practice at New Harmony, Indiana. The\ncommunity failed economically after a few years but not before achieving a\nnumber of social successes. Fourier, a commercial employee in France, never\nvisited the United States. However, his theories of cooperative living influenced\nmany Americans through the writings of Albert Brisbane, whose Social Destiny\n20 of Man explained Fourierism and its self-sufficient associations or \"phalanxes.\"\nOne or more of these phalanxes was organized in every Northern state. The\nmost famous were Red Bank, New Jersey, and Brook Farm, Massachusetts.\nAn early member of the latter was the author Nathaniel Hawthorne. Noyes\nfounded the most enduring and probably the oddest of the utopian communities,\n25 the Oneida Community of upstate New York. Needless to say, none\nof these experiments had any lasting effects on the patterns of American\nsociety.",
    "prompt": "The main topic of the passage is",
    "options": [
      "nineteenth-century schools",
      "American reformers",
      "the philosophy of Fourierism",
      "model communities in the nineteenth century"
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-41",
    "sectionId": "reading",
    "prompt": "Which of the following is NOT given in the passage as one of the general goals of communitarian philosophers?",
    "options": [
      "To remake society",
      "To spread their ideas throughout the United States",
      "To establish ideal communities",
      "To create opportunities through education"
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-42",
    "sectionId": "reading",
    "prompt": "The Shakers are mentioned in line 8 as an example of",
    "options": [
      "a communal religious group",
      "radical reformers",
      "rationalistic thinkers",
      "an influential group of writers"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-43",
    "sectionId": "reading",
    "prompt": "Which of the following is closest in meaning to the word impetus in line 8?",
    "options": [
      "Stimulus",
      "Commitment",
      "Drawback",
      "Foundation"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-44",
    "sectionId": "reading",
    "prompt": "Which of the following is closest in meaning to the word thriving in line 12?",
    "options": [
      "Prosperous",
      "Famous",
      "Failing",
      "Pioneering"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-45",
    "sectionId": "reading",
    "prompt": "The \"phalanxes\" described in the second paragraph were an idea originally conceived by",
    "options": [
      "Albert Brisbane",
      "Robert Owen",
      "Charles Fourier",
      "John Humphrey Noyes"
    ],
    "correctIndex": 2,
    "points": 1,
    "explanation": "Kunci jawaban: C."
  },
  {
    "id": "tp1-r-46",
    "sectionId": "reading",
    "prompt": "Why does the author mention Nathaniel Hawthorne in line 23?",
    "options": [
      "He founded Brook Farm in Massachusetts.",
      "He was a critic of Charles Fourier.",
      "He wrote a book that led to the establishment of model communities.",
      "He was at one time a member of the Brook Farm community."
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-47",
    "sectionId": "reading",
    "prompt": "Which of the following communities lasted longest?",
    "options": [
      "New Harmony",
      "The Oneida Community",
      "Red Bank",
      "Brook Farm"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  },
  {
    "id": "tp1-r-48",
    "sectionId": "reading",
    "prompt": "The word oddest in line 24 is closest in meaning to which of the following?",
    "options": [
      "Earliest",
      "Most independent",
      "Largest",
      "Most unusual"
    ],
    "correctIndex": 3,
    "points": 1,
    "explanation": "Kunci jawaban: D."
  },
  {
    "id": "tp1-r-49",
    "sectionId": "reading",
    "prompt": "The author implies that, for readers, the conclusion of the passage is",
    "options": [
      "obvious",
      "surprising",
      "absurd",
      "practical"
    ],
    "correctIndex": 0,
    "points": 1,
    "explanation": "Kunci jawaban: A."
  },
  {
    "id": "tp1-r-50",
    "sectionId": "reading",
    "prompt": "Why did the author probably divide the passage into two paragraphs?",
    "options": [
      "To compare nineteenth-century reforms with twentieth-century reforms",
      "To present an over view of a concept in the first paragraph and specific examples in the second",
      "To contrast the work of utopian thinkers with that of practical reformers",
      "To give the causes for a phenomenon in the first paragraph and its consequences in the second"
    ],
    "correctIndex": 1,
    "points": 1,
    "explanation": "Kunci jawaban: B."
  }
];
