"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleTowerFloor = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleTowerFloor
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
    get FloorGroupId()
    {
        return this.floorgroupid()
    }
    get Stage()
    {
        return this.stage()
    }
    get Branch()
    {
        return this.branch()
    }
    get FloorIndex()
    {
        return this.floorindex()
    }
    get FloorType()
    {
        return this.floortype()
    }
    get FloorName()
    {
        return this.floorname()
    }
    get FloorShortName()
    {
        return this.floorshortname()
    }
    get FloorIcon()
    {
        return this.flooricon()
    }
    get MechanismDesc()
    {
        return this.mechanismdesc()
    }
    get MonsterPreview()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.monsterpreviewLength(); this.monsterpreview, this)
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsRoleTowerFloor(t, r)
    {
        return (r || new RoleTowerFloor).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    floorgroupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    stage()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    branch()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    floorindex()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    floortype()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    floorname(t)
    {
        var r = this.J7.__offset(this.z7, 16);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    floorshortname(t)
    {
        var r = this.J7.__offset(this.z7, 18);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    flooricon(t)
    {
        var r = this.J7.__offset(this.z7, 20);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    mechanismdesc(t)
    {
        var r = this.J7.__offset(this.z7, 22);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    GetMonsterpreviewAt(t)
    {
        return this.monsterpreview(t)
    }
    monsterpreview(t)
    {
        var r = this.J7.__offset(this.z7, 24);
        return r ? this.J7.readInt32(this.J7.__vector(this.z7 + r) + 4 * t) : 0
    }
    monsterpreviewLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    monsterpreviewArray()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RoleTowerFloor = RoleTowerFloor;
//# sourceMappingURL=RoleTowerFloor.js.map
