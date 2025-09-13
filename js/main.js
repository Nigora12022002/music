let $form = document.querySelector(".form")
let $inpName = document.querySelector(".inp1")
let $inpEmail = document.querySelector(".inp2")
let $inppass = document.querySelector(".inp3")
let $btn = document.getElementById("btn")
let $puseBtn = document.querySelector(".puseBtn")
let $player = document.getElementById("player")
let $play = document.querySelector(".playBtn")
let $nextBtn = document.querySelector(".nextBtn")
let $prevBtn = document.querySelector(".prevBtn")
let $progress = document.querySelector("#progress")
let $volume = document.querySelector(".volume")
let $musicVolume = document.querySelector(".musicVolume")
let $time = document.querySelector(".time")
let $title = document.querySelector(".name")
let $images = document.querySelector(".img")
let $ovozqimat = document.querySelector(".ovozqimat")
let $musicList = document.querySelector(".lists")
let $musicSearch = document.querySelector(".inp_src")
let $min = document.querySelector(".minut")
let $sec = document.querySelector(".second")

let musicplayers = [
    {
        name: "Killin it gril",
        img: "https://pbs.twimg.com/media/GsKdbVuaUAAxGS0.jpg",
        music: "../music/music-1.mp3"

    },

    {
        name: "Jump",
        img: "https://i1.sndcdn.com/artworks-z1FtBy8yBJA9FDHj-70yGKg-t500x500.jpg",
        music: "../music/music-2.mp3"

    },

    {
        name: "Downtown baby",
        img: "https://i.scdn.co/image/ab67616d0000b273d14959d4979e486795c4191e",
        music: "../music/music-3.mp3"

    },

    {
        name: "Sheesh",
        img: "https://www.hellokpop.com/wp-content/uploads/2024/04/BabyMonster-SHEESH-660x400.jpg",
        music: "../music/music-4.mp3"

    },
    {
        name: "Hot sause",
        img: "https://preview.redd.it/babymonster-hot-sauce-comeback-teaser-poster-v0-y7kf2stpth8f1.jpeg?auto=webp&s=4931946c39f05999bdbb3a51b15b56af0fe657a7",
        music: "../music/music-5.mp3"

    },
    {
        name: "LIke jennie",
        img: "https://i.scdn.co/image/ab67616d0000b2735e052325a596b719c3f9e694",
        music: "../music/music-6.mp3"

    },
    {
        name: "Cilik clak",
        img: "https://kpopreviewed.com/wp-content/uploads/2024/11/babymonster-clikclak.png?w=1200&h=625&crop=1",
        music: "../music/music-7.mp3"

    },
    {
        name: "Drip",
        img: "https://cdnph.upi.com/ph/st/th/3001730820976/2024/i/17308220382099/v1.5/Babymonster-shares-Drip-performance-video.jpg?lg=5",
        music: "../music/music-8.mp3"

    },
    {
        name: "Chk chk boom",
        img: "https://kpopevaluated.com/wp-content/uploads/2024/07/20240727024209_stray-kids-4.webp",
        music: "../music/music-9.mp3"

    },
    {
        name: "Rockstar",
        img: "https://i.ytimg.com/vi/hbcGx4MGUMg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCPnIb6avLZ3zZbwdfoQtw_uDGN9A",
        music: "../music/music-10.mp3"

    },
    {
        name: "Mantra",
        img: "https://i1.sndcdn.com/artworks-hNwbX7f7nHQ4Xkgp-zAEEQw-t500x500.png",
        music: "../music/music-11.mp3"

    },
    {
        name: "Shut down",
        img: "https://upload.wikimedia.org/wikipedia/en/6/62/Blackpink_-_Shut_Down.jpg",
        music: "../music/music-12.mp3"

    },
    {
        name: "Who",
        img: "https://i1.sndcdn.com/artworks-2BzGnGp54ht3IbmV-horrrA-t500x500.jpg",
        music: "../music/music-13.mp3"

    },
    {
        name: "Golden",
        img: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2025/06/huntrix-posing-on-a-plane-to-golden-in-kpop-demon-hunters.jpg",
        music: "../music/music-14.mp3"

    },
    {
        name: "Him & i",
        img: "https://i.ytimg.com/vi/tcVmxb33X1w/maxresdefault.jpg",
        music: "../music/music-15.mp3"

    },
    {
        name: "Suave",
        img: "https://i.ytimg.com/vi/YD3lBhHEdIA/sddefault.jpg",
        music: "../music/music-16.mp3"

    },
    {
        name: "Once again",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVYs94Voawet_4OGazr44lcsxEuNyeQmXXQg&s",
        music: "../music/music-17.mp3"

    },
    {
        name: "Peligrose",
        img: "https://i.ytimg.com/vi/RxRu42USQdk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLA9XFb86blomCcPVoDz5UkBZ499QQ",
        music: "../music/music-18.mp3"

    },
    {
        name: "Gate only",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyxiXYjSIwWQxfuJH6ffjYYUytuN12m7CCJQ&s",
        music: "../music/music-19.mp3"

    },
    {
        name: "Bts Jump",
        img: "https://www.hindustantimes.com/ht-img/img/2025/08/17/550x309/BTS_1755411077879_1755411084989.jpg",
        music: "../music/music-20.mp3"

    },
    {
        name: "баллада",
        img: "https://i.ytimg.com/vi/dyaa9FCvC6Y/maxresdefault.jpg",
        music: "../music/music-21.mp3"

    },
    {
        name: "нарекай",
        img: "https://i.ytimg.com/vi/SVCJU999nGY/maxresdefault.jpg",
        music: "../music/music-22.mp3"

    },

    {
        name: "уйду",
        img: "https://i.ytimg.com/vi/wR4k6fzCj2s/maxresdefault.jpg",
        music: "../music/music-23.mp3"

    },
    {
        name: "письмо",
        img: "https://i.ytimg.com/vi/QqEFkv5mBiQ/maxresdefault.jpg",
        music: "../music/music-24.mp3"

    },
    {
        name: " ты и я",
        img: "https://i1.sndcdn.com/artworks-SVEYyfP3wcPzWMBy-eyZ11Q-t500x500.jpg",
        music: "../music/music-25.mp3"

    },
    {
        name: "алая",
        img: "https://i.ytimg.com/vi/pEV8kdTlphc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD7Z5mgHVDm3I3wdhEA8hvtEZzRfg",
        music: "../music/music-26.mp3"

    },
    {
        name: "For the rest  of my life",
        img: "https://i.ytimg.com/vi/19StO6rP_Q8/maxresdefault.jpg",
        music: "../music/music-27.mp3"

    },
    {
        name: "Ah canim sevgilim",
        img: "https://i.ytimg.com/vi/ZwzMHvEGVWU/maxresdefault.jpg",
        music: "../music/music-28.mp3"

    },
    {
        name: "Alyonishka",
        img: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9f/6b/2c/9f6b2cae-6f8b-8d2f-dd49-250b38926a0a/cover.jpg/600x600bf-60.jpg",
        music: "../music/music-29.mp3"

    },
    {
        name: "Odamlar nima didi",
        img: "https://i.ytimg.com/vi/oTRNaEhfuJg/maxresdefault.jpg",
        music: "../music/music-30.mp3"

    },
    {
        name: "нежно",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLRtiy98UC0-FbDnOb2T2jf1I8yZYCKOqN2A&s",
        music: "../music/music-31.mp3"

    },
    {
        name: "влюбился в неё",
        img: "https://i.ytimg.com/vi/VWlxYS5MqKE/sddefault.jpg",
        music: "../music/music-32.mp3"

    },
    {
        name: "Meni emas",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuQ8cHEtyHeaMvNtsG4BP5yi14EvvlC61G-g&s",
        music: "../music/music-33.mp3"

    },
    {
        name: "die with a smile",
        img: "https://cdn-images.dzcdn.net/images/cover/4bd5903f4ce8f2601916bfadb44efe8a/0x1900-000000-80-0-0.jpg",
        music: "../music/music-34.mp3"

    },
    {
        name: "Diamonds",
        img: "https://i.ytimg.com/vi/SZGgjpjnzOs/maxresdefault.jpg",
        music: "../music/music-35.mp3"

    },
    {
        name: "They don't care ",
        img: "https://m.media-amazon.com/images/M/MV5BYzQ5NjQwZjUtNDRjMC00YmJjLWE4YTctMTQ2ODVlNWM3ZmY2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        music: "../music/music-36.mp3"

    },
    {
        name: "Sog`indim",
        img: "https://i.ytimg.com/vi/VYfLPuVm-Y8/maxresdefault.jpg",
        music: "../music/music-37.mp3"

    },
    {
        name: "Kel yashaylik biz birga",
        img: "https://i.scdn.co/image/ab67616d0000b2735072e614767112048aeb28b9",
        music: "../music/music-38.mp3"

    },
    {
        name: "Oyijon",
        img: "https://i.ytimg.com/vi/pzhDjyVKY28/maxresdefault.jpg",
        music: "../music/music-39.mp3"

    },
    {
        name: "Seni kordim",
        img: "https://i.ytimg.com/vi/VO_ortAjuH4/mqdefault.jpg",
        music: "../music/music-40.mp3"

    },

    {
        name: "Dardim",
        img: "https://muzlen.me/images/cover/yunkaa/yunkaa-dardim.jpg",
        music: "../music/music-41.mp3"

    },
    {
        name: "18000 olam",
        img: "https://i.ytimg.com/vi/RqKY_fNqkos/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCUhpAilKF9l5hftNVbpCZyKWF3Qg",
        music: "../music/music-42.mp3"

    },
    {
        name: "Yonimda qol",
        img: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/15/21/ae/1521ae5a-6471-491b-812b-b04966a91c3c/cover.jpg/600x600bf-60.jpg",
        music: "../music/music-43.mp3"

    },
    {
        name: "I can fly",
        img: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1b/66/21/1b6621ca-0a86-6f3a-ae08-5d5107935f4a/cover.jpg/600x600bf-60.jpg",
        music: "../music/music-44.mp3"

    },
    {
        name: "Armondan sora",
        img: "https://storage.aydym.com/images/thumbnail/2024/04/22/3bb74417-2d0c-4226-a242-043537df5ae9.webp",
        music: "../music/music-45.mp3"

    },
    {
        name: "расстояние",
        img: "https://i.ytimg.com/vi/V0qAq6ZLpic/sddefault.jpg?v=62f514df",
        music: "../music/music-46.mp3"

    },
    {
        name: "Skai isyourgod 因果",
        img: "https://p1.music.126.net/58N079jvKRzZtQDCzAkKxg==/109951169885496931.jpg?imageView&thumbnail=360y360&quality=75&tostatic=0",
        music: "../music/music-47.mp3"

    },
    {
        name: "Esenin",
        img: "https://i.ytimg.com/vi/HbCyAz0uKOw/mqdefault.jpg",
        music: "../music/music-48.mp3"

    },
    {
        name: "Mr lambo",
        img: "https://i.ytimg.com/vi/utE7bY6P_IM/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDfpw5HoVnsuGDzxDjmkZ2fNfQ_sQ",
        music: "../music/music-49.mp3"

    },
    {
        name: "Horosha",
        img: "https://i.ytimg.com/vi/PZ8q8CGmkvg/maxresdefault.jpg",
        music: "../music/music-50.mp3"

    },
    {
        name: "Kim bu bola",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSABLCwvNKkYZQDIOAQPeXuPbu-0NekFPgPRg&s",
        music: "../music/music-51.mp3"

    },
    {
        name: "Sengacha",
        img: "https://i.ytimg.com/vi/K69JSeBNgrU/maxresdefault.jpg",
        music: "../music/music-52.mp3"

    },
    {
        name: "U haqida",
        img: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/35/13/46/351346bd-e7dd-5e2f-9507-b993b2278bda/cover.jpg/486x486bb.png",
        music: "../music/music-53.mp3"

    },
    {
        name: "Apt",
        img: "https://i.ytimg.com/vi/ekr2nIex040/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDJZTqR7YMkd2UaueVH4cc3O9NScg",
        music: "../music/music-54.mp3"

    },
    {
        name: "Happy birthday",
        img: "https://i.ytimg.com/vi/Lp2riL9OyCY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBkChR7aQlWuB56tI2jVmtiatrFpw",
        music: "../music/music-55.mp3"

    },
    {
        name: "Matushka",
        img: "https://i.ytimg.com/vi/8mtxEbvzkHs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBQttS-6mSz2erHi_WkqaIkR7B3DA",
        music: "../music/music-56.mp3"

    },
    {
        name: "Futw",
        img: "https://im.indiatimes.in/content/2025/Feb/Lisa-FUTW_67c1b0e0191ef.png?w=1200&h=900&cc=1&webp=1&q=75",
        music: "../music/music-57.mp3"

    },
    {
        name: "Kechalari",
        img: "https://i.ytimg.com/vi/QUDvVvta7pg/maxresdefault.jpg",
        music: "../music/music-58.mp3"

    },
    {
        name: "Waka waka",
        img: "https://i.ytimg.com/vi/pRpeEdMmmQ0/maxresdefault.jpg",
        music: "../music/music-59.mp3"

    },
    {
        name: "Money",
        img: "https://i.ytimg.com/vi/P01O1As5hLE/sddefault.jpg?v=628f67a8",
        music: "../music/music-60.mp3"

    },
    {
        name: "как ты там",
        img: "https://i.ytimg.com/vi/mRjjW8Lj8Kc/maxresdefault.jpg",
        music: "../music/music-61.mp3"

    },
    {
        name: " Wildflower ",
        img: "https://i.ytimg.com/vi/wKBYEhTgoHU/maxresdefault.jpg",
        music: "../music/music-62.mp3"

    },
    {
        name: "Birds of a feather billie eilish",
        img: "https://i.ytimg.com/vi/V9PVRfjEBTI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLB-dZ2Apbk1kp2fGBpvCnlRByx-sQ",
        music: "../music/music-63.mp3"

    },
    {
        name: "Lovely",
        img: "https://i.ytimg.com/vi/V1Pl8CzNzCw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLC_EMN6D3mWfV99rj_mAM8lTDus5A",
        music: "../music/music-64.mp3"

    },
    {
        name: "everything i wanted",
        img: "https://preview.redd.it/everything-i-wanted-is-her-best-song-and-heres-why-body-text-v0-oanwnurm6hpe1.jpeg?width=640&crop=smart&auto=webp&s=b0e5e1a8fb05a5f3e170db705d8f27e2256cecf1",
        music: "../music/music-65.mp3"

    },
    {
        name: "I wanna be yours",
        img: "https://i.pinimg.com/736x/e6/2f/e7/e62fe712992df6b6ff4d4875aa0a6e0b.jpg",
        music: "../music/music-66.mp3"

    },
    {
        name: "Arzanda jonim",
        img: "https://i.ytimg.com/vi/yXp2L-PINN4/hqdefault.jpg",
        music: "../music/music-67.mp3"

    },
    {
        name: "My love",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY-ji9sLb0qI3rR71KV7ixsMZoiW8JQtRjCQ&s",
        music: "../music/music-68.mp3"

    },
    {
        name: "Tamally maak",
        img: "https://i.ytimg.com/vi/jaEMNlSsE4I/maxresdefault.jpg",
        music: "../music/music-69.mp3"

    },
    {
        name: "If you're done with your ex",
        img: "https://i.scdn.co/image/ab67616d00001e023acd4737074dc2f89905993d",
        music: "../music/music-70.mp3"

    },
    {
        name: "Diet mountain dew",
        img: "https://i1.sndcdn.com/artworks-UG6KmDWA0n2S-0-t500x500.jpg",
        music: "../music/music-71.mp3"

    },
    {
        name: "18 yoshimda edi",
        img: "https://i.ytimg.com/vi/MdOVNeE0l84/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGGUgUChDMA8=&rs=AOn4CLAm4HE-7VS7GO2APx1ywWYLGFXLTQ",
        music: "../music/music-72.mp3"

    },
    {
        name: "Mamushi",
        img: "https://i.ytimg.com/vi/xAz3yyb5elI/maxresdefault.jpg",
        music: "../music/music-73.mp3"

    },
    {
        name: "Alibi",
        img: "https://static.qobuz.com/images/covers/pb/yh/cte33xes7yhpb_600.jpg",
        music: "../music/music-74.mp3"

    },
    {
        name: "Uchrashmadik",
        img: "https://lastfm.freetls.fastly.net/i/u/ar0/7339549b5540016ce153910ce236cc0e.jpg",
        music: "../music/music-75.mp3"

    },
    {
        name: "Hayot ayt",
        img: "https://i.ytimg.com/vi/rUIpw1xd8DM/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGEgZShXMA8=&rs=AOn4CLA1Rn6yjeturNyNLk_VwHYbCJTF2Q",
        music: "../music/music-76.mp3"

    },
    {
        name: "Fairytale",
        img: "https://i.ytimg.com/vi/KgA2TpKJC30/maxresdefault.jpg",
        music: "../music/music-77.mp3"

    },
    {
        name: "Kamin",
        img: "https://c.saavncdn.com/290/Kamin-Unknown-2022-20220914093524-500x500.jpg",
        music: "../music/music-78.mp3"

    },
    {
        name: "Xastamanu",
        img: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/10/8b/ef/108befb6-a3bf-0456-4e8f-09571b09d065/5063635182102.png/600x600bf-60.jpg",
        music: "../music/music-79.mp3"

    },
    {
        name: "Crazy",
        img: "https://e.snmc.io/i/600/s/a191a507283cbc2e2b75f52df4f5efb4/12463212/le-sserafim-crazy-Cover-Art.jpg",
        music: "../music/music-80.mp3"

    },
    {
        name: "Xotira qoldi",
        img: "https://i.ytimg.com/vi/NdxvO9LbAn4/maxresdefault.jpg",
        music: "../music/music-81.mp3"

    },

    {
        name: " summertime sadness",
        img: "https://i.ytimg.com/vi/TdrL3QxjyVw/maxresdefault.jpg",
        music: "../music/music-82.mp3"

    },


    {
        name: "young and beautiful",
        img: "https://i.ytimg.com/vi/o_1aF54DO60/maxresdefault.jpg",
        music: "../music/music-83.mp3"

    },


    {
        name: "cinnamon girl",
        img: "https://pbs.twimg.com/media/FwRkDvuWYAAzDu5.jpg:large",
        music: "../music/music-84.mp3"

    },


    {
        name: " born to die",
        img: "https://i.ytimg.com/vi/Bag1gUxuU0g/maxresdefault.jpg",
        music: "../music/music-85.mp3"

    },


    {
        name: "вечера",
        img: "https://i.scdn.co/image/ab67616d0000b2736631d6c1af6973fbd055bc58",
        music: "../music/music-86.mp3"

    },
    {
        name: "xiyonat",
        img: "https://i.ytimg.com/vi/jX-3xYmjxkE/maxresdefault.jpg",
        music: "../music/music-87.mp3"

    },

    {
        name: "??",
        img: "https://bombmuz.do.am/_ld/10/03576230.jpg",
        music: "../music/music-88.mp3"

    },

    {
        name: "моя душа",
        img: "https://i.ytimg.com/vi/ks_23_Wadro/maxresdefault.jpg",
        music: "../music/music-89.mp3"

    },

    {
        name: "май",
        img: "https://i.ytimg.com/vi/O0gW6f_ZGLo/maxresdefault.jpg",
        music: "../music/music-90.mp3"

    },

    {
        name: "гонконг",
        img: "https://i.ytimg.com/vi/A7zdLzXo6XE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBnsazYeRB61Bh_PHvG5Yg6d0inaw",
        music: "../music/music-91.mp3"

    },
    {
        name: "antifragile",
        img: "https://i.ytimg.com/vi/pyf8cbqyfPs/maxresdefault.jpg",
        music: "../music/music-92.mp3"
    },
    {
        name: "earthquake",
        img: "https://i1.sndcdn.com/artworks-NoyE1TUyLDQ2BTTI-4Kny6w-t500x500.png",
        music: "../music/music-93.mp3"
    },
    {
        name: "pink venom",
        img: "https://www.lilithia.net/wp-content/uploads/2022/08/blackpinkpinkvenom-1576x1182.jpg",
        music: "../music/music-94.mp3"
    },
    {
        name: "boombayah ",
        img: "https://i.ytimg.com/vi/bwmSjveL3Lc/sddefault.jpg",
        music: "../music/music-95.mp3"
    },
    {
        name: " how you like that",
        img: "https://i.ytimg.com/vi/ioNng23DkIM/maxresdefault.jpg",
        music: "../music/music-96.mp3"
    },

    {
        name: "ggum ",
        img: "https://i.ytimg.com/vi/1T9tLMh99Wo/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLB0676TO-kwKI9bRF3rLqTKn8AZPg",
        music: "../music/music-97.mp3"
    },
    {
        name: " bang bang bang",
        img: "https://i.ytimg.com/vi/2ips2mM7Zqw/maxresdefault.jpg",
        music: "../music/music-98.mp3"
    },
    {
        name: "mesaytara ",
        img: "https://cdn-images.dzcdn.net/images/cover/5917bd0c97057ee8483d6e2e40143773/0x1900-000000-80-0-0.jpg",
        music: "../music/music-99.mp3"
    },
    {
        name: "  bonde do bruno",
        img: "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84a0a7145c5621bc8e2175500f",
        music: "../music/music-100.mp3"
    },




]

let currentIndex = 0
function updatePlayer() {
 

    $title.innerHTML = musicplayers[currentIndex].name;
    $images.src = musicplayers[currentIndex].img
    $player.src = musicplayers[currentIndex].music

    console.log($player.src = musicplayers[currentIndex].music

    );

}

updatePlayer()
$play.addEventListener("click", () => {

    $player.play()

})

$puseBtn.addEventListener("click", () => {
    console.log("ok");
    $player.pause()
})
$nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= musicplayers.length) currentIndex = 0
    $player.src = musicplayers[currentIndex]
    updatePlayer()
    $player.play()

})
$prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex >= musicplayers.length) currentIndex = -1
    $player.src = musicplayers[currentIndex]
    $player.play()
})
$musicVolume.addEventListener("input", () => {
    $player.volume = $musicVolume.value / 100
    let ovoz = Math.round(volume.value)
    $ovozqimat.innerHTML = "ovoz :" + ovoz + "%"



})
$player.addEventListener("timeupdate",()=>{
let currentTime = Math.floor($player.currentTime)
$progress.value =($player.currentTime / $player.duration)*100;

let minut =Math.floor(currentTime / 60)

let second= currentTime% 60
if (second < 10) second = "0"+ second
if (minut <10)minut = "0"+ minut 
$min.textContent =`${minut}`
$sec.textContent = `${second}`
if ($player.duration){
    let musicMinuts = Math.floor($player.duration /60)
    let musicSeconds =Math.floor($player.duration%60)
    if (musicSeconds <10) musicSeconds ="0"+ musicSeconds;
    if (musicSeconds <10)musicSeconds ="0"+ musicMinuts;
  $duration.textContent =musicMinuts + ":"+musicSeconds
}
})
$progress.addEventListener("input",()=>{
    let nawTime =($progress.value / 100) * $player.duration;
    $player.currentTime  =nawTime
})



$musicVolume.addEventListener("click", (e) => {
    if (e.target.tagName.toLowerCase() == "img") {
        let clickImg = e.target.src
        console.log(clickImg);
        let currentImg = musicplayers.findIndex(item => {
            console.log(item);

        })
    }

})
musicplayers.map((item, index) => {


    let $createDiv = document.createElement("tr")
    $createDiv.innerHTML = `
       <tr>
    <td class="music_list"><h1>${item.name}</h1></td>
    <td class="music_list"><img src="${item.img}" alt=""></td>
    <td class="music_list"><button data-index="${index}">Play</button></td>
</tr>
    `
    $musicList.append($createDiv)
})
$musicList.addEventListener("click", (e) => {
    if (e.target.tagName.toLowerCase() === "button") {
        let data = e.target.dataset.index
        currentIndex = data
    
        updatePlayer()
        $player.play()


    }

})

$musicSearch.addEventListener("keyup", () => {
    let searchValue = $musicSearch.value.toLowerCase().trim()
    if (searchValue === "") {
        showMusiclist(musicplayers)
    

    } else {
        let result =musicplayers.filter((item)=>{
          return  item.name.toLowerCase().includes(searchValue)
            
        })
    

        if (result.length>0){
            showMusiclist(result);
        }
        else{
            $musicList.innerHTML =`<td class="music_list"><h1>malunot tobilmadi </h1></td>`
        }
    }

})
function showMusiclist(list) {
    $musicList.innerHTML = "";
    list.forEach((item, index) => {
        let realIndex= musicplayers.findIndex(m=>m.name == item.name )
        let $box = document.createElement("tr")
        $box.innerHTML = `
         <tr>
    <td class="music_list"><h1>${item.name}</h1></td>
    <td class="music_list"><img src="${item.img}" alt=""></td>
    <td class="music_list"><button class="playBtns" data-index="${realIndex} " data-src="${index}">Play</button></td>
</tr>   
        `
        $musicList.append($box)
    });
    let playBtns =document.querySelectorAll(".playBtns")


    playBtns.forEach(btn =>{
    
        
        btn.addEventListener("click",()=>{
            const src =btn.dataset.src;
            const data = btn.dataset.index;
            
            currentIndex = Number(data)
        
            $player.src = src
            
            
            updatePlayer();
            $player.play();
    })
})
}