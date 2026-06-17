"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.ActivityTimePointRewardController = exports.TIME_AWARD_2026_SEASON2_ACTIVITY_ID = exports
    .TIME_AWARD_SEASON4_ACTIVITY_ID = exports.TIME_AWARD_SEASON2_ACTIVITY_ID = exports.TIME_AWARD_SEASON1_ACTIVITY_ID =
    void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    AnniversaryCelebrationAwardSubView_1 = require("../CelebrationAward/AnniversaryCelebrationAwardSubView"),
    CelebrationAwardSubView_1 = require("../CelebrationAward/CelebrationAwardSubView"),
    MoonCelebrationAwardSubView_1 = require("../CelebrationAward/MoonCelebrationAwardSubView"),
    ActivitySubViewTimePointReward_1 = require("./ActivitySubViewTimePointReward"),
    ActivityTimePointRewardData_1 = require("./ActivityTimePointRewardData");
exports.TIME_AWARD_SEASON1_ACTIVITY_ID = 102000001, exports.TIME_AWARD_SEASON2_ACTIVITY_ID = 102000002, exports
    .TIME_AWARD_SEASON4_ACTIVITY_ID = 102000004, exports.TIME_AWARD_2026_SEASON2_ACTIVITY_ID = 102000005;
class ActivityTimePointRewardController extends ActivityControllerBase_1.ActivityControllerBase {
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return e.Id === exports.TIME_AWARD_SEASON1_ACTIVITY_ID ? "UiItem_ActivityTimePointReward" : e.Id ===
            exports.TIME_AWARD_SEASON2_ACTIVITY_ID ? "UiItem_WelfareInfoA" : e.Id === exports
            .TIME_AWARD_SEASON4_ACTIVITY_ID ? "UiItem_WelfareBgC" : e.Id === exports
            .TIME_AWARD_2026_SEASON2_ACTIVITY_ID ? "UiItem_WelfareInfoB" : "UiItem_ActivityTimePointReward"
    }
    OnCreateSubPageComponent(e) {
        return new(e.Id === exports.TIME_AWARD_SEASON1_ACTIVITY_ID ? ActivitySubViewTimePointReward_1
            .ActivitySubViewTimePointReward : e.Id === exports.TIME_AWARD_SEASON2_ACTIVITY_ID ?
            CelebrationAwardSubView_1.CelebrationAwardSubView : e.Id === exports
            .TIME_AWARD_SEASON4_ACTIVITY_ID ? MoonCelebrationAwardSubView_1.MoonCelebrationAwardSubView : e
            .Id === exports.TIME_AWARD_2026_SEASON2_ACTIVITY_ID ? AnniversaryCelebrationAwardSubView_1
            .AnniversaryCelebrationAwardSubView : ActivitySubViewTimePointReward_1
            .ActivitySubViewTimePointReward)
    }
    OnCreateActivityData(e) {
        return new ActivityTimePointRewardData_1.ActivityTimePointRewardData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    static GetRewardById(r, t) {
        var e = Protocol_1.Aki.Protocol.RYs.create();
        e.s5n = t, Net_1.Net.Call(24510, e, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24653) : ModelManager_1.ModelManager
                .ActivityModel.GetActivityById(r)
                .SetRewardToGotState(t)
        })
    }
}
exports.ActivityTimePointRewardController = ActivityTimePointRewardController;
//# sourceMappingURL=ActivityTimePointRewardController.js.map
