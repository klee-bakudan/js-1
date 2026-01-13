function tampilkanNilai() {
    console.log("a")
}

function tampilkanPesan(pesan, nama, umur) {
    console.log(pesan);
    console.log(nama);
    console.log(umur);
    tampilkanNilai()
}
tampilkanPesan("ini pesan", "klee", 100);

function cekKtp(umur) {
    if (umur >= 17) {
        console.log("ktp bjir");
    } else {
        console.log("blom tua");
    }
}
cekKtp(19)

function login(usn, pass) {
    if (usn == "klee" && pass == 123) {
        console.log("login");
    } else {
        console.log("no no login");
    }

}
login("klee", 888)
login("klee", 123)