"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RougeMiraclecreationColor = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RougeMiraclecreationColor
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
    get NiaColor()
    {

        return this.niacolor()
    }
    get NiaNorColor()
    {

        return this.nianorcolor()
    }
    get NiaSelectColor()
    {

        return this.niaselectcolor()
    }
    get NiaSelect1Color()
    {

        return this.niaselect1color()
    }
    get SmallBg()
    {

        return this.smallbg()
    }
    get Sort()
    {

        return this.sort()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRougeMiraclecreationColor(t, i)
    {

        return (i || new RougeMiraclecreationColor).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    niacolor(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    nianorcolor(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    niaselectcolor(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    niaselect1color(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    smallbg(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sort()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RougeMiraclecreationColor = RougeMiraclecreationColor;
//# sourceMappingURL=RougeMiraclecreationColor.js.map
