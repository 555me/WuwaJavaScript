"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityTetrisController = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../../ActivityControllerBase"),
    TetrisUtils_1 = require("../TetrisUtils"),
    ActivityTetrisData_1 = require("./ActivityTetrisData"),
    ActivityTetrisSubView_1 = require("./ActivityTetrisSubView");
class ActivityTetrisController extends ActivityControllerBase_1.ActivityControllerBase {
    OnOpenView(e) {}
    OnRegisterNetEvent() {}
    OnUnRegisterNetEvent() {}
    OnGetActivityResource(e) {
        return "UiItem_ActivityCube"
    }
    OnCreateSubPageComponent(e) {
        return new ActivityTetrisSubView_1.ActivityTetrisSubView
    }
    OnCreateActivityData(e) {
        return ActivityTetrisController.ActivityId = e.s5n, new ActivityTetrisData_1.ActivityTetrisData
    }
    static SendCompleteRequest(e, t) {
        Net_1.Net.Call(16464, e, e => {
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 26964), t) && t()
        })
    }
    static GetRedPointShow() {
        var e = ActivityTetrisController.ActivityId,
            e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetAllGroupByActivityId(e);
        if (e) {
            var t = ActivityTetrisController.GetTetrisData();
            if (t)
                for (const r of e)
                    if (t.CheckGroupRedPointShow(r.ChallengeIds)) return !0
        }
        return !1
    }
    static GetTetrisData() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_TetrisActivity);
        let t = void 0;
        return t = e ? e[0] : t
    }
    static GetAllLevelSelectData() {
        var e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetAllGroupByActivityId(ActivityTetrisController.ActivityId);
        const t = ActivityTetrisController.GetTetrisData();
        return t ? e.filter(e => {
            e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(e.ChallengeIds[0]);
            return !e || !TetrisUtils_1.TetrisUtils.IsEggLevel(e) || t.CheckPreChallengeComplete(e.Id)
        }) : e
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    async OnOpenSubView(e, t) {
        return "TetrisSelectLevelView" === e ? !!await UiManager_1.UiManager.OpenViewAsync("TetrisSelectLevelView", 1) : Promise.resolve(!1)
    }
}(exports.ActivityTetrisController = ActivityTetrisController).ActivityId = 0;
//# sourceMappingURL=ActivityTetrisController.js.map