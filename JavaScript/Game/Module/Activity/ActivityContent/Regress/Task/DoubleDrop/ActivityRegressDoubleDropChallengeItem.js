"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressDoubleDropChallengeItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    SkipTaskManager_1 = require("../../../../../SkipInterface/SkipTaskManager"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    ActivityRegressHelper_1 = require("../../Misc/ActivityRegressHelper");
class ActivityRegressDoubleDropChallengeItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.EntryType = e, this.p9t = void 0, this.tWt = () => {
            var e = ModelManager_1.ModelManager.ActivityRegressModel.Grade,
                e = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetDoubleDropConfig(e);
            1 === this.EntryType ? (ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1024New(5,
                    0, 1), SkipTaskManager_1.SkipTaskManager.RunByConfigId(e.WorldBossAccessPathId)) : 2 ===
                this.EntryType && (ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1024New(5,
                    0, 2), SkipTaskManager_1.SkipTaskManager.RunByConfigId(e.WeekAccessPathId))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        var e = this.GetItem(2);
        this.p9t = new ButtonItem_1.ButtonItem(e), this.p9t.SetFunction(this.tWt)
    }
    OnBeforeShow() {
        this.U_1()
    }
    U_1() {
        this.Hli(), this.mp1()
    }
    Hli() {
        var e, i = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetDoubleDropConfig(ModelManager_1
                .ModelManager.ActivityRegressModel.Grade),
            t = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.IsDoubleDropUnlock(this
            .EntryType);
        let r = "",
            a = !1;
        1 === this.EntryType && (e = i.BossUnLock, e = ConfigManager_1.ConfigManager.ActivityRegressConfig
                .GetConditionGroup(e), r = e?.HintText ?? "", a = ModelManager_1.ModelManager
                .AdventureGuideModel.GetIsDetectionPreOpenByDungeonType(21)), 2 === this.EntryType && (e = i
                .WeekUnLock, i = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetConditionGroup(e), r = i
                ?.HintText ?? "", a = ModelManager_1.ModelManager.AdventureGuideModel
                .GetIsDetectionPreOpenByDungeonType(7)), t || StringUtils_1.StringUtils.IsEmpty(r) || LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(4), r), this.p9t.SetUiActive(t), this.GetItem(3)
            .SetUIActive(!t), this.GetItem(7)
            .SetUIActive(a)
    }
    mp1() {
        var e = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.IsDoubleDropUnlock(this
            .EntryType),
            i = ModelManager_1.ModelManager.ActivityRegressModel.GetDoubleDropRestTimes(this.EntryType),
            t = ModelManager_1.ModelManager.ActivityRegressModel.GetDoubleDropMaxTimes(this.EntryType),
            r = this.GetText(6);
        LguiUtil_1.LguiUtil.SetLocalTextNew(r, "Recall_double_reward_tips", e ? i : t, t)
    }
}
exports.ActivityRegressDoubleDropChallengeItem = ActivityRegressDoubleDropChallengeItem;
//# sourceMappingURL=ActivityRegressDoubleDropChallengeItem.js.map
