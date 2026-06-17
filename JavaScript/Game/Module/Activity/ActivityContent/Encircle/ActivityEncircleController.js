"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityEncircleController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RewardData_1 = require("../../../ItemReward/RewardData/RewardData"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityEncircleData_1 = require("./ActivityEncircleData"),
    ActivityEncircleSubView_1 = require("./ActivityEncircleSubView"),
    EncirclePlayLevelController_1 = require("./EncirclePlayLevelController");
class ActivityEncircleController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.kTg = e => {
                for (const r of e.mps) ActivityEncircleController.GetEncircleData()
                    .UpdateChallengeInfo(r)
            }
        }
        OnOpenView(e) {}
        OnRegisterNetEvent() {
            Net_1.Net.Register(19895, this.kTg)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(19895)
        }
        OnGetActivityResource(e) {
            return "UiItem_ActivityEncircleMain"
        }
        OnCreateSubPageComponent(e) {
            return new ActivityEncircleSubView_1.ActivityEncircleSubView
        }
        OnCreateActivityData(e) {
            return ActivityEncircleController.ActivityId = e.s5n, new ActivityEncircleData_1.ActivityEncircleData
        }
        static GetEncircleData() {
            var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks
                .Proto_Encircle);
            let r = void 0;
            return r = e ? e[0] : r
        }
        BuildRewardData(e) {
            var r = EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance()
                .GetCurrentChallengeId(),
                t = ActivityEncircleController.GetEncircleData(),
                t = {
                    IsSuccess: !0,
                    Score: EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance()
                        .GetTotalRound(),
                    RecordScore: t ? t.GetChallengeRecord(r) : 0,
                    CommonItems: e,
                    Type: 3,
                    ViewName: "EncircleResultView"
                };
            return new RewardData_1.RewardData(t)
        }
        static GetRedPointShow() {
            var e = ActivityEncircleController.ActivityId,
                e = ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleGroups(e);
            if (e) {
                var r = ActivityEncircleController.GetEncircleData();
                if (r)
                    for (const t of e)
                        if (r.CheckGroupRedPointShow(t.Id)) return !0
            }
            return !1
        }
        static SendCompleteRequest(e, r) {
            Net_1.Net.Call(19393, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21250), r())
            })
        }
        static SendEnterRequest(e, r) {
            Net_1.Net.Call(18133, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21250), r())
            })
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
    }(exports.ActivityEncircleController = ActivityEncircleController)
    .ActivityId = 0;
//# sourceMappingURL=ActivityEncircleController.js.map
