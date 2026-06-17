"use strict";
var SceneItemDollGrabMachineComponent_1, __decorate = this && this.__decorate || function (t, i, e, s) {
    var o, h = arguments.length,
        r = h < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (r = (h < 3 ? o(r) : 3 < h ? o(i, e, r) : o(i, e)) ||
            r);
    return 3 < h && r && Object.defineProperty(i, e, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemDollGrabMachineComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    DollGrabDefine_1 = require("../../LevelGamePlay/DollGrabMachine/DollGrabDefine"),
    DgmClawStateController_1 = require(
        "../../LevelGamePlay/DollGrabMachine/DollGrabMachineClawState/DgmClawStateController"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager");
let SceneItemDollGrabMachineComponent = SceneItemDollGrabMachineComponent_1 =
    class SceneItemDollGrabMachineComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.EIe = void 0, this.Hte = void 0, this.Lie = void 0, this.Lo = void 0, this
                .khp = void 0, this.LM0 = void 0, this.EM0 = void 0, this.Ghp = void 0, this.Ohp = void 0, this
                .L10 = [], this.w10 = [], this.b10 = [], this.oj0 = void 0, this.vG0 = void 0, this.QZ0 = [], this
                .pLp = void 0, this.jhp = new DollGrabDefine_1.DollGrabMachineClawDirection, this.P10 = !1, this
                .$hp = new Map, this.Whp = [], this.Lgp = [], this.jU0 = 0, this.$U0 = [], this.mQo = !1, this.Bln =
                void 0, this.fll = 0, this.i80 = new UE.VectorDouble, this.XZ0 = 0, this.YZ0 = 0, this.yG0 = void 0,
                this.SG0 = void 0, this.MG0 = 0, this.EG0 = 0, this.IG0 = 0, this.WU0 = !1, this.qs0 = new Map, this
                .Gs0 = [], this.Os0 = new Map, this.Fs0 = [], this.Ns0 = !1, this.Vs0 = [], this.Hs0 = 0, this.js0 =
                void 0, this.$s0 = 0, this.Ws0 = 0, this.Ks0 = void 0, this.Rnn = () => {
                    var t = this.Hte.GetReferenceActor(DollGrabDefine_1.DROP_TRIGGER_REF_KEY),
                        t = (t ? (t = (this.Ghp = t)
                                .D_K2_GetActorLocation(), this.i80.Set(t.X, t.Y, t.Z)) : Log_1.Log.CheckError() &&
                            Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有投入口Actor"), this
                            .Hte.GetReferenceActor(DollGrabDefine_1.DOLL_ITEM_POOL_REF_KEY)),
                        t = (t ? this.Ohp = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                            "[DollGrabMachineComp] 娃娃机实体没有娃娃物品池Actor"), this.Hte.GetReferenceActor(
                            DollGrabDefine_1.CONVEYOR_BELT_REF_KEY));
                    if (t) {
                        var i = (0, puerts_1.$ref)(void 0),
                            e = (t.GetAttachedActors(i), (0, puerts_1.$unref)(i)),
                            s = e.Num();
                        for (let t = 0; t < s; t++) {
                            var o = e.Get(t);
                            o.IsA(UE.BP_DollGrabMahcineConveyorBelt_C.StaticClass()) && (this.b10.push(o = o), o
                                .ConveyorSpeed = ModelManager_1.ModelManager.DollGrabModel
                                .DollGrabMachineGlobalConfig?.履带移动速度 ?? 0, o.ConveyorAdsorbDistance =
                                ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.履带吸附距离 ??
                                0, o.ConveyorAdsorbSpeed = ModelManager_1.ModelManager.DollGrabModel
                                .DollGrabMachineGlobalConfig?.履带吸附速度 ?? 0, o.SetConveyorTriggerZScale(
                                    ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig
                                    ?.履带TriggerZ轴缩放值 ?? 0))
                        }
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                        "[DollGrabMachineComp] 娃娃机实体没有履带Actor");
                    t = this.Hte.GetReferenceActor(DollGrabDefine_1.CONVEYOR_BELT_MESH_BP_REF_KEY), t ? (this.oj0 =
                            t, this.oj0.RunningSpeed = 0) : Log_1.Log.CheckError() && Log_1.Log.Error(
                            "DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有履带MeshBp"), i = this.Hte
                        .GetReferenceActor(DollGrabDefine_1.DISSOLVE_ACTOR_REF_KEY), i ? this.vG0 = i : Log_1.Log
                        .CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                            "[DollGrabMachineComp] 娃娃机实体没有溶解Actor"), t = this.Hte.GetReferenceActor(DollGrabDefine_1
                            .BOUNDARY_TRIGGER_GROUP_REF_KEY);
                    if (t) {
                        var i = (0, puerts_1.$ref)(void 0),
                            h = (t.GetAttachedActors(i), (0, puerts_1.$unref)(i)),
                            r = h.Num();
                        for (let t = 0; t < r; t++) {
                            var a = h.Get(t);
                            a.SetActorEnableCollision(!1), this.QZ0.push(a)
                        }
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                        "[DollGrabMachineComp] 娃娃机实体没有包围盒Actor组");
                    this.wM0(), this.Xhp(), this.A10(), this.WU0 && this.Qs0(), this.Lie?.AddTag(-17941483)
                }, this.bgp = (t, i) => {
                    t && i && this.IsMachineActive && i.IsA(UE.BP_DollActor_C.StaticClass()) && (Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93,
                            "[DollGrabMachineComp] 钩爪触发器Actor开始重叠", ["OverlappedActor", t.GetName()], [
                                "OtherActor", i.GetName()
                            ]), this.$hp.get((t = i)
                            .Id)) && (this.Lgp.push(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnDollGrabMachineGrabbingActorChanged, this.HasGrabbingActor))
                }, this.wgp = (t, i) => {
                    t && i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93,
                            "[DollGrabMachineComp] 钩爪触发器Actor结束重叠", ["OverlappedActor", t.GetName()], [
                                "OtherActor", i.GetName()
                            ]), this.Lgp.includes(i) && this.Lgp.splice(this.Lgp.indexOf(i), 1), EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged, this
                            .HasGrabbingActor))
                }, this.Khp = (t, i) => {
                    var e;
                    t && i && this.IsMachineActive && i.IsA(UE.BP_DollActor_C.StaticClass()) && (e = i, Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93,
                            "[DollGrabMachineComp] 投入口触发器Actor开始重叠", ["OverlappedActor", t.GetName()], [
                                "OtherActor", i.GetName()
                            ]), !(t = this.$hp.get(e.Id)) || this.Whp.includes(e.Id) || this.Fs0.includes(e
                        .Id) || (e.PlayGrabEffectByLocation(this.i80), this.vLp(e, !1, !1), this.yLp(t, t
                            .IsTouchGet)))
                }, this.tNp = (t, i) => {
                    var e;
                    t && i && i.IsA(UE.BP_DollActor_C.StaticClass()) && (e = i, Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 传送入口触发器Actor开始重叠", [
                            "OverlappedActor", t.GetName()
                        ], ["OtherActor", i.GetName()]), !this.$hp.get(e.Id) || -1 === (i = this.L10.indexOf(
                        t)) || this.w10.length <= i || e.D_K2_SetActorLocation(this.w10[i], !1, void 0, !0))
                }, this.Xs0 = (t, i) => {
                    t && i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93,
                        "[DollGrabMachineComp][无尽模式] 可用随机掉落点减少", ["OverlappedActor", t.GetName()], [
                            "OtherActor", i.GetName()
                        ]), this.Gs0.includes(t)) && this.Gs0.splice(this.Gs0.indexOf(t), 1)
                }, this.Ys0 = (t, i) => {
                    t && i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93,
                        "[DollGrabMachineComp][无尽模式] 可用随机掉落点增加", ["OverlappedActor", t.GetName()], [
                            "OtherActor", i.GetName()
                        ]), this.Gs0.includes(t) || this.Gs0.push(t))
                }, this.zZ0 = (t, i) => {
                    var e;
                    t && i && i.IsA(UE.BP_DollActor_C.StaticClass()) && (e = i, Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 包围盒触发器Actor开始重叠", [
                            "OverlappedActor", t.ActorLabel
                        ], ["OtherActor", i.ActorLabel]), t = this.$hp.get(e.Id)) && ((i = this.Hte
                            .ActorTransform.TransformPosition(t.OriginLocation.ToUeVector()))
                        .Z += 200, t.ItemActor.D_K2_SetActorLocation(i, !1, void 0, !0))
                }
        }
        get TimeLimit() {
            return this.Lo?.TimeLimit ?? 0
        }
        get ActorTransform() {
            return this.Hte.ActorTransform
        }
        get IsEndlessMode() {
            return this.WU0
        }
        get LeaveDollCount() {
            return this.jU0
        }
        get CurrentDropItemList() {
            return this.$U0
        }
        get PlayCost() {
            return this.Lo?.PlayCost ?? 0
        }
        get IsMachineActive() {
            return this.mQo
        }
        OnInitData(t) {
            this.EIe = this.Entity.GetComponent(0);
            const i = t.GetParam(SceneItemDollGrabMachineComponent_1)[0];
            if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                "[DollGrabMachineComp] 组件配置缺失", ["PbDataId", this.EIe?.GetPbDataId()]), !1;
            if (this.Lo = i, this.WU0 = void 0 !== i.InfiniteModeData, i.AkEvent && "" !== i.AkEvent && (this.Bln =
                    i.AkEvent.split(".")
                    .pop()), this.WU0 && (this.$s0 = i.TimeLimit, "" !== i.InfiniteModeData.RefreshIntervalCurve &&
                    ResourceSystem_1.ResourceSystem.LoadAsync(i.InfiniteModeData.RefreshIntervalCurve, UE
                        .CurveFloat, t => {
                            t ? this.js0 = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                                "[DollGrabMachineComp][无尽模式] 无尽关曲线加载失败", ["CurvePath", i.InfiniteModeData
                                    ?.RefreshIntervalCurve ?? "NoPath"
                                ])
                        }), 0 < i.InfiniteModeData.StandbyItemPool.length))
                for (const s of i.InfiniteModeData.StandbyItemPool) {
                    this.Fs0.push(s.UniqueId);
                    var e = new DollGrabDefine_1.DollGrabMachineItem(s.UniqueId, s.ItemId, void 0, void 0);
                    this.Os0.set(s.UniqueId, e)
                }
            return this.IG0 = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.溶解半径 ?? 0, 0 <
                this.IG0 && (this.MG0 = this.IG0 / (ModelManager_1.ModelManager.DollGrabModel
                    .DollGrabMachineGlobalConfig?.溶解时长 ?? 0) / 1e3), this.XZ0 = ModelManager_1.ModelManager
                .DollGrabModel.DollGrabMachineGlobalConfig?.旋转阻尼 ?? 0, this.YZ0 = ModelManager_1.ModelManager
                .DollGrabModel.DollGrabMachineGlobalConfig?.平移阻尼 ?? 0, !0
        }
        OnStart() {
            return this.Hte = this.Entity.GetComponent(218), this.Hte ? (this.Lie = this.Entity.GetComponent(221),
                    ControllerHolder_1.ControllerHolder.DollGrabMachineController.RegisterDollGrabMachine(this), !0
                    ) : (Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                    "[DollGrabMachineComp] 组件缺失", ["PbDataId", this.EIe?.GetPbDataId()]), !1)
        }
        OnActivate() {
            this.Hte.GetIsSceneInteractionLoadCompleted() ? this.Rnn() : EventSystem_1.EventSystem.OnceWithTarget(
                this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn)
        }
        OnEnd() {
            return this.pLp?.Dispose(), this.pLp = void 0, this.$hp.clear(), this.Whp.length = 0, this.Lgp.length =
                0, this.mQo = !1, ControllerHolder_1.ControllerHolder.DollGrabMachineController
                .UnregisterDollGrabMachine(this), !0
        }
        ExecuteTick(t) {
            this.mQo || 0 !== this.pLp?.CurrentState?.ClawState ? this.pLp?.CurrentState?.Update(t) : this.SLp(),
                this.WU0 && this.mQo && (this.Ws0 += t)
        }
        MLp() {
            return ControllerHolder_1.ControllerHolder.DollGrabMachineController.CheckRegisterTick(this)
        }
        CYa() {
            this.MLp() || ControllerHolder_1.ControllerHolder.DollGrabMachineController.RegisterTick(this)
        }
        SLp() {
            this.MLp() && ControllerHolder_1.ControllerHolder.DollGrabMachineController.UnregisterTick(this)
        }
        U10(t) {
            var i = (0, puerts_1.$ref)(void 0);
            return t.GetAttachedActors(i), (0, puerts_1.$unref)(i)
        }
        A10() {
            var t = this.Hte.GetReferenceActor(DollGrabDefine_1.TELEPORT_TRIGGER_REF_KEY);
            if (t) {
                var i = this.U10(t);
                for (let t = 0; t < i.Num(); t++) {
                    var e = i.Get(t),
                        s = this.U10(e);
                    if (2 !== s.Num()) Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                        "[DollGrabMachineComp] 娃娃机实体传送门Actor组包含的Actor数量不正确");
                    else
                        for (let t = 0; t < s.Num(); t++) {
                            var o = s.Get(t);
                            o.IsA(UE.TriggerBox.StaticClass()) ? this.L10.push(o) : this.w10.push(o
                                .D_K2_GetActorLocation())
                        }
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                "[DollGrabMachineComp] 娃娃机实体没有传送门Actor")
        }
        wM0() {
            var t = this.Hte.GetReferenceActor(DollGrabDefine_1.CLAW_REF_KEY),
                t = (t ? this.khp = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                    "[DollGrabMachineComp] 娃娃机实体抓钩Actor"), this.Hte.GetReferenceActor(DollGrabDefine_1
                    .CLAW_ROOT_CTRL_KEY)),
                t = (t ? this.LM0 = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                    "[DollGrabMachineComp] 娃娃机实体没有钩爪根节点Actor"), this.Hte.GetReferenceActor(DollGrabDefine_1
                    .CLAW_CHAIN_REF_KEY));
            t ? this.EM0 = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                    "[DollGrabMachineComp] 娃娃机实体没有钩爪锁链Actor"), this.pLp = new DgmClawStateController_1
                .DgmClawStateController(this, this.khp, this.LM0, this.EM0, this.Hte.ActorTransform), ModelManager_1
                .ModelManager.DollGrabModel.DollGrabClawSequence ? this.pLp.Init() : this.P10 = !0
        }
        OnClawSequenceLoaded() {
            this.P10 && this.pLp && this.pLp.Init(), this.P10 = !1
        }
        OnStartDollGrabMachine() {
            this.Ghp && this.Ghp.OnActorBeginOverlap.Add(this.Khp);
            for (const t of this.$hp.values()) this.Whp.includes(t.ItemId) || this.vLp(t.ItemActor, !0, !0);
            void 0 === this.pLp?.CurrentState && this.pLp?.SetTargetState(0), this.mQo = !0, this.CYa();
            for (const i of this.L10) i.OnActorBeginOverlap.Add(this.tNp);
            for (const e of this.QZ0) e.SetActorEnableCollision(!0), e.OnActorBeginOverlap.Add(this.zZ0);
            this.iNp(!0), this.Bln && (this.fll = AudioSystem_1.AudioSystem.PostEvent(this.Bln, this.Hte.Owner)),
                this.WU0 && this.zs0(), this.$U0.splice(0, this.$U0.length)
        }
        OnStopDollGrabMachine() {
            this.Ghp && this.Ghp.OnActorBeginOverlap.Remove(this.Khp);
            for (const t of this.$hp.values()) {
                if (this.Whp.includes(t.ItemId) || void 0 === t.ItemActor) {
                    if (!(void 0 !== t.AddTime && 0 < t.AddTime)) continue;
                    this.Whp.splice(this.Whp.indexOf(t.ItemId), 1)
                }
                this.vLp(t.ItemActor, !0, !1), t.ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform
                    .TransformPosition(t.OriginLocation.ToUeVector()), !1, void 0, !0)
            }
            this.StopClawTriggerOverlap(), this.mQo = !1;
            for (const i of this.L10) i.OnActorBeginOverlap.Remove(this.tNp);
            for (const e of this.QZ0) e.SetActorEnableCollision(!1), e.OnActorBeginOverlap.Remove(this.zZ0);
            this.iNp(!1), 0 < this.fll && (AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 0), this.fll = 0), this
                .WU0 && (this.Ks0 && this.Ks0.Remove(), this.Ks0 = void 0, this.Ws0 = 0, this.Vs0 = [], this.Ns0 = !
                    1, this.Js0()), this.Lgp.splice(0, this.Lgp.length), this.pLp?.SetTargetState(5)
        }
        ChangeClawState(t) {
            this.pLp?.SetTargetState(t)
        }
        StartClawTriggerOverlap() {
            this.khp && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93,
                    "[DollGrabMachineComp] 开启钩爪触发器Overlap检测"), this.khp.OnActorBeginOverlap.Add(this.bgp), this
                .khp.OnActorEndOverlap.Add(this.wgp))
        }
        StopClawTriggerOverlap() {
            this.khp && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93,
                    "[DollGrabMachineComp] 关闭钩爪触发器Overlap检测"), this.khp.OnActorBeginOverlap.Remove(this.bgp),
                this.khp.OnActorEndOverlap.Remove(this.wgp))
        }
        CheckTouchGetItemInClawTrigger() {
            if (this.IsMachineActive) {
                var t, i = [];
                for (const e of this.Lgp) e.IsA(UE.BP_DollActor_C.StaticClass()) && (t = e, t = this.$hp.get(t
                    .Id)) && t.IsTouchGet && i.push(t);
                for (const s of i) s.ItemActor.PlayGrabEffectByLocation(s.ItemActor.D_K2_GetActorLocation()), this
                    .vLp(s.ItemActor, !1, !1), this.yLp(s, !0)
            }
        }
        get ClawState() {
            return this.pLp?.CurrentState
        }
        set ClawMoveDirection(t) {
            this.jhp.X = t.X, this.jhp.Y = t.Y
        }
        get ClawMoveDirection() {
            return this.jhp
        }
        get ClawAnimSeqActor() {
            return this.pLp?.ClawAnimSeqActor
        }
        get LastClawState() {
            return this.pLp?.LastState
        }
        get HasGrabbingActor() {
            return 0 < this.Lgp.length
        }
        Xhp() {
            if (this.Ohp && this.Lo && 0 !== this.Lo.Items.length) {
                var t = (this.jU0 = 0, puerts_1.$ref)(void 0),
                    i = (this.Ohp.GetAttachedActors(t), (0, puerts_1.$unref)(t)),
                    e = i.Num();
                for (let t = 0; t < e; t++) {
                    var s = i.Get(t);
                    if (s.IsA(UE.BP_DollActor_C.StaticClass())) {
                        var o = s;
                        let t = void 0;
                        for (const h of this.Lo.Items)
                            if (h.Id === o.Id) {
                                t = h.ItemId;
                                break
                            } t ? (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.Hte.ActorTransform
                                .InverseTransformPosition(o.D_K2_GetActorLocation())), s = new DollGrabDefine_1
                            .DollGrabMachineItem(o.Id, t, o, MathUtils_1.MathUtils.CommonTempVector), this.$hp
                            .set(o.Id, s), !this.EIe.DollGrabMachineInfo || this.EIe.DollGrabMachineInfo.wpp
                            .includes(o.Id) || this.WU0 ? void 0 === s.AddTime && (this.jU0 += 1) : (this.vLp(o,
                                !1, !1), this.Whp.push(o.Id)), o.SetPhysicsParameters(this.XZ0, this.YZ0), this
                            .WU0 && (s.IsEndlessStartItem = !0)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                            "DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃实体物品配置缺失", ["PbDataId", this.EIe
                                ?.GetPbDataId()
                            ], ["ItemId", o.Id], ["CategoryId", t])
                    }
                }
            }
        }
        yLp(i, e = !1) {
            var t;
            e ? ((t = new Protocol_1.Aki.Protocol.Ofp)
                .ox0 = this.EIe.GetCreatureDataId(), t.jfp = i.ItemId, void 0 === i.AddTime || i.AddTime <= 0 ||
                Net_1.Net.Call(18288, t, t => {
                    if (void 0 !== t) switch (this.Lgp.includes(i.ItemActor) && this.Lgp.splice(this.Lgp
                            .indexOf(i.ItemActor), 1), t.Q4n) {
                        case Protocol_1.Aki.Protocol.Q4n.KRs:
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                    .OnDollGrabMachineRemainingTimeAdd, 1e3 * i.AddTime), this.WU0 ?
                                this.Zs0(i, e) : this.Whp.push(i.ItemId);
                            break;
                        case Protocol_1.Aki.Protocol.Q4n.Proto_ErrDollGarbTimeOut:
                            ControllerHolder_1.ControllerHolder.DollGrabMachineController
                                .PreExitDollGrabMachine("TimeUp");
                            break;
                        default:
                            Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                                "[DollGrabMachineComp] 抓取时间球请求失败", ["errorCode", t.Q4n])
                    }
                })) : ((t = new Protocol_1.Aki.Protocol.qfp)
                .ox0 = this.EIe.GetCreatureDataId(), t.jfp = i.ItemId, Net_1.Net.Call(23359, t, t => {
                    if (void 0 !== t) switch (t.Q4n) {
                        case Protocol_1.Aki.Protocol.Q4n.KRs:
                            this.WU0 ? this.Zs0(i, e) : (this.Whp.push(i.ItemId), --this.jU0, this.$U0
                                .push(i.DropId), EventSystem_1.EventSystem.Emit(EventDefine_1
                                    .EEventName.OnDollGrabMachineGrabDoll, this.jU0, i.DropId), this
                                .jU0 <= 0 && ControllerHolder_1.ControllerHolder
                                .DollGrabMachineController.PreExitDollGrabMachine("GetAll"));
                            break;
                        case Protocol_1.Aki.Protocol.Q4n.Proto_ErrDollGarbTimeOut:
                            ControllerHolder_1.ControllerHolder.DollGrabMachineController
                                .PreExitDollGrabMachine("TimeUp");
                            break;
                        default:
                            Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                                "[DollGrabMachineComp] 投入物品请求失败", ["errorCode", t.Q4n])
                    }
                }))
        }
        vLp(t, i, e) {
            t.SetVisible(i, e), e || t.K2_AttachToActor(this.Ohp, void 0, 1, 1, 1, !1)
        }
        iNp(t) {
            if (0 !== this.b10.length) {
                for (const i of this.b10) i.ToggleEnableConveyorBelt(t);
                this.oj0 && (this.oj0.RunningSpeed = t ? 1 : 0)
            }
        }
        Qs0() {
            var t = this.Hte.GetReferenceActor(DollGrabDefine_1.ENDLESS_SPAWN_POINT_REF_KEY);
            if (t) {
                var i = (0, puerts_1.$ref)(void 0),
                    e = (t.GetAttachedActors(i), (0, puerts_1.$unref)(i)),
                    s = e.Num();
                for (let t = 0; t < s; t++) {
                    var o = e.Get(t);
                    this.qs0.set(o, o.D_K2_GetActorLocation()), this.Gs0.push(o), o.OnActorBeginOverlap.Add(this
                        .Xs0), o.OnActorEndOverlap.Add(this.Ys0)
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                "[DollGrabMachineComp][无尽模式] 娃娃机无尽关实体没有掉落生成点Actor")
        }
        Zs0(t, i) {
            this.Hs0 += t.EndlessScore, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1
                .EEventName.OnDollGrabMachineEndlessScoreChanged, this.Hs0);
            var e, s = MathUtils_1.MathUtils.GetRandomItem(this.Fs0);
            s && (e = this.Os0.get(s)) && (this.Ns0 ? (this.ea0(e), this.Ns0 = !1, this.zs0()) : this.Vs0.push(e),
                    this.Os0.delete(s), this.Fs0.splice(this.Fs0.indexOf(s), 1), this.Os0.set(t.ItemId, t), this.Fs0
                    .push(t.ItemId), this.$hp.delete(t.ItemId), this.$hp.set(s, e), Log_1.Log.CheckDebug()) && Log_1
                .Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp][无尽模式] 下一个随机掉落物品", ["CategoryId", e
                    .CategoryId
                ])
        }
        ea0(t) {
            var i = MathUtils_1.MathUtils.GetRandomItem(this.Gs0);
            if (i) {
                var e = this.qs0.get(i);
                if (e) {
                    var s = new UE.TransformDouble;
                    if (s.SetLocation(e), t.ItemActor) t.ItemActor.D_K2_SetActorLocation(e, !1, void 0, !0);
                    else {
                        e = ResourceSystem_1.ResourceSystem.Load(t.ItemBpPath, UE.Class);
                        if (!e) return;
                        e = ActorSystem_1.ActorSystem.Spawn(e, s, this.Hte.Owner);
                        if (!e || !e.IsValid()) return;
                        (t.ItemActor = e)
                        .Id = t.ItemId, e.K2_AttachToActor(this.Ohp, void 0, 1, 1, 1, !1)
                    }
                    t.ItemActor.PlaySpawnEffect(), this.vLp(t.ItemActor, !0, !0), Log_1.Log.CheckDebug() && Log_1
                        .Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp][无尽模式] 掉落物品生成", ["CategoryId", t
                            .CategoryId
                        ], ["SpawnPoint", i.GetName()])
                }
            }
        }
        zs0() {
            var t, i;
            !this.Ks0 && this.js0 && (t = this.Ws0 / (1e3 * this.$s0), t = MathUtils_1.MathUtils.Clamp(t, 0, 1), t =
                this.js0.GetFloatValue(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93,
                    "[DollGrabMachineComp][无尽模式] 开启掉落刷新计时", ["ElapsedTime", .001 * this.Ws0], [
                        "OriginalTimeLimit", this.$s0
                    ], ["RefreshTime", t]), i = t => {
                    var i;
                    this.Ns0 = !0, this.Ks0 = void 0, 0 < this.Vs0.length && (i = this.Vs0.shift(), this.ea0(i),
                        this.Ns0 = !1, this.zs0())
                }, t <= 0 ? i() : this.Ks0 = TimerSystem_1.TimerSystem.Delay(i, 1e3 * t))
        }
        Js0() {
            if (this.WU0) {
                let t = [];
                for (const i of this.$hp.values()) i.IsEndlessStartItem ? (this.vLp(i.ItemActor, !0, !1), i
                    .ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(i.OriginLocation
                        .ToUeVector()), !1, void 0, !0)) : (i.ItemActor && this.vLp(i.ItemActor, !1, !1), this
                    .Os0.set(i.ItemId, i), this.Fs0.push(i.ItemId), t.push(i.ItemId));
                for (const e of t) this.$hp.delete(e);
                t = [];
                for (const s of this.Os0.values()) s.IsEndlessStartItem && (this.vLp(s.ItemActor, !0, !1), s
                    .ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(s.OriginLocation
                        .ToUeVector()), !1, void 0, !0), this.$hp.set(s.ItemId, s), this.Fs0.splice(this.Fs0
                        .indexOf(s.ItemId), 1), t.push(s.ItemId));
                for (const o of t) this.Os0.delete(o)
            }
        }
        StartDissolve() {
            !this.vG0 || this.IG0 <= 0 || this.MG0 <= 0 || this.vG0.DissolveRadius >= this.IG0 || this.yG0 || (this
                .SG0 && (TimerSystem_1.TimerSystem.Remove(this.SG0), this.SG0 = void 0), this.yG0 =
                TimerSystem_1.TimerSystem.Forever(t => {
                    this.EG0 >= this.IG0 ? (TimerSystem_1.TimerSystem.Remove(this.yG0), this.yG0 = void 0) :
                        (this.EG0 += t * this.MG0, this.EG0 = Math.min(this.EG0, this.IG0), this.vG0
                            .DissolveRadius = this.EG0)
                }, TimerSystem_1.MIN_TIME), this.Lie.HasTag(853095101) || this.Lie?.AddTag(853095101), this.Lie
                .HasTag(-17941483) && this.Lie?.RemoveTag(-17941483))
        }
        StopDissolve() {
            !this.vG0 || this.IG0 <= 0 || this.MG0 <= 0 || this.vG0.DissolveRadius <= 0 || this.SG0 || (this.yG0 &&
                (this.yG0.Remove(), this.yG0 = void 0), this.SG0 = TimerSystem_1.TimerSystem.Forever(t => {
                    this.EG0 <= 0 ? (TimerSystem_1.TimerSystem.Remove(this.SG0), this.SG0 = void 0) : (this
                        .EG0 -= t * this.MG0, this.EG0 = Math.max(this.EG0, 0), this.vG0
                        .DissolveRadius = this.EG0)
                }, TimerSystem_1.MIN_TIME), this.Lie.HasTag(-17941483) || this.Lie?.AddTag(-17941483), this.Lie
                .HasTag(853095101) && this.Lie?.RemoveTag(853095101))
        }
        PauseDollGrabMachine() {
            if (this.mQo) {
                this.mQo = !1, this.b10.forEach(t => {
                    t.ToggleEnableConveyorBelt(!1)
                });
                for (const t of this.$hp.values()) t.ItemActor && !this.Whp.includes(t.ItemId) && this.vLp(t
                    .ItemActor, !0, !1)
            }
        }
        ResumeDollGrabMachine() {
            this.mQo = !0, this.b10.forEach(t => {
                t.ToggleEnableConveyorBelt(!0)
            });
            for (const t of this.$hp.values()) t.ItemActor && !this.Whp.includes(t.ItemId) && this.vLp(t.ItemActor,
                !0, !0)
        }
    };
SceneItemDollGrabMachineComponent = SceneItemDollGrabMachineComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(372)], SceneItemDollGrabMachineComponent), exports.SceneItemDollGrabMachineComponent =
    SceneItemDollGrabMachineComponent;
//# sourceMappingURL=SceneItemDollGrabMachineComponent.js.map
