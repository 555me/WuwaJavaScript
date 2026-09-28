"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventClientSetPlayerPos = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EffectSystem_1 = require("../../Effect/EffectSystem");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
TeleportTransitionHelper_1 = require("../../Module/Teleport/TeleportTransitionHelper");
GravityUtils_1 = require("../../Utils/GravityUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
LevelGeneralNetworks_1 = require("../LevelGeneralNetworks");
class LevelEventClientSetPlayerPos extends LevelGeneralBase_1.LevelEventBase
{
    constructor()
    {
        super(...arguments);
        this.OPt = void 0;
        this.hpl = !1;
        this.tdM = void 0;
        this._pl = r =>
        {
            if (this.OPt)
                if (Global_1.Global.BaseCharacter?.IsValid())
                {
                    let e = void 0;
                    t = void 0;
                    var o = Vector_1.Vector.Create();
                    i = Quat_1.Quat.Create();
                    l = Vector_1.Vector.Create();
                    a = this.OPt.TelePortConfig;
                    if (a.Type === IAction_1.EClientTeleportType.RelativeEntityPos)
                    {
                        if (!this.T1M(a, o, i, l)) return void this.cpl(!1)
                    }
                    else
                    {
                        if (a.Type !== IAction_1.EClientTeleportType.ToStreamingTargetPoint) return void this.cpl(!1);
                        var n = this.w1M(r);
                        if (void 0 === n || !this.R1M(a, n, o, i, l)) return void this.cpl(!1);
                        e = a.StreamingSuccessEffect.SceneEffectDaPath;
                        t = a.StreamingTimeoutEffect
                    }
                    var n = Global_1.Global.BaseCharacter.CharacterActorComponent?.Entity.GetComponent(75);
                    n && (n.CollectSampleAndSend(!0); a = n.GetEnableMovementSync(); this.hpl = a) && n.SetEnableMovementSync(!1);
                    this.upl(o, i.Rotator(), r) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 51, "开始客户端传送", ["开始位置", Global_1.Global.BaseCharacter.CharacterActorComponent?.ActorLocationProxy], ["目标位置", o], ["开始旋转", Global_1.Global.BaseCharacter.CharacterActorComponent?.ActorRotationProxy], ["目标旋转", i.Rotator()], ["原因", "ClientSetPlayerPos"]), ControllerHolder_1.ControllerHolder.TeleportController.QueryCanTeleportNoLoading(o.ToUeVector()) ? (ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer(
                    {
                        ClientReason: "LevelEventClientSetPlayerPos",
                        TargetPosition: o.ToUeVector(),
                        TargetRotation: i.Rotator(),
                        TargetGravityDirect: l,
                        TeleportMode: 1,
                        KeepCameraRelativeRotation: !0
                    }).finally(this.cpl), e && (a = Transform_1.Transform.Create(i, o, Vector_1.Vector.OneVectorProxy), EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, a.ToUeTransform(), e, "[LevelEventClientSetPlayerPos.TeleportEnd]"))) : (n = t ? TeleportTransitionHelper_1.TeleportTransitionHelper.ParseTeleportTransitionOptionToPb(t) : void 0, ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer(
                    {
                        ClientReason: "LevelEventClientSetPlayerPos",
                        TargetPosition: o.ToUeVector(),
                        TargetRotation: i.Rotator(),
                        TargetGravityDirect: l,
                        TeleportMode: 0,
                        ServerReason: Protocol_1.Aki.Protocol.v4s.Xvs,
                        Option: n,
                        NeedRequestToServer: !1
                    }).finally(this.cpl))) : this.cpl(!1)
                }
            else this.cpl(!1);
            else this.cpl(!1)
        };
        this.cpl = (e = !0) =>
        {
            Global_1.Global.BaseCharacter?.IsValid() && this.hpl && ((Global_1.Global.BaseCharacter.CharacterActorComponent?.Entity.GetComponent(75))?.SetEnableMovementSync(!0); this.hpl = !1);
            this.FinishExecute(e)
        };
        this.idM = e =>
        {
            e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 51, "客户端传送请求失败")
        }
    }
    ExecuteNew(e, t)
    {
        this.OPt = e;
        this.OPt && this.rdM(t) && Global_1.Global.BaseCharacter?.IsValid() ? ModelManager_1.ModelManager.TeleportModel.IsTeleport ? (e = this.w1M(t), Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 80, "当前正处于传送过程中，无法进行客户端先行传送", ["EntityId", e], ["ActionId";
this.ActionIndex]); this.FinishExecute(!1)) : this._pl(t) : this.FinishExecute(!1)
    }
    T1M(e, t, r, o)
    {
        var i, l, a, n;
        s = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e.SourcePosEntityId);
        e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e.TargetPosEntityId);
        return !(!s || !e || (n = Global_1.Global.BaseCharacter.CharacterActorComponent, (a = Rotator_1.Rotator.Create()).Set(s.Transform?.Rot?.Y ?? 0, s.Transform?.Rot?.Z ?? 0, s.Transform?.Rot?.X ?? 0), (i = Vector_1.Vector.Create()).FromConfigVector(s.Transform?.Pos ?? Vector_1.Vector.ZeroVector), (s = Rotator_1.Rotator.Create()).Set(e.Transform?.Rot?.Y ?? 0, e.Transform?.Rot?.Z ?? 0, e.Transform?.Rot?.X ?? 0), (l = Vector_1.Vector.Create()).FromConfigVector(e.Transform?.Pos ?? Vector_1.Vector.ZeroVector), o.DeepCopy(GravityUtils_1.GravityUtils.GetGravityDirectByEntityData(e)), a.Quaternion().Inverse(MathUtils_1.MathUtils.CommonTempQuat); e = Quat_1.Quat.Create(), MathUtils_1.MathUtils.CommonTempQuat.Multiply(n.ActorQuatProxy, e); a = Vector_1.Vector.Create(), n.ActorLocationProxy.Subtraction(i, a), MathUtils_1.MathUtils.CommonTempQuat.RotateVector(a, a), s.Quaternion().Multiply(e, r), s.Quaternion().RotateVector(a, t), t.AdditionEqual(l); n = o.Multiply(-1, Vector_1.Vector.Create()); r.GetForwardVector(MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.LookRotationUpFirst(MathUtils_1.MathUtils.CommonTempVector, n, r), 0))
    }
    R1M(e, t, r, o, i)
    {
        var l, a;
        t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t)?.Entity?.GetComponent(392);
        return !!t && !(!(l = (a = t.GetConnectedTarget())?.Entity?.GetComponent(1)) || !(l = l.Owner)?.IsValid() || !(a = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(a.PbDataId)) || (i.DeepCopy(GravityUtils_1.GravityUtils.GetGravityDirectByEntityData(a)), r.FromUeVector(l.D_K2_GetActorLocation()), o.FromUeQuat(l.K2_GetActorQuaternion()), e.LocationOffset && ((i = Vector_1.Vector.Create()).FromConfigVector(e.LocationOffset), o.RotateVector(i, i), r.AdditionEqual(i)), e.RotationOffset && ((a = Rotator_1.Rotator.Create()).Set(e.RotationOffset.Y ?? 0, e.RotationOffset.Z ?? 0, e.RotationOffset.X ?? 0), o.Multiply(a.Quaternion(), o)); this.tdM = t.GetActiveConditionIndex(), 0))
    }
    upl(e, t, r)
    {
        return r instanceof LevelGeneralContextDefine_1.TriggerContext ? this.L1M(e, t, r) : r instanceof LevelGeneralContextDefine_1.EntityContext && r.SubType === Protocol_1.Aki.Protocol.TOs.Proto_LongPressInteract && this.odM(e, t, r)
    }
    L1M(e, t, r)
    {
        var o, i;
        return !!r.TriggerEntityId && !!(i = EntitySystem_1.EntitySystem.Get(r.TriggerEntityId)) && (o = (i = i.GetComponent(0)).GetPbDataId(); i = i.GetCreatureDataId(), LevelGeneralNetworks_1.LevelGeneralNetworks.RequestClientTeleportByClientTrigger(i, o, e, t; this.ActionIndex; 1 === r.TriggerType; this.tdM; this.idM), !0)
    }
    odM(e, t, r)
    {
        var o, i;
        return void 0 !== r.EntityId && !!(i = EntitySystem_1.EntitySystem.Get(r.EntityId)) && !(void 0 === (r = r.GetSubParam(0)) || r < 0 || (o = (i = i.GetComponent(0)).GetPbDataId(); i = i.GetCreatureDataId(), LevelGeneralNetworks_1.LevelGeneralNetworks.RequestClientTeleportByLongPressInteract(i, o, e, t; this.ActionIndex, r; this.tdM; this.idM), 0))
    }
    rdM(e)
    {
        return e instanceof LevelGeneralContextDefine_1.TriggerContext || e instanceof LevelGeneralContextDefine_1.EntityContext && e.SubType === Protocol_1.Aki.Protocol.TOs.Proto_LongPressInteract
    }
    w1M(e)
    {
        return e instanceof LevelGeneralContextDefine_1.TriggerContext ? e.TriggerEntityId : e instanceof LevelGeneralContextDefine_1.EntityContext ? e.EntityId : void 0
    }
}
exports.LevelEventClientSetPlayerPos = LevelEventClientSetPlayerPos;
//# sourceMappingURL=LevelEventClientSetPlayerPos.js.map
