"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorChallengeItem = exports.RoadBookTaskLockItem = exports.RoadBookTaskNormalItem = void 0;
const UE = require("ue");
LevelGeneralCommons_1 = require("../../../../../LevelGamePlay/LevelGeneralCommons");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
ActivitySmallItemGrid_1 = require("../../UniversalComponents/ActivitySmallItemGrid");
ActivityButtonItem_1 = require("../../UniversalComponents/Functional/ActivityButtonItem");
class RoadBookTaskItemBase extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor(t)
    {

        super();
        this.ActivityBaseData = t;
        this.RewardScrollView = void 0;
        this.ButtonItem = void 0;
        this.RewardButtonItem = void 0;
        this.TaskData = void 0;
        this.sGe = () =>
        {

            return new ActivitySmallItemGrid_1.ActivitySmallItemGrid
        };
        this.OnClickedButton = () =>
        {};
        this.OnClickedRewardButton = () =>
        {}
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        var t = this.GetItem(4);
        t = (this.ButtonItem = new ActivityButtonItem_1.ActivityButtonItem, await this.ButtonItem.CreateByActorAsync(t.GetOwner()); this.ButtonItem.SetFunction(this.OnClickedButton); this.GetItem(7));
        this.RewardButtonItem = new ActivityButtonItem_1.ActivityButtonItem, await this.RewardButtonItem.CreateByActorAsync(t.GetOwner());
        this.RewardButtonItem.SetFunction(this.OnClickedRewardButton)
    }
    OnStart()
    {

        this.RewardScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.sGe);
        this.ButtonItem.SetLocalTextNew("MapTravelJump_Text");
        this.RewardButtonItem.SetLocalTextNew("MapTravelGetReward_Text")
    }
    Refresh(t)
    {

        this.TaskData = t
    }
}
class RoadBookTaskNormalItem extends RoadBookTaskItemBase
{

    constructor()
    {

        super(...arguments);
        this.TaskData = void 0;
        this.D8u = void 0;
        this.OnClickedButton = () =>
        {

            var t = ConfigManager_1.ConfigManager.ActivityRoadBookConfig.GetRoadBookTaskConfig(this.TaskData.Id);
            t.JumpId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.JumpId)
        };
        this.OnClickedRewardButton = () =>
        {

            this.D8u?.()
        }
    }
    Refresh(t)
    {

        this.TaskData = t;
        var e = ConfigManager_1.ConfigManager.ActivityRoadBookConfig.GetRoadBookTaskConfig(this.TaskData.Id);
        i = 2 === t.Status;
        s = 0 < e.JumpId && 1 === t.Status;
        r = 0 === t.Status;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Name);
        this.GetText(1).SetText(Math.min(t.Current, t.Target) + "/" + t.Target);
        this.SVl(e.TaskReward);
        this.ButtonItem.SetUiActive(s);
        this.RewardButtonItem.SetUiActive(r);
        this.GetItem(6).SetUIActive(0 === e.JumpId && !i);
        this.GetItem(5).SetUIActive(i)
    }
    SVl(t)
    {

        var e = [];
        for (const s of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t))
        {

            var i = {

                Item: s,
                HasClaimed: 2 === this.TaskData.Status
            };
            e.push(i)
        }
        this.RewardScrollView.RefreshByData(e)
    }
    SetBtnClickCallback(t)
    {

        this.D8u = t
    }
}
exports.RoadBookTaskNormalItem = RoadBookTaskNormalItem;
class RoadBookTaskLockItem extends RoadBookTaskItemBase
{

    constructor()
    {

        super(...arguments);
        this.TaskData = void 0;
        this.OnClickedButton = () =>
        {

            this.TaskData.JumpId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.TaskData.JumpId)
        }
    }
    Refresh(t)
    {

        this.TaskData = t, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t.ConditionGroupId) ?? "");
        this.GetText(1).SetUIActive(!1);
        this.ButtonItem.SetUiActive(0 < t.JumpId);
        this.GetItem(6).SetUIActive(0 === t.JumpId);
        this.GetItem(5).SetUIActive(!0)
    }
}
exports.RoadBookTaskLockItem = RoadBookTaskLockItem;
class MotorChallengeItem extends RoadBookTaskItemBase
{

    constructor()
    {

        super(...arguments);
        this.TaskData = void 0;
        this.GKc = void 0;
        this.OnClickedRewardButton = () =>
        {

            this.GKc?.()
        }
    }
    Refresh(t)
    {

        this.TaskData = t;
        var e = ConfigManager_1.ConfigManager.ActivityRoadBookConfig.GetMotorChallengeConfig(this.TaskData.Id);
        i = 2 === t.Status;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.ScoreText);
        this.GetText(1).SetText(t.Current + "/" + t.Target);
        this.SVl(e.Reward);
        this.RewardButtonItem.SetUiActive(0 === t.Status);
        this.GetItem(6).SetUIActive(1 === t.Status);
        this.GetItem(5).SetUIActive(i)
    }
    SetClickRewardCb(t)
    {

        this.GKc = t
    }
    SVl(t)
    {

        var e = [];
        for (const s of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t))
        {

            var i = {

                Item: s,
                HasClaimed: 2 === this.TaskData.Status
            };
            e.push(i)
        }
        this.RewardScrollView.RefreshByData(e)
    }
}
exports.MotorChallengeItem = MotorChallengeItem;
//# sourceMappingURL=RoadBookTaskItem.js.map
