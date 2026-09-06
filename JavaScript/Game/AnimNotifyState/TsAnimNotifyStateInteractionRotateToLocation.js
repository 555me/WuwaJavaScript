"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const MathCommon_1 = require("../../Core/Utils/Math/MathCommon");
Vector_1 = require("../../Core/Utils/Math/Vector");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateInteractionRotateToLocation extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.RotateSpeed = -0;
        this.Rotator = -0
    }
    Constructor()
    {
        super.Constructor();
        this.RotateSpeed = -0;
        this.Rotator = -0
    }
    K2_NotifyBegin(t, e, r)
    {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var t = t.CharacterActorComponent?.Entity;
        a = t.GetComponent(31);
        t = t.GetComponent(3);
        if (!a?.Valid || !t?.Valid) return !1;
        var o = Vector_1.Vector.Create();
        a.GetInteractionTargetLocation().Subtraction(t.ActorLocationProxy, o);
        this.Rotator = o.HeadingAngle() * MathCommon_1.MathCommon.RadToDeg;
        let i = t.ActorRotationProxy.Yaw - this.Rotator;
        return 180 < i && (i = 360 - i);
        i = Math.abs(i);
        this.RotateSpeed = i / r, !0
    }
    K2_NotifyTick(t, e, r)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent?.Entity?.GetComponent(196)) && (t.SmoothCharacterRotationByValue(0; this.Rotator, 0; this.RotateSpeed, r, "TsAnimNotifyStateInteractionRotateToLocation"), !0)
    }
    GetNotifyName()
    {
        return "设置交互动作旋转和位置"
    }
}
exports.default = TsAnimNotifyStateInteractionRotateToLocation;
//# sourceMappingURL=TsAnimNotifyStateInteractionRotateToLocation.js.map
