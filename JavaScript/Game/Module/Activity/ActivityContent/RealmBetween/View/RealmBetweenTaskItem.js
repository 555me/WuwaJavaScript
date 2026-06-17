"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorChallengeItem = exports.RealmBetweenTaskLockItem = exports.RealmBetweenTaskNormalItem = void 0;
const UE = require("ue"),
    LevelGeneralCommons_1 = require("../../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivitySmallItemGrid_1 = require("../../UniversalComponents/ActivitySmallItemGrid"),
    ActivityButtonItem_1 = require("../../UniversalComponents/Functional/ActivityButtonItem"),
    ActivityRealmBetweenController_1 = require("../ActivityRealmBetweenController");
class RealmBetweenTaskItemBase extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(e) {
        super(), this.ActivityBaseData = e, this.RewardScrollView = void 0, this.ButtonItem = void 0, this
            .RewardButtonItem = void 0, this.TaskData = void 0, this.sGe = () => new ActivitySmallItemGrid_1
            .ActivitySmallItemGrid, this.OnClickedButton = () => {}, this.OnClickedRewardButton = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(4),
            e = (this.ButtonItem = new ActivityButtonItem_1.ActivityButtonItem, await this.ButtonItem
                .CreateByActorAsync(e.GetOwner()), this.ButtonItem.SetFunction(this.OnClickedButton), this
                .GetItem(7));
        this.RewardButtonItem = new ActivityButtonItem_1.ActivityButtonItem, await this.RewardButtonItem
            .CreateByActorAsync(e.GetOwner()), this.RewardButtonItem.SetFunction(this.OnClickedRewardButton)
    }
    OnStart() {
        this.RewardScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(
                2), this.sGe), this.ButtonItem.SetLocalTextNew("RealmBetweenJump_Text"), this.RewardButtonItem
            .SetLocalTextNew("RealmBetweenGetReward_Text")
    }
    Refresh(e, t, i) {
        this.TaskData = e
    }
}
class RealmBetweenTaskNormalItem extends RealmBetweenTaskItemBase {
    constructor() {
        super(...arguments), this.D8u = void 0, this.OnClickedButton = () => {
            var e = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetRealmBetweenTaskConfig(this
                .TaskData.Id);
            e.JumpId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(e.JumpId)
        }, this.OnClickedRewardButton = () => {
            this.D8u ? this.D8u() : ActivityRealmBetweenController_1.ActivityRealmBetweenController
                .RequestMultiRealmBetweenTaskReward([this.TaskData.Id])
        }
    }
    Refresh(e) {
        super.Refresh(e);
        var t = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetRealmBetweenTaskConfig(e.Id),
            i = 2 === e.Status,
            s = 0 < t.JumpId && 1 === e.Status,
            r = 0 === e.Status;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name), this.GetText(1)
            .SetText(Math.min(e.Current, e.Target) + "/" + e.Target), this.SVl(t.TaskReward), this.ButtonItem
            .SetUiActive(s), this.RewardButtonItem.SetUiActive(r), this.GetItem(6)
            .SetUIActive(0 === t.JumpId && !i && !r), this.GetItem(5)
            .SetUIActive(i)
    }
    SVl(e) {
        var t = [];
        for (const s of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e)) {
            var i = {
                Item: s,
                HasClaimed: 2 === this.TaskData.Status
            };
            t.push(i)
        }
        this.RewardScrollView.RefreshByData(t)
    }
    SetBtnClickCallback(e) {
        this.D8u = e
    }
}
exports.RealmBetweenTaskNormalItem = RealmBetweenTaskNormalItem;
class RealmBetweenTaskLockItem extends RealmBetweenTaskItemBase {
    constructor() {
        super(...arguments), this.OnClickedButton = () => {
            this.TaskData.JumpId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.TaskData.JumpId)
        }
    }
    Refresh(e) {
        super.Refresh(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), LevelGeneralCommons_1
                .LevelGeneralCommons.GetConditionGroupHintText(e.ConditionGroupId) ?? ""), this.GetText(1)
            .SetUIActive(!1), this.ButtonItem.SetUiActive(0 < e.JumpId), this.GetItem(6)
            .SetUIActive(0 === e.JumpId), this.GetItem(5)
            .SetUIActive(!1), this.RewardButtonItem.SetUiActive(!1), this.RewardScrollView?.RefreshByData([])
    }
}
exports.RealmBetweenTaskLockItem = RealmBetweenTaskLockItem;
class MotorChallengeItem extends RealmBetweenTaskItemBase {
    constructor() {
        super(...arguments), this.TaskData = void 0, this.GKc = void 0, this.OnClickedRewardButton = () => {
            this.GKc?.()
        }
    }
    Refresh(e) {
        this.TaskData = e;
        var t = ConfigManager_1.ConfigManager.ActivityRoadBookConfig.GetMotorChallengeConfig(this.TaskData.Id),
            i = 2 === e.Status;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.ScoreText), this.GetText(1)
            .SetText(e.Current + "/" + e.Target), this.SVl(t.Reward), this.RewardButtonItem.SetUiActive(0 === e
                .Status), this.GetItem(6)
            .SetUIActive(1 === e.Status), this.GetItem(5)
            .SetUIActive(i)
    }
    SetClickRewardCb(e) {
        this.GKc = e
    }
    SVl(e) {
        var t = [];
        for (const s of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e)) {
            var i = {
                Item: s,
                HasClaimed: 2 === this.TaskData.Status
            };
            t.push(i)
        }
        this.RewardScrollView.RefreshByData(t)
    }
}
exports.MotorChallengeItem = MotorChallengeItem;
//# sourceMappingURL=RealmBetweenTaskItem.js.map
