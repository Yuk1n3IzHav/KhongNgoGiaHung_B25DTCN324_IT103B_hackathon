let playlist = [
    {
        id: "S001",
        title: "Golden hour",
        artist: "Jake",
        genre: "Ballad",
        duration: 193,
    },
    {
        id: "S002",
        title: "Fight Song",
        artist: "Eve",
        genre: "Pop",
        duration: 245,
    },
    {
        id: "S003",
        title: "Chúng ta của tương lai",
        artist: "Sơn Tùng MTP",
        genre: "Pop",
        duration: 205,
    },
    {
        id: "S004",
        title: "Nếu lúc đó",
        artist: "tlinh",
        genre: "Pop",
        duration: 235,
    },
    {
        id: "S005",
        title: "Consume",
        artist: "Chase atlantic",
        genre: "Indie",
        duration: 185,
    },
]

function addSong() {
    let id = prompt("Nhập ID bài hát");
    let title = prompt("Nhập tiêu đề bài hát").toLowerCase();
    let artist = prompt("Nhập tên nghệ sĩ");
    let genre = prompt("Nhập thể loại bài hát");
    let duration = Number(prompt("Nhập thời lượng bài hát"))

}

function deleteSong() {

}

function displayList() {
    for (let i = 0; i < playlist.length; i++) {
        console.log(`${playlist[i].id}. ${playlist[i].title} (${playlist[i].artist}): ${playlist[i].genre} (${playlist[i].duration} giây)`)
    }
}

function updatePlaylist() {
    let updateSong = prompt("Nhập bài hát cần cập nhật").toLowerCase;
    let updateGenre;
    let updateDuration;
    if (updateSong == playlist.forEach(title)) {
        updateGenre = prompt("Nhập thời lượng mới");
        if (updateGenre != "Pop", "Rap", "Ballad", "Rock", "Electronic", "Indie") {
            console.log("Thể loại không hợp lệ...");
        }
        else {
            updateGenre = playlist[i].genre;
        }
        updateDuration = prompt("Nhập thể loại mới");
        if (updateDuration < 0 && updateDuration % 2 != 0) {
            console.log("Thời lượng phải là số nguyên và lớn hơn 0.");
        }
        else {
            updateDuration = playlist[i].duration;
        }
        console.log(`Đã cập nhật bài hát: ${updateSong} - ${playlist[i].artist}`)
    }
    else {
        console.log(`Bài hát ${updateSong} không có trong playlist!`);
    }
}

function findSong() {
    let findChoice = Number(prompt(`-----Tìm bài hát-----
        1.Tìm theo title
        2.Tìm theo artist`));
    switch (findChoice) {
        case 1:
            let findTitle = prompt("Nhập tiêu đề bài hát cần tìm").toLowerCase();
            if (findTitle == playlist.forEach(title).toLowerCase()) {

                console.log(`Bài hát tìm thấy: ${playlist[i].title} - ${playlist[i].artist}, Thể loại: ${playlist[i].genre}, Thời lượng: ${playlist[i].duration} giây`)
            }
            else {
                console.log(`Không tìm thấy bài hát nào có tiêu đề ${title}`)
            }
            break;
        case 2:
            break;
    }
}

function filterGenre() {

}

function playlistDuration() {
    let sum = 0;
    for (let i = 0; i < playlist.length; i++) {
        sum += playlist[i].duration;
    }
    let sumMinute = sum / 60;
    let minute = Math.floor(sumMinute);
    let sumSecond = sum % 60;
    console.log(`Tổng thời lượng playlist: ${minute} phút ${sumSecond} giây - ${sum} giây`);
    return sum;
}

function sortPlaylist() {

}

function trendSong() {

}

function menu() {
    let choice;
    do {
        choice = Number(prompt(`-----Playlist yêu thích-----
    1.Thêm bài hát 
    2.Xóa bài hát
    3.Hiển thị danh sách playlist rõ ràng
    4.Cập nhật thông tin bài hát
    5.Tìm bài hát
    6.Lọc bài hát theo thể loại
    7.Tính tổng thời lượng playlist
    8.Sắp xếp playlist theo thời lượng
    9.Xác định trend nhạc
    0.Thoát`));
        switch (choice) {
            case 1:
                addSong();
                break;
            case 2:
                deleteSong();
                break;
            case 3:
                displayList();
                break;
            case 4:
                updatePlaylist();
                break;
            case 5:
                findSong();
                break;
            case 6:
                filterGenre();
                break;
            case 7:
                playlistDuration();
                break;
            case 8:
                sortPlaylist();
                break;
            case 9:
                trendSong();
                break;
            default:
                break;
        }
    } while (choice != 0);

}

menu();

