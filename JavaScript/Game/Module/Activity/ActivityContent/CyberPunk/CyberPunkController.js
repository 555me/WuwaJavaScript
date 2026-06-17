"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberPunkController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    CyberPunkData_1 = require("./CyberPunkData"),
    CyberPunkSubView_1 = require("./CyberPunkSubView");
class CyberPunkController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.JWp = e => {
                var t = this.GetCurrentActivityDataStatic();
                t && (void 0 !== e.Mfg && (t.AddUnlockedFunctionId(e.Mfg), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnCyberPunkItemUnLock)), e.vlu && t.RefreshSingleTaskData(e
                    .vlu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnCyberPunkTaskRefresh))
            }, this.sXp = e => {
                var t = this.GetCurrentActivityDataStatic();
                t && t.AddPreUnlockedQuestIds(e.L$p)
            }
        }
        OnOpenView(e) {}
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        OnGetActivityResource(e) {
            return "UiItem_ActivityGuideCyberpunk"
        }
        OnCreateSubPageComponent(e) {
            return new CyberPunkSubView_1.CyberPunkSubView
        }
        OnCreateActivityData(e) {
            return CyberPunkController.CurrentActivityId = e.s5n, new CyberPunkData_1.CyberPunkData
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(22951, this.JWp), Net_1.Net.Register(29896, this.sXp)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(22951), Net_1.Net.UnRegister(29896)
        }
        GetCurrentActivityDataStatic() {
            var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks
                .Proto_EdgeRunnerActivity);
            if (e && 0 !== e.length) return e[0]
        }
        RequestScoreReward(t, r) {
            var e = Protocol_1.Aki.Protocol.t8p.create();
            e.u8p = t, Net_1.Net.Call(18584, e, e => {
                e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 16456) : ((e = this
                            .GetCurrentActivityDataStatic()) && (e.UpdateRewardScoreId(t), EventSystem_1
                            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e
                                .Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .ActivityViewRefreshCurrent, e.Id), EventSystem_1.EventSystem.Emit(
                                EventDefine_1.EEventName.OnCyberPunkTaskRefresh)), 0 < (e = e
                            ?.GetClaimableTaskIds() ?? [])
                        .length && this.RequestTaskReward(e), r?.()))
            })
        }
        RequestTaskReward(n, o) {
            var e = Protocol_1.Aki.Protocol.o8p.create(),
                t = (e.B6n = n, this.GetCurrentActivityDataStatic());
            t && (e.w6n = t.Id), Net_1.Net.Call(28036, e, e => {
                if (e)
                    if (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 21140);
                    else {
                        var t = this.GetCurrentActivityDataStatic();
                        if (t) {
                            for (const r of n) t.MarkTaskAsClaimed(r);
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                    .RefreshCommonActivityRedDot, t.Id), EventSystem_1.EventSystem.Emit(
                                    EventDefine_1.EEventName.ActivityViewRefreshCurrent, t.Id),
                                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                    .OnCyberPunkTaskRefresh)
                        }
                        o?.()
                    }
            })
        }
        PreOpenStoryFunction(e, t) {
            var r = Protocol_1.Aki.Protocol.Z6p.create();
            r.d6n = e, Net_1.Net.Call(24501, r, e => {
                e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 29834) : t?.())
            })
        }
        GetCurrentActivityData() {
            var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks
                .Proto_EdgeRunnerActivity);
            let t = void 0;
            return t = e ? e[0] : t
        }
        GetTimeVisibleAndRemainTimeText() {
            var e, t = this.GetCurrentActivityData();
            return t && ([t, e] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(t), t) ? e :
                ""
        }
    }(exports.CyberPunkController = CyberPunkController)
    .CurrentActivityId = 0;
//# sourceMappingURL=CyberPunkController.js.map
