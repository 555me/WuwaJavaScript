"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhotoCollection = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhotoCollection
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
    get WhiteList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.whitelistLength(); this.whitelist, this)
    }
    get BlackList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.blacklistLength(); this.blacklist, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPhotoCollection(t, i)
    {

        return (i || new PhotoCollection).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWhitelistAt(t)
    {

        return this.whitelist(t)
    }
    whitelist(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    whitelistLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    whitelistArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBlacklistAt(t)
    {

        return this.blacklist(t)
    }
    blacklist(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    blacklistLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    blacklistArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.PhotoCollection = PhotoCollection;
//# sourceMappingURL=PhotoCollection.js.map
