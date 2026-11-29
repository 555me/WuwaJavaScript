"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LinkPreload = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntString_1 = require("./SubType/DicIntString");
class LinkPreload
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
    get RoleIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roleidlistLength(); this.roleidlist, this)
    }
    get LinkPreloadType()
    {
        return this.linkpreloadtype()
    }
    get CharacterDataAssetOverrideMap()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.characterdataassetoverridemapLength(); this.characterdataassetoverridemapKey; this.characterdataassetoverridemapValue, this)
    }
    characterdataassetoverridemapKey(t)
    {
        return this.characterdataassetoverridemap(t)?.key()
    }
    characterdataassetoverridemapValue(t)
    {
        return this.characterdataassetoverridemap(t)?.value()
    }
    get ExtraSequencePaths()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.extrasequencepathsLength(); this.extrasequencepaths, this)
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsLinkPreload(t, e)
    {
        return (e || new LinkPreload).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRoleidlistAt(t)
    {
        return this.roleidlist(t)
    }
    roleidlist(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    roleidlistLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roleidlistArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    linkpreloadtype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetCharacterdataassetoverridemapAt(t, e)
    {
        return this.characterdataassetoverridemap(t)
    }
    characterdataassetoverridemap(t, e)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? (e || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    characterdataassetoverridemapLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetExtrasequencepathsAt(t)
    {
        return this.extrasequencepaths(t)
    }
    extrasequencepaths(t, e)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, e) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    extrasequencepathsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.LinkPreload = LinkPreload;
//# sourceMappingURL=LinkPreload.js.map
