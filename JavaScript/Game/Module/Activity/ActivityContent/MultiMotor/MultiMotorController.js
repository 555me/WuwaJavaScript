"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    MultiMotorData_1 = require("./MultiMotorData"),
    MultiMotorSubView_1 = require("./MultiMotorSubView");
class MultiMotorController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.Io0 = !1, this.f60 = !1, this.nye = () => {
            var e, t;
            this.CheckInMultiMotorParkourDungeon() && !UiManager_1.UiManager.IsViewOpen(
                "MultiMotorMainView") && (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
                e = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorMultiParkourLevelByInstId(e),
                (t = this.wPu(e.ActivityId)) ? (t.InitLevelRankData(), t = t.LevelDataMap.get(e.Id),
                    UiManager_1.UiManager.OpenView("MultiMotorMainView", t)) : this.Io0 = !0)
        }, this.Zt0 = e => {
            e = e.ijp;
            UiManager_1.UiManager.OpenView("MultiMotorSettlementView", e), UiManager_1.UiManager.IsViewShow(
                "MultiMotorMainView") && UiManager_1.UiManager.CloseView("MultiMotorMainView")
        }, this.ei0 = e => {
            e.Spp.forEach(e => {
                ModelManager_1.ModelManager.MultiMotorModel.ActivityData?.LevelBattleRankMap.set(e
                    .W5n, e.cJ_)
            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MultiMotorRankInfoRefresh)
        }, this.ti0 = e => {
            var t, r, o = ModelManager_1.ModelManager.MultiMotorModel?.ActivityData;
            if (o) {
                e.aGs && (t = e.aGs, (r = o.LevelDataMap.get(e.aGs.gG_)) ? r.RefreshByLevelInfo(t) : ((r =
                        new MultiMotorData_1.MultiMotorLevelData(t.gG_))
                    .RefreshByLevelInfo(t), o.LevelDataMap.set(t.gG_, r)));
                for (const M of e.E$s?.ZHp ?? []) {
                    var n = o.TaskDataMap.get(-M.gps);
                    n ? n.RefreshByTaskInfo(M) : ((n = new MultiMotorData_1.MultiMotorTaskData(-M.gps))
                        .LevelId = -1, o.TaskDataMap.set(-M.gps, n))
                }
                for (const _ of e.E$s?.JHp ?? []) {
                    var i, a = o.TaskDataMap.get(_.gps);
                    a ? a.RefreshByTaskInfo(_) : (a = new MultiMotorData_1.MultiMotorTaskData(_.gps), i =
                        ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorLevelTaskByTaskId(_.gps),
                        a.LevelId = i?.LevelId ?? 0, o.TaskDataMap.set(_.gps, a))
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 5, "联机摩托跑酷活动数据不存在")
        }, this.Br0 = e => {
            ModelManager_1.ModelManager.MultiMotorModel.StartFlowTime = MathUtils_1.MathUtils.LongToNumber(e
                    .cps), UiManager_1.UiManager.IsViewOpen("MultiMotorMainView") ? EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.MultiMotorStart) : this.f60 = !0
        }, this.kr0 = e => {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MultiMotorPassLine, e.W5n)
        }, this.qr0 = e => {
            for (const t of e.Spp)
                for (const r of t.kzp) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .MultiMotorBuffRefresh, t.W5n, r)
        }
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiView_ActivityMotorRace"
    }
    OnCreateSubPageComponent(e) {
        return new MultiMotorSubView_1.MultiMotorSubView
    }
    OnCreateActivityData(e) {
        return ModelManager_1.ModelManager.MultiMotorModel.ActivityId = e.s5n, new MultiMotorData_1
            .MultiMotorData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnInit() {
        return !0
    }
    OnClear() {
        return !0
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(28182, this.Zt0), Net_1.Net.Register(19001, this.ei0), Net_1.Net.Register(15373, this
                .ti0), Net_1.Net.Register(25761, this.Br0), Net_1.Net.Register(18770, this.kr0), Net_1.Net
            .Register(25542, this.qr0)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(28182), Net_1.Net.UnRegister(19001), Net_1.Net.UnRegister(15373), Net_1.Net
            .UnRegister(25761), Net_1.Net.UnRegister(18770), Net_1.Net.UnRegister(25542)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    OnMultiMotorDataInit() {
        this.Io0 && (this.Io0 = !1, this.nye())
    }
    OnMultiMotorMainViewOpened() {
        this.f60 && (this.f60 = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MultiMotorStart))
    }
    async OnOpenSubView(e, t) {
        return "MultiMotorChoseLevelView" === e ? !!await UiManager_1.UiManager.OpenViewAsync(
            "MultiMotorChoseLevelView") : Promise.resolve(!1)
    }
    CheckInMultiMotorParkourDungeon() {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), 57 === ConfigManager_1.ConfigManager
            .InstanceDungeonConfig.GetConfig(e)
            ?.InstSubType)
    }
    wPu(e) {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(e)
    }
    MotorOnlineProgressReportPush(e, t) {
        var r = new Protocol_1.Aki.Protocol.ppp;
        r.r6n = e, r.nvs = t, Net_1.Net.Send(27876, r)
    }
    MotorOnlineRewardRequest(e) {
        const r = e < 0,
            o = r ? ModelManager_1.ModelManager.MultiMotorModel.ActivityData : this.wPu(ConfigManager_1
                .ConfigManager.MultiMotorConfig.GetMotorMultiParkourLevelById(e)
                .ActivityId);
        if (o) {
            var t, n, i = new Protocol_1.Aki.Protocol.jHp;
            const a = [];
            for ([t, n] of o.TaskDataMap) r && n.IsGlobalTask && n.IsFinished ? a.push(-t) : r || n
                .IsGlobalTask || n.LevelId !== e || !n.IsFinished || a.push(t);
            i.cOl = a, i.k6n = r ? Protocol_1.Aki.Protocol.hjp.Proto_GlobalReward : Protocol_1.Aki.Protocol.hjp
                .Proto_LevelReward, Net_1.Net.Call(18176, i, e => {
                    if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25264);
                    else {
                        for (const t of a) o.TaskDataMap.get(r ? -t : t)
                            ?.RefreshState(2);
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MultiMotorRefresh),
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .RefreshCommonActivityRedDot, o.Id)
                    }
                })
        } else Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 5, "联机摩托跑酷活动数据不存在")
    }
}
exports.MultiMotorController = MultiMotorController;
//# sourceMappingURL=MultiMotorController.js.map
