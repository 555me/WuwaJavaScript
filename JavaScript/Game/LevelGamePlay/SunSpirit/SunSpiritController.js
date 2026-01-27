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
    UiManager_1 = require("../../Ui/UiManager"),
    WaitEntityTask_1 = require("../../World/Define/WaitEntityTask"),
    SunSpiritCrowdPerform_1 = require("./SunSpiritPerform/SunSpiritCrowdPerform"),
    SunSpiritFlyingToGearState_1 = require("./SunSpiritState/SunSpiritFlyingToGearState"),
    SunSpiritFlyingToPlayerState_1 = require("./SunSpiritState/SunSpiritFlyingToPlayerState"),
    DEBUG_KEY = "SunSpirit",
    TICK_INTERVAL = 33,
    ENABLE_TAGS = [1802753086];
class SunSpiritController extends ControllerBase_1.ControllerBase {
    static get Knm() {
        return !!ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_KEY)
    }
    static OnInit() {
        return Net_1.Net.Register(24472, this.Xnm), Net_1.Net.Register(29036, this.Ynm), Net_1.Net.Register(28576, this.znm), Net_1.Net.Register(20576, this.Jnm), Info_1.Info.IsBuildDevelopmentOrDebug && ModelManager_1.ModelManager.SundryModel?.ChangeModuleDebugLevel(DEBUG_KEY, 1), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDone, this.nye) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe), !0
    }
    static I$m() {
        var e, t = ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable();
        t ? (e = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig().CrowdAiConfig) ? ControllerHolder_1.ControllerHolder.CrowdAiController.EnableCrowdAiSystemByConfigAsset(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: 集群启用失败，日灵集群配置获取不到"), ControllerHolder_1.ControllerHolder.CrowdAiController.EnableCrowdAiSystemByConfigPath()) : ControllerHolder_1.ControllerHolder.CrowdAiController.DisableCrowdAiSystem(), this.T$m(!0), t ? this.AZm() : this.DZm(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSunSpiritEnableUpdated, t)
    }
    static AZm() {
        UiManager_1.UiManager.IsViewOpen("SunSpiritHintView") || UiManager_1.UiManager.OpenView("SunSpiritHintView"), UiManager_1.UiManager.IsViewOpen("SunSpiritLauncherHintView") || UiManager_1.UiManager.OpenView("SunSpiritLauncherHintView")
    }
    static DZm() {
        UiManager_1.UiManager.IsViewOpen("SunSpiritHintView") && UiManager_1.UiManager.CloseView("SunSpiritHintView"), UiManager_1.UiManager.IsViewOpen("SunSpiritLauncherHintView") && UiManager_1.UiManager.CloseView("SunSpiritLauncherHintView")
    }
    static b$m() {
        var t = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId();
        if (t) {
            let e = !1;
            for (const o of ENABLE_TAGS)
                if (e ||= ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(t, o, !0)) break;
            var i = ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable(),
                r = (i !== e && ModelManager_1.ModelManager.SunSpiritModel.SetIsSunSpiritEnable(e), ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable());
            i !== r && this.I$m()
        }
    }
    static SetGmOverrideSunSpiritEnable(e) {
        var t = ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable(),
            e = (ModelManager_1.ModelManager.SunSpiritModel.GmOverrideIsSunSpiritEnable = e, ModelManager_1.ModelManager.SunSpiritModel.IsUsingGmOverrideSunSpiritEnable = !0, ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable());
        t !== e && this.I$m()
    }
    static ClearGmOverrideSunSpiritEnable() {
        var e = ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable(),
            t = (ModelManager_1.ModelManager.SunSpiritModel.GmOverrideIsSunSpiritEnable = !1, ModelManager_1.ModelManager.SunSpiritModel.IsUsingGmOverrideSunSpiritEnable = !1, ModelManager_1.ModelManager.SunSpiritModel.GetIsSunSpiritEnable());
        e !== t && this.I$m()
    }
    static T$m(e) {
        this.R$m.length = 0, ModelManager_1.ModelManager.SunSpiritModel?.GetAllSunSpiritDataByPlayerIdAndAreaId(ModelManager_1.ModelManager.CreatureModel?.GetPlayerId(), ModelManager_1.ModelManager.AreaModel?.AreaInfo?.AreaId, !0, void 0, this.R$m);
        for (const t of this.R$m) t.RefreshSunSpiritStateByCachedProto(e);
        this.R$m.length = 0
    }
    static OnClear() {
        Net_1.Net.UnRegister(24472), Net_1.Net.UnRegister(29036), Net_1.Net.UnRegister(28576), Net_1.Net.UnRegister(20576), this.DZm(), this.R$m.length = 0, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDone, this.nye) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe);
        for (const e of this.Cer) e.EndTask();
        return !(this.Cer.length = 0)
    }
    static OnTick(e) {
        this.tsm(e)
    }
    static tsm(e) {
        if (this.esm += e, !(this.esm < TICK_INTERVAL)) {
            var t = this.esm * CommonDefine_1.SECOND_PER_MILLIONSECOND;
            this.esm = 0, this.R$m.length = 0, ModelManager_1.ModelManager.SunSpiritModel?.GetAllSunSpiritDataByPlayerIdAndAreaId(ModelManager_1.ModelManager.CreatureModel?.GetPlayerId(), ModelManager_1.ModelManager.AreaModel?.AreaInfo?.AreaId, !0, void 0, this.R$m);
            for (const i of this.R$m) i.TickState(t);
            this.R$m.length = 0
        }
    }
    static OnEntityInitSetSunSpirit(e) {
        this.Knm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表更新(实体添加)", ["SpiritConfigs", e]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表更新(实体添加)");
        for (const t of e) ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(t, !0)
    }
    static C8f(u) {
        if (u.aom === Protocol_1.Aki.Protocol.lom.Proto_Fly) {
            const d = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
            if (d) {
                const c = [];
                for (const t of u.nom) {
                    var e = t.oom?.rom;
                    e && c.push(e), ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(t, !1)
                }
                WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("HandleSunSpiritActionOperationNotifyFly", c, () => {
                    let e = d.FlyFromPlayerToGearDefaultDuration;
                    var t = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(c[0]),
                        i = Vector_1.Vector.Create();
                    let r = !1;
                    t?.Valid && (r = !!t.Entity?.GetComponent(334)?.GetSunSpiritSocketLocAndRot(0, i, void 0));
                    const o = e = r && (t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) && (i = Vector_1.Vector.Dist(i, t), 0 < (t = d.FlyFromPlayerToGearSpeedForCalc)) ? i / t : e;
                    var n = new Map,
                        a = [];
                    for (const s of u.nom)
                        if (s.oom) {
                            var _ = s.oom.rom;
                            let e = n.get(_);
                            e || (e = [], n.set(_, e)), e.push(s)
                        } else a.push(s);
                    for (const p of n.values()) p.sort((e, t) => d.FlyFromPlayerToGearInOrderFromMinToMax ? e.oom.c5n - t.oom.c5n : t.oom.c5n - e.oom.c5n);
                    var S = d.FlyFromPlayerToGearDelayInterval * CommonDefine_1.MILLIONSECOND_PER_SECOND;
                    const l = d.FlyFromPlayerToGearWaitTimeBeforeFly;
                    for (const g of n.values()) {
                        let e = 0;
                        for (const M of g) e < TimerSystem_1.MIN_TIME ? this.p8f(u, M, l, o) : TimerSystem_1.TimerSystem.Delay(() => {
                            this.p8f(u, M, l, o)
                        }, Math.min(e, TimerSystem_1.MAX_TIME)), e += S
                    }
                    for (const f of a) this.p8f(u, f, l, o)
                })
            }
        }
    }
    static v8f(u) {
        if (u.aom === Protocol_1.Aki.Protocol.lom.Proto_Back) {
            const d = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
            if (d) {
                const c = [];
                for (const t of u.nom) {
                    var e = t.oom?.rom;
                    e && c.push(e)
                }
                WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("HandleSunSpiritActionOperationNotifyBack", c, () => {
                    let e = d.FlyFromGearToPlayerDefaultDuration;
                    var t = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(c[0]),
                        i = Vector_1.Vector.Create();
                    let r = !1;
                    t?.Valid && (r = !!t.Entity?.GetComponent(334)?.GetSunSpiritSocketLocAndRot(0, i, void 0));
                    const o = e = r && (t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) && (i = Vector_1.Vector.Dist(i, t), 0 < (t = d.FlyFromGearToPlayerSpeedForCalc)) ? i / t : e;
                    var n = new Map,
                        a = [];
                    for (const s of u.nom)
                        if (s.oom) {
                            var _ = s.oom.rom;
                            let e = n.get(_);
                            e || (e = [], n.set(_, e)), e.push(s)
                        } else a.push(s);
                    for (const p of n.values()) p.sort((e, t) => d.FlyFromGearToPlayerInOrderFromMinToMax ? e.oom.c5n - t.oom.c5n : t.oom.c5n - e.oom.c5n);
                    var S = d.FlyFromGearToPlayerDelayInterval * CommonDefine_1.MILLIONSECOND_PER_SECOND;
                    const l = d.FlyFromGearToPlayerWaitTimeBeforeFly;
                    for (const g of n.values()) {
                        let e = 0;
                        for (const M of g) e < TimerSystem_1.MIN_TIME ? this.y8f(u, M, l, o) : TimerSystem_1.TimerSystem.Delay(() => {
                            this.y8f(u, M, l, o)
                        }, Math.min(e, TimerSystem_1.MAX_TIME)), e += S
                    }
                    for (const f of a) this.y8f(u, f, l, o)
                })
            }
        }
    }
    static p8f(e, t, i, r) {
        var o, n, a = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritDataByPlayerIdAndConfigId(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), t.r6n, t.A5n);
        a ? t.oom ? (o = t.oom.rom, n = t.oom.c5n, i = new SunSpiritFlyingToGearState_1.SunSpiritFlyingToGearState(a, i, r, o, n, () => {
            this.w$m(e, t)
        }), a.StopAllAndSetNextSunSpiritState(i)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: 操作协议内容有误", ["SpiritConfigId", t.A5n]), this.w$m(e, t)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: 执行操作，未找到日灵数据", ["SpiritConfigId", t.A5n]), this.w$m(e, t))
    }
    static y8f(e, t, i, r) {
        var o, n, a = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritDataByPlayerIdAndConfigId(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), t.r6n, t.A5n);
        a ? t.oom ? (o = t.oom.rom, n = t.oom.c5n, i = new SunSpiritFlyingToPlayerState_1.SunSpiritFlyingToPlayerState(a, i, r, o, n, () => {
            this.w$m(e, t)
        }), a.StopAllAndSetNextSunSpiritState(i)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: 操作协议内容有误", ["SpiritConfigId", t.A5n]), this.w$m(e, t)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: 执行操作，未找到日灵数据", ["SpiritConfigId", t.A5n]), this.w$m(e, t))
    }
    static ism(e) {
        this.Knm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 执行操作完成", ["RelatedSceneItemId", e.F4n], ["OperationType", e.aom], ["SpiritConfigs", e.nom]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 执行操作完成", ["OperationType", e.aom]);
        var t = Protocol_1.Aki.Protocol.eom.create();
        t.w5n = e.w5n, t.c5n = e.c5n, t.W5n = e.W5n, Net_1.Net.Send(24694, t)
    }
    static w$m(e, t) {
        var i = this.L$m.get(e);
        if (i)
            if (i.has(t)) {
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 执行操作，单个日灵执行操作完成", ["RelatedSceneItemId", e.F4n], ["OperationType", e.aom], ["SunSpiritConfigId", t.A5n]), i.delete(t), 0 === i.size) {
                    if (this.L$m.delete(e), e.aom === Protocol_1.Aki.Protocol.lom.Proto_Fly)
                        for (const r of e.nom) ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(r, !0);
                    this.ism(e)
                }
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: 执行操作，单个日灵执行操作完成回调时，发现所执行的操作已非活跃", ["RelatedSceneItemId", e.F4n], ["OperationType", e.aom], ["SunSpiritConfigId", t.A5n]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: 执行操作，单个日灵执行操作完成回调时，发现所属的操作列表已非活跃", ["RelatedSceneItemId", e.F4n], ["OperationType", e.aom], ["SunSpiritConfigId", t.A5n])
    }
}
exports.SunSpiritController = SunSpiritController, (_a = SunSpiritController).nye = () => {
    var e = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId();
    if (e) {
        var t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)?.GetComponent(215);
        if (t) {
            for (const r of ENABLE_TAGS) {
                var i = t.ListenForTagAddOrRemove(r, _a.P$m);
                i && _a.Cer.push(i)
            }
            _a.b$m()
        }
    }
}, SunSpiritController.Cer = [], SunSpiritController.P$m = () => {
    _a.b$m()
}, SunSpiritController.esm = 0, SunSpiritController.R$m = [], SunSpiritController.Xnm = e => {
    _a.Knm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表初始化", ["SpiritConfigs", e.som]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表初始化");
    for (const t of e.som) ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(t, !0)
}, SunSpiritController.Ynm = e => {
    e = e.som;
    e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 收集", ["SpiritConfigId", e.A5n]), ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(e, !0))
}, SunSpiritController.znm = e => {
    _a.Knm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表更新", ["SpiritConfigs", e.som]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 列表更新");
    for (const t of e.som) ModelManager_1.ModelManager.SunSpiritModel?.AddOrUpdateSunSpiritDataByPb(t, !0)
}, SunSpiritController.Jnm = e => {
    switch (_a.Knm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 执行操作", ["RelatedSceneItemId", e.F4n], ["OperationType", e.aom], ["SpiritConfigs", e.nom]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 执行操作", ["OperationType", e.aom]), _a.L$m.set(e, new Set(e.nom)), e.aom) {
        case Protocol_1.Aki.Protocol.lom.Proto_Fly:
            _a.C8f(e);
            break;
        case Protocol_1.Aki.Protocol.lom.Proto_Back:
            _a.v8f(e)
    }
}, SunSpiritController.L$m = new Map, SunSpiritController.Zpe = e => {
    ModelManager_1.ModelManager.SunSpiritModel?.GetAllSunSpiritDataByPlayerIdAndAreaId(ModelManager_1.ModelManager.CreatureModel?.GetPlayerId(), ModelManager_1.ModelManager.AreaModel?.AreaInfo?.AreaId, !0, void 0, _a.R$m);
    for (const i of _a.R$m) {
        var t;
        4 === i.GetSunSpiritState().StateType && (t = i.GetSunSpiritPerform()) instanceof SunSpiritCrowdPerform_1.SunSpiritCrowdPerform && t.OnBattleStateChanged(e)
    }
};
//# sourceMappingURL=SunSpiritController.js.map