"use strict";
var RangeComponent_1, __decorate = this && this.__decorate || function (t, e, i, s) {
    var h, o = arguments.length,
        n = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(h = t[a]) && (n = (o < 3 ? h(n) : 3 < o ? h(e, i, n) : h(e, i)) ||
            n);
    return 3 < o && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RangeComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    Queue_1 = require("../../../../../Core/Container/Queue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RoleTriggerController_1 = require("../../Role/RoleTriggerController"),
    RangeComponentConfigHelper_1 = require("../RangeComponentConfigHelper"),
    RangeComponentMessageManager_1 = require("../RangeComponentMessageManager"),
    FULL_COLLISION_PRESET = new UE.FName("TriggerComponent"),
    ROLETRIGGER_COLLISION_PRESET = new UE.FName("RangeComp_RoleTriggerOnly"),
    DEBUG_DETAIL_KEY = "RangeComponent",
    CYLINDER_COMMON_PARAM_ID = "BaseCylinderStaticMeshForRange",
    CONE_COMMON_PARAM_ID = "BaseConeStaticMeshForRange",
    ENABLE_PLAYER_ACCESS_RANGE_LOG = !0;
class EmitActorEventParams {
    constructor(t, e) {
        this.IsEnter = t, this.OtherActor = e, this.Type = EventDefine_1.EEventName.OnActorInOutRangeLocal
    }
}
class EmitEntityEventParams {
    constructor(t, e) {
        this.IsEnter = t, this.OtherEntityHandle = e, this.Type = EventDefine_1.EEventName.OnEntityInOutRangeLocal
    }
}
class EmitPlayerEventParams {
    constructor(t) {
        this.IsEnter = t, this.Type = EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal
    }
}
let RangeComponent = RangeComponent_1 = class RangeComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Kua = void 0, this.Xua = void 0, this.Dzl = void 0, this.EIe = void 0, this
            .Hte = void 0, this.Men = void 0, this.bjo = void 0, this.lzd = void 0, this._zd = void 0, this
            .Een = void 0, this.aln = void 0, this._P1 = new Array, this.yen = void 0, this.Ien = void 0, this
            .tOl = void 0, this.Den = !1, this.Ren = !1, this.Uen = 0, this.uP1 = void 0, this.Pen = void 0,
            this.F0a = void 0, this.xen = !1, this.wen = !1, this.joh = !1, this.bEd = !1, this.jKs = !1, this
            .Ben = void 0, this.ben = void 0, this.qen = void 0, this.Nen = void 0, this.Oen = void 0, this
            .ken = void 0, this.eoh = void 0, this.$Tl = void 0, this.Fen = !1, this.Ven = !1, this.Hen =
            void 0, this.jen = void 0, this.Wen = void 0, this.WKs = !1, this.KKs = !1, this.toh = !1, this
            .sxr = void 0, this.x7a = !1, this.P7a = void 0, this.w7a = void 0, this.jKl = !1, this.HKl =
            void 0, this.ioh = Vector_1.Vector.Create(), this.Woh = () => {
                this.QKs()
            }, this.QKs = () => {
                this.GetIsLocalSetupComplete() || this.Qoh() && (ModelManager_1.ModelManager.SundryModel
                        ?.GetModuleDebugLevel(DEBUG_DETAIL_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "SceneItem", 39, "[RangeComponent] 完成初始化(开始)", ["CreatureDataId", this.EIe
                                .GetCreatureDataId()
                            ], ["ConfigId", this.EIe.GetPbDataId()]), this.REd(), this.zen(!1), this
                        .GetIsNotServerRange() || this.$Ks(), this.joh = !0, ModelManager_1.ModelManager
                        .SundryModel?.GetModuleDebugLevel(DEBUG_DETAIL_KEY)) && Log_1.Log.CheckInfo() && Log_1
                    .Log.Info("SceneItem", 39, "[RangeComponent] 完成初始化(结束)", ["CreatureDataId", this.EIe
                        .GetCreatureDataId()
                    ], ["ConfigId", this.EIe.GetPbDataId()])
            }, this.Zen = t => {
                this.Entity.IsEnd || this.EIe?.GetRemoveState() || "Volume" === this.bjo?.Type && t
                ?.toString() === this.bjo.VolumeKey && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 39,
                            "[RangeComponent] KuroTriggerVolume已加载", ["VolumeKey", this.bjo?.VolumeKey], [
                                "CreatureDataId", this.EIe.GetCreatureDataId()
                            ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]), t =
                        this.Een?.GetKuroTriggerVolume(t), this.Ken(!!t && this.mtn(this.bjo, t)), this.Een
                        ?.OnTriggerVolumeAddToSubsystem.Remove(this.Zen), this.Een
                        ?.OnTriggerVolumeRemoveFromSubsystem.Remove(this.nrp), this.Een
                        ?.OnTriggerVolumeRemoveFromSubsystem.Add(this.nrp))
            }, this.nrp = t => {
                this.Entity.IsEnd || this.EIe?.GetRemoveState() || "Volume" === this.bjo?.Type && t
                ?.toString() === this.bjo?.VolumeKey && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 39,
                            "[RangeComponent] KuroTriggerVolume已移除", ["VolumeKey", this.bjo?.VolumeKey], [
                                "CreatureDataId", this.EIe.GetCreatureDataId()
                            ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]), this
                        .srp(), this.Een?.OnTriggerVolumeRemoveFromSubsystem.Remove(this.nrp), this.Een
                        ?.OnTriggerVolumeAddToSubsystem.Remove(this.Zen), this.Een
                        ?.OnTriggerVolumeAddToSubsystem.Add(this.Zen))
            }, this.Rhl = t => {
                var e;
                this.Entity.IsEnd || this.EIe?.GetRemoveState() || "ActorCollision" === this.bjo?.Type && (e =
                    this.bjo.ActorRef.PathName.split(".")[1] + "." + this.bjo.ActorRef.PathName.split(".")[
                        2], t?.toString() === e) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 31,
                        "[RangeComponent] Actor已加载", ["Key", e], ["CreatureDataId", this.EIe
                            .GetCreatureDataId()
                        ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]), e =
                    this.aln?.GetActor(t), this.Ken(!!e && this.Uhl(e)), this.aln?.OnAddToSubsystem.Remove(
                        this.Rhl), this.aln?.OnRemoveFromSubsystem.Remove(this.arp), this.aln
                    ?.OnRemoveFromSubsystem.Remove(this.arp), e?.IsValid()) && (this._zd = RangeComponent_1
                    .uzd(e, this.lzd, !0))
            }, this.arp = t => {
                var e;
                this.Entity.IsEnd || this.EIe?.GetRemoveState() || "ActorCollision" === this.bjo?.Type && (e =
                    this.bjo.ActorRef.PathName.split(".")[1] + "." + this.bjo.ActorRef.PathName.split(".")[
                        2], t?.toString() === e) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 31,
                        "[RangeComponent] Actor已移除", ["Key", e], ["CreatureDataId", this.EIe
                            .GetCreatureDataId()
                        ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]), this
                    .srp(), this.aln?.OnRemoveFromSubsystem.Remove(this.arp), this.aln?.OnAddToSubsystem
                    .Remove(this.Rhl), this.aln?.OnAddToSubsystem.Add(this.Rhl))
            }, this.LP1 = (t, e, i) => {
                t && (t.SetCollisionProfileName(this.HKl, i), e) && (t
                    .bKuroPassiveCollisionUpdateOverlapsWhenEnterOverlap = !0, t.KuroSetPassiveCollision(!0,
                        !1))
            }, this.otn = (t, e) => {
                this.Kua?.Start(), 2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(
                        DEBUG_DETAIL_KEY) ?? 0) && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 39,
                        "[RangeComponent] OnActorBeginOverlap", ["CreatureDataId", this.EIe
                    .GetCreatureDataId()], ["ConfigId", this.EIe.GetPbDataId()], ["OtherActorPathName", UE
                            .KismetSystemLibrary.GetPathName(e)
                        ], ["OtherActorDisplayName", UE.KismetSystemLibrary.GetDisplayName(e)]), this.ttn(e, !
                    0), this.Kua?.Stop()
            }, this.rtn = (t, e) => {
                this.Xua?.Start(), 2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(
                        DEBUG_DETAIL_KEY) ?? 0) && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 39,
                        "[RangeComponent] OnActorEndOverlap", ["CreatureDataId", this.EIe.GetCreatureDataId()],
                        ["ConfigId", this.EIe.GetPbDataId()], ["OtherActorPathName", UE.KismetSystemLibrary
                            .GetPathName(e)
                        ], ["OtherActorDisplayName", UE.KismetSystemLibrary.GetDisplayName(e)]), this.ttn(e, !
                    1), this.Xua?.Stop()
            }, this.hrp = !1, this.lrp = !1, this._rp = !1, this.B7a = () => {
                for (this.w7a && TimerSystem_1.TimerSystem.Has(this.w7a) && TimerSystem_1.TimerSystem.Remove(
                        this.w7a), this.w7a = void 0; this.P7a && !this.P7a.Empty;) {
                    var t = this.P7a.Pop();
                    switch (t.Type) {
                        case EventDefine_1.EEventName.OnActorInOutRangeLocal:
                            this.urp(t.IsEnter, t.OtherActor, !1);
                            break;
                        case EventDefine_1.EEventName.OnEntityInOutRangeLocal:
                            this.crp(t.IsEnter, t.OtherEntityHandle, !1);
                            break;
                        case EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal:
                            this.drp(t.IsEnter, !1)
                    }
                }
            }, this.Xen = (t, e) => {
                t?.Valid && this.Fen !== this.Ven && this.ntn(RoleTriggerController_1.RoleTriggerController
                    .GetMyRoleTrigger(), t, this.Fen)
            }, this.GUe = (t, e, i) => {
                var s;
                e?.Valid && (e = e.Entity?.GetComponent(0)
                    ?.GetCreatureDataId()) && this.Wen?.has(e) && (s = !!this.Wen.get(e), this
                    .ServerUpdateEntitiesInRangeOnline(s, e))
            }, this.zpe = (t, e) => {
                e?.Valid && (e.Id === this.Entity.Id ? (EventSystem_1.EventSystem.RemoveWithTargetUseKey(this,
                        e, EventDefine_1.EEventName.RemoveEntity, this.zpe), this.stn(!1), this.wEd()) :
                    this.Oen?.has(e.Id) && this.htn(e, !1, !1))
            }, this.ltn = t => {
                this.ttn(RoleTriggerController_1.RoleTriggerController.GetMyRoleTrigger(), t)
            }
    }
    GetRangeActor() {
        return this.Ien?.IsValid() ? this.Ien : void 0
    }
    GetShapeComps() {
        var t = [];
        for (const e of this._P1) e.IsValid() && t.push(e);
        return t
    }
    GetMeshComp() {
        return this.yen?.IsValid() ? this.yen : void 0
    }
    GetExpandedExitShapeComps() {
        var t = [];
        if (this.uP1)
            for (const e of this.uP1) e.IsValid() && t.push(e);
        return t
    }
    GetExpandedExitMeshComp() {
        return this.Pen?.IsValid() ? this.Pen : void 0
    }
    GetExpandedExitRangeValue() {
        return this.Uen
    }
    GetRangeType() {
        return this.bjo?.Type
    }
    GetShapeCompTransform() {
        return !(this._P1.length < 1) && this._P1[0]?.IsValid() ? this._P1[0].D_GetRelativeTransform() : void 0
    }
    GetEntitiesInRangeLocal() {
        return this.Oen
    }
    GetActorsInRangeLocal() {
        return this.ken
    }
    GetEntitiesInRangeOnline() {
        return this.Hen
    }
    GetPlayerInRangeOnline() {
        return this.jen
    }
    GetIsLocalSetupComplete() {
        return this.joh
    }
    GetIsSetupComplete() {
        return this.GetIsNotServerRange() ? this.joh : this.joh && this.jKs
    }
    GetIsNotServerRange() {
        return !this.WKs && !this.KKs
    }
    GetShapeConfig() {
        return this.bjo
    }
    OnInitData() {
        this.EIe = this.Entity.GetComponent(0), this.Hte = this.Entity.GetComponent(1), this.Men = this.Entity
            .GetComponent(177);
        var t = this.EIe?.GetPbEntityInitData();
        return !!t && (this.XKs(t) ? (this.YKs(t), this.b7a(t), this.ooh(t), this.WKl(t), ModelManager_1
            .ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_DETAIL_KEY) && Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("SceneItem", 39, "[RangeComponent] 初始化网络节省配置完成", ["CreatureDataId", this.EIe
                .GetCreatureDataId()
            ], ["ConfigId", this.EIe.GetPbDataId()], ["ReqEntityAccessRange", this.WKs], [
                "ReqPlayerAccessRange", this.KKs
            ]), this.Oen = new Map, this.Fen = !1, this.ken = new Set, this.eoh = new Set, this.$Tl =
            new Map, this.Hen = new Map, this.jen = new Set, this.ben = [], this.qen = [], this
        .Nen = [], this.wen = !1, this.xen = !1, this.Wen = new Map, this.EIe
            .PbInRangeEntityCreatureDataIds && this.ServerUpdateEntitiesInRangeOnline(!0, this.EIe
                .PbInRangeEntityCreatureDataIds), this.EIe.PbInRangePlayerIds && this
            .ServerUpdatePlayerInRangeOnline(!0, this.EIe.PbInRangePlayerIds), this.Kua = Stats_1.Stat
            .CreateNoFlameGraph("[RangeComp.BeginOverlap] CfgId:" + this.EIe?.GetPbDataId()), this.Xua =
            Stats_1.Stat.CreateNoFlameGraph("[RangeComp.EndOverlap] CfgId:" + this.EIe?.GetPbDataId()),
            this.Dzl = Stats_1.Stat.CreateNoFlameGraph("[RangeComp.SetupRangeActor] CfgId:" + this.EIe
                ?.GetPbDataId()), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 29,
            "[RangeComponent] 范围数据出错", ["CreatureDataId", this.EIe.GetCreatureDataId()], [
                "ConfigId", this.EIe.GetPbDataId()
            ], ["PlayerId", this.EIe.GetPlayerId()]), !1))
    }
    XKs(t) {
        var e = (0, IComponent_1.getComponent)(t.ComponentsData, "RangeComponent"),
            i = (0, IComponent_1.getComponent)(t.ComponentsData, "BeamCastComponent"),
            s = (0, IComponent_1.getComponent)(t.ComponentsData, "FanComponent"),
            h = (0, IComponent_1.getComponent)(t.ComponentsData, "MonitorComponent");
        if (e) this.bjo = e.Shape, this.lzd = e.SetRangeActorCollisionResponseToChannels;
        else if (i)
            if (i.BeamLayout) {
                var o = {
                        Type: "Combination",
                        CombinationShapes: []
                    },
                    n = i.BeamLayout.Distance,
                    a = {
                        X: i.Range.Radius,
                        Y: i.Range.Radius,
                        Z: .5 * i.Range.Height
                    };
                for (let t = 0; t < i.BeamLayout.Count; t++) {
                    var r = {
                        ...i.Range.Center
                    };
                    void 0 !== r.Y ? r.Y += t * n : r.Y = t * n, o.CombinationShapes.push({
                        Type: "Box",
                        Center: r,
                        Size: a
                    })
                }
                this.bjo = o
            } else {
                var l = {
                    Type: "Cylinder",
                    ...i.Range
                };
                this.bjo = l
            }
        else s ? (l = {
            Type: "Box",
            Center: Vector_1.Vector.ZeroVectorProxy,
            Size: Vector_1.Vector.OneVectorProxy
        }, this.bjo = l) : h && (s = {
            Type: "Cone",
            ...h.Range
        }, this.bjo = s);
        return !!this.bjo && (void 0 !== e?.ExtraRange ? this.Uen = e.ExtraRange : !(l = (0, IComponent_1
                .getComponent)(t.ComponentsData, "TriggerComponent")) || "Box" !== this.bjo.Type &&
            "Cylinder" !== this.bjo.Type && "Sphere" !== this.bjo.Type || (this.Uen = l.ExitConfig
                ?.ExtraRange ?? 0), !0)
    }
    YKs(e) {
        if ((0, IComponent_1.getComponent)(e.ComponentsData, "RangeComponent")) {
            let t = !1;
            for (var [i, s] of RangeComponentConfigHelper_1.RangeComponentConfigHelper.Instance.CompConfig)(0,
                IComponent_1.getComponent)(e.ComponentsData, i) && (t = !0, this.WKs ||= "boolean" ==
                typeof s.NeedReqEntityAccessRange ? s.NeedReqEntityAccessRange : s.NeedReqEntityAccessRange(
                    e), this.KKs ||= "boolean" == typeof s.NeedReqPlayerAccessRange ? s
                .NeedReqPlayerAccessRange : s.NeedReqPlayerAccessRange(e));
            t || (this.KKs = !0)
        } else this.WKs = !1, this.KKs = !1
    }
    b7a(t) {
        for (var [e, i] of RangeComponentConfigHelper_1.RangeComponentConfigHelper.Instance.CompConfig)(0,
            IComponent_1.getComponent)(t.ComponentsData, e) && (this.x7a ||= "boolean" == typeof i
            .NeedPendingEmitEvent ? i.NeedPendingEmitEvent : i.NeedPendingEmitEvent(t))
    }
    ooh(t) {
        (0, IComponent_1.getComponent)(t.ComponentsData, "RangeComponent") && (t = this.bjo?.Type) ?
        "HollowCylinder" !== t && "HollowSphere" !== t || (this.toh = !0): this.toh = !1
    }
    WKl(t) {
        let e = !1;
        for (var [i, s] of RangeComponentConfigHelper_1.RangeComponentConfigHelper.Instance.CompConfig)(0,
            IComponent_1.getComponent)(t.ComponentsData, i) && (this.jKl ||= "boolean" == typeof s
            .NeedDisablePassiveCollision ? s.NeedDisablePassiveCollision : s.NeedDisablePassiveCollision(t),
            e ||= "boolean" == typeof s.NeedUseFullCollisionPreset ? s.NeedUseFullCollisionPreset : s
            .NeedUseFullCollisionPreset(t));
        this.HKl = e ? FULL_COLLISION_PRESET : ROLETRIGGER_COLLISION_PRESET
    }
    OnStart() {
        return this.InitRangeActorAsync(), !0
    }
    OnActivate() {
        this.xen = !0, this.QKs()
    }
    OnTick() {
        if (this.toh) {
            for (const e of this.ken) {
                var t = this.noh(e);
                this.soh(e, t) && (t ? this.aoh(e, !1) : this.aoh(e, !0))
            }
            this.hoh()
        }
    }
    OnEnd() {
        return void 0 !== this.Ben && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Ben), this.Ben =
                void 0), "Volume" === this.bjo?.Type && this.Een?.IsValid() && (this.Een
                .OnTriggerVolumeAddToSubsystem.Remove(this.Zen), this.Een.OnTriggerVolumeRemoveFromSubsystem
                .Remove(this.nrp), this.Een = void 0), "ActorCollision" === this.bjo?.Type && this.aln
            ?.IsValid() && (this.aln.OnAddToSubsystem.Remove(this.Rhl), this.aln.OnRemoveFromSubsystem.Remove(
                this.arp), this.aln = void 0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .OnChangeRole, this.Xen) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnChangeRole, this.Xen), EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.GUe) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.AddEntity, this.GUe), EventSystem_1.EventSystem.Has(EventDefine_1
                .EEventName.RoleTriggerInit, this.Woh) && EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.RoleTriggerInit, this.Woh), this.w7a && TimerSystem_1.TimerSystem.Has(this.w7a) && (
                TimerSystem_1.TimerSystem.Remove(this.w7a), this.w7a = void 0), this.wEd(), this._P1.length = 0,
            this.uP1 && (this.uP1.length = 0), this.yen = void 0, this._zd && this.Ien?.IsValid() &&
            RangeComponent_1.uzd(this.Ien, this._zd, !1), this._zd && (this._zd.length = 0), this.lzd && (this
                .lzd.length = 0), this.Den && (this.Ien?.IsValid() && (this.Ien.SetActorEnableCollision(!1),
                ActorSystem_1.ActorSystem.Put("RangeComponent.OnEnd1", this.Ien)), this.F0a?.IsValid()) && (this
                .F0a.SetActorEnableCollision(!1), ActorSystem_1.ActorSystem.Put("RangeComponent.OnEnd2", this
                    .F0a)), this.Ien = void 0, this.F0a = void 0, this.tOl = void 0, this.Den = !1, this.Wen
            ?.clear(), !0
    }
    Ken(t) {
        this.wen || this.Entity.IsEnd || this.EIe?.GetRemoveState() || (t && (this.Ien?.IsValid() || this.Ren) ?
            ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id)
            ?.Valid ? (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.GUe) ||
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.GUe),
                RoleTriggerController_1.RoleTriggerController.IsInitTrigger || EventSystem_1.EventSystem
                .Has(EventDefine_1.EEventName.RoleTriggerInit, this.Woh) || EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.RoleTriggerInit, this.Woh), this.ht_(), this.wen = !0, this
                .GetIsLocalSetupComplete() ? (this.REd(), this.zen(!0)) : (this.roh("RangeComp初始化关闭Tick"),
                    this.QKs())) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 39,
                "[RangeComponent] 查询自身实体Handle失败", ["CreatureDataId", this.EIe.GetCreatureDataId()], [
                    "ConfigId", this.EIe.GetPbDataId()
                ], ["PlayerId", this.EIe.GetPlayerId()]) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "SceneGameplay", 29, "[RangeComponent] RangeActor初始化失败", ["CreatureDataId", this.EIe
                    .GetCreatureDataId()
                ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]))
    }
    srp() {
        !this.wen || this.Entity.IsEnd || this.EIe?.GetRemoveState() || (this.wen = !1, this
            .GetIsLocalSetupComplete() && (this.wEd(), this.stn(!0)))
    }
    ht_(t = !0, e) {
        var i = this.bjo;
        "Volume" !== i.Type && "ActorRefVolume" !== i.Type && "ActorCollision" !== i.Type && (this.Dzl?.Start(),
            t && this.Qen(e), this.Bzl(e), this.lt_(), this.Dzl?.Stop())
    }
    Qoh() {
        return !(!this.xen || !this.wen || this.Entity.IsEnd || this.EIe?.GetRemoveState() || !
            RoleTriggerController_1.RoleTriggerController.IsInitTrigger)
    }
    static uzd(t, e, i) {
        var s = [];
        if (e && 0 !== e.length) {
            var h = t.GetComponentByClass(UE.PrimitiveComponent.StaticClass());
            if (h)
                for (const a of e) {
                    var o = a.CollisionChannelType,
                        n = a.CollisionResponseType;
                    h.GetCollisionResponseToChannel(o) !== a.CollisionResponseType && (h
                        .SetCollisionResponseToChannel(o, n), i) && s.push({
                        CollisionChannelType: a.CollisionChannelType,
                        CollisionResponseType: a.CollisionResponseType
                    })
                }
        }
        return s
    }
    InitRangeActorAsync() {
        this.Ren = !1;
        const e = this.bjo;
        switch (e.Type) {
            case "Box":
            case "Sphere":
            case "HollowSphere":
                this.Ken(this.cP1(e));
                break;
            case "Combination":
                this.Ken(this.dP1(e));
                break;
            case "Cylinder":
            case "HollowCylinder":
            case "Cone": {
                const i = "Cone" === e.Type ? CommonParamById_1.configCommonParamById.GetStringConfig(
                    CONE_COMMON_PARAM_ID) : CommonParamById_1.configCommonParamById.GetStringConfig(
                    CYLINDER_COMMON_PARAM_ID);
                if (this.Ben && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Ben), !i) {
                    this.Ken(!1);
                    break
                }
                this.Ben = ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.Object, t => {
                    this.Ben = void 0, t instanceof UE.StaticMesh ? this.Ken(this.Jua(e, t)) : (Log_1
                        .Log.CheckError() && Log_1.Log.Error("Entity", 39,
                            "[RangeComponent] 基础静态网格体配置错误", ["MeshPath", i]), this.Ken(!1))
                });
                break
            }
            case "Volume":
                (this.Een = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World,
                        UE.KuroTriggerVolumeManager.StaticClass()), this.Een.OnTriggerVolumeAddToSubsystem
                    .Remove(this.Zen), this.Een.OnTriggerVolumeRemoveFromSubsystem.Remove(this.nrp), this.Een
                    ?.GetKuroTriggerVolume(new UE.FName(e.VolumeKey))) ? this.Zen(FNameUtil_1.FNameUtil
                    .GetDynamicFName(e.VolumeKey)): (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 39,
                        "[RangeComponent] KuroTriggerVolume未找到，等待加载", ["VolumeKey", e?.VolumeKey], [
                            "CreatureDataId", this.EIe.GetCreatureDataId()
                        ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]), this
                    .Een.OnTriggerVolumeAddToSubsystem.Add(this.Zen));
                break;
            case "ActorRefVolume":
                this.Ren = !0, this.Ken(!0);
                break;
            case "ActorCollision":
                this.aln = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World,
                        UE.KuroActorSubsystem.StaticClass()), this.aln.OnAddToSubsystem.Remove(this.Rhl), this
                    .aln.OnRemoveFromSubsystem.Remove(this.arp);
                var t = e.ActorRef.PathName.split(".")[1] + "." + e.ActorRef.PathName.split(".")[2];
                this.aln.GetActor(new UE.FName(t))
                    ?.IsValid() ? this.Rhl(FNameUtil_1.FNameUtil.GetDynamicFName(t)) : (Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Entity", 31, "[RangeComponent] Actor未找到，等待加载", ["Key", t],
                            ["CreatureDataId", this.EIe.GetCreatureDataId()], ["ConfigId", this.EIe
                            .GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]), this.aln.OnAddToSubsystem
                        .Add(this.Rhl));
                break;
            default:
                this.Ken(!1)
        }
    }
    cP1(t) {
        this.Ien = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils
            .DefaultTransformDouble), this.Den = !0;
        var e = this.fP1(t);
        if (!e) return !1;
        if (this._P1.push(e), this.Uen) {
            this.F0a = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils
                .DefaultTransformDouble);
            e = this.gP1(t);
            if (!e) return !1;
            this.uP1 = [e]
        }
        return !0
    }
    dP1(t) {
        this.Ien = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils
            .DefaultTransformDouble), this.Ien?.AddComponentByClass(UE.SceneComponent.StaticClass(), !1,
            MathUtils_1.MathUtils.DefaultTransform, !1), this.Den = !0, this._P1 = [];
        for (const s of t.CombinationShapes) {
            var e = this.fP1(s);
            if (!e) return !1;
            e.bEditableWhenInherited = !0, this._P1.push(e)
        }
        if (this.Uen) {
            this.F0a = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils
                .DefaultTransformDouble), this.F0a?.AddComponentByClass(UE.SceneComponent.StaticClass(), !1,
                MathUtils_1.MathUtils.DefaultTransform, !1), this.uP1 = [];
            for (const h of t.CombinationShapes) {
                var i = this.gP1(h);
                if (!i) return !1;
                this.uP1.push(i)
            }
        }
        return !this.Uen || this._P1.length === t.CombinationShapes.length
    }
    fP1(t) {
        t = this.mP1(t, this.Ien);
        if (t?.IsValid()) return t;
        Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 39, "[RangeComponent] ShapeComp创建失败", [
            "CreatureDataId", this.EIe.GetCreatureDataId()
        ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()])
    }
    gP1(t) {
        t = this.mP1(t, this.F0a);
        if (t?.IsValid()) return t.SetCollisionEnabled(0), t;
        Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 39,
            "[RangeComponent] BoxShape(ExpandedExit)创建失败", ["CreatureDataId", this.EIe.GetCreatureDataId()],
            ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()])
    }
    mP1(t, e) {
        t = ("Box" === t.Type ? UE.BoxComponent : UE.SphereComponent)
            .StaticClass(), e = e?.AddComponentByClass(t, !1, MathUtils_1.MathUtils.DefaultTransform, !1);
        if (e?.IsValid()) return e.SetCollisionEnabled(0), e
    }
    Jua(t, e) {
        if (this.Ien = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils
                .DefaultTransformDouble), this.Den = !0, this.yen = this.Ien?.AddComponentByClass(UE
                .StaticMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1, new UE
                .FName("MeshComp")), !this.yen?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error(
            "SceneGameplay", 39, "[RangeComponent] MeshComp创建失败", ["CreatureDataId", this.EIe
                .GetCreatureDataId()
            ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]), !1;
        if (this.yen.SetCollisionEnabled(0), this.yen.SetStaticMesh(e), this.yen.SetHiddenInGame(!0), this.yen
            .SetVisibility(!1), this.Uen) {
            if (this.F0a = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils
                    .DefaultTransformDouble), this.Pen = this.F0a?.AddComponentByClass(UE.StaticMeshComponent
                    .StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1, new UE.FName(
                        "ExpandedExitMeshComp")), !this.Pen?.IsValid()) return Log_1.Log.CheckError() && Log_1
                .Log.Error("SceneGameplay", 39, "[RangeComponent] MeshComp(ExpandedExit)创建失败", [
                    "CreatureDataId", this.EIe.GetCreatureDataId()
                ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]), !1;
            this.Pen.SetCollisionEnabled(0), this.Pen.SetStaticMesh(e), this.Pen.SetHiddenInGame(!0), this.Pen
                .SetVisibility(!1)
        }
        return !0
    }
    mtn(t, e) {
        var i, s;
        return this.Ien = e, this.Den = !1, e?.IsValid() ? (GlobalData_1.GlobalData.IsPlayInEditor && (i = (0,
                puerts_1.$ref)(void 0), s = (0, puerts_1.$ref)(void 0), e.D_GetActorBounds(!1, i, s),
            27e9 < (e = (0, puerts_1.$unref)(s))
            .X * e.Y * e.Z) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 29,
            "[RangeComponent] TriggerVolume配置过大，请联系相关人员", ["ConfigId", this.EIe.GetPbDataId()]), !0) : (
            Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 29,
                "[RangeComponent] KuroTriggerVolume非Valid", ["VolumeKey", t?.VolumeKey], ["CreatureDataId",
                    this.EIe.GetCreatureDataId()
                ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]), !1)
    }
    Uhl(t) {
        return this.Ien = t, this.Den = !1, !!t?.IsValid() || (Log_1.Log.CheckError() && Log_1.Log.Error(
            "SceneGameplay", 29, "[RangeComponent] CollisionActor非Valid", ["CreatureDataId", this.EIe
                .GetCreatureDataId()
            ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]), !1)
    }
    Qen(t) {
        this.Ren || this.Den && this.Izl(t)
    }
    Izl(e) {
        if (this.Ien && this.Den && !this.Ren) {
            var i = this.bjo;
            if ("Volume" !== i.Type && "ActorRefVolume" !== i.Type && "ActorCollision" !== i.Type) {
                this.tOl?.IsValid() || (this.tOl = this.Entity.GetComponent(1)
                    ?.Owner);
                let t = void 0;
                e ? (s = this.tOl?.GetComponentByClass(UE.MeshComponent.StaticClass()))
                    ?.IsValid() && (t = s.D_GetSocketTransform(e)) : t = this.tOl?.D_GetTransform() ?? this.EIe
                    .D_GetTransform();
                var s, h = Transform_1.Transform.Create(t),
                    o = Transform_1.Transform.Create(),
                    n = this.Uen && this.F0a?.IsValid() ? Transform_1.Transform.Create() : void 0;
                switch (i.Type) {
                    case "Combination":
                        this.IP1(i, h, o, n);
                        break;
                    case "Cylinder":
                    case "HollowCylinder":
                    case "Cone":
                        this.DO1(i, h, o, n);
                        break;
                    default:
                        this.bP1(i, h, o, n)
                }
            }
        }
    }
    IP1(e, i, s, h) {
        this.Ien.D_K2_SetActorTransform(i.ToUeTransform(), !1, void 0, !0), this.F0a?.D_K2_SetActorTransform(i
            .ToUeTransform(), !1, void 0, !0);
        for (let t = 0; t < e.CombinationShapes.length; t++) {
            var o = e.CombinationShapes[t],
                n = this._P1[t],
                a = this.uP1?.[t];
            this.TP1(o, i, s, h), this.EP1(o, n, a), n?.D_K2_SetWorldTransform(s.ToUeTransform(), !1, void 0, !
                0), h && a && a?.IsValid() && a.D_K2_SetWorldTransform(h.ToUeTransform(), !1, void 0, !0)
        }
    }
    bP1(t, e, i, s) {
        this._P1.length < 1 || this.uP1 && this.uP1.length < 1 || (this.TP1(t, e, i, s), this.EP1(t, this._P1[
            0], this.uP1?.[0]), this.UO1(i, s))
    }
    DO1(t, e, i, s) {
        this.yen && this.yen.IsValid() && (this.TP1(t, e, i, s), this.BO1(t, i, s), this.UO1(i, s))
    }
    TP1(t, e, i, s) {
        this.yP1(t, e, i, s), this.SP1(t, e, i, s)
    }
    yP1(t, e, i, s) {
        "Volume" !== t.Type && "ActorRefVolume" !== t.Type && "ActorCollision" !== t.Type && "Combination" !== t
            .Type && (MathUtils_1.MathUtils.CommonTempVector.Set(t.Center.X ?? 0, t.Center.Y ?? 0, t.Center.Z ??
                0), e.TransformPosition(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils
                .CommonTempVector), i.SetLocation(MathUtils_1.MathUtils.CommonTempVector), s?.SetLocation(
                MathUtils_1.MathUtils.CommonTempVector))
    }
    SP1(t, e, i, s) {
        MathUtils_1.MathUtils.CommonTempRotator.Set(0, 0, 0), "Box" === t.Type && t.Rotator && MathUtils_1
            .MathUtils.CommonTempRotator.Set(t.Rotator.Y ?? 0, t.Rotator.Z ?? 0, t.Rotator.X ?? 0), e
            .TransformRotation(MathUtils_1.MathUtils.CommonTempRotator, MathUtils_1.MathUtils.CommonTempQuat), i
            .SetRotation(MathUtils_1.MathUtils.CommonTempQuat), s?.SetRotation(MathUtils_1.MathUtils
                .CommonTempQuat)
    }
    EP1(t, e, i) {
        switch (t.Type) {
            case "Box":
                this.CP1(t, e, i || void 0);
                break;
            case "HollowSphere":
            case "Sphere":
                this.pP1(t, e, i || void 0)
        }
    }
    BO1(t, e, i) {
        switch (t.Type) {
            case "Cylinder":
            case "HollowCylinder":
            case "Cone":
                this.vP1(t, e, i)
        }
    }
    CP1(t, e, i) {
        t = new UE.VectorDouble(t.Size.X ?? 0, t.Size.Y ?? 0, t.Size.Z ?? 0);
        e?.D_SetBoxExtent(t, !1), this.Uen && i?.D_SetBoxExtent(t.op_Addition(this.Uen), !1)
    }
    pP1(t, e, i) {
        e?.SetSphereRadius(t.Radius, !1), this.Uen && i?.SetSphereRadius(t.Radius + this.Uen, !1)
    }
    vP1(t, e, i) {
        var s, h;
        this.yen?.StaticMesh && (h = this.yen.StaticMesh.GetBounds()
                .BoxExtent, s = t.Radius / h.X, h = t.Height / (2 * h.Z), MathUtils_1.MathUtils.CommonTempVector
                .Set(s, s, h), e.SetScale3D(MathUtils_1.MathUtils.CommonTempVector), this.Uen) && this.Pen
            ?.StaticMesh && (s = this.Pen.StaticMesh.GetBounds()
                .BoxExtent, h = (t.Radius + this.Uen) / s.X, e = (t.Height + this.Uen) / (2 * s.Z), MathUtils_1
                .MathUtils.CommonTempVector.Set(h, h, e), i?.SetScale3D(MathUtils_1.MathUtils.CommonTempVector))
    }
    UO1(t, e) {
        this.Ien.D_K2_SetActorTransform(t.ToUeTransform(), !1, void 0, !0), e && this.F0a
            .D_K2_SetActorTransform(e.ToUeTransform(), !1, void 0, !0)
    }
    Bzl(t) {
        var e;
        this.Ien && this.Den && !this.Ren && "Volume" !== (e = this.bjo)
            .Type && "ActorRefVolume" !== e.Type && "ActorCollision" !== e.Type && (e = this.tOl)
            ?.IsValid() && (this.Ien?.RootComponent?.SetAbsolute(!1, !1, !0), this.Ien?.K2_AttachToActor(e, t,
                1, 1, 1, !1), this.F0a?.RootComponent?.SetAbsolute(!1, !1, !0), this.F0a?.K2_AttachToActor(
                e, t, 1, 1, 1, !1))
    }
    Wku(t) {
        return !!t?.op_Equality(ROLETRIGGER_COLLISION_PRESET)
    }
    lt_() {
        var t = this.bjo;
        "Volume" !== t.Type && "ActorRefVolume" !== t.Type && "ActorCollision" !== t.Type && (this.jKl ? this
            .Qku(this.LP1, !1, !0) : (t = !this.Wku(this.HKl), this.Qku(this.LP1, !0, t), t ||
                RoleTriggerController_1.RoleTriggerController.UpdateOverlaps("InitRangeCollision")))
    }
    Qku(t, ...e) {
        if (this._P1?.length)
            for (const i of this._P1) t(i, ...e);
        else this.yen && t(this.yen, ...e);
        if (this.uP1?.length)
            for (const s of this.uP1) t(s, ...e);
        else this.Pen && t(this.Pen, ...e)
    }
    REd() {
        this.Yen(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeRole, this.Xen) ||
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.Xen);
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id);
        t && !EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity, this.zpe) &&
            EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, t, EventDefine_1.EEventName.RemoveEntity,
                this.zpe), this.bEd = !0
    }
    wEd() {
        this.atn(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeRole, this.Xen) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.Xen);
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id);
        t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity, this.zpe) &&
            EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, t, EventDefine_1.EEventName.RemoveEntity,
                this.zpe), this.roh("DisableInOutRange"), this.bEd = !1
    }
    Yen() {
        switch (this.bjo.Type) {
            case "ActorCollision":
            case "Volume":
            case "Box":
            case "Sphere":
            case "HollowSphere":
            case "Cylinder":
            case "HollowCylinder":
            case "Cone":
            case "Combination":
                this.Ien?.IsValid() ? this.Uen ? this.F0a?.IsValid() ? (this.Ien.OnActorBeginOverlap.Add(this
                        .otn), this.F0a.OnActorEndOverlap.Add(this.rtn)) : Log_1.Log.CheckError() && Log_1.Log
                    .Error("SceneGameplay", 39, "[RangeComponent] ExpandedExitRangeActor Not Valid", [
                        "CreatureDataId", this.EIe.GetCreatureDataId()
                    ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]) : (this.Ien
                        .OnActorBeginOverlap.Add(this.otn), this.Ien.OnActorEndOverlap.Add(this.rtn)) : Log_1
                    .Log.CheckError() && Log_1.Log.Error("SceneGameplay", 39,
                        "[RangeComponent] RangeActor Not Valid", ["CreatureDataId", this.EIe
                        .GetCreatureDataId()], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe
                            .GetPlayerId()
                        ]);
                break;
            case "ActorRefVolume":
                this.Men ? this.Men.AddOnPlayerOverlapCallback(this.ltn, !1) : Log_1.Log.CheckError() && Log_1
                    .Log.Error("SceneGameplay", 39, "[RangeComponent] RefComponent Not Valid", [
                        "CreatureDataId", this.EIe.GetCreatureDataId()
                    ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()]);
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 39, "[RangeComponent] 不支持的配置类型", [
                    "CreatureDataId", this.EIe.GetCreatureDataId()
                ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()])
        }
    }
    atn() {
        var t = this.bjo;
        this.Ien?.IsValid() && (this.Ien.OnActorBeginOverlap.Remove(this.otn), this.Ien.OnActorEndOverlap
                .Remove(this.rtn)), this.F0a?.IsValid() && this.F0a.OnActorEndOverlap.Remove(this.rtn),
            "ActorRefVolume" === t.Type && this.Men && this.Men.RemoveOnPlayerOverlapCallback(this.ltn)
    }
    PP1(t, e, i, s = !0) {
        var h;
        this.toh && (h = this.noh(t), this.soh(t, h), e || (this.eoh?.delete(t), i?.Valid && this.$Tl?.delete(i
            .Id)), h = !(h && e), this.xP1(t, e, i, s && h, h), this.hoh())
    }
    xP1(t, e, i, s, h = !0) {
        t === RoleTriggerController_1.RoleTriggerController.GetMyRoleTrigger() && (this.Fen = e), this.ptn(t, e,
            h), i?.Valid && (this.htn(i, e, s, h), this.ntn(t, i, e, s, h))
    }
    DP1(t) {
        var e;
        return t.Id === this.Entity.Id || (e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), !!(((t =
                    t.Entity.GetComponent(0))
                ?.IsRole() && t.GetPlayerId() !== e) ?? (t?.IsVision() && t.GetSummonerPlayerId() !==
            e)))
    }
    ttn(t, e, i = !0) {
        if (t?.IsValid()) {
            (ENABLE_PLAYER_ACCESS_RANGE_LOG || ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(
                DEBUG_DETAIL_KEY)) && t === RoleTriggerController_1.RoleTriggerController
                .GetMyRoleTriggerOrUndefined() && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 39,
                    "[RangeComponent] MyRoleTrigger触发UpdateAndCallbackOverlap", ["CreatureDataId", this.EIe
                        ?.GetCreatureDataId()
                    ], ["ConfigId", this.EIe?.GetPbDataId()], ["isEnter", e], ["bReqServer", i], [
                        "BaseCharacterEntityId", Global_1.Global.BaseCharacter?.EntityId
                    ], ["OldMyRoleTriggerInRange", this.Fen], ["OldMyPlayerInRange", this.Ven]);
            var s = this.ftn(t);
            if (s?.Valid) {
                if (this.DP1(s)) return;
                var h = s.Entity?.GetComponent(218);
                if (h && !h.IsReadyForOverlap && (t === h?.Owner || t === h.GetMainCollisionActor())) return
            }
            switch (this.bjo?.Type) {
                case "HollowSphere":
                case "HollowCylinder":
                    this.PP1(t, e, s, i);
                    break;
                default:
                    this.xP1(t, e, s, i)
            }
        }
    }
    aoh(t, e) {
        var i;
        t?.IsValid() && (i = this.ftn(t), this.Kku(e, t), this.urp(e, t), i?.Valid) && (e ? this.$Tl?.has(i
            .Id) && this.$Tl?.delete(i.Id) : this.$Tl?.set(i.Id, i), this.Xku(e, i), this.crp(e, i), this
            .ReqEntityAccessRange(e, [i]), this.ReqMyPlayerAccessRange(e, i), this.ntn(t, i, e, !1))
    }
    zen(e) {
        if (this.bEd)
            if (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_DETAIL_KEY) && Log_1.Log
                .CheckInfo() && Log_1.Log.Info("SceneGameplay", 39, "[RangeComponent] 强制检查当前重叠情况并触发进入范围事件", [
                    "CreatureDataId", this.EIe?.GetCreatureDataId()
                ], ["ConfigId", this.EIe?.GetPbDataId()], ["bReqServer", e]), this.Ren) this.Men
                ?.IsPlayerOverlappedRefVolume() && this.ttn(RoleTriggerController_1.RoleTriggerController
                    .GetMyRoleTrigger(), !0, e);
            else if (this.Ien?.IsValid()) {
            var t = (0, puerts_1.$ref)(void 0),
                i = (this.Ien.GetOverlappingActors(t), (0, puerts_1.$unref)(t)),
                s = i?.Num() ?? 0;
            if (0 < s)
                for (let t = 0; t < s; t++) {
                    var h = i.Get(t);
                    this.ttn(h, !0, e)
                }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 39,
            "[RangeComponent] ForceCheckOverlapAndCallbackEnter失败 Actor not valid", ["CreatureDataId", this
                .EIe.GetCreatureDataId()
            ], ["ConfigId", this.EIe.GetPbDataId()], ["PlayerId", this.EIe.GetPlayerId()])
    }
    stn(t) {
        var e;
        this.Ven && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global.BaseCharacter
            ?.GetEntityIdNoBlueprint() ?? 0)) && this.ntn(RoleTriggerController_1.RoleTriggerController
            .GetMyRoleTrigger(), e, !1, t);
        const i = [],
            s = (this.Oen?.forEach(t => {
                i.push(t)
            }), this.htn(i, !1, t), []);
        this.ken?.forEach(t => {
            s.push(t)
        }), s.forEach(t => {
            this.ptn(t, !1)
        }), this.Ven = !1, this.Oen.clear(), this.ken.clear()
    }
    $Ks() {
        var t = [],
            e = this.Ven;
        if (this.WKs)
            for (var [, i] of this.Oen) {
                i = (i.Entity?.GetComponent(0))
                    ?.GetCreatureDataId();
                i && t.push(i)
            }
        const g = this.EIe?.GetCreatureDataId(),
            C = this.EIe?.GetPbDataId(),
            v = this.EIe?.GetPlayerId();
        this.ReqInitRange(t, e, t => {
            if (t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) {
                var e = MathUtils_1.MathUtils.LongToNumber(t.zWn),
                    i = ModelManager_1.ModelManager.CreatureModel.GetEntity(e);
                if (g === e && i?.Valid && i.Entity?.Valid && !this.EIe?.GetRemoveState() && this.Entity
                    ?.Id === i.Id) {
                    this.jKs = !0;
                    var s = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity;
                    if (s?.Valid)
                        for (const r of Object.keys(t.dL_._L_)) {
                            var h = t.dL_._L_[r];
                            RangeComponentMessageManager_1.RangeComponentMessageManager.Instance
                                .EmitMessage(i.Entity, t.dL_.i6n, Number(r), s, h)
                        }
                    for (const l of t.cL_) {
                        var o = MathUtils_1.MathUtils.LongToNumber(l.g6n),
                            n = ModelManager_1.ModelManager.CreatureModel.GetEntity(o);
                        if (n?.Valid && n.Entity?.Valid)
                            for (const _ of Object.keys(l._L_)) {
                                var a = l._L_[_];
                                RangeComponentMessageManager_1.RangeComponentMessageManager.Instance
                                    .EmitMessage(i.Entity, l.i6n, Number(_), n.Entity, a)
                            }
                    }
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 39,
                    "[RangeComponent] ReqInitRange服务器返回时，范围实体已销毁", ["CreatureDataId", g], [
                        "PbDataId", C
                    ], ["PlayerId", v])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
                "[RangeComponent] ReqInitRange出错", ["CreatureDataId", g], ["PbDataId", C], [
                    "PlayerId", v
                ], ["ErrorCode", t?.Q4n])
        })
    }
    ftn(t) {
        if (t?.IsValid()) return t === RoleTriggerController_1.RoleTriggerController.GetMyRoleTrigger() ?
            Global_1.Global.BaseCharacter?.IsValid() ? ModelManager_1.ModelManager.CreatureModel
            ?.GetEntityById(Global_1.Global.BaseCharacter.EntityId) : void 0 : ModelManager_1.ModelManager
            .CreatureModel?.GetEntityByChildActor(t)
    }
    htn(e, i, s = !0, h = !0) {
        if (e) {
            let t = e;
            if (Array.isArray(t)) {
                if (!t.length) return
            } else t = [t];
            var o = [];
            for (const n of t) {
                let t = !1;
                i ? n.Entity?.GetComponent(0)
                    ?.GetRemoveState() || this.Oen.has(n.Id) || (this.Oen.set(n.Id, n), EventSystem_1
                        .EventSystem.AddWithTargetUseHoldKey(this, n, EventDefine_1.EEventName.RemoveEntity,
                            this.zpe), t = !0) : this.Oen.has(n.Id) && (this.Oen.delete(n.Id), EventSystem_1
                        .EventSystem.RemoveWithTargetUseKey(this, n, EventDefine_1.EEventName.RemoveEntity, this
                            .zpe), t = !0), t && h && (this.Xku(i, n), this.crp(i, n)), t && s && o.push(n)
            }
            s && 0 < o.length && this.ReqEntityAccessRange(i, o)
        }
    }
    ntn(t, e, i, s = !0, h = !0) {
        if (t === RoleTriggerController_1.RoleTriggerController.GetMyRoleTrigger() && e.Id === Global_1.Global
            .BaseCharacter?.EntityId) {
            let t = !1;
            if (i ? this.Ven || (this.Ven = !0, t = !0) : this.Ven && (this.Ven = !1, t = !0), t && h) {
                for (let t = this.ben.length - 1; 0 <= t; t--) {
                    var o = this.ben[t];
                    try {
                        o?.(i)
                    } catch {
                        Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
                            "[RangeComp] 范围组件回调异常，请检查之前的报错")
                    }
                }
                this.drp(i)
            }
            t && s && this.ReqMyPlayerAccessRange(i, e)
        }
    }
    ptn(t, e, i = !0) {
        if (e) {
            if (this.ken.has(t)) return;
            this.ken.add(t)
        } else {
            if (!this.ken.has(t)) return;
            this.ken.delete(t)
        }
        i && (this.Kku(e, t), this.urp(e, t))
    }
    Xku(e, i) {
        for (let t = this.qen.length - 1; 0 <= t; t--) {
            var s = this.qen[t];
            try {
                s?.(e, i)
            } catch {
                Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "[RangeComp] 范围组件回调异常，请检查之前的报错", [
                    "PbDataId", this.EIe?.GetPbDataId()
                ], ["IsEnter", e])
            }
        }
    }
    Kku(e, i) {
        for (let t = this.Nen.length - 1; 0 <= t; t--) {
            var s = this.Nen[t];
            try {
                s?.(e, i)
            } catch {
                Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "[RangeComp] 范围组件回调异常，请检查之前的报错", [
                    "PbDataId", this.EIe?.GetPbDataId()
                ], ["IsEnter", e])
            }
        }
    }
    drp(t, e = !0) {
        2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_DETAIL_KEY) ?? 0) && Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                "[RangeComponent] EmitOverlapEvent: OnMyPlayerInOutRangeLocal", ["CreatureDataId", this.EIe
                    .GetCreatureDataId()
                ], ["ConfigId", this.EIe.GetPbDataId()], ["EmitMyPlayerOverlapEventLock", this.hrp], [
                    "IsEnablePendingEmit", this.x7a
                ], ["CheckPendingEmit", e], ["IsEnter", t]), this.hrp || e && this.x7a ? (this.P7a || (this
                    .P7a = new Queue_1.Queue), this.P7a.Push(new EmitPlayerEventParams(t)), this.w7a &&
                TimerSystem_1.TimerSystem.Has(this.w7a) || (this.w7a = TimerSystem_1.TimerSystem.Next(this.B7a))
                ) : (this.hrp = !0, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1
                .EEventName.OnMyPlayerInOutRangeLocal, t), this.hrp = !1)
    }
    urp(t, e, i = !0) {
        2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_DETAIL_KEY) ?? 0) && Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                "[RangeComponent] EmitOverlapEvent: OnActorInOutRangeLocal", ["CreatureDataId", this.EIe
                    .GetCreatureDataId()
                ], ["ConfigId", this.EIe.GetPbDataId()], ["EmitActorOverlapEventLock", this.lrp], [
                    "IsEnablePendingEmit", this.x7a
                ], ["CheckPendingEmit", i], ["IsEnter", t], ["OtherActorPathName", UE.KismetSystemLibrary
                    .GetPathName(e)
                ], ["OtherActorDisplayName", UE.KismetSystemLibrary.GetDisplayName(e)]), this.lrp || i && this
            .x7a ? (this.P7a || (this.P7a = new Queue_1.Queue), this.P7a.Push(new EmitActorEventParams(t, e)),
                this.w7a && TimerSystem_1.TimerSystem.Has(this.w7a) || (this.w7a = TimerSystem_1.TimerSystem
                    .Next(this.B7a))) : (this.lrp = !0, EventSystem_1.EventSystem.EmitWithTarget(this.Entity,
                EventDefine_1.EEventName.OnActorInOutRangeLocal, t, e), this.lrp = !1)
    }
    crp(t, e, i = !0) {
        2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_DETAIL_KEY) ?? 0) && Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                "[RangeComponent] EmitOverlapEvent: OnEntityInOutRangeLocal", ["CreatureDataId", this.EIe
                    .GetCreatureDataId()
                ], ["ConfigId", this.EIe.GetPbDataId()], ["EmitEntityOverlapEventLock", this._rp], [
                    "IsEnablePendingEmit", this.x7a
                ], ["CheckPendingEmit", i], ["IsEnter", t], ["OtherEntityId", e.Id], ["OtherEntityConfigId", e
                    .PbDataId
                ], ["OtherEntityServerId", e.CreatureDataId]), this._rp || i && this.x7a ? (this.P7a || (this
                    .P7a = new Queue_1.Queue), this.P7a.Push(new EmitEntityEventParams(t, e)), this.w7a &&
                TimerSystem_1.TimerSystem.Has(this.w7a) || (this.w7a = TimerSystem_1.TimerSystem.Next(this.B7a))
                ) : (this._rp = !0, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1
                .EEventName.OnEntityInOutRangeLocal, t, e), this._rp = !1)
    }
    AddOnPlayerOverlapCallback(t) {
        this.ben?.push(t)
    }
    RemoveOnPlayerOverlapCallback(t) {
        void 0 === this.ben || (t = this.ben.indexOf(t)) < 0 || this.ben.splice(t, 1)
    }
    AddOnEntityOverlapCallback(t) {
        this.qen?.push(t)
    }
    RemoveOnEntityOverlapCallback(t) {
        void 0 === this.qen || (t = this.qen.indexOf(t)) < 0 || this.qen.splice(t, 1)
    }
    AddOnActorOverlapCallback(t) {
        this.Nen?.push(t)
    }
    RemoveOnActorOverlapCallback(t) {
        void 0 === this.Nen || (t = this.Nen.indexOf(t)) < 0 || this.Nen.splice(t, 1)
    }
    ServerUpdateEntitiesInRangeOnline(i, t) {
        let e = void 0;
        if (Array.isArray(t)) {
            if (!t.length) return;
            e = t
        } else e = [t];
        e.forEach(t => {
            this.Wen?.has(t) && this.Wen.delete(t);
            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t);
            e ? (i ? this.Hen?.set(e.Id, e) : this.Hen?.delete(e.Id), this.GetIsLocalSetupComplete() &&
                EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnEntityInOutRangeOnline, i, e)) : this.Wen.set(t, i)
        })
    }
    ServerUpdatePlayerInRangeOnline(e, t) {
        let i = void 0;
        if (Array.isArray(t)) {
            if (!t.length) return;
            i = t
        } else i = [t];
        i.forEach(t => {
            e ? this.jen?.add(t) : this.jen?.delete(t), this.GetIsLocalSetupComplete() && EventSystem_1
                .EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnPlayerInOutRangeOnline, e, t)
        })
    }
    ReqMyPlayerAccessRange(t, e) {
        if (this.KKs) {
            var i = e.Entity?.GetComponent(0),
                s = i?.GetCreatureDataId();
            if (s) {
                (e.Entity?.GetComponent(3))
                ?.ResetLocationCachedTime();
                var h = e.Entity?.GetComponent(75);
                if (h?.GetEnableMovementSync() && h.CollectSampleAndSend(!0), ENABLE_PLAYER_ACCESS_RANGE_LOG ||
                    ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_DETAIL_KEY)) {
                    var h = e.Entity?.GetComponent(1),
                        e = ControllerHolder_1.ControllerHolder.RoleTriggerController
                        .GetMyRoleTriggerOrUndefined(),
                        o = ControllerHolder_1.ControllerHolder.RoleTriggerController
                        .GetMyRoleCapsuleComponent(),
                        n = [];
                    if (0 < this._P1.length)
                        for (const a of this._P1) a.IsValid() ? n.push(a.D_K2_GetComponentToWorld()
                            .ToString()) : n.push("Invalid");
                    else this.yen?.IsValid() ? n.push(this.yen.D_K2_GetComponentToWorld()
                        .ToString()) : n.push("Invalid");
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 39,
                        "[RangeComp] 本机玩家进出:(发起PlayerAccessRange)", ["PbDataId", this.EIe?.GetPbDataId()], [
                            "CreatureDataId", this.EIe?.GetCreatureDataId()
                        ], ["IsEnter", t], ["RangeCompTransformList", n], ["OtherPbDataId", i
                        ?.GetPbDataId()], ["OtherCreatureId", s], ["OtherLocation", h?.ActorLocationProxy],
                        ["RoleTriggerTransform", e?.D_GetTransform()], ["RoleTriggerCapsuleHalfHeight", o
                            ?.CapsuleHalfHeight
                        ], ["RoleTriggerCapsuleRadius", o?.CapsuleRadius], [
                            "RoleTriggerCapsuleCollisionEnabled", o?.GetCollisionEnabled()
                        ], ["RoleTriggerCapsuleCollisionProfileName", o?.GetCollisionProfileName()
                            .toString()
                        ])
                }
                i = Protocol_1.Aki.Protocol.Ugs.create();
                i.zWn = this.EIe.GetCreatureDataId(), i.i6n = t ? Protocol_1.Aki.Protocol.i6n.Proto_RangeEnter :
                    Protocol_1.Aki.Protocol.i6n.Proto_RangeLeave, Net_1.Net.Call(28654, i, t => {
                        if (t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) {
                            var e = MathUtils_1.MathUtils.LongToNumber(t.zWn),
                                i = ModelManager_1.ModelManager.CreatureModel.GetEntity(e),
                                s = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity;
                            if (i?.Valid && i.Entity?.Valid && s?.Valid)
                                for (const o of Object.keys(t.uL_._L_)) {
                                    var h = t.uL_._L_[o];
                                    RangeComponentMessageManager_1.RangeComponentMessageManager.Instance
                                        .EmitMessage(i.Entity, t.uL_.i6n, Number(o), s, h)
                                }
                        }
                    })
            }
        }
    }
    ReqEntityAccessRange(t, e) {
        if (this.WKs && e?.length) {
            var i = [];
            for (const n of e) {
                var s, h = n.Entity?.GetComponent(0),
                    o = h?.GetCreatureDataId();
                o && (i.push(o), ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(
                    DEBUG_DETAIL_KEY) && (s = n.Entity?.GetComponent(1), Log_1.Log.CheckInfo()) && Log_1.Log
                    .Info("SceneItem", 39, "[RangeComp] 实体进出:(加入EntityAccessRange队列)", ["PbDataId", this.EIe
                        ?.GetPbDataId()
                    ], ["CreatureDataId", this.EIe?.GetCreatureDataId()], ["IsEnter", t], [
                        "OtherPbDataId", h?.GetPbDataId()
                    ], ["OtherCreatureId", o], ["OtherPos", s?.ActorLocationProxy]), (n.Entity
                        ?.GetComponent(1))
                    ?.ResetLocationCachedTime(), (h = n.Entity?.GetComponent(74))
                    ?.GetEnableMovementSync()) && h.CollectSampleAndSend(!0)
            }
            e = Protocol_1.Aki.Protocol.Ags.create();
            e.zWn = this.EIe.GetCreatureDataId(), e.HKs = i, e.i6n = t ? Protocol_1.Aki.Protocol.i6n
                .Proto_RangeEnter : Protocol_1.Aki.Protocol.i6n.Proto_RangeLeave, Net_1.Net.Call(28309, e,
                t => {
                    if (t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) {
                        var e = MathUtils_1.MathUtils.LongToNumber(t.zWn),
                            i = ModelManager_1.ModelManager.CreatureModel.GetEntity(e);
                        if (i?.Valid && i.Entity?.Valid)
                            for (const n of t.cL_) {
                                var s = MathUtils_1.MathUtils.LongToNumber(n.g6n),
                                    h = ModelManager_1.ModelManager.CreatureModel.GetEntity(s);
                                if (h?.Valid && h.Entity?.Valid)
                                    for (const a of Object.keys(n._L_)) {
                                        var o = n._L_[a];
                                        RangeComponentMessageManager_1.RangeComponentMessageManager.Instance
                                            .EmitMessage(i.Entity, n.i6n, Number(a), h.Entity, o)
                                    }
                            }
                    }
                })
        }
    }
    ReqInitRange(t, e, i = () => {}) {
        var s = Protocol_1.Aki.Protocol.v$s.create();
        s.zWn = this.EIe.GetCreatureDataId(), s.JKs = t, s.zKs = e, Net_1.Net.Call(29596, s, i)
    }
    IsOverlappingPlayer() {
        return this.Ven
    }
    IsEntityInRange(t, e = !1) {
        let i = void 0;
        return i = e ? (this.Oen?.has(t) && !this.$Tl?.has(t)) ?? !1 : this.Oen?.has(t) ?? !1
    }
    UpdateBoxRange(t, e) {
        !this.Ien || this._P1.length < 1 || !this._P1[0] || (1 < this._P1.length ? Log_1.Log.CheckError() &&
            Log_1.Log.Error("SceneItem", 79, "[RangeComponent] 风扇实体不支持组合范围", ["ConfigId", this.EIe
                .GetPbDataId()
            ]) : "Box" === this.bjo.Type && (this.Ien.D_K2_SetActorRelativeLocation(t, !1, void 0, !0), this
                ._P1[0]?.D_SetBoxExtent(e, !0), GlobalData_1.GlobalData.IsPlayInEditor && 216e9 < e.X * e
                .Y * e.Z && Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 29,
                    "[RangeComponent] Trigger Box配置过大，请联系相关人员", ["ConfigId", this.EIe.GetPbDataId()]), this
                .Uen) && (this.F0a?.D_K2_SetActorRelativeLocation(t, !1, void 0, !0), this.uP1) && 0 < this
            .uP1.length && this.uP1[0]?.D_SetBoxExtent(e.op_Addition(this.Uen), !0))
    }
    UpdateCombinationBoxRange(t, e, i) {
        var s;
        "Combination" !== this.bjo.Type || t >= this._P1.length || ((s = this._P1[t]) && s instanceof UE
            .BoxComponent && (s.D_K2_SetRelativeLocation(e, !1, void 0, !0), s?.D_SetBoxExtent(i, !0)), this
            .Uen && (s = this.uP1?.[t]) && s instanceof UE.BoxComponent && (s.D_K2_SetRelativeLocation(e, !
                1, void 0, !0), s?.D_SetBoxExtent(i.op_Addition(this.Uen), !0)))
    }
    UpdateCylinderShape(t, e = void 0) {
        var i, s, h;
        this.Ien && this.yen && "Cylinder" === this.bjo?.Type && ((i = Transform_1.Transform.Create(this.tOl
                ?.D_GetTransform() ?? this.EIe.D_GetTransform()))
            .SetScale3D(Vector_1.Vector.OneVectorProxy), s = Transform_1.Transform.Create(this.Ien
                ?.D_GetTransform()), h = this.F0a ? Transform_1.Transform.Create(this.F0a
        ?.D_GetTransform()) : void 0, this.TP1(t, i, s, h), this.BO1(t, s, h), e && s.SetRotation(e
                .Quaternion()), this.UO1(s, h))
    }
    SetRangeActorParent(t, e = !0, i) {
        if (this.tOl = t?.IsValid() ? t : this.Entity.GetComponent(1)
            ?.Owner, this.Ien?.IsValid() && this.Den && !this.Ren && this.wen) {
            if (this.Ien?.K2_DetachFromActor(1, 1, 1), this.F0a?.K2_DetachFromActor(1, 1, 1), 0 < this._P1
                .length)
                for (const s of this._P1) s.bKuroPassiveCollision && s?.KuroSetPassiveCollision(!1, !1);
            else this.yen?.bKuroPassiveCollision && this.yen?.KuroSetPassiveCollision(!1, !1);
            if (this.uP1 && 0 < this.uP1.length)
                for (const h of this.uP1) h.bKuroPassiveCollision && h?.KuroSetPassiveCollision(!1, !1);
            else this.Pen?.bKuroPassiveCollision && this.Pen?.KuroSetPassiveCollision(!1, !1);
            this.ht_(e, i)
        }
    }
    roh(t) {
        void 0 === this.sxr && (this.sxr = this.Disable(t))
    }
    loh(t) {
        void 0 !== this.sxr && (this.Enable(this.sxr, t), this.sxr = void 0)
    }
    hoh() {
        void 0 !== this.sxr ? this.ken && 0 < this.ken.size && this.loh("Range范围内有实体或Actor") : this.ken && 0 !==
            this.ken.size || this.roh("Range范围内没有实体或Actor")
    }
    noh(t) {
        var e = this.bjo?.Type;
        if (!e) return !1;
        let i = !1;
        this.ioh.FromUeVector(t.D_K2_GetActorLocation());
        var s = this.Hte.ActorLocationProxy;
        switch (e) {
            case "HollowSphere":
                var h = Vector_1.Vector.DistSquared(this.ioh, s);
                i = h < this.bjo.InnerRadius * this.bjo.InnerRadius;
                break;
            case "HollowCylinder":
                h = Vector_1.Vector.DistSquared2D(this.ioh, s);
                i = h < this.bjo.InnerRadius * this.bjo.InnerRadius;
                break;
            default:
                return !1
        }
        return i
    }
    soh(t, e) {
        return e && !this.eoh?.has(t) ? (this.eoh?.add(t), !0) : !(e || !this.eoh?.has(t) || (this.eoh?.delete(
            t), 0))
    }
};
RangeComponent = RangeComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(93)], RangeComponent),
    exports.RangeComponent = RangeComponent;
//# sourceMappingURL=RangeComponent.js.map
