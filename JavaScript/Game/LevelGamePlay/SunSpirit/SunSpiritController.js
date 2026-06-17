"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritController = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    WaitEntityTask_1 = require("../../World/Define/WaitEntityTask"),
    SunSpiritCrowdPerform_1 = require("./SunSpiritPerform/SunSpiritCrowdPerform"),
    SunSpiritFlyingToGearState_1 = require("./SunSpiritState/SunSpiritFlyingToGearState"),
    SunSpiritFlyingToPlayerState_1 = require("./SunSpiritState/SunSpiritFlyingToPlayerState"),
    SunSpiritHintView_1 = require("./View/SunSpiritHintView"),
    SunSpiritLauncherHintView_1 = require("./View/SunSpiritLauncherHintView"),
    DEBUG_KEY = "SunSpirit",
    TICK_INTERVAL = 33,
    ENABLE_TAGS = [1802753086];
class SunSpiritController extends ControllerBase_1.ControllerBase {
    static get Knm() {
        return !!ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_KEY)
    }
    static OnInit() {
        return Net_1.Net.Register(24472, this.Xnm), Net_1.Net.Register(29036, this.Ynm), Net_1.Net.Register(
                28576, this.znm), Net_1.Net.Register(20576, this.Jnm), Info_1.Info.IsBuildDevelopmentOrDebug &&
            ModelManager_1.ModelManager.SundryModel?.ChangeModuleDebugLevel(DEBUG_KEY, 1), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.WorldDone, this.nye) || EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnBattleStateChanged, this.Zpe), !0
    }
    static SQm() {
        const t = ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵系统开启状态更新", ["NewEnable", t]), t ?
            ModelManager_1.ModelManager.SunSpiritModel.LoadAndInitSunSpiritConfig(!1, e => {
                e ? ((e = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig()
                        .CrowdAiConfig) ? ControllerHolder_1.ControllerHolder.CrowdAiController
                    .EnableCrowdAiSystemByConfigAsset(e) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                            "SunSpirit", 39, "日灵: 集群启用失败，日灵集群配置获取不到"), ControllerHolder_1
                        .ControllerHolder.CrowdAiController.EnableCrowdAiSystemByConfigPath()), this
                    .MQm(!0), this.H0f(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSunSpiritEnableUpdated, t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "SunSpirit", 39, "日灵系统开启失败，加载并初始化SunSpiritConfig时被中断")
            }) : (ControllerHolder_1.ControllerHolder.CrowdAiController.DisableCrowdAiSystem(), ModelManager_1
                .ModelManager.SunSpiritModel?.ClearAndReleaseSunSpiritConfig(), this.MQm(!0), this.j0f(),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSunSpiritEnableUpdated, t))
    }
    static H0f() {
        this.C3g || (this.C3g = new SunSpiritHintView_1.SunSpiritHintView, this.C3g.CreateByResourceIdAsync(
            "UiItem_LaHaiLuoRiLing", UiLayer_1.UiLayer.GetBattleViewUnit(1))), this.p3g || (this.p3g =
            new SunSpiritLauncherHintView_1.SunSpiritLauncherHintView, this.p3g.CreateByResourceIdAsync(
                "UiItem_LaHaiLuoRiLing", UiLayer_1.UiLayer.GetBattleViewUnit(1)))
    }
    static j0f() {
        this.C3g && (this.C3g.Destroy(), this.C3g = void 0), this.p3g && (this.p3g.Destroy(), this.p3g = void 0)
    }
    static EQm() {
        var t = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId();
        if (t) {
            let e = !1;
            for (const i of ENABLE_TAGS)
                if (e ||= ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(t, i, !0))
                    break;
            this.SetSunSpiritEnable(e)
        }
    }
    static SetSunSpiritEnable(e) {
        var t = ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable(),
            e = (t !== e && ModelManager_1.ModelManager.SunSpiritModel.SetIsSunSpiritEnable(e), ModelManager_1
                .ModelManager.SunSpiritModel.GetIsSunSpiritEnable());
        t !== e && this.SQm()
    }
    static SetGmOverrideSunSpiritEnable(e) {
        var t = ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable(),
            e = (ModelManager_1.ModelManager.SunSpiritModel.GmOverrideIsSunSpiritEnable = e, ModelManager_1
                .ModelManager.SunSpiritModel.IsUsingGmOverrideSunSpiritEnable = !0, ModelManager_1.ModelManager
                .SunSpiritModel.GetIsSunSpiritEnable());
        t !== e && this.SQm()
    }
    static ClearGmOverrideSunSpiritEnable() {
        var e = ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable(),
            t = (ModelManager_1.ModelManager.SunSpiritModel.GmOverrideIsSunSpiritEnable = !1, ModelManager_1
                .ModelManager.SunSpiritModel.IsUsingGmOverrideSunSpiritEnable = !1, ModelManager_1.ModelManager
                .SunSpiritModel.GetIsSunSpiritEnable());
        e !== t && this.SQm()
    }
    static MQm(e) {
        this.IQm.length = 0, ModelManager_1.ModelManager.SunSpiritModel?.GetAllSunSpiritDataByPlayerIdAndAreaId(
            ModelManager_1.ModelManager.CreatureModel?.GetPlayerId(), ModelManager_1.ModelManager.AreaModel
            ?.AreaInfo?.AreaId, !0, void 0, this.IQm);
        for (const t of this.IQm) t.RefreshSunSpiritStateByCachedProto(e);
        this.IQm.length = 0
    }
    static OnClear() {
        Net_1.Net.UnRegister(24472), Net_1.Net.UnRegister(29036), Net_1.Net.UnRegister(28576), Net_1.Net
            .UnRegister(20576), this.j0f(), this.IQm.length = 0, EventSystem_1.EventSystem.Has(EventDefine_1
                .EEventName.WorldDone, this.nye) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnBattleStateChanged, this.Zpe);
        for (const e of this.Cer) e.EndTask();
        return !(this.Cer.length = 0)
    }
    static OnTick(e) {
        this.tsm(e), this.v3g(e)
    }
    static v3g(e) {
        this.C3g && this.C3g.Tick(e), this.p3g && this.p3g.Tick(e)
    }
    static tsm(e) {
        if (this.esm += e, !(this.esm < TICK_INTERVAL)) {
            var t = this.esm * CommonDefine_1.SECOND_PER_MILLIONSECOND;
            this.esm = 0, this.IQm.length = 0, ModelManager_1.ModelManager.SunSpiritModel
                ?.GetAllSunSpiritDataByPlayerIdAndAreaId(ModelManager_1.ModelManager.CreatureModel
                    ?.GetPlayerId(), ModelManager_1.ModelManager.AreaModel?.AreaInfo?.AreaId, !0, void 0, this
                    .IQm);
            for (const i of this.IQm) i.TickState(t);
            this.IQm.length = 0
        }
    }
    static OnEntityInitSetSunSpirit(e) {
        this.Knm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表更新(实体添加)", ["SpiritConfigs",
            e
        ]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表更新(实体添加)");
        for (const t of e) ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(t, !0)
    }
    static LYf(d) {
        if (d.aom === Protocol_1.Aki.Protocol.lom.Proto_Fly) {
            const M = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
            if (M) {
                const c = [];
                for (const t of d.nom) {
                    var e = t.oom?.rom;
                    e && c.push(e), ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(t,
                        !1)
                }
                WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("HandleSunSpiritActionOperationNotifyFly", c,
                    () => {
                        let e = M.FlyFromPlayerToGearDefaultDuration;
                        var t = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(c[0]),
                            i = Vector_1.Vector.Create();
                        let r = !1;
                        t?.Valid && (r = !!t.Entity?.GetComponent(349)
                            ?.GetSunSpiritSocketLocAndRot(0, i, void 0));
                        const o = e = r && (t = Global_1.Global.BaseCharacter?.CharacterActorComponent
                            ?.ActorLocationProxy) && (i = Vector_1.Vector.Dist(i, t), 0 < (t = M
                            .FlyFromPlayerToGearSpeedForCalc)) ? i / t : e;
                        var n = new Map,
                            a = [];
                        for (const l of d.nom)
                            if (l.oom) {
                                var _ = l.oom.rom;
                                let e = n.get(_);
                                e || (e = [], n.set(_, e)), e.push(l)
                            } else a.push(l);
                        for (const p of n.values()) p.sort((e, t) => M
                            .FlyFromPlayerToGearInOrderFromMinToMax ? e.oom.c5n - t.oom.c5n : t.oom
                            .c5n - e.oom.c5n);
                        var S = M.FlyFromPlayerToGearDelayInterval * CommonDefine_1
                        .MILLIONSECOND_PER_SECOND;
                        const s = M.FlyFromPlayerToGearWaitTimeBeforeFly;
                        for (const g of n.values()) {
                            let e = 0;
                            for (const u of g) e < TimerSystem_1.MIN_TIME ? this.wYf(d, u, s, o) :
                                TimerSystem_1.TimerSystem.Delay(() => {
                                    this.wYf(d, u, s, o)
                                }, Math.min(e, TimerSystem_1.MAX_TIME)), e += S
                        }
                        for (const f of a) this.wYf(d, f, s, o)
                    })
            }
        }
    }
    static PYf(d) {
        if (d.aom === Protocol_1.Aki.Protocol.lom.Proto_Back) {
            const M = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
            if (M) {
                const c = [];
                for (const t of d.nom) {
                    var e = t.oom?.rom;
                    e && c.push(e)
                }
                WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("HandleSunSpiritActionOperationNotifyBack",
                    c, () => {
                        let e = M.FlyFromGearToPlayerDefaultDuration;
                        var t = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(c[0]),
                            i = Vector_1.Vector.Create();
                        let r = !1;
                        t?.Valid && (r = !!t.Entity?.GetComponent(349)
                            ?.GetSunSpiritSocketLocAndRot(0, i, void 0));
                        const o = e = r && (t = Global_1.Global.BaseCharacter?.CharacterActorComponent
                            ?.ActorLocationProxy) && (i = Vector_1.Vector.Dist(i, t), 0 < (t = M
                            .FlyFromGearToPlayerSpeedForCalc)) ? i / t : e;
                        var n = new Map,
                            a = [];
                        for (const l of d.nom)
                            if (l.oom) {
                                var _ = l.oom.rom;
                                let e = n.get(_);
                                e || (e = [], n.set(_, e)), e.push(l)
                            } else a.push(l);
                        for (const p of n.values()) p.sort((e, t) => M
                            .FlyFromGearToPlayerInOrderFromMinToMax ? e.oom.c5n - t.oom.c5n : t.oom
                            .c5n - e.oom.c5n);
                        var S = M.FlyFromGearToPlayerDelayInterval * CommonDefine_1
                        .MILLIONSECOND_PER_SECOND;
                        const s = M.FlyFromGearToPlayerWaitTimeBeforeFly;
                        for (const g of n.values()) {
                            let e = 0;
                            for (const u of g) e < TimerSystem_1.MIN_TIME ? this.AYf(d, u, s, o) :
                                TimerSystem_1.TimerSystem.Delay(() => {
                                    this.AYf(d, u, s, o)
                                }, Math.min(e, TimerSystem_1.MAX_TIME)), e += S
                        }
                        for (const f of a) this.AYf(d, f, s, o)
                    })
            }
        }
    }
    static wYf(e, t, i, r) {
        var o, n, a = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritDataByPlayerIdAndConfigId(
            ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), t.r6n, t.A5n);
        a ? t.oom ? (o = t.oom.rom, n = t.oom.c5n, i = new SunSpiritFlyingToGearState_1
            .SunSpiritFlyingToGearState(a, i, r, o, n, () => {
                this.TQm(e, t)
            }), a.StopAllAndSetNextSunSpiritState(i)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "SunSpirit", 39, "日灵: 操作协议内容有误", ["SpiritConfigId", t.A5n]), this.TQm(e, t)) : (Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: 执行操作，未找到日灵数据", ["SpiritConfigId", t.A5n]),
            this.TQm(e, t))
    }
    static AYf(e, t, i, r) {
        var o, n, a = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritDataByPlayerIdAndConfigId(
            ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), t.r6n, t.A5n);
        a ? t.oom ? (o = t.oom.rom, n = t.oom.c5n, i = new SunSpiritFlyingToPlayerState_1
            .SunSpiritFlyingToPlayerState(a, i, r, o, n, () => {
                this.TQm(e, t)
            }), a.StopAllAndSetNextSunSpiritState(i)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "SunSpirit", 39, "日灵: 操作协议内容有误", ["SpiritConfigId", t.A5n]), this.TQm(e, t)) : (Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: 执行操作，未找到日灵数据", ["SpiritConfigId", t.A5n]),
            this.TQm(e, t))
    }
    static ism(e) {
        this.Knm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 执行操作完成", ["RelatedSceneItemId",
            e.F4n
        ], ["OperationType", e.aom], ["SpiritConfigs", e.nom]) : Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "SunSpirit", 39, "日灵: 执行操作完成", ["OperationType", e.aom]);
        var t = Protocol_1.Aki.Protocol.eom.create();
        t.w5n = e.w5n, t.c5n = e.c5n, t.W5n = e.W5n, Net_1.Net.Send(24694, t)
    }
    static TQm(e, t) {
        var i = this.bQm.get(e);
        if (i)
            if (i.has(t)) {
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 执行操作，单个日灵执行操作完成", [
                        "RelatedSceneItemId", e.F4n
                    ], ["OperationType", e.aom], ["SunSpiritConfigId", t.A5n]), i.delete(t), 0 === i.size) {
                    if (this.bQm.delete(e), e.aom === Protocol_1.Aki.Protocol.lom.Proto_Fly)
                        for (const r of e.nom) ModelManager_1.ModelManager.SunSpiritModel
                            ?.AddOrUpdateSunSpiritDataByPb(r, !0);
                    this.ism(e)
                }
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39,
                "日灵: 执行操作，单个日灵执行操作完成回调时，发现所执行的操作已非活跃", ["RelatedSceneItemId", e.F4n], ["OperationType", e
                    .aom
                ], ["SunSpiritConfigId", t.A5n]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: 执行操作，单个日灵执行操作完成回调时，发现所属的操作列表已非活跃", [
            "RelatedSceneItemId", e.F4n
        ], ["OperationType", e.aom], ["SunSpiritConfigId", t.A5n])
    }
}
exports.SunSpiritController = SunSpiritController, (_a = SunSpiritController)
    .nye = () => {
        var e = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId();
        if (e) {
            var t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)
                ?.GetComponent(221);
            if (t) {
                for (const r of ENABLE_TAGS) {
                    var i = t.ListenForTagAddOrRemove(r, _a.RQm);
                    i && _a.Cer.push(i)
                }
                _a.EQm()
            }
        }
    }, SunSpiritController.C3g = void 0, SunSpiritController.p3g = void 0, SunSpiritController.Cer = [],
    SunSpiritController.RQm = () => {
        _a.EQm()
    }, SunSpiritController.esm = 0, SunSpiritController.IQm = [], SunSpiritController.Xnm = e => {
        _a.Knm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表初始化", ["SpiritConfigs", e.som]) : Log_1
            .Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表初始化");
        for (const t of e.som) ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(t, !0)
    }, SunSpiritController.Ynm = e => {
        e = e.som;
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 收集", ["SpiritConfigId", e.A5n]),
            ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(e, !0))
    }, SunSpiritController.znm = e => {
        _a.Knm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表更新", ["SpiritConfigs", e.som]) : Log_1
            .Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表更新");
        for (const t of e.som) ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(t, !0)
    }, SunSpiritController.Jnm = e => {
        switch (_a.Knm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 执行操作", ["RelatedSceneItemId", e
                .F4n
            ], ["OperationType", e.aom], ["SpiritConfigs", e.nom]) : Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "SunSpirit", 39, "日灵: 执行操作", ["OperationType", e.aom]), _a.bQm.set(e, new Set(e.nom)), e.aom) {
            case Protocol_1.Aki.Protocol.lom.Proto_Fly:
                _a.LYf(e);
                break;
            case Protocol_1.Aki.Protocol.lom.Proto_Back:
                _a.PYf(e)
        }
    }, SunSpiritController.bQm = new Map, SunSpiritController.Zpe = e => {
        ModelManager_1.ModelManager.SunSpiritModel?.GetAllSunSpiritDataByPlayerIdAndAreaId(ModelManager_1.ModelManager
            .CreatureModel?.GetPlayerId(), ModelManager_1.ModelManager.AreaModel?.AreaInfo?.AreaId, !0, void 0, _a
            .IQm);
        for (const i of _a.IQm) {
            var t;
            4 === i.GetSunSpiritState()
                .StateType && (t = i.GetSunSpiritPerform()) instanceof SunSpiritCrowdPerform_1.SunSpiritCrowdPerform &&
                t.OnBattleStateChanged(e)
        }
    };
//# sourceMappingURL=SunSpiritController.js.map
