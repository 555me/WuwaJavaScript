"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VillageInfrActivityMainView = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityController_1 = require("../../../Activity/ActivityController");
ActivitySubViewBase_1 = require("../../../Activity/View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../../Activity/View/SubView/ActivitySubViewGeneralInfo");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
VillageInfrController_1 = require("../../VillageInfrController");
class VillageInfrActivityMainView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.uuf = new ButtonItem_1.ButtonItem;
        this.tWt = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var e = this.ActivityBaseData?.GetPreGuideQuestIds() ?? [];
                !(0 < e.length) || (e = e[0], ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e)) ? VillageInfrController_1.VillageInfrController.OpenVillageInfrMainView(): UiManager_1.UiManager.OpenView("QuestView", e)
            })
        };
        this.R2e = () =>
        {
            UiManager_1.UiManager.OpenView("VillageInfrTaskMainView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.CommonInfoPanel.SetData(this.ActivityBaseData), await Promise.all([this.CJC();
this.b7C();
this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())])
    }
    async CJC()
    {
        return !ModelManager_1.ModelManager.FunctionModel.IsOpen(10150) || VillageInfrController_1.VillageInfrController.RequestInfrV2Info()
    }
    async b7C()
    {
        await this.uuf.CreateThenShowByActorAsync(this.GetButton(1).GetOwner());
        this.uuf.SetFunction(this.R2e)
    }
    OnStart()
    {
        this.G_l();
        this.w7C()
    }
    OnRefreshView()
    {
        this.w7C()
    }
    G_l()
    {
        this.CommonInfoPanel.SetBtnText("LongShanStage_Join01");
        this.CommonInfoPanel.SetClickFunc(this.tWt);
        this.CommonInfoPanel.SetFunctionRedDotVisible(this.ActivityBaseData.CheckRedDot());
        var e = this.CommonInfoPanel.GetFunctional();
        t = {
            UnlockBtnTextId: "LongShanStage_Join01",
            UnlockBtnFunction: this.tWt
        };
        e.RefreshGeneralPerformance(t)
    }
    w7C()
    {
        var e, t;
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10150) ? (this.uuf.SetUiActive(!0); this.uuf.BindRedDot("VillageInfrTask"); t = (e = ModelManager_1.ModelManager.VillageInfrModel.GetActivityTaskDataList()).filter(e => e.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken).length; this.uuf.SetText(t + "/" + e.length)) : this.uuf.SetUiActive(!1)
    }
}
exports.VillageInfrActivityMainView = VillageInfrActivityMainView;
//# sourceMappingURL=VillageInfrActivityMainView.js.map
