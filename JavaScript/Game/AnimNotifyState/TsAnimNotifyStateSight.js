"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
CharacterAnimationComponent_1 = require("../NewWorld/Character/Common/Component/CharacterAnimationComponent");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateSight extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.距离区间 = void 0;
        this.水平区间 = void 0;
        this.垂直区间 = void 0;
        this.EnableSight = !1
    }
    Constructor()
    {
        super.Constructor();
        this.EnableSight = !1
    }
    K2_NotifyBegin(t, i, e)
    {
        var s;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent?.Entity.GetComponent(192)) && (t.GetSightCameraData() || ((s = new CharacterAnimationComponent_1.SightCameraData).SightMinDistance = this.距离区间?.X ?? -1; s.SightMaxDistance = this.距离区间?.Y ?? -1; s.SightHorizontalAngleL = MathUtils_1.MathUtils.NormalizeDeg180(this.水平区间?.X ?? 0); s.SightHorizontalAngleR = MathUtils_1.MathUtils.NormalizeDeg180(this.水平区间?.Y ?? 0); s.SightVerticalAngleB = MathUtils_1.MathUtils.NormalizeDeg180(this.垂直区间?.X ?? 0); s.SightVerticalAngleT = MathUtils_1.MathUtils.NormalizeDeg180(this.垂直区间?.Y ?? 0); t.SetSightCameraData(s); this.EnableSight = !0), !0)
    }
    K2_NotifyEnd(t, i)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent?.Entity.GetComponent(192)) && (this.EnableSight && (t.SetSightCameraData(void 0); this.EnableSight = !1), !0)
    }
}
exports.default = TsAnimNotifyStateSight;
//# sourceMappingURL=TsAnimNotifyStateSight.js.map
