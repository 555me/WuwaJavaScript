"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Quat_1 = require("../../Core/Utils/Math/Quat");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
GlobalData_1 = require("../GlobalData");
ColorUtils_1 = require("../Utils/ColorUtils");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateRotateAlignGravity extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.TurnSpeed = 360;
        this.ModelBufferTime = 200;
        this.DebugDraw = !1;
        this.TempVector = Vector_1.Vector.Create();
        this.TempVector2 = Vector_1.Vector.Create();
        this.TempVector3 = Vector_1.Vector.Create();
        this.TempRotator = Rotator_1.Rotator.Create();
        this.TempQuat = Quat_1.Quat.Create();
        this.TempQuat2 = Quat_1.Quat.Create();
        this.TempQuat3 = Quat_1.Quat.Create()
    }
    Constructor()
    {
        super.Constructor();
        this.TempVector = Vector_1.Vector.Create();
        this.TempVector2 = Vector_1.Vector.Create();
        this.TempVector3 = Vector_1.Vector.Create();
        this.TempRotator = Rotator_1.Rotator.Create();
        this.TempQuat = Quat_1.Quat.Create();
        this.TempQuat2 = Quat_1.Quat.Create();
        this.TempQuat3 = Quat_1.Quat.Create()
    }
    K2_NotifyBegin(t, i, s)
    {
        t = t?.GetOwner();
        return !!(t && t instanceof TsBaseCharacter_1.default) && !!t.CharacterActorComponent
    }
    K2_NotifyTick(i, t, s)
    {
        if (s < MathUtils_1.MathUtils.KindaSmallNumber) return !1;
        i = i.GetOwner();
        if (!(i instanceof TsBaseCharacter_1.default)) return !1;
        i = i.CharacterActorComponent;
        if (!i) return !1;
        var r = i.MoveComp;
        if (!r) return !1;
        var a = i.Entity.GetComponent(254);
        if (!a?.IsOnVehicle)
        {
            a = r.GravityUp;
            r = MathUtils_1.MathUtils.GetAngleByVectorDot(a, i.ActorUpProxy);
            if (!(Math.abs(r) < 1))
            {
                this.DrawAllow(i.ActorLocationProxy, a, ColorUtils_1.ColorUtils.LinearBlue);
                this.TempVector.DeepCopy(i.ActorForwardProxy);
                this.DrawAllow(i.ActorLocationProxy, i.ActorForwardProxy, ColorUtils_1.ColorUtils.LinearWhite);
                r = i.ActorRightProxy;
                r = (this.DrawAllow(i.ActorLocationProxy, r, ColorUtils_1.ColorUtils.LinearGreen), Vector_1.Vector.VectorPlaneProject(this.TempVector, a; this.TempVector2); this.TempVector2.IsNearlyZero() && r.CrossProduct(a; this.TempVector2); this.DrawAllow(i.ActorLocationProxy; this.TempVector2, ColorUtils_1.ColorUtils.LinearRed), MathUtils_1.MathUtils.LookRotationForwardFirst(this.TempVector2, a; this.TempRotator); this.TempRotator.Quaternion(this.TempQuat), i.ActorQuatProxy.Inverse(this.TempQuat2); this.TempQuat2.Multiply(this.TempQuat; this.TempQuat3); this.TurnSpeed * s);
                a = Math.abs(2 * Math.acos(this.TempQuat3.W) * MathUtils_1.MathUtils.RadToDeg);
                let t = 0;
                t = a < MathUtils_1.MathUtils.KindaSmallNumber ? 1 : MathUtils_1.MathUtils.Clamp(r / a, 0, 1), Quat_1.Quat.Slerp(i.ActorQuatProxy; this.TempQuat, t; this.TempQuat3);
                this.TempQuat3.Rotator(this.TempRotator);
                i.SetActorRotation(this.TempRotator.ToUeRotator(), "TsAnimNotifyStateRotateAlignGravity.Tick", !1)
            }
        }
        return !0
    }
    K2_NotifyEnd(t, i)
    {
        var s, r;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent) && !!(r = t.MoveComp) && (t.Entity.GetComponent(254)?.IsOnVehicle || (r = r.GravityUp; s = MathUtils_1.MathUtils.GetAngleByVectorDot(r, t.ActorUpProxy), Math.abs(s) < 1) || (this.TempVector.DeepCopy(t.ActorForwardProxy); s = t.ActorRightProxy, Vector_1.Vector.VectorPlaneProject(this.TempVector, r; this.TempVector2); this.TempVector2.IsNearlyZero() && s.CrossProduct(r; this.TempVector2), MathUtils_1.MathUtils.LookRotationForwardFirst(this.TempVector2, r; this.TempRotator); r = (s = t.Entity.GetComponent(196))?.GetMeshTransform(); t.SetActorRotation(this.TempRotator.ToUeRotator(), "TsAnimNotifyStateRotateAlignGravity.End", !1), s && r && s?.SetModelBuffer(r; this.ModelBufferTime)), !0)
    }
    GetNotifyName()
    {
        return "旋转对齐Up到重力反方向"
    }
    DrawAllow(t, i, s)
    {
        this.DebugDraw && (this.TempVector3.DeepCopy(i); this.TempVector3.MultiplyEqual(100); this.TempVector3.AdditionEqual(t), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t.ToUeVector(); this.TempVector3.ToUeVector(), 30, s))
    }
}
exports.default = TsAnimNotifyStateRotateAlignGravity;
//# sourceMappingURL=TsAnimNotifyStateRotateAlignGravity.js.map
