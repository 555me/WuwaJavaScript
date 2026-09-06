"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlDamageShow = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DangoBrawlDamageShow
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
    get SceneDamageConfig()
    {
        return this.scenedamageconfig()
    }
    get UIDamageConfig()
    {
        return this.uidamageconfig()
    }
    get TargetDA()
    {
        return this.targetda()
    }
    get OppositeDA()
    {
        return this.oppositeda()
    }
    get DAInternal()
    {
        return this.dainternal()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsDangoBrawlDamageShow(t, e)
    {
        return (e || new DangoBrawlDamageShow).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scenedamageconfig()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uidamageconfig()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    targetda(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    oppositeda(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    dainternal()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DangoBrawlDamageShow = DangoBrawlDamageShow;
//# sourceMappingURL=DangoBrawlDamageShow.js.map
