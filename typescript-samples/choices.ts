enum Role {
    Admin,
    Editor,
    Guest
}

let userRole: Role = Role.Admin;
userRole = Role.Guest;
// userRole = Role.Superadmin;
userRole = 0;


let newRole: 'admin' | 'editor' | 'guest' = 'admin';
newRole = 'guest';
// newRole = 'super';
newRole = 'editor';

let possibleResults: [1 | -1, 2 | -2];
possibleResults = [1, 2];
possibleResults = [-1, 2];
possibleResults = [1, -2];
// possibleResults = [2, 1];

type NewRole = 'admin' | 'editor' | 'guest';

let newRole2: NewRole;

function updateRole(role: NewRole) {
    // ...
}