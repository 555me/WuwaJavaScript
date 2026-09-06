"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityPoiSubView = void 0;
const UE = require("ue");
UiManager_1 = require("../../../../Ui/UiManager");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
class ActivityPoiSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.CommonInfoPanel = void 0;
        this.tWt = () =>
        {
            this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("QuestView"; this.ActivityBaseData.RoleQuestId) : UiManager_1.UiManager.OpenView("QuestView"; this.ActivityBaseData.GetUnFinishPreGuideQuestId())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.CommonInfoPanel.SetData(this.ActivityBaseData);
        this.CommonInfoPanel.SetClickFunc(this.tWt);
        var i = this.GetItem(0).GetOwner();
        await this.CommonInfoPanel.CreateThenShowByActorAsync(i)
    }
    OnRefreshView()
    {
        this.CommonInfoPanel.SetBtnText("PrefabTextItem_2329755894_Text");
        this.CommonInfoPanel?.RefreshFunction();
        this.ActivityBaseData.FinishShowState && (this.CommonInfoPanel?.GetFunctional()?.FunctionButton?.SetUiActive(!1); this.CommonInfoPanel?.GetFunctional()?.SetPanelConditionVisible(!1); this.CommonInfoPanel?.GetFunctional()?.SetActivatePanelConditionVisible(!0))
    }
}
exports.ActivityPoiSubView = ActivityPoiSubView;
//# sourceMappingURL=ActivityPoiSubView.js.map
