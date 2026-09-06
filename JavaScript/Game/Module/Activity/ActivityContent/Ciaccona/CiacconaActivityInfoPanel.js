"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CiacconaActivityInfoPanel = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../Ui/UiManager");
CiacconaGalDefine_1 = require("../../../CiacconaGal/CiacconaGalDefine");
ActivityController_1 = require("../../ActivityController");
ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA");
ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList");
ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA");
ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA");
class CiacconaActivityInfoPanel extends UiPanelBase_1.UiPanelBase
{
    constructor(i)
    {
        super();
        this.b4c = i;
        this.L4c = void 0;
        this.w4c = void 0;
        this.R4c = void 0;
        this.A4c = void 0;
        this.Qho = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.b4c, () =>
            {
                var i = this.b4c.GetUnFinishPreGuideQuestId();
                switch (ModelManager_1.ModelManager.CiacconaGalModel.GetActivityDataById(this.b4c.Id).State)
                {
                    case 0:
                        i && UiManager_1.UiManager.OpenView("QuestView", i);
                        break;
                    case 1:
                    case 2:
                        ControllerHolder_1.ControllerHolder.CiacconaGalController.OpenChapterEntryView(this.b4c.Id, 1)
                }
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.L4c = new ActivityTitleTypeA_1.ActivityTitleTypeA;
        this.w4c = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA;
        this.R4c = new ActivityRewardList_1.ActivityRewardList;
        this.A4c = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.b4c);
        var i = [];
        i.push(this.L4c.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), i.push(this.w4c.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())), i.push(this.R4c.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())), i.push(this.A4c.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), await Promise.all(i);
        this.R4c.InitGridLayout(this.R4c.InitCommonGridItem)
    }
    OnBeforeShow()
    {
        this.RefreshFunctionArea()
    }
    RefreshFunctionArea()
    {
        var i = ModelManager_1.ModelManager.CiacconaGalModel.GetActivityDataById(this.b4c.Id);
        i = {
            UnlockBtnFunction: this.Qho,
            UnlockBtnTextId: i.State2Unlock ? CiacconaGalDefine_1.TEXT_CIACCONA_GOTO_ACTIVITY : CiacconaGalDefine_1.TEXT_CIACCONA_GOTO_QUEST
        };
        i = (this.A4c?.RefreshGeneralPerformance(i), ModelManager_1.ModelManager.CiacconaGalModel.HasAnyEndingReward());
        e = ModelManager_1.ModelManager.CiacconaGalModel.HasAnyProgressReward();
        t = ModelManager_1.ModelManager.CiacconaGalModel.HasAnySubEndingReward();
        this.A4c?.SetFunctionRedDotVisible(i || e || t)
    }
    SetTimer(i, e)
    {
        this.L4c?.SetTimeTextVisible(i);
        this.L4c?.SetTimeTextByText(e)
    }
    SetTitle(i)
    {
        this.L4c?.SetActivityBaseData(this.b4c);
        this.L4c?.SetTitleByText(i)
    }
    SetSubTitle(i, e)
    {
        this.L4c?.SetSubTitleVisible(i);
        this.L4c?.SetSubTitleByText(e)
    }
    SetDesc(i, e)
    {
        this.w4c?.SetContentVisible(i);
        this.w4c?.SetContentByTextId(e)
    }
    SetReward(i, e)
    {
        this.R4c?.SetUiActive(i);
        this.R4c?.RefreshItemLayout(e)
    }
    GetGuideUiItemAndUiItemForShowEx(i)
    {
        return 0 !== i.length && (i = this.A4c?.FunctionButton?.GetRootItem()) ? [i, i] : void 0
    }
}
exports.CiacconaActivityInfoPanel = CiacconaActivityInfoPanel;
//# sourceMappingURL=CiacconaActivityInfoPanel.js.map
