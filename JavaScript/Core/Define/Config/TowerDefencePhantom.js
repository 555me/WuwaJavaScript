"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefencePhantom = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TowerDefencePhantom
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
    get PhantomItemId()
    {
        return this.phantomitemid()
    }
    get PhantomName()
    {
        return this.phantomname()
    }
    get TypeTextId()
    {
        return this.typetextid()
    }
    get TypeIcon()
    {
        return this.typeicon()
    }
    get MarkHex()
    {
        return this.markhex()
    }
    get SkillGroup()
    {
        return this.skillgroup()
    }
    get BuffApplyPlan()
    {
        return this.buffapplyplan()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get IsSurvivalType()
    {
        return this.issurvivaltype()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTowerDefencePhantom(t, i)
    {
        return (i || new TowerDefencePhantom).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    phantomitemid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    phantomname(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    typetextid(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    typeicon(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    markhex(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    skillgroup()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buffapplyplan()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    issurvivaltype()
    {
        var t = this.J7.__offset(this.z7, 22);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.TowerDefencePhantom = TowerDefencePhantom;
//# sourceMappingURL=TowerDefencePhantom.js.map
