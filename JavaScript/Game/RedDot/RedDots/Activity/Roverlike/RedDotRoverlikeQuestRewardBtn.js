"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotRoverlikeQuestRewardBtn = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder");
RedDotBase_1 = require("../../../RedDotBase");
class RedDotRoverlikeQuestRewardBtn extends RedDotBase_1.RedDotBase
{
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.RoverlikeQuestTaskUpdate]
    }
    OnCheck()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        return !!e && e.QuestData.HasRedDot()
    }
}
exports.RedDotRoverlikeQuestRewardBtn = RedDotRoverlikeQuestRewardBtn;
//# sourceMappingURL=RedDotRoverlikeQuestRewardBtn.js.map
