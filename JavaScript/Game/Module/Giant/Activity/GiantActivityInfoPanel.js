"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantActivityInfoPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
ActivityDescriptionTypeA_1 = require("../../Activity/ActivityContent/UniversalComponents/Content/ActivityDescriptionTypeA");
ActivityRewardList_1 = require("../../Activity/ActivityContent/UniversalComponents/Content/ActivityRewardList");
ActivityFunctionalTypeA_1 = require("../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA");
ActivityTitleTypeA_1 = require("../../Activity/ActivityContent/UniversalComponents/Title/ActivityTitleTypeA");
class GiantActivityInfoPanel extends UiPanelBase_1.UiPanelBase
{
    constructor(t, i)
    {
        super();
        this.b4c = t;
        this.qlS = i;
        this.O_l = void 0;
        this.$$ = void 0;
        this.uFo = void 0;
        this.F_l = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.O_l = new ActivityTitleTypeA_1.ActivityTitleTypeA;
        this.$$ = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA;
        this.uFo = new ActivityRewardList_1.ActivityRewardList;
        this.F_l = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.b4c), await Promise.all([this.O_l.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.$$.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.uFo.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.F_l.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())]);
        this.uFo.InitGridLayout(this.uFo.InitCommonGridItem)
    }
    SetTitle(t)
    {
        this.O_l?.SetActivityBaseData(this.b4c);
        this.O_l?.SetTitleByText(t)
    }
    SetTimer(t, i)
    {
        this.O_l?.SetTimeTextVisible(t), t && this.O_l?.SetTimeTextByText(i)
    }
    SetDesc(t)
    {
        this.$$?.SetContentByTextId(t)
    }
    SetReward(t)
    {
        this.uFo?.RefreshItemLayout(t)
    }
    RefreshFunctionArea()
    {
        var t = {
            UnlockBtnTextId: "GiantSystemEnterText",
            UnlockBtnFunction: this.qlS
        };
        this.F_l?.RefreshGeneralPerformance(t);
        this.F_l?.SetFunctionRedDotVisible(this.b4c.RedPointShowState)
    }
}
exports.GiantActivityInfoPanel = GiantActivityInfoPanel;
//# sourceMappingURL=GiantActivityInfoPanel.js.map
