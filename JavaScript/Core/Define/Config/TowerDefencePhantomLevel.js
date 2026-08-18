"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefencePhantomLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TowerDefencePhantomLevel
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
    get GroupId()
    {
        return this.groupid()
    }
    get Level()
    {
        return this.level()
    }
    get SkillId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.skillidLength(); this.skillid, this)
    }
    get Title()
    {
        return this.title()
    }
    get Description()
    {
        return this.description()
    }
    get ExpLevel()
    {
        return this.explevel()
    }
    get UnlockDescription()
    {
        return this.unlockdescription()
    }
    get PhantomSkill()
    {
        return this.phantomskill()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTowerDefencePhantomLevel(t, i)
    {
        return (i || new TowerDefencePhantomLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSkillidAt(t)
    {
        return this.skillid(t)
    }
    skillid(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readFloat64(this.J7.__vector(this.z7 + i) + 8 * t) : 0
    }
    skillidLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skillidArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    title(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    description(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    explevel()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockdescription(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    phantomskill()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TowerDefencePhantomLevel = TowerDefencePhantomLevel;
//# sourceMappingURL=TowerDefencePhantomLevel.js.map
