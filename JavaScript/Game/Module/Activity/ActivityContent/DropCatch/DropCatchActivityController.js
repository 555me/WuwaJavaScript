"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchActivityController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    DropCatchActivityData_1 = require("./DropCatchActivityData"),
    DropCatchSubView_1 = require("./DropCatchSubView");
class DropCatchActivityController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.dtC = e => {
            var t;
            e && e.WZg && (t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(DropCatchActivityController.ActivityId)) && (t.OnLevelRewardUpdateNotify(e.WZg), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DropCatchActivityRewardUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, DropCatchActivityController.ActivityId))
        }
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(23240, this.dtC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(23240)
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_ActivityMainGoldCatch"
    }
    OnCreateSubPageComponent(e) {
        return new DropCatchSubView_1.DropCatchSubView
    }
    OnCreateActivityData(e) {
        return DropCatchActivityController.ActivityId = e.s5n, new DropCatchActivityData_1.DropCatchActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    static RequestLevelReward(e) {
        var t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(DropCatchActivityController.ActivityId);
        if (t) {
            var r = Protocol_1.Aki.Protocol.FZg.create(),
                o = (r.KZg = e, t.GetLevelData(e));
            if (o) {
                var i = [];
                for (let e = 0; e < o.RewardStates.length; e++) 1 === o.RewardStates[e] && i.push(e);
                r.KIf = i, Net_1.Net.Call(29379, r, e => {
                    e && e.fMs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.fMs, 21199)
                })
            }
        }
    }
    static IsNewRoleClicked(e) {
        return !ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_DropCatchRoleClickDetail)?.Has(e)
    }
    static SetNewRoleClicked(e) {
        var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_DropCatchRoleClickDetail);
        t?.Has(e) || (t.Add(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DropCatchActivityRewardUpdate))
    }
    async OnOpenSubView(e, t) {
        return "DropCatchLevelSelectView" === e && UiManager_1.UiManager.OpenView("DropCatchLevelSelectView"), Promise.resolve(!0)
    }
    CheckLevelCompleted(e) {
        var t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(DropCatchActivityController.ActivityId);
        return t ? t.CheckLevelCompleted(e) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "找不到对应活动信息", ["ActivityId", DropCatchActivityController.ActivityId]), !1)
    }
    CheckLevelUnlock(e) {
        var t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(DropCatchActivityController.ActivityId);
        return t ? t.GetLevelData(e)?.IsUnlock ?? !1 : (Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "找不到对应活动信息", ["ActivityId", DropCatchActivityController.ActivityId]), !1)
    }
    SetPreferredOpenLevel(e) {
        var t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(DropCatchActivityController.ActivityId);
        t && t.SetPreferredOpenLevel(e)
    }
    CheckIfActivityClose(e) {
        var t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(DropCatchActivityController.ActivityId);
        return t ? ((t = t.CheckIfClose()) && e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_ErrCoinCatchNotOpen"), t) : (e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_ErrCoinCatchNotOpen"), !0)
    }
}(exports.DropCatchActivityController = DropCatchActivityController).ActivityId = 0;
//# sourceMappingURL=DropCatchActivityController.js.map