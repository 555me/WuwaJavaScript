"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DualSenseLightBar = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
Color_1 = require("./SubType/Color");
class DualSenseLightBar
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
    get WaveType()
    {
        return this.wavetype()
    }
    get OnDuration()
    {
        return this.onduration()
    }
    get OffDuration()
    {
        return this.offduration()
    }
    get Colors()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.colorsLength(); this.colors, this)
    }
    get Priority()
    {
        return this.priority()
    }
    get ListenTag()
    {
        return this.listentag()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDualSenseLightBar(t, i)
    {
        return (i || new DualSenseLightBar).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id(t)
    {
        var i = this.J7.__offset(this.z7, 4);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    wavetype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    onduration()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    offduration()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    GetColorsAt(t, i)
    {
        return this.colors(t)
    }
    colors(t, i)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? (i || new Color_1.Color).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    colorsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    priority()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    listentag(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.DualSenseLightBar = DualSenseLightBar;
//# sourceMappingURL=DualSenseLightBar.js.map
