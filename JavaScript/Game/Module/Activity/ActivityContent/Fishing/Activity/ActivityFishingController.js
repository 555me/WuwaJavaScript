"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFishingController = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    ActivityControllerBase_1 = require("../../../ActivityControllerBase"),
    ActivityFishingData_1 = require("./ActivityFishingData"),
    ActivityFishingDefine_1 = require("./ActivityFishingDefine"),
    ActivityFishingSubView_1 = require("./View/ActivityFishingSubView");
class ActivityFishingController extends ActivityControllerBase_1.ActivityControllerBase {
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnOpenView(e) {
        if (ModelManager_1.ModelManager.GameModeModel.IsMulti) ScrollingTipsController_1.ScrollingTipsController
            .ShowTipsByTextId("CantUseInMultiplayerMode");
        else if (e.GetPreGuideQuestFinishState()) {
            let e = ModelManager_1.ModelManager.FishingModel.GetShipData()
                .GetLastPortId();
            e <= 0 && (e = ActivityFishingDefine_1.DEFAULT_PORT_ID);
            var i = ConfigManager_1.ConfigManager.FishingConfig.GetFishingPortConfig(e);
            ControllerHolder_1.ControllerHolder.WorldMapController.FocalMarkItem(34, i.MarkId)
        } else i = e.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", i)
    }
    OnGetActivityResource(e) {
        return "UiItem_FishingActivity"
    }
    OnCreateSubPageComponent(e) {
        return new ActivityFishingSubView_1.ActivityFishingSubView
    }
    OnCreateActivityData(e) {
        return new ActivityFishingData_1.ActivityFishingData
    }
    OnShowActivityFirstUnlockView(e) {
        UiManager_1.UiManager.OpenView("FishingActivityUnlockView")
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FishingRefreshHandBookRewardView,
            ActivityFishingController.PWa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .UnLockGoods, ActivityFishingController.y9_)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FishingRefreshHandBookRewardView,
            ActivityFishingController.PWa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .UnLockGoods, ActivityFishingController.y9_)
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(25742, ActivityFishingController.ZP_), Net_1.Net.Register(22541,
            ActivityFishingController.ex_), Net_1.Net.Register(28418, ActivityFishingController.tx_)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(25742), Net_1.Net.UnRegister(22541), Net_1.Net.UnRegister(28418)
    }
    static GetCurrentActivityData() {
        var e = ModelManager_1.ModelManager.ActivityModel?.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol
            .uks.Proto_FishingActivity);
        let i = void 0;
        return e?.forEach(e => {
            i = e
        }), i
    }
    static FishingActivityLimitRewardRequest(e) {
        var i = new Protocol_1.Aki.Protocol.ky_;
        i.gps = e, Net_1.Net.Call(23424, i, e => {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24928)
        })
    }
    static FishingActivityMilestoneRewardRequest(e) {
        var i = new Protocol_1.Aki.Protocol.Oy_,
            t = this.GetCurrentActivityData();
        t && (i.w6n = t.Id, i.KM_ = e, Net_1.Net.Call(27900, i, e => {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26042)
        }))
    }
}
exports.ActivityFishingController = ActivityFishingController, (_a = ActivityFishingController)
    .ZP_ = e => {
        var i = _a.GetCurrentActivityData();
        i && (i.RefreshLimitTimeTaskDataList(e.E$s, !0), i.RefreshActivityRedDotState())
    }, ActivityFishingController.ex_ = e => {
        var i = _a.GetCurrentActivityData();
        i && (i.RefreshMilestoneReward(e.WM_, !0), i.RefreshActivityRedDotState())
    }, ActivityFishingController.tx_ = e => {
        var i = _a.GetCurrentActivityData();
        i && (i.MilestoneRewardItemAccumulate = e.QM_)
    }, ActivityFishingController.y9_ = e => {
        e.has(209) && _a.PWa()
    }, ActivityFishingController.PWa = () => {
        var e = _a.GetCurrentActivityData();
        e && e.RefreshActivityRedDotState()
    };
//# sourceMappingURL=ActivityFishingController.js.map
