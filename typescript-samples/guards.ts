// Type guard method
type FileSource = { path: string; };

const fileSource: FileSource = {
    path: 'some/path/to/file.csv'
};

type DBSource = { connectionUrl: string; };

const dbSource: DBSource = {
    connectionUrl: 'some-connection-url'
};

type Source = FileSource | DBSource;

function loadData(source: Source) {
    // Use type guard to check which kind of source we have received
    if ('path' in source) {
        // source.path; => used to open file
        return;
    }

    // source.connectionUrl; => to connect to database
}

// Discriminated Union method
type FileSource2 = { type: 'file', path: string; };

const fileSource2: FileSource2 = {
    type: 'file',
    path: 'some/path/to/file.csv'
};

type DBSource2 = { type: 'db', connectionUrl: string; };

const dbSource2: DBSource2 = {
    type: 'db',
    connectionUrl: 'some-connection-url'
};

type Source2 = FileSource2 | DBSource2;

function loadData2(source: Source2) {
    if (source.type === 'file') {
        // source.path; => used to open file
        return;
    }

    // source.connectionUrl; => to connect to database
}


// instanceof type guards
class User {
    constructor(public name: string) {}

    join() {
        // ...
    }
}

class Admin {
    constructor(permissions: string[]) {}

    scan() {
        // ...
    }
}

const user = new User('Max');
const admin = new Admin(['ban', 'restore']);

type Entity = User | Admin;

function init(entity: Entity) {
    if (entity instanceof User) {
        entity.join();
        return;
    }

    entity.scan();
}

// Outsourcing type guards
function isFile(source: Source2) {
    return source.type === 'file';
}

function loadData3(source: Source2) {
    if (isFile(source)) {
        // source.path; => used to open file
        return;
    }

    // source.connectionUrl; => to connect to database
}