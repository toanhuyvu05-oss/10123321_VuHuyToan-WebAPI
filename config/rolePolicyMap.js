import { POLICIES } from "../utils/constants/policies.js";

export const rolePolicyMap = {
  Admin: [
    POLICIES.USER_VIEW_ALL,
    POLICIES.USER_DELETE,

    // roles
    POLICIES.roles_VIEW_ALL,
    POLICIES.roles_VIEW_ONE,
    POLICIES.roles_CREATE,
    POLICIES.roles_UPDATE,
    POLICIES.roles_DELETE,

    // users
    POLICIES.users_VIEW_ALL,
    POLICIES.users_VIEW_ONE,
    POLICIES.users_CREATE,
    POLICIES.users_UPDATE,
    POLICIES.users_DELETE,

    // books
    POLICIES.books_VIEW_ALL,
    POLICIES.books_VIEW_ONE,
    POLICIES.books_CREATE,
    POLICIES.books_UPDATE,
    POLICIES.books_DELETE,

    // loans
    POLICIES.loans_VIEW_ALL,
    POLICIES.loans_VIEW_ONE,
    POLICIES.loans_CREATE,
    POLICIES.loans_RETURN,
    POLICIES.loans_DELETE,
  ],

  User: [
    POLICIES.USER_VIEW_SELF,
    POLICIES.users_VIEW_ALL,
    POLICIES.users_VIEW_ONE,
    POLICIES.users_CREATE,

    // books (User có thể xem sách)
    POLICIES.books_VIEW_ALL,
    POLICIES.books_VIEW_ONE,

    POLICIES.loans_VIEW_ONE,  // Xem loan của mình
    POLICIES.loans_CREATE,     // Mượn sách
    POLICIES.loans_RETURN,     // Tr
  ],
};