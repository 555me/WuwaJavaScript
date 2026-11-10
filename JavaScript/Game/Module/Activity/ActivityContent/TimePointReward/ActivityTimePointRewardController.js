"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityTimePointRewardController = exports.CHECK_IN_REWARD_ACTIVITY_ID = exports.TIME_AWARD_2026_SEASON2_ACTIVITY_ID = exports.TIME_AWARD_SEASON4_ACTIVITY_ID = exports.TIME_AWARD_SEASON2_ACTIVITY_ID = exports.TIME_AWARD_SEASON1_ACTIVITY_ID = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
AnniversaryCelebrationAwardSubView_1 = require("../CelebrationAward/AnniversaryCelebrationAwardSubView");
CelebrationAwardSubView_1 = require("../CelebrationAward/CelebrationAwardSubView");
MoonCelebrationAwardSubView_1 = require("../CelebrationAward/MoonCelebrationAwardSubView");
ActivitySubViewCheckInReward_1 = require("../CheckInReward/ActivitySubViewCheckInReward");
ActivitySubViewTimePointReward_1 = require("./ActivitySubViewTimePointReward");
ActivityTimePointRewardData_1 = require("./ActivityTimePointRewardData");
exports.TIME_AWARD_SEASON1_ACTIVITY_ID = 102000001;
exports.TIME_AWARD_SEASON2_ACTIVITY_ID = 102000002;
exports.TIME_AWARD_SEASON4_ACTIVITY_ID = 102000004;
exports.TIME_AWARD_2026_SEASON2_ACTIVITY_ID = 102000005;
exports.CHECK_IN_REWARD_ACTIVITY_ID = 102000009;
class ActivityTimePointRewardController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.wuM = e =>
        {
            var r = ModelManager_1.ModelManager.ActivityModel.GetActivityById(exports.CHECK_IN_REWARD_ACTIVITY_ID);
            null != r && (r.OnTimePointRewardUpdate(e.R5n, exports.CHECK_IN_REWARD_ACTIVITY_ID), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent, r.Id))
        }
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return e.Id === exports.TIME_AWARD_SEASON1_ACTIVITY_ID ? "UiItem_ActivityTimePointReward" : e.Id === exports.TIME_AWARD_SEASON2_ACTIVITY_ID ? "UiItem_WelfareInfoA" : e.Id === exports.TIME_AWARD_SEASON4_ACTIVITY_ID ? "UiItem_WelfareBgC" : e.Id === exports.TIME_AWARD_2026_SEASON2_ACTIVITY_ID ? "UiItem_WelfareInfoB" : e.Id === exports.CHECK_IN_REWARD_ACTIVITY_ID ? "UiItem_Welfare37" : "UiItem_ActivityTimePointReward"
    }
    OnCreateSubPageComponent(e)
    {
        return new(e.Id === exports.TIME_AWARD_SEASON1_ACTIVITY_ID ? ActivitySubViewTimePointReward_1.ActivitySubViewTimePointReward : e.Id === exports.TIME_AWARD_SEASON2_ACTIVITY_ID ? CelebrationAwardSubView_1.CelebrationAwardSubView : e.Id === exports.TIME_AWARD_SEASON4_ACTIVITY_ID ? MoonCelebrationAwardSubView_1.MoonCelebrationAwardSubView : e.Id === exports.TIME_AWARD_2026_SEASON2_ACTIVITY_ID ? AnniversaryCelebrationAwardSubView_1.AnniversaryCelebrationAwardSubView : e.Id === exports.CHECK_IN_REWARD_ACTIVITY_ID ? ActivitySubViewCheckInReward_1.ActivitySubViewCheckInReward : ActivitySubViewTimePointReward_1.ActivitySubViewTimePointReward)
    }
    OnCreateActivityData(e)
    {
        return new ActivityTimePointRewardData_1.ActivityTimePointRewardData
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(21826; this.wuM)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(21826)
    }
    GetRewardById(r, t)
    {
        var e = Protocol_1.Aki.Protocol.RYs.create();
        e.s5n = t, Net_1.Net.Call(25635, e; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18317) : ModelManager_1.ModelManager.ActivityModel.GetActivityById(r).SetRewardToGotState(t)
        })
    }
    GetBatchRewardById(i, o)
    {
        var e = Protocol_1.Aki.Protocol.rkS.create();
        e.w6n = i;
        e.BVn = o, Net_1.Net.Call(28173, e; e =>
        {
            if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18317);
            else
            {
                var r = ModelManager_1.ModelManager.ActivityModel.GetActivityById(i);
                for (const t of o) r.SetRewardToGotState(t)
            }
        })
    }
}
exports.ActivityTimePointRewardController = ActivityTimePointRewardController;
//# sourceMappingURL=ActivityTimePointRewardController.js.map
