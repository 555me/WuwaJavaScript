"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorQuality = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorQuality
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get QualityId()
    {

        return this.qualityid()
    }
    get Path()
    {

        return this.path()
    }
    get FramePath()
    {

        return this.framepath()
    }
    get FrameShinePath()
    {

        return this.frameshinepath()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMotorQuality(t, i)
    {

        return (i || new MotorQuality).__init(t.readInt32(t.position()) + t.position(), t)
    }
    qualityid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    path(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    framepath(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    frameshinepath(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.MotorQuality = MotorQuality;
//# sourceMappingURL=MotorQuality.js.map
