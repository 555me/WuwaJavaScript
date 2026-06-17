"use strict";
var SceneItemSunSpiritGearComponent_1, __decorate = this && this.__decorate || function (t, i, e, r) {
    var s, n = arguments.length,
        o = n < 3 ? i : null === r ? r = Object.getOwnPropertyDescriptor(i, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, e, r);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (o = (n < 3 ? s(o) : 3 < n ? s(i, e, o) : s(i, e)) ||
            o);
    return 3 < n && o && Object.defineProperty(i, e, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemSunSpiritGearComponent = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    GlobalData_1 = require("../../GlobalData"),
    SunSpiritCrowdPerform_1 = require("../../LevelGamePlay/SunSpirit/SunSpiritPerform/SunSpiritCrowdPerform"),
    SunSpiritOccupiedByGearState_1 = require(
        "../../LevelGamePlay/SunSpirit/SunSpiritState/SunSpiritOccupiedByGearState"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    MANUAL_TICK_INTERVAL = 25,
    SCALE_SPEED = .05;
let SceneItemSunSpiritGearComponent = SceneItemSunSpiritGearComponent_1 =
    class SceneItemSunSpiritGearComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.EIe = void 0, this.Hte = void 0, this.Lie = void 0, this.Mtg = void 0, this
                .Ssm = void 0, this.Msm = void 0, this.wzi = Vector_1.Vector.Create(Vector_1.Vector.OneVectorProxy),
                this.X1t = Vector_1.Vector.Create(Vector_1.Vector.OneVectorProxy), this.uCf = Transform_1.Transform
                .Create(), this.cCf = Vector_1.Vector.Create(), this.Esm = () => {
                    if (!this.EIe?.GetRemoveState() && this.Hte?.GetIsSceneInteractionLoadCompleted()) {
                        if (this.Msm)
                            for (var [t, i] of this.Msm) this.qvf(t, i);
                        this.dCf(!0)
                    }
                }, this.Ovf = () => {
                    this.Gvf("SceneItemSunSpiritGearComponent.OnSceneInteractionHide"), this.wzi.DeepCopy(Vector_1
                        .Vector.OneVectorProxy)
                }, this.yeg = void 0, this.Seg = t => {
                    this.EIe?.GetRemoveState() || this.Hte?.GetIsSceneInteractionLoadCompleted() && this.Meg(t)
                }, this.Fvf = void 0, this.Etg = t => {
                    this.Fvf?.IsValid() && this.Fvf.KuroTickActorOutside(t)
                }, this.Eeg = 0
        }
        OnInitData(t) {
            t = t.GetParam(SceneItemSunSpiritGearComponent_1)[0], t && (this.Ssm = t.PerformConfig), this.EIe = this
                .Entity.GetComponent(0), t = this.EIe?.ComponentDataMap.get("iom")
                ?.iom, t = t?.nom;
            if (t) {
                ControllerHolder_1.ControllerHolder.SunSpiritController.OnEntityInitSetSunSpirit(t);
                var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
                    e = this.EIe.GetPbDataId();
                for (const n of t) {
                    var r, s = ModelManager_1.ModelManager.SunSpiritModel.GetSunSpiritDataByPlayerIdAndConfigId(i, n
                        .r6n, n.A5n);
                    s && (r = s.GetSunSpiritState()) instanceof SunSpiritOccupiedByGearState_1
                        .SunSpiritOccupiedByGearState && r.GearConfigId === e && this.OnSunSpiritTakeUp(s, r
                            .GearSocketIndex)
                }
            }
            return !0
        }
        OnInit() {
            return this.Hte = this.Entity.GetComponent(218), this.Lie = this.Entity.GetComponent(221), this.Mtg =
                this.Entity.GetComponent(153), !0
        }
        OnActivate() {
            EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionShowCompleted, this.Esm) || EventSystem_1.EventSystem
                .AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionShowCompleted, this.Esm), EventSystem_1.EventSystem.HasWithTarget(this
                    .Entity, EventDefine_1.EEventName.OnSceneInteractionHideCompleted, this.Ovf) || EventSystem_1
                .EventSystem.AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionHideCompleted, this.Ovf), this.Hte?.GetIsSceneInteractionLoadCompleted() &&
                this.Esm()
        }
        OnEnd() {
            return EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), this.Gvf(
                "SceneItemSunSpiritGearComponent.OnEnd"), !0
        }
        OnClear() {
            return !0
        }
        Ieg() {
            this.Teg(), this.yeg = TimerSystem_1.GameplayTimerSystem.Forever(this.Seg, MANUAL_TICK_INTERVAL)
        }
        Teg() {
            this.yeg?.Valid() && this.yeg.Remove(), this.yeg = void 0
        }
        qvf(t, i) {
            var e, r, s;
            "ToGearRelativePos" !== this.GetSunSpiritPerformType() || this.EIe?.GetRemoveState() || this.Hte
                ?.GetIsSceneInteractionLoadCompleted() && ((s = ModelManager_1.ModelManager.SunSpiritModel
                    ?.GetSunSpiritDataById(t)) ? (e = this.Nvf()) ? (r = this.Vvf(i)) ? (s = s
                    .GetSunSpiritPerform()) instanceof SunSpiritCrowdPerform_1.SunSpiritCrowdPerform ? (s = s
                    .GetCrowdAiBoidId()) ? e.AddRoute(r, s) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "SunSpirit", 39, "日灵: 机关绑定日灵失败，拿不到日灵的BoidId", ["GearConfigId", this.EIe?.GetPbDataId()], [
                        "GearIndex", i
                    ], ["SunSpiritId", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39,
                    "日灵: 机关绑定日灵失败，日灵非GpuNpc集群表现", ["GearConfigId", this.EIe?.GetPbDataId()], ["GearIndex", i], [
                        "SunSpiritId", t
                    ]) : Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39,
                    "日灵: 机关绑定日灵失败，拿不到ProxyActor", ["GearConfigId", this.EIe?.GetPbDataId()], ["GearIndex", i], [
                        "SunSpiritId", t
                    ]) : Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: 机关绑定日灵失败，拿不到路由Actor", [
                    "GearConfigId", this.EIe?.GetPbDataId()
                ], ["GearIndex", i], ["SunSpiritId", t]) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "SunSpirit", 39, "日灵: 机关绑定日灵失败，拿不到日灵数据", ["GearConfigId", this.EIe?.GetPbDataId()], [
                        "GearIndex", i
                    ], ["SunSpiritId", t]))
        }
        Hvf(t, i) {
            var e, r;
            "ToGearRelativePos" !== this.GetSunSpiritPerformType() || this.EIe?.GetRemoveState() || this.Hte
                ?.GetIsSceneInteractionLoadCompleted() && ((e = this.Nvf(!1)) ? (r = this.Vvf(i)) ? e
                    .RemoveRouteByProxyActor(r) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39,
                            "日灵: 机关取消绑定日灵时，找不到绑定的ProxyActor，无法通过ProxyActor解绑", ["GearConfigId", this.EIe
                                ?.GetPbDataId()
                            ], ["GearIndex", i], ["SunSpiritId", t]), (r = (r = (ModelManager_1.ModelManager
                                    .SunSpiritModel?.GetSunSpiritDataById(t))
                                ?.GetSunSpiritPerform()) instanceof SunSpiritCrowdPerform_1.SunSpiritCrowdPerform ?
                            r.GetCrowdAiBoidId() : void 0) ? e.RemoveRouteByBoidId(r) : Log_1.Log.CheckWarn() &&
                        Log_1.Log.Warn("SunSpirit", 39, "日灵: 机关取消绑定日灵时，找不到绑定的BoidId，无法通过BoidId解绑", ["GearConfigId",
                            this.EIe?.GetPbDataId()
                        ], ["GearIndex", i], ["SunSpiritId", t])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "SunSpirit", 39, "日灵: 机关取消绑定日灵时，已经拿不到路由Actor，无需再处理解绑", ["GearConfigId", this.EIe
                            ?.GetPbDataId()
                        ], ["GearIndex", i], ["SunSpiritId", t]))
        }
        Nvf(t = !0) {
            return this.Fvf?.IsValid() || (this.Fvf = void 0, t && (t = ActorSystem_1.ActorSystem.Get(UE
                .KuroCrowdAiBoidInstanceSequenceProxyRouter.StaticClass(), MathUtils_1.MathUtils
                .DefaultTransformDouble), this.Fvf = t?.IsValid() ? t : void 0), this.Fvf && (this.Itg() &&
                this.Mtg ? (this.Fvf.SetKuroOnlyTickOutside(!0), this.Fvf.SetActorTickEnabled(!1), this.Mtg
                    .RegisterAfterElevatorTickHandler(this, this.Etg)) : (this.Fvf.SetKuroOnlyTickOutside(!
                    1), this.Fvf.SetActorTickEnabled(!0)))), this.Fvf
        }
        Gvf(t) {
            this.Fvf?.IsValid() && (this.Fvf.ClearRoute(), this.Fvf.SetActorTickEnabled(!1), this.Fvf
                    .SetKuroOnlyTickOutside(!1), ActorSystem_1.ActorSystem.Put(t, this.Fvf)), this.Fvf = void 0,
                this.Itg() && this.Mtg && this.Mtg.UnRegisterAfterElevatorTickHandlers(this)
        }
        Vvf(t) {
            if (this.Hte?.GetIsSceneInteractionLoadCompleted()) {
                t = this.Hte.GetReferenceActor("SunSpiritProxy" + t);
                if (t?.IsValid() && t instanceof UE.KuroCrowdAiBoidInstanceSequenceProxy) return t
            }
        }
        Itg() {
            var t = this.EIe?.GetPbEntityInitData();
            return !!t && !!(0, IComponent_1.getComponent)(t.ComponentsData, "LiftComponent")
        }
        GetSunSpiritPerformType() {
            return this.Ssm?.Type
        }
        GetSunSpiritSocketLocAndRot(t, i, e) {
            return !(!this.EIe || !this.Hte || ("ToGearRelativePos" === this.Ssm?.Type && (t = this.Vvf(t)) ? (i
                ?.FromUeVector(t.D_K2_GetActorLocation()), e?.FromUeQuat(t.K2_GetActorQuaternion())) : (
                i?.DeepCopy(this.Hte.ActorLocationProxy), e?.DeepCopy(this.Hte.ActorQuatProxy)), 0))
        }
        GetSunSpiritSocketTransform(t, i) {
            if (!this.EIe || !this.Hte) return !1;
            switch (this.Ssm?.Type) {
                case "ToGearRelativePos":
                    var e = this.Vvf(t);
                    return e ? i.FromUeTransform(e.D_GetTransform()) : (i.FromUeTransform(this.Hte.ActorTransform),
                        i.SetScale3D(Vector_1.Vector.OneVectorProxy)), !0;
                case "ScaleUp":
                    return i.FromUeTransform(this.Hte.ActorTransform), i.SetScale3D(Vector_1.Vector.OneVectorProxy),
                        !0;
                default:
                    return i.FromUeTransform(this.Hte.ActorTransform), !0
            }
        }
        GetNumOfSunSpiritOccupiedByMe() {
            return this.Msm?.size ?? 0
        }
        OnSunSpiritTakeUp(t, i) {
            this.Msm?.get(t.SunSpiritId) !== i && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39,
                "日灵: 机关捕获日灵", ["GearConfigId", this.EIe?.GetPbDataId()], ["GearIndex", i], [
                    "SunSpiritConfigId", t.ConfigId
                ], ["SunSpiritId", t.SunSpiritId]), this.Msm || (this.Msm = new Map), this.Msm.set(t
                .SunSpiritId, i), this.qvf(t.SunSpiritId, i), this.dCf(!1))
        }
        OnSunSpiritRelease(t, i) {
            this.Msm?.has(t.SunSpiritId) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 机关释放日灵",
                ["GearConfigId", this.EIe?.GetPbDataId()], ["GearIndex", i], ["SunSpiritConfigId", t
                    .ConfigId
                ], ["SunSpiritId", t.SunSpiritId]), this.Msm?.delete(t.SunSpiritId), this.Hvf(t.SunSpiritId,
                i), this.dCf(!1), this.Msm.size || this.Gvf(
                "SceneItemSunSpiritGearComponent.OnSunSpiritRelease 机关持有日灵数量为空"))
        }
        dCf(t) {
            this.EIe?.GetRemoveState() || this.Hte?.GetIsSceneInteractionLoadCompleted() && "ScaleUp" === this.Ssm
                ?.Type && this.mCf(t)
        }
        fCf(t) {
            var i, e;
            "ScaleUp" === this.Ssm?.Type && (i = this.GetNumOfSunSpiritOccupiedByMe(), (e = ModelManager_1
                    .ModelManager.CreatureModel.GetCompleteEntityData(this.EIe?.GetPbDataId())) && e
                .IsScaleEnabled && e.Transform ? t.Set(e.Transform.Scale?.X ?? 1, e.Transform.Scale?.Y ?? 1, e
                    .Transform.Scale?.Z ?? 1) : t.Set(1, 1, 1), e = i * this.Ssm.Scale, t.AdditionEqual(e))
        }
        mCf(t) {
            var i, e;
            "ScaleUp" === this.Ssm?.Type && this.Hte && (this.cCf.DeepCopy(this.wzi), this.fCf(this.wzi), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 机关缩放", ["GearConfigId", this.EIe
                    ?.GetPbDataId()
                ], ["OldScale", this.cCf], ["NewScale", this.wzi], ["bInit", t]), i = this.Eeg, e = this
                .GetNumOfSunSpiritOccupiedByMe(), this.Eeg = e, t ? this.Meg(0) : this.Ieg(), t && this.Ssm
                .ScaleUpPerformConfig?.IsInitHide && 0 === e ? this.Hte.SetSceneItemActorHide(!0) : this.Hte
                .SetSceneItemActorHide(!1), this.uCf.FromUeTransform(this.Hte.ActorTransform), this.uCf
                .SetScale3D(Vector_1.Vector.OneVectorProxy), i < e) && (0 === i ? this.Ssm.ScaleUpPerformConfig
                ?.AppearEffectDa && EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData
                    .World, this.uCf.ToUeTransform(), this.Ssm.ScaleUpPerformConfig.AppearEffectDa,
                    "[SceneItemSunSpiritGearComponent] PlayAppearEffect") : this.Ssm.ScaleUpPerformConfig
                ?.ScaleUpEffectDa && EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData
                    .World, this.uCf.ToUeTransform(), this.Ssm.ScaleUpPerformConfig.ScaleUpEffectDa,
                    "[SceneItemSunSpiritGearComponent] PlayScaleUpEffect"), this.Ssm.ScaleUpPerformConfig
                ?.ScaleUpPerformTag) && (this.Lie?.HasTag(this.Ssm.ScaleUpPerformConfig.ScaleUpPerformTag) &&
                this.Lie.RemoveTag(this.Ssm.ScaleUpPerformConfig.ScaleUpPerformTag), this.Lie?.AddTag(this.Ssm
                    .ScaleUpPerformConfig.ScaleUpPerformTag))
        }
        Meg(i) {
            if (!this.EIe?.GetRemoveState()) {
                var t = this.Hte?.GetInteractionMainActor();
                if (t?.IsValid()) {
                    if (i <= 0) this.X1t.DeepCopy(this.wzi), this.Teg();
                    else {
                        var e = this.wzi.X - this.X1t.X;
                        let t = 1;
                        if (MathUtils_1.MathUtils.IsNearlyZero(e)) return void this.Teg();
                        t = MathUtils_1.MathUtils.Clamp(Math.abs(SCALE_SPEED * i / e), 0, 1);
                        i = MathUtils_1.MathUtils.Lerp(this.X1t.X, this.wzi.X, t);
                        this.X1t.Set(i, i, i)
                    }
                    t.D_SetActorScale3D(this.X1t.ToUeVector())
                }
            }
        }
        GetDebugString() {
            let t = `占用日灵数量=${this.Msm?.size??0}
`;
            if (this.Msm && 0 < this.Msm.size)
                for (var [i, e] of this.Msm) {
                    var r = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritDataById(i);
                    t += `	ID=${i} 配置ID=${r?.ConfigId} 插槽ID=${e}
`
                }
            return t
        }
    };
SceneItemSunSpiritGearComponent = SceneItemSunSpiritGearComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(349)], SceneItemSunSpiritGearComponent), exports.SceneItemSunSpiritGearComponent =
    SceneItemSunSpiritGearComponent;
//# sourceMappingURL=SceneItemSunSpiritGearComponent.js.map
