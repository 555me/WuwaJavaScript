"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
CommonDefine_1 = require("../../Core/Define/CommonDefine");
Quat_1 = require("../../Core/Utils/Math/Quat");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
StringUtils_1 = require("../../Core/Utils/StringUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
GlobalData_1 = require("../GlobalData");
ModelManager_1 = require("../Manager/ModelManager");
ColorUtils_1 = require("../Utils/ColorUtils");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
DEBUG_SPHERE_RADIUS = 30;
DEBUG_SPHERE_SEGMENTS = 10;
MODEL_BUFFER_INTERVAL = .1;
class TsAnimNotifyStateKeepRelativeLocation extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.RelativeSocketEnable = !1;
        this.RelativeSocketName = void 0;
        this.RelativeOffset = void 0;
        this.KeepDuration = 0;
        this.MaxSpeed = 0;
        this.ChaseTimeConstant = .2;
        this.DebugDraw = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, i)
    {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var a = t.CharacterActorComponent;
        if (!a?.Valid || !a?.IsAutonomousProxy) return !1;
        var a = a.Entity.GetComponent(353)?.GetEcologyAttachTarget();
        o = a?.Entity;
        if (!a?.Valid || !o?.Valid) return !1;
        if (!o.GetComponent(3)?.Valid) return !1;
        TsAnimNotifyStateKeepRelativeLocation.Initialize();
        a = this.KeepDuration / CommonDefine_1.MILLIONSECOND_PER_SECOND;
        o = 0 < this.KeepDuration ? Math.min(i, a) : i;
        return TsAnimNotifyStateKeepRelativeLocation.CacheMap.set(t, o), !0
    }
    K2_NotifyTick(t, e, i)
    {
        var a, o, s;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !(!(a = t.CharacterActorComponent)?.Valid || !a.IsAutonomousProxy || void 0 === (t = TsAnimNotifyStateKeepRelativeLocation.CacheMap?.get(t)) || (o = (s = a.Entity.GetComponent(353)?.GetEcologyAttachTarget())?.Entity, !s?.Valid) || !o?.Valid || !(s = o.GetComponent(3))?.Valid || (this.KeepRelativeLocation(a, s, t, i), 0))
    }
    K2_NotifyEnd(t, e)
    {
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (TsAnimNotifyStateKeepRelativeLocation.CacheMap?.delete(t), !0)
    }
    GetNotifyName()
    {
        return "保持相对怪物组Attach目标的相对位置"
    }
    KeepRelativeLocation(t, e, i, a)
    {
        var e = this.GetTargetLocation(e);
        e = this.ComputeSmoothLocation(t, e, i, a);
        i = t.Entity.GetComponent(196);
        o = i?.Valid && a > MODEL_BUFFER_INTERVAL;
        s = o ? i.GetMeshTransform() : void 0;
        t.SetActorLocation(e.ToUeVector(), "TsAnimNotifyStateKeepRelativeLocation", !1), o && s && i.SetModelBuffer(s, a * CommonDefine_1.MILLIONSECOND_PER_SECOND * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation)
    }
    ComputeSmoothLocation(t, e, i, a)
    {
        var o = TsAnimNotifyStateKeepRelativeLocation.TmpVector3;
        s = (e.Subtraction(t.ActorLocationProxy, o), o.Size());
        if (s < MathUtils_1.MathUtils.KindaSmallNumber) return e;
        var i = i - this.GetCurrentTimeLength();
        r = a < i && i > MathUtils_1.MathUtils.KindaSmallNumber;
        let n = 0;
        return n = r ? s * (a / i) : this.ChaseTimeConstant > MathUtils_1.MathUtils.KindaSmallNumber ? s * (1 - Math.exp(-a / this.ChaseTimeConstant)) : 0 < this.MaxSpeed ? this.MaxSpeed * a : s, (n = 0 < this.MaxSpeed && (r = this.MaxSpeed * a, n > r) ? r : n) >= s ? e : (o.MultiplyEqual(n / s), o.AdditionEqual(t.ActorLocationProxy), o)
    }
    GetTargetLocation(t)
    {
        var e;
        i = TsAnimNotifyStateKeepRelativeLocation.TmpVector1;
        a = TsAnimNotifyStateKeepRelativeLocation.TmpVector2;
        return this.RelativeSocketEnable && this.RelativeSocketName && !StringUtils_1.StringUtils.IsNothing(this.RelativeSocketName.toString()) ? i.DeepCopy(t.GetSocketLocation(this.RelativeSocketName)) : i.DeepCopy(t.ActorLocationProxy);
        this.DebugDraw && TsAnimNotifyStateKeepRelativeLocation.DrawDebugSphere(i, ColorUtils_1.ColorUtils.LinearRed);
        this.RelativeOffset && (a.FromUeVector(this.RelativeOffset); e = TsAnimNotifyStateKeepRelativeLocation.TmpQuat, t.ActorRotationProxy.Quaternion(e), e.RotateVector(a, a), i.AdditionEqual(a));
        this.DebugDraw && TsAnimNotifyStateKeepRelativeLocation.DrawDebugSphere(i, ColorUtils_1.ColorUtils.LinearGreen), i
    }
    static DrawDebugSphere(t, e)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), DEBUG_SPHERE_RADIUS, DEBUG_SPHERE_SEGMENTS, e)
    }
    static Initialize()
    {
        TsAnimNotifyStateKeepRelativeLocation.IsInit || (TsAnimNotifyStateKeepRelativeLocation.CacheMap = new Map; TsAnimNotifyStateKeepRelativeLocation.IsInit = !0)
    }
}
TsAnimNotifyStateKeepRelativeLocation.IsInit = !1;
TsAnimNotifyStateKeepRelativeLocation.CacheMap = void 0;
TsAnimNotifyStateKeepRelativeLocation.TmpVector1 = Vector_1.Vector.Create();
TsAnimNotifyStateKeepRelativeLocation.TmpVector2 = Vector_1.Vector.Create();
TsAnimNotifyStateKeepRelativeLocation.TmpVector3 = Vector_1.Vector.Create();
TsAnimNotifyStateKeepRelativeLocation.TmpQuat = Quat_1.Quat.Create();
exports.default = TsAnimNotifyStateKeepRelativeLocation;
//# sourceMappingURL=TsAnimNotifyStateKeepRelativeLocation.js.map
