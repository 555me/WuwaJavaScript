"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchRoleBook = void 0;
class DropCatchRoleBook
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {

        return this.id()
    }
    get RoleId()
    {

        return this.roleid()
    }
    __init(t, o)
    {

        return this.z7 = t;
        this.J7 = o, this
    }
    static getRootAsDropCatchRoleBook(t, o)
    {

        return (o || new DropCatchRoleBook).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DropCatchRoleBook = DropCatchRoleBook;
//# sourceMappingURL=DropCatchRoleBook.js.map
