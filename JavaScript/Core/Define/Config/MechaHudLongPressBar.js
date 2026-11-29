"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaHudLongPressBar = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaHudLongPressBar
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
    get StartTag()
    {
        return this.starttag()
    }
    get BuffId()
    {
        return this.buffid()
    }
    get Priority()
    {
        return this.priority()
    }
    get BarText()
    {
        return this.bartext()
    }
    get FinishTag()
    {
        return this.finishtag()
    }
    get Direction()
    {
        return this.direction()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMechaHudLongPressBar(t, s)
    {
        return (s || new MechaHudLongPressBar).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    starttag(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    buffid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readFloat64(this.z7 + t) : 0
    }
    priority()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    bartext(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    finishtag(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    direction()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MechaHudLongPressBar = MechaHudLongPressBar;
//# sourceMappingURL=MechaHudLongPressBar.js.map
