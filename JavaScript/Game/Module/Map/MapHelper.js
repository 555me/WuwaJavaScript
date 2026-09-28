"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MapHelper = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
ActivityDoubleRewardController_1 = require("../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController");
ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController");
MapUtil_1 = require("./MapUtil");
class MapHelper
{
    static IsRecallContextMismatched(e)
    {
        e = 1 === ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e)?.MarkFuncType;
        return !!ModelManager_1.ModelManager.RecallQuestModel?.IsInRecallInstance() != e
    }
    static CheckAndShowCrossMapTips(e, r, a, i)
    {
        e = ModelManager_1.ModelManager.MapModel.GetMarkMapConfigId(e, r);
        r = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        if (MapUtil_1.MapUtil.IsDungeonDiffWorld(e, r))
        {
            if (void 0 !== a && 0 < a)
            {
                r = this.GetLevelOneAreaNameLocalTextId(a);
                if (!StringUtils_1.StringUtils.IsBlank(r)) return a = ConfigManager_1.ConfigManager.AreaConfig.GetAreaLocalName(r), void ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("CrossMapMainTips", a)
            }
            r = MapUtil_1.MapUtil.GetMapNameByInstanceId(e, i);
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("CrossMapMainTips", r)
        }
    }
    static GetLevelOneAreaNameLocalTextId(e)
    {
        var r = ConfigManager_1.ConfigManager.AreaConfig.GetLevelOneAreaId(e);
        r = 0 !== r ? r : e;
        return ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(r)?.Title ?? ""
    }
    static GetDoubleRestAndMaxTimes(e)
    {
        if (1 === e.MarkConfig.RelativeSubType)
        {
            var a = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetDungeonUpActivity([3], !1);
            i = void 0 !== a;
            let e = 0;
            r = 0;
            if (a && (a = a.GetNumTxtAndParam(); e = a[1]; r = a[2]), i) return [i, e, r, 0 < e ? "Reward_doubling_time" : "Reward_doubling_end", "Double_reward_tips_02"]
        }
        a = 0 !== (a = e.MarkConfig.RelativeId) ? a : ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetEntranceIdByMarkId(e.MarkConfigId);
        return ModelManager_1.ModelManager.ActivityRegressModel.DungeonHasDoubleDropTimes(a, 21) || ModelManager_1.ModelManager.ActivityRegressModel.LevelPlayHasDoubleDropTimes(a, 21) ? ModelManager_1.ModelManager.ActivityRegressModel.GetDetectionDoubleDropTuple(21) : ModelManager_1.ModelManager.ActivityRegressModel.DungeonHasDoubleDropTimes(a, 7) || ModelManager_1.ModelManager.ActivityRegressModel.LevelPlayHasDoubleDropTimes(a, 7) ? ModelManager_1.ModelManager.ActivityRegressModel.GetDetectionDoubleDropTuple(7) : [!1, 0, 0, "", ""]
    }
}
exports.MapHelper = MapHelper;
//# sourceMappingURL=MapHelper.js.map
