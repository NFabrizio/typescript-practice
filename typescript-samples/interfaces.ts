interface Authenticatable {
    email: string;
    password: string;

    login(): void;
    logout(): void;
}

interface Authenticatable { // interfaces with the same name get merged by Typescript
    role: string;
}

let user: Authenticatable;

user = {
    email: 'test@example.com',
    password: 'abc',
    login() {
        // Check database
    },
    logout() {
        // Clear session data
    },
    role: 'admin'
}

class AuthenticatableUser implements Authenticatable {
    constructor(public email: string, public password: string, public role: string) {}

    login() {
        // Do something
    }

    logout() {
        // Do something else
    }

}

interface AuthenticatableAdmin extends Authenticatable {
    role: 'admin' | 'superadmin';
}