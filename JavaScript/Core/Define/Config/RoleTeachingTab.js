"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleTeachingTab = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleTeachingTab
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get RoleId()
    {
        return this.roleid()
    }
    get ConditionGroupId()
    {
        return this.conditiongroupid()
    }
    get SortNumber()
    {
        return this.sortnumber()
    }
    get DungeonDetectionIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dungeondetectionidsLength(); this.dungeondetectionids, this)
    }
    get PortraitPath()
    {
        return this.portraitpath()
    }
    get PortraitOffset()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.portraitoffsetLength(); this.portraitoffset, this)
    }
    get PortraitScale()
    {
        return this.portraitscale()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoleTeachingTab(t, i)
    {
        return (i || new RoleTeachingTab).__init(t.readInt32(t.position()) + t.position(), t)
    }
    roleid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortnumber()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDungeondetectionidsAt(t)
    {
        return this.dungeondetectionids(t)
    }
    dungeondetectionids(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    dungeondetectionidsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dungeondetectionidsArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    portraitpath(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetPortraitoffsetAt(t)
    {
        return this.portraitoffset(t)
    }
    portraitoffset(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    portraitoffsetLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    portraitoffsetArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    portraitscale()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readFloat32(this.z7 + t) : .55
    }
}
exports.RoleTeachingTab = RoleTeachingTab;
//# sourceMappingURL=RoleTeachingTab.js.map
