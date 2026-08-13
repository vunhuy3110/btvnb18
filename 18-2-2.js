let courses = [
    {
        name: "HTML",
        complete: false
    },
    {
        name: "CSS",
        complete: false
    },
    {
        name: "Basic of javascript",
        complete: false
    },
    {
        name: "Node package Manager (npm)",
        complete: false
    },
    {
        name: "Git",
        complete: false
    }
];

while (true) {

    let choice = prompt(
        "Nhập lựa chọn:\n" +
        "C - Thêm khóa học\n" +
        "R - Hiển thị danh sách khóa học\n" +
        "U - Cập nhật khóa học\n" +
        "D - Xóa khóa học\n" +
        "E - Thoát"
    );

    choice = choice.toUpperCase();

    if (choice === "C") {

        let name = prompt("Nhập tên khóa học:");

        let complete = prompt(
            "Nhập trạng thái hoàn thành (true/false):"
        );

        complete = complete === "true";

        courses.push({
            name: name,
            complete: complete
        });

        console.log("Danh sách khóa học:");

        for (let i = 0; i < courses.length; i++) {
            console.log(`${i + 1}. ${courses[i].name}`);
            console.log(`Complete: ${courses[i].complete}`);
        }
    }


    else if (choice === "R") {

        for (let i = 0; i < courses.length; i++) {

            console.log(`${i + 1}. ${courses[i].name}`);
            console.log(`Complete: ${courses[i].complete}`);
        }
    }


    else if (choice === "U") {

        let position = Number(
            prompt("Nhập vị trí khóa học muốn update:")
        );

        if (position >= 1 && position <= courses.length) {

            let name = prompt("Nhập tên khóa học mới:");

            let complete = prompt(
                "Nhập trạng thái mới (true/false):"
            );

            complete = complete === "true";

            courses[position - 1].name = name;
            courses[position - 1].complete = complete;

            console.log("Danh sách sau khi update:");

            for (let i = 0; i < courses.length; i++) {

                console.log(`${i + 1}. ${courses[i].name}`);
                console.log(`Complete: ${courses[i].complete}`);
            }

        } else {

            console.log("Vị trí không tồn tại");
        }
    }

    else if (choice === "D") {

        let position = Number(
            prompt("Nhập vị trí khóa học muốn xóa:")
        );

        if (position >= 1 && position <= courses.length) {

            courses.splice(position - 1, 1);

            console.log("Danh sách sau khi xóa:");

            for (let i = 0; i < courses.length; i++) {

                console.log(`${i + 1}. ${courses[i].name}`);
                console.log(`Complete: ${courses[i].complete}`);
            }

        } else {

            console.log("Vị trí không tồn tại");
        }
    }


    else if (choice === "E") {

        console.log(
            "Cảm ơn bạn đã đến với Rikkei Academy"
        );

        break;
    }


    else {

        console.log("Lựa chọn không hợp lệ!");
    }
}