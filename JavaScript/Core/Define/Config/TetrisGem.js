"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TetrisGem = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TetrisGem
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
    get BgPath()
    {
        return this.bgpath()
    }
    get FramePath()
    {
        return this.framepath()
    }
    get GemPath()
    {
        return this.gempath()
    }
    get IconPath()
    {
        return this.iconpath()
    }
    get TargetIconPath()
    {
        return this.targeticonpath()
    }
    get TargetBgPath()
    {
        return this.targetbgpath()
    }
    get TargetTextureBgPath()
    {
        return this.targettexturebgpath()
    }
    get ColorValue()
    {
        return this.colorvalue()
    }
    get NiaGlowColorValue()
    {
        return this.niaglowcolorvalue()
    }
    get NiaGlowSweepColorValue()
    {
        return this.niaglowsweepcolorvalue()
    }
    get OneSealPath()
    {
        return this.onesealpath()
    }
    get TwoSealPath()
    {
        return this.twosealpath()
    }
    get BombBgPath()
    {
        return this.bombbgpath()
    }
    get BombLargeIconPath()
    {
        return this.bomblargeiconpath()
    }
    get BombSmallIconPath()
    {
        return this.bombsmalliconpath()
    }
    get SuperBombBgPath()
    {
        return this.superbombbgpath()
    }
    get SuperBombLargeIconPath()
    {
        return this.superbomblargeiconpath()
    }
    get SuperBombSmallIconPath()
    {
        return this.superbombsmalliconpath()
    }
    get BombDecorationColorValue()
    {
        return this.bombdecorationcolorvalue()
    }
    get BombDecorationChargeColorValue()
    {
        return this.bombdecorationchargecolorvalue()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsTetrisGem(t, e)
    {
        return (e || new TetrisGem).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bgpath(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    framepath(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    gempath(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    iconpath(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    targeticonpath(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    targetbgpath(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    targettexturebgpath(t)
    {
        var e = this.J7.__offset(this.z7, 18);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    colorvalue(t)
    {
        var e = this.J7.__offset(this.z7, 20);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    niaglowcolorvalue(t)
    {
        var e = this.J7.__offset(this.z7, 22);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    niaglowsweepcolorvalue(t)
    {
        var e = this.J7.__offset(this.z7, 24);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    onesealpath(t)
    {
        var e = this.J7.__offset(this.z7, 26);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    twosealpath(t)
    {
        var e = this.J7.__offset(this.z7, 28);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    bombbgpath(t)
    {
        var e = this.J7.__offset(this.z7, 30);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    bomblargeiconpath(t)
    {
        var e = this.J7.__offset(this.z7, 32);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    bombsmalliconpath(t)
    {
        var e = this.J7.__offset(this.z7, 34);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    superbombbgpath(t)
    {
        var e = this.J7.__offset(this.z7, 36);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    superbomblargeiconpath(t)
    {
        var e = this.J7.__offset(this.z7, 38);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    superbombsmalliconpath(t)
    {
        var e = this.J7.__offset(this.z7, 40);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    bombdecorationcolorvalue(t)
    {
        var e = this.J7.__offset(this.z7, 42);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    bombdecorationchargecolorvalue(t)
    {
        var e = this.J7.__offset(this.z7, 44);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.TetrisGem = TetrisGem;
//# sourceMappingURL=TetrisGem.js.map
