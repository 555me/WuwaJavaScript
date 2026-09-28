"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
Quat_1 = require("../../Core/Utils/Math/Quat");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
CharacterNameDefines_1 = require("../NewWorld/Character/Common/CharacterNameDefines");
NpcVehicleRiderController_1 = require("../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class CurveChannel
{
    constructor()
    {
        this.Range = 0;
        this.PrevValue = 0;
        this.AddRate = 0;
        this.Acc = 0
    }
}
class FixOffsetParams
{
    constructor()
    {
        this.DeltaPos = Vector_1.Vector.Create();
        this.DeltaYaw = 0;
        this.TotalDuration = 0;
        this.ChX = new CurveChannel;
        this.ChY = new CurveChannel;
        this.ChZ = new CurveChannel;
        this.ChLook = new CurveChannel;
        this.AppliedX = 0;
        this.AppliedY = 0;
        this.AppliedZ = 0
    }
}
class TsAnimNotifyStateEnterVehicleFixOffset extends TsAnimNotifyStateBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, i)
    {
        e = e?.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        var r = e.CharacterActorComponent;
        if (!r?.Valid) return !1;
        var s = r.Entity;
        a = NpcVehicleRiderController_1.NpcVehicleRiderController.GetEnterVehicleDirection(s.Id);
        if (void 0 === a) return !1;
        var n = s.GetComponent(207)?.EnterVehiclePerformMap.get(a);
        if (!n) return !1;
        var f = s.GetComponent(250)?.VehicleEntity?.GetComponent(3);
        if (!f?.Valid) return !1;
        TsAnimNotifyStateEnterVehicleFixOffset.Initialize();
        var o = f.ActorQuatProxy;
        h = TsAnimNotifyStateEnterVehicleFixOffset.TmpVector2;
        c = (h.FromUeVector(f.GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.ROOT)), TsAnimNotifyStateEnterVehicleFixOffset.TmpVector1);
        l = (o.RotateVector(n.Offset, c), c.AdditionEqual(h), n.IdealRotationOffset.Quaternion(TsAnimNotifyStateEnterVehicleFixOffset.TmpQuat1));
        N = TsAnimNotifyStateEnterVehicleFixOffset.TmpQuat2;
        o = (o.Multiply(l, N), new FixOffsetParams);
        l = (o.TotalDuration = i; this.GetCurrentTimeLength());
        m = l <= TsAnimNotifyStateEnterVehicleFixOffset.START_FRAME_EPSILON ? NpcVehicleRiderController_1.NpcVehicleRiderController.GetEnterVehicleStartTransform(s.Id) : void 0;
        _ = TsAnimNotifyStateEnterVehicleFixOffset.TmpVector3;
        N = (m ? _.DeepCopy(m.RootPos) : _.FromUeVector(r.GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.ROOT)), c.Subtraction(_, o.DeltaPos), N.Rotator(TsAnimNotifyStateEnterVehicleFixOffset.TmpRotator1).Yaw);
        V = (m || r.ActorRotationProxy).Yaw;
        N = (o.DeltaYaw = MathUtils_1.MathUtils.WrapAngle(N - V); s.GetComponent(195));
        V = N?.MainAnimInstance;
        V = (V && (N = i - l, TsAnimNotifyStateEnterVehicleFixOffset.InitChannel(o.ChX, V, CharacterNameDefines_1.CharacterNameDefines.ROOT_X, N, o.DeltaPos.X), TsAnimNotifyStateEnterVehicleFixOffset.InitChannel(o.ChY, V, CharacterNameDefines_1.CharacterNameDefines.ROOT_Y, N, o.DeltaPos.Y), TsAnimNotifyStateEnterVehicleFixOffset.InitChannel(o.ChZ, V, CharacterNameDefines_1.CharacterNameDefines.ROOT_Z, N, o.DeltaPos.Z), TsAnimNotifyStateEnterVehicleFixOffset.InitChannel(o.ChLook, V, CharacterNameDefines_1.CharacterNameDefines.ROOT_LOOK, N, o.DeltaYaw)), TsAnimNotifyStateEnterVehicleFixOffset.CachedMap.set(e, o), TsAnimNotifyStateEnterVehicleFixOffset);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, "[EnterVehicleFixOffset] Begin", ["EntityId", s.Id], ["Direction", a], ["TotalDuration", V.FmtNum(i)], ["载具Pos", V.FmtVec(h)], ["载具Rot", V.FmtRot(f.ActorRotationProxy)], ["配置Offset", V.FmtVec(n.Offset)], ["配置IdealRot", V.FmtRot(n.IdealRotationOffset)], ["理想起点Pos", V.FmtVec(c)]), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, "[EnterVehicleFixOffset] Begin", ["EntityId", s.Id], ["运行时Pos", V.FmtVec(r.ActorLocationProxy)], ["基线RootPos", V.FmtVec(_)], ["用缓存", m ? 1 : 0], ["startTime", V.FmtNum(l)], ["载具RootPos", V.FmtVec(h)], ["运行时Rot", V.FmtRot(r.ActorRotationProxy)], ["位置偏差DeltaPos", V.FmtVec(o.DeltaPos)], ["旋转偏差DeltaYaw", V.FmtNum(o.DeltaYaw)], ["通道X.Range", V.FmtNum(o.ChX.Range)], ["通道Y.Range", V.FmtNum(o.ChY.Range)], ["通道Z.Range", V.FmtNum(o.ChZ.Range)], ["通道Look.Range", V.FmtNum(o.ChLook.Range)]), !0
    }
    K2_NotifyTick(e, t, i)
    {
        var r;
        e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !!(r = e.CharacterActorComponent)?.Valid && !!(e = TsAnimNotifyStateEnterVehicleFixOffset.CachedMap?.get(e)) && (TsAnimNotifyStateEnterVehicleFixOffset.ApplyIncrement(r, e; this.GetCurrentTimeLength(), !1), !0)
    }
    K2_NotifyEnd(e, t)
    {
        var i, r, s;
        e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (i = e.CharacterActorComponent; r = TsAnimNotifyStateEnterVehicleFixOffset.CachedMap?.get(e), i?.Valid && r && (TsAnimNotifyStateEnterVehicleFixOffset.ApplyIncrement(i, r; this.GetCurrentTimeLength(), !0); s = TsAnimNotifyStateEnterVehicleFixOffset, Log_1.Log.CheckInfo()) && Log_1.Log.Info("NPC", 58, "[EnterVehicleFixOffset] 累加校验", ["EntityId", i.Entity.Id], ["累加位移X", s.FmtNum(r.AppliedX)], ["预期偏差X", s.FmtNum(r.DeltaPos.X)], ["误差X", s.FmtNum(r.AppliedX - r.DeltaPos.X)], ["累加位移Y", s.FmtNum(r.AppliedY)], ["预期偏差Y", s.FmtNum(r.DeltaPos.Y)], ["误差Y", s.FmtNum(r.AppliedY - r.DeltaPos.Y)], ["累加位移Z", s.FmtNum(r.AppliedZ)], ["预期偏差Z", s.FmtNum(r.DeltaPos.Z)], ["误差Z", s.FmtNum(r.AppliedZ - r.DeltaPos.Z)]), TsAnimNotifyStateEnterVehicleFixOffset.CachedMap?.delete(e), i?.Valid && NpcVehicleRiderController_1.NpcVehicleRiderController.ClearEnterVehicleStartTransform(i.Entity.Id), !0)
    }
    GetNotifyName()
    {
        return "进入载具修正初始位置旋转偏差"
    }
    static InitChannel(e, t, i, r, s)
    {
        var a = t.GetMainAnimsCurveValueWithDelta(i, 0);
        e.Range = t.GetMainAnimsCurveValueWithDelta(i, r) - a;
        e.PrevValue = a;
        e.Acc = 0;
        e.AddRate = MathUtils_1.MathUtils.IsNearlyZero(e.Range) ? 0 : s / e.Range
    }
    static StepApplied(e, t, i, r, s, a, n)
    {
        if (n) return n = r - e.Acc;
        e.Acc = r, n;
        let f = 0;
        return t && !MathUtils_1.MathUtils.IsNearlyZero(e.Range) ? (n = t.GetMainAnimsCurveValueWithDelta(i, 0); f = e.AddRate * (n - e.PrevValue); e.PrevValue = n) : (t = 0 < a ? r * MathUtils_1.MathUtils.Clamp(s / a, 0, 1) : r; f = t - e.Acc), e.Acc += f, f
    }
    static ApplyIncrement(e, t, i, r)
    {
        var s, a;
        n = e.Entity.GetComponent(195)?.MainAnimInstance;
        f = TsAnimNotifyStateEnterVehicleFixOffset.StepApplied(t.ChX, n, CharacterNameDefines_1.CharacterNameDefines.ROOT_X, t.DeltaPos.X, i, t.TotalDuration, r);
        o = TsAnimNotifyStateEnterVehicleFixOffset.StepApplied(t.ChY, n, CharacterNameDefines_1.CharacterNameDefines.ROOT_Y, t.DeltaPos.Y, i, t.TotalDuration, r);
        h = TsAnimNotifyStateEnterVehicleFixOffset.StepApplied(t.ChZ, n, CharacterNameDefines_1.CharacterNameDefines.ROOT_Z, t.DeltaPos.Z, i, t.TotalDuration, r);
        n = TsAnimNotifyStateEnterVehicleFixOffset.StepApplied(t.ChLook, n, CharacterNameDefines_1.CharacterNameDefines.ROOT_LOOK, t.DeltaYaw, i, t.TotalDuration, r);
        MathUtils_1.MathUtils.IsNearlyZero(f) && MathUtils_1.MathUtils.IsNearlyZero(o) && MathUtils_1.MathUtils.IsNearlyZero(h) && MathUtils_1.MathUtils.IsNearlyZero(n) || (e.SetForbidSettingLocAndRot(!1, 0), MathUtils_1.MathUtils.IsNearlyZero(f) && MathUtils_1.MathUtils.IsNearlyZero(o) && MathUtils_1.MathUtils.IsNearlyZero(h) || ((s = TsAnimNotifyStateEnterVehicleFixOffset.TmpVector1).Set(f, o, h), e.AddActorWorldOffset(s.ToUeVector(), "TsAnimNotifyStateEnterVehicleFixOffset", !1), t.AppliedX += f, t.AppliedY += o, t.AppliedZ += h), MathUtils_1.MathUtils.IsNearlyZero(n) || ((s = TsAnimNotifyStateEnterVehicleFixOffset.TmpRotator1).Set(0, n, 0), e.AddActorLocalRotation(s.ToUeRotator(), "TsAnimNotifyStateEnterVehicleFixOffset", !1)); e.SetForbidSettingLocAndRot(!0, 0), TsAnimNotifyStateEnterVehicleFixOffset.EnableDebugLog && (s = TsAnimNotifyStateEnterVehicleFixOffset; r = r ? "[EnterVehicleFixOffset] End补偿" : "[EnterVehicleFixOffset] Tick"; a = t.ChLook.Acc, Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, r + " 通道X(RootX)", ["EntityId", e.Entity.Id], ["AddRate", s.FmtNum(t.ChX.AddRate)], ["本帧增量", s.FmtNum(f)], ["累加位移", s.FmtNum(t.AppliedX)], ["累计施加", s.FmtNum(t.ChX.Acc)], ["误差", s.FmtNum(t.AppliedX - t.ChX.Acc)], ["轴偏差", s.FmtNum(t.DeltaPos.X)]), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, r + " 通道Y(RootY)", ["EntityId", e.Entity.Id], ["AddRate", s.FmtNum(t.ChY.AddRate)], ["本帧增量", s.FmtNum(o)], ["累加位移", s.FmtNum(t.AppliedY)], ["累计施加", s.FmtNum(t.ChY.Acc)], ["误差", s.FmtNum(t.AppliedY - t.ChY.Acc)], ["轴偏差", s.FmtNum(t.DeltaPos.Y)]), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, r + " 通道Z(RootZ)", ["EntityId", e.Entity.Id], ["AddRate", s.FmtNum(t.ChZ.AddRate)], ["本帧增量", s.FmtNum(h)], ["累加位移", s.FmtNum(t.AppliedZ)], ["累计施加", s.FmtNum(t.ChZ.Acc)], ["误差", s.FmtNum(t.AppliedZ - t.ChZ.Acc)], ["轴偏差", s.FmtNum(t.DeltaPos.Z)]), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, r + " 通道Look(RootLook)", ["EntityId", e.Entity.Id], ["AddRate", s.FmtNum(t.ChLook.AddRate)], ["本帧增量", s.FmtNum(n)], ["累计Yaw", s.FmtNum(a)], ["Yaw偏差", s.FmtNum(t.DeltaYaw)]), Log_1.Log.CheckInfo()) && Log_1.Log.Info("NPC", 58, r + " 结果", ["EntityId", e.Entity.Id], ["currentTime", s.FmtNum(i)], ["当前Pos", s.FmtVec(e.ActorLocationProxy)], ["当前Rot", s.FmtRot(e.ActorRotationProxy)]))
    }
    static FmtNum(e)
    {
        return e.toFixed(2)
    }
    static FmtVec(e)
    {
        return `(${e.X.toFixed(2)}, ${e.Y.toFixed(2)}, ${e.Z.toFixed(2)})`
    }
    static FmtRot(e)
    {
        return `(P:${e.Pitch.toFixed(2)}, Y:${e.Yaw.toFixed(2)}, R:${e.Roll.toFixed(2)})`
    }
    static Initialize()
    {
        TsAnimNotifyStateEnterVehicleFixOffset.IsInit || (TsAnimNotifyStateEnterVehicleFixOffset.CachedMap = new Map; TsAnimNotifyStateEnterVehicleFixOffset.IsInit = !0)
    }
}
TsAnimNotifyStateEnterVehicleFixOffset.EnableDebugLog = !1;
TsAnimNotifyStateEnterVehicleFixOffset.START_FRAME_EPSILON = .05;
TsAnimNotifyStateEnterVehicleFixOffset.IsInit = !1;
TsAnimNotifyStateEnterVehicleFixOffset.CachedMap = void 0;
TsAnimNotifyStateEnterVehicleFixOffset.TmpQuat1 = Quat_1.Quat.Create();
TsAnimNotifyStateEnterVehicleFixOffset.TmpQuat2 = Quat_1.Quat.Create();
TsAnimNotifyStateEnterVehicleFixOffset.TmpVector1 = Vector_1.Vector.Create();
TsAnimNotifyStateEnterVehicleFixOffset.TmpVector2 = Vector_1.Vector.Create();
TsAnimNotifyStateEnterVehicleFixOffset.TmpVector3 = Vector_1.Vector.Create();
TsAnimNotifyStateEnterVehicleFixOffset.TmpRotator1 = Rotator_1.Rotator.Create();
exports.default = TsAnimNotifyStateEnterVehicleFixOffset;
//# sourceMappingURL=TsAnimNotifyStateEnterVehicleFixOffset.js.map
