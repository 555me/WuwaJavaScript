"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWuLogisticsActivitySubView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA");
class WuWuLogisticsActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityData = void 0, this.LNe = void 0, this.DNe = void 0, this.UNe = void 0, this.ConfirmQuick = void 0, this.YzC = () => {
            var i;
            this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("WuWuLogisticsMissionView") : (i = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", i))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent]
        ]
    }
    OnSetData() {
        this.ActivityData = this.ActivityBaseData
    }
    async OnBeforeStartAsync() {
        var i = [],
            t = this.GetItem(0),
            t = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, i.push(this.LNe.CreateThenShowByActorAsync(t.GetOwner())), this.GetVerticalLayout(1)),
            t = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, i.push(this.DNe.CreateThenShowByActorAsync(t.GetOwner())), this.GetItem(3));
        this.UNe = new ActivityRewardList_1.ActivityRewardList, i.push(this.UNe.CreateThenShowByActorAsync(t.GetOwner())), await Promise.all(i)
    }
    OnStart() {
        var i = this.ActivityBaseData,
            t = (this.LNe?.SetActivityBaseData(i), this.LNe?.SetTitleByText(i.GetTitle()), i.LocalConfig.DescTheme);
        StringUtils_1.StringUtils.IsEmpty(t) || this.LNe.SetSubTitleByTextId(t), this.DNe?.SetContentByTextId(i.LocalConfig.Desc), this.InitButtonState()
    }
    OnRefreshView() {
        this.kNe(), this.FNe(), this.zzC(), this.QJC()
    }
    OnTimer(i) {
        this.FNe()
    }
    InitButtonState() {
        this.ConfirmQuick = new ButtonItem_1.ButtonItem(this.GetButton(6).RootUIComp), this.ConfirmQuick.SetFunction(this.YzC)
    }
    FNe() {
        var [i, t] = this.GetTimeVisibleAndRemainTime();
        i && this.LNe.SetTimeTextByText(t)
    }
    kNe() {
        var i = this.ActivityBaseData.GetPreviewReward();
        this.UNe.InitGridLayout(this.UNe.InitCommonGridItem), this.UNe.RefreshItemLayout(i)
    }
    zzC() {
        var i = (ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage())?.length ?? 0,
            t = this.ActivityData.GetCompletedPackCount();
        this.GetText(2)?.SetText(t + "/" + i)
    }
    QJC() {
        var i = this.ActivityData?.RedPointShowState ?? !1;
        this.ConfirmQuick?.SetRedDotVisible(i)
    }
}
exports.WuWuLogisticsActivitySubView = WuWuLogisticsActivitySubView;
//# sourceMappingURL=WuWuLogisticsActivitySubView.js.map