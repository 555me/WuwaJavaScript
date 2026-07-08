"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffMap = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SheriffMap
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
    get MapId()
    {
        return this.mapid()
    }
    get MapName()
    {
        return this.mapname()
    }
    get BigMapDefaultScale()
    {
        return this.bigmapdefaultscale()
    }
    get BigMapMinScale()
    {
        return this.bigmapminscale()
    }
    get BigMapMaxScale()
    {
        return this.bigmapmaxscale()
    }
    get QuestMapDefaultScale()
    {
        return this.questmapdefaultscale()
    }
    get QuestMapMinScale()
    {
        return this.questmapminscale()
    }
    get QuestMapMaxScale()
    {
        return this.questmapmaxscale()
    }
    get TileRange()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.tilerangeLength(); this.tilerange, this)
    }
    get UnlockFogs()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.unlockfogsLength(); this.unlockfogs, this)
    }
    get ExtraMarkIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.extramarkidsLength(); this.extramarkids, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSheriffMap(t, s)
    {
        return (s || new SheriffMap).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapname(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    bigmapdefaultscale()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bigmapminscale()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bigmapmaxscale()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questmapdefaultscale()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questmapminscale()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questmapmaxscale()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTilerangeAt(t)
    {
        return this.tilerange(t)
    }
    tilerange(t, s)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tilerangeLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetUnlockfogsAt(t)
    {
        return this.unlockfogs(t)
    }
    unlockfogs(t)
    {
        var s = this.J7.__offset(this.z7, 24);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    unlockfogsLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unlockfogsArray()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetExtramarkidsAt(t)
    {
        return this.extramarkids(t)
    }
    extramarkids(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    extramarkidsLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    extramarkidsArray()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.SheriffMap = SheriffMap;
//# sourceMappingURL=SheriffMap.js.map
