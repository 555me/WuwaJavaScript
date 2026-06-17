"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ConnectBlockWhite = void 0;
class ConnectBlockWhite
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
    get Type()
    {

        return this.type()
    }
    get ItemId()
    {

        return this.itemid()
    }
    get MapId()
    {

        return this.mapid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsConnectBlockWhite(t, i)
    {

        return (i || new ConnectBlockWhite).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.ConnectBlockWhite = ConnectBlockWhite;
//# sourceMappingURL=ConnectBlockWhite.js.map
