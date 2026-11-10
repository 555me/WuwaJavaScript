"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AvgSolarSchoolRoleAnimation = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class AvgSolarSchoolRoleAnimation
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
    get AvgTalkerId()
    {
        return this.avgtalkerid()
    }
    get AnimationName()
    {
        return this.animationname()
    }
    get BodyAnimation()
    {
        return this.bodyanimation()
    }
    get MouthAnimation()
    {
        return this.mouthanimation()
    }
    get MouthOpenSmallAnimation()
    {
        return this.mouthopensmallanimation()
    }
    get MouthOpenLargeAnimation()
    {
        return this.mouthopenlargeanimation()
    }
    get EyeAnimation()
    {
        return this.eyeanimation()
    }
    get BlinkAnimation()
    {
        return this.blinkanimation()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsAvgSolarSchoolRoleAnimation(t, i)
    {
        return (i || new AvgSolarSchoolRoleAnimation).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    avgtalkerid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    animationname(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bodyanimation(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    mouthanimation(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    mouthopensmallanimation(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    mouthopenlargeanimation(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    eyeanimation(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    blinkanimation(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.AvgSolarSchoolRoleAnimation = AvgSolarSchoolRoleAnimation;
//# sourceMappingURL=AvgSolarSchoolRoleAnimation.js.map
