const path = require("path");
const fs = require("fs");
const EventEmitter = require("events");
const os = require("os");
const zlib = require("zlib");
const { pipeline } = require("stream");

// 1
function logCurrentFile() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}
logCurrentFile();

// 2
function getFileName(filePath) {
    return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));

// 3
function makePath(parts) {
    return path.format(parts);
}
console.log(makePath({ dir: "/folder", name: "app", ext: ".js" }));

// 4
function getFileExt(filePath) {
    return path.extname(filePath);
}
console.log(getFileExt("/docs/readme.md"));

// 5
function getNameAndExt(filePath) {
    const parsed = path.parse(filePath);
    return {
        Name: parsed.name,
        Ext: parsed.ext
    };
}
console.log(getNameAndExt("/home/app/main.js"));

// 6
function isAbsPath(filePath) {
    return path.isAbsolute(filePath);
}
console.log(isAbsPath("/home/user/file.txt"));

// 7
function joinSegments(a, b, c) {
    return path.join(a, b, c);
}
console.log(joinSegments("src", "components", "App.js"));

// 8
function toAbsolutePath(relPath) {
    return path.resolve(relPath);
}
console.log(toAbsolutePath("./index.js"));

// 9
function combinePaths(first, second) {
    return path.join(first, second);
}
console.log(combinePaths("/folder1", "folder2/file.txt"));

// 10
function removeFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.log(err.message);
            return;
        }
        const fileName = path.basename(filePath);
        console.log(`The ${fileName} is deleted.`);
    });
}

if (fs.existsSync("./test.txt")) {
    removeFile("./test.txt");
}

// 11
function makeDirSync(dirPath) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log("Success");
}
makeDirSync("./newFolder");

// 12
const bus = new EventEmitter();
bus.on("start", () => {
    console.log("Welcome event triggered!");
});
bus.emit("start");

// 13
bus.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});
bus.emit("login", "Ahmed");

// 14
function readNotes(filePath) {
    if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, "utf8");
        console.log(`the file content => “${content}”`);
    } else {
        console.log("File not found");
    }
}
readNotes("./notes.txt");

// 15
function writeAsync(filePath, text) {
    fs.writeFile(filePath, text, (err) => {
        if (err) {
            console.log(err.message);
        }
    });
}
writeAsync("./async.txt", "Async save");

// 16
function checkTargetExists(targetPath) {
    return fs.existsSync(targetPath);
}
console.log(checkTargetExists("./notes.txt"));

// 17
function showSystemInfo() {
    console.log({
        Platform: os.platform(),
        Arch: os.arch()
    });
}
showSystemInfo();

// 18
function readInChunks(filePath) {
    if (!fs.existsSync(filePath)) {
        console.log("File not found");
        return;
    }

    const rs = fs.createReadStream(filePath, { encoding: "utf8" });
    rs.on("data", (chunk) => {
        console.log(chunk);
    });
    rs.on("error", (err) => {
        console.log(err.message);
    });
}
readInChunks("./big.txt");

// 19
function copyWithStreams(src, dest) {
    if (!fs.existsSync(src)) {
        console.log("File not found");
        return;
    }

    const rs = fs.createReadStream(src);
    const ws = fs.createWriteStream(dest);

    rs.pipe(ws);

    ws.on("finish", () => {
        console.log("File copied using streams");
    });

    rs.on("error", (err) => console.log(err.message));
    ws.on("error", (err) => console.log(err.message));
}
copyWithStreams("./source.txt", "./dest.txt");

// 20
function gzipFile(src, dest) {
    if (!fs.existsSync(src)) {
        console.log("File not found");
        return;
    }

    pipeline(
        fs.createReadStream(src),
        zlib.createGzip(),
        fs.createWriteStream(dest),
        (err) => {
            if (err) {
                console.log(err.message);
            }
        }
    );
}
gzipFile("./data.txt", "./data.txt.gz");







