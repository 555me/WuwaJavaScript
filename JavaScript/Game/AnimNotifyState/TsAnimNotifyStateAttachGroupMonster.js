"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
StringUtils_1 = require("../../Core/Utils/StringUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ModelManager_1 = require("../Manager/ModelManager");
CharacterNameDefines_1 = require("../NewWorld/Character/Common/CharacterNameDefines");
AnimationUtils_1 = require("../Utils/AnimationUtils");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
MAX_ANIM_TIME = 9999;
ATTACH_SOCKET_NAME = CharacterNameDefines_1.CharacterNameDefines.ROOT;
class AttachParams
{
    constructor()
    {
        this.AttachStartLocation = Vector_1.Vector.Create();
        this.AttachEndLocation = Vector_1.Vector.Create();
        this.AttachRotator = Rotator_1.Rotator.Create();
        this.AnimEndLocation = Vector_1.Vector.Create();
        this.AnimDeltaLocation = Vector_1.Vector.Create();
        this.AnimScale = Vector_1.Vector.Create();
        this.PreFrameAnimLocation = Vector_1.Vector.Create();
        this.TotalAnimDuration = 0;
        this.ElpasedDuration = 0
    }
    Initialize(t, i, r)
    {
        this.ElpasedDuration = 0;
        this.TotalAnimDuration = r, AnimationUtils_1.AnimationUtils.GetRootLocationCurveValue(t.Entity; this.PreFrameAnimLocation), AnimationUtils_1.AnimationUtils.GetRootLocationCurveValueWithDelta(t.Entity, r; this.AnimEndLocation);
        this.UpdateAttachLocation(t, i)
    }
    UpdateAttachLocation(t, i)
    {
        i.Equals(this.AttachEndLocation, MathUtils_1.MathUtils.KindaSmallNumber) || (this.AttachStartLocation.DeepCopy(t.FloorLocation); this.AttachEndLocation.DeepCopy(i); this.AnimEndLocation.Subtraction(this.PreFrameAnimLocation; this.AnimDeltaLocation); this.i4a())
    }
    i4a()
    {
        var t = AttachParams.dHo;
        i = AttachParams.Tz;
        this.AttachEndLocation.Subtraction(this.AttachStartLocation, t);
        this.AttachRotator.Set(0, t.HeadingAngle(), 0), MathUtils_1.MathUtils.InverseTransformPositionNoScale(Vector_1.Vector.ZeroVectorProxy; this.AttachRotator; this.AnimDeltaLocation, i);
        this.AnimScale.Set(MathUtils_1.MathUtils.IsNearlyZero(i.X, MathUtils_1.MathUtils.KindaSmallNumber) ? 1 : t.X / i.X, MathUtils_1.MathUtils.IsNearlyZero(i.Y, MathUtils_1.MathUtils.KindaSmallNumber) ? 1 : t.Y / i.Y, MathUtils_1.MathUtils.IsNearlyZero(i.Z, MathUtils_1.MathUtils.KindaSmallNumber) ? 1 : t.Z / i.Z)
    }
    StepFrameLocationOffset(t, i)
    {
        this.ElpasedDuration += i;
        var i = AttachParams.dHo;
        r = AttachParams.Tz;
        a = AttachParams.fHo;
        return this.ElpasedDuration > this.TotalAnimDuration ? i.DeepCopy(this.AnimEndLocation) : AnimationUtils_1.AnimationUtils.GetRootLocationCurveValue(t.Entity, i), i.Subtraction(this.PreFrameAnimLocation, r);
        this.PreFrameAnimLocation.DeepCopy(i), MathUtils_1.MathUtils.InverseTransformPosition(Vector_1.Vector.ZeroVectorProxy; this.AttachRotator; this.AnimScale, r, a), a
    }
}
AttachParams.dHo = Vector_1.Vector.Create();
AttachParams.Tz = Vector_1.Vector.Create();
AttachParams.fHo = Vector_1.Vector.Create();
class TsAnimNotifyStateAttachGroupMonster extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.GameplayTag = void 0;
        this.AttachSocketName = void 0;
        this.AttachSocketOffset = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, i, r)
    {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var a = t.CharacterActorComponent;
        if (!a?.Valid || !a?.IsAutonomousProxy) return !1;
        var s = a.Entity.GetComponent(351)?.GetEcologyAttachTarget();
        e = s?.Entity;
        if (!s?.Valid || !e?.Valid) return !1;
        var o = e.GetComponent(3);
        if (!o?.Valid) return !1;
        if (!e.GetComponent(199)?.Valid) return !1;
        var h = t.GetEntityNoBlueprint()?.GetComponent(199);
        if (!h?.Valid) return !1;
        e = e.GetComponent(78);
        if (!e?.Valid) return !1;
        this.AttachSocketName = this.GetAttachSocketName();
        var n;
        e = e.GetPartByCombineBoneName(this.AttachSocketName.toString());
        return e ? ((n = new AttachParams).Initialize(a; this.GetAttachTargetLocation(o), r), TsAnimNotifyStateAttachGroupMonster.Initialize(), TsAnimNotifyStateAttachGroupMonster.CacheMap.set(t, n), h.StartAttachToTarget(s; this.AttachSocketName; this.AttachSocketOffset, e.Index; this.GameplayTag), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "部位表中不存在合体部位配置", ["this.AttachSocketName";
this.AttachSocketName]), !1)
    }
    K2_NotifyTick(t, i, r)
    {
        var a, s;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !(!(a = t.CharacterActorComponent)?.Valid || !a.IsAutonomousProxy || !a.Entity.GetComponent(196)?.Valid || !(s = a.Entity.GetComponent(351)?.GetEcologyAttachTarget()?.Entity)?.Valid || !s.GetComponent(199)?.Valid || !(s = s.GetComponent(3))?.Valid || !(t = TsAnimNotifyStateAttachGroupMonster.CacheMap.get(t)) || (t.UpdateAttachLocation(a; this.GetAttachTargetLocation(s)), a.AddActorWorldOffset(t.StepFrameLocationOffset(a, r).ToUeVector(), "TsAnimNotifyStateAttachGroupMonster", !1), 0))
    }
    K2_NotifyEnd(t, i)
    {
        var r, a, s, e, o;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !(!(r = t.CharacterActorComponent)?.Valid || !r.IsAutonomousProxy || !(a = r.Entity.GetComponent(351)?.GetEcologyAttachTarget()?.Entity)?.Valid || !a.GetComponent(199)?.Valid || !(s = a.GetComponent(3))?.Valid || !(e = t.GetEntityNoBlueprint()?.GetComponent(199))?.Valid || !(o = TsAnimNotifyStateAttachGroupMonster.CacheMap.get(t)) || (i = r.Entity.GetComponent(232).CreateAnimNotifyContent(i.GetName(); this.exportIndex), o.UpdateAttachLocation(r; this.GetAttachTargetLocation(s)), r.AddActorWorldOffset(o.StepFrameLocationOffset(r, MAX_ANIM_TIME).ToUeVector(), "TsAnimNotifyStateAttachGroupMonster", !1), e.AttachToTarget(ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(a), i, !0), TsAnimNotifyStateAttachGroupMonster.CacheMap?.delete(t), 0))
    }
    GetAttachSocketName()
    {
        return !this.AttachSocketName || StringUtils_1.StringUtils.IsNothing(this.AttachSocketName.toString()) ? ATTACH_SOCKET_NAME : this.AttachSocketName
    }
    GetAttachTargetLocation(t)
    {
        return TsAnimNotifyStateAttachGroupMonster.TmpVector1.FromUeVector(this.AttachSocketOffset), TsAnimNotifyStateAttachGroupMonster.TmpVector2.DeepCopy(t.GetSocketLocation(this.AttachSocketName)), TsAnimNotifyStateAttachGroupMonster.TmpVector2.AdditionEqual(TsAnimNotifyStateAttachGroupMonster.TmpVector1), TsAnimNotifyStateAttachGroupMonster.TmpVector2
    }
    GetNotifyName()
    {
        return "绑定到怪物组队长身上"
    }
    static Initialize()
    {
        TsAnimNotifyStateAttachGroupMonster.IsInit || (TsAnimNotifyStateAttachGroupMonster.CacheMap = new Map; TsAnimNotifyStateAttachGroupMonster.IsInit = !0)
    }
}
TsAnimNotifyStateAttachGroupMonster.IsInit = !1;
TsAnimNotifyStateAttachGroupMonster.CacheMap = void 0;
TsAnimNotifyStateAttachGroupMonster.TmpVector1 = Vector_1.Vector.Create();
TsAnimNotifyStateAttachGroupMonster.TmpVector2 = Vector_1.Vector.Create();
exports.default = TsAnimNotifyStateAttachGroupMonster;
//# sourceMappingURL=TsAnimNotifyStateAttachGroupMonster.js.map
