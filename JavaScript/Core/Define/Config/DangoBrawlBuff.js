"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBuff = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DangoBrawlBuff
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
    get Name()
    {
        return this.name()
    }
    get NameColor()
    {
        return this.namecolor()
    }
    get Icon()
    {
        return this.icon()
    }
    get HoldIcon()
    {
        return this.holdicon()
    }
    get GrayIcon()
    {
        return this.grayicon()
    }
    get Desc()
    {
        return this.desc()
    }
    get SortIndex()
    {
        return this.sortindex()
    }
    get BuffType()
    {
        return this.bufftype()
    }
    get IsShow()
    {
        return this.isshow()
    }
    get EffectDA()
    {
        return this.effectda()
    }
    get DamageTxtBuffId()
    {
        return this.damagetxtbuffid()
    }
    get NeedBuffChangeUIEffect()
    {
        return this.needbuffchangeuieffect()
    }
    get NeedBuffTickUIEffect()
    {
        return this.needbufftickuieffect()
    }
    get NeedBuffChangeUICD()
    {
        return this.needbuffchangeuicd()
    }
    get NeedBuffTickUICD()
    {
        return this.needbufftickuicd()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDangoBrawlBuff(t, i)
    {
        return (i || new DangoBrawlBuff).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    namecolor(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    holdicon(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    grayicon(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sortindex()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bufftype()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isshow()
    {
        var t = this.J7.__offset(this.z7, 22);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    effectda(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    damagetxtbuffid()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    needbuffchangeuieffect()
    {
        var t = this.J7.__offset(this.z7, 28);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    needbufftickuieffect()
    {
        var t = this.J7.__offset(this.z7, 30);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    needbuffchangeuicd()
    {
        var t = this.J7.__offset(this.z7, 32);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    needbufftickuicd()
    {
        var t = this.J7.__offset(this.z7, 34);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
}
exports.DangoBrawlBuff = DangoBrawlBuff;
//# sourceMappingURL=DangoBrawlBuff.js.map
