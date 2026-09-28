"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DungeonPackInfo = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DungeonPackInfo
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get DungeonId()
    {
        return this.dungeonid()
    }
    get Umap()
    {
        return this.umap()
    }
    get OwnerBlockIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.ownerblockidsLength(); this.ownerblockids, this)
    }
    get BlockPakName()
    {
        return this.blockpakname()
    }
    get ReachableBlockIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.reachableblockidsLength(); this.reachableblockids, this)
    }
    get ReachableUmaps()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.reachableumapsLength(); this.reachableumaps, this)
    }
    get Branch()
    {
        return this.branch()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDungeonPackInfo(t, s)
    {
        return (s || new DungeonPackInfo).__init(t.readInt32(t.position()) + t.position(), t)
    }
    dungeonid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    umap(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetOwnerblockidsAt(t)
    {
        return this.ownerblockids(t)
    }
    ownerblockids(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    ownerblockidsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    ownerblockidsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    blockpakname(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetReachableblockidsAt(t)
    {
        return this.reachableblockids(t)
    }
    reachableblockids(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    reachableblockidsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    reachableblockidsArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetReachableumapsAt(t)
    {
        return this.reachableumaps(t)
    }
    reachableumaps(t, s)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    reachableumapsLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    branch(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.DungeonPackInfo = DungeonPackInfo;
//# sourceMappingURL=DungeonPackInfo.js.map
