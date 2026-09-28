"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewRoadBook = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../Ui/UiManager");
LguiUtil_1 = require("../../../../Util/LguiUtil");
ActivityController_1 = require("../../../ActivityController");
ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo");
class ActivitySubViewRoadBook extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.GeneralActivityInfo = void 0;
        this.ExpComponent = void 0;
        this.eje = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                UiManager_1.UiManager.OpenView("RoadBookMainView"; this.ActivityBaseData)
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var i = [];
        i = (this.GeneralActivityInfo = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo; this.GeneralActivityInfo.SetData(this.ActivityBaseData); this.GeneralActivityInfo.SetClickFunc(this.eje), i.push(this.GeneralActivityInfo.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())); this.ExpComponent = new RoadBookExpComponent, i.push(this.ExpComponent.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())), await Promise.all(i); this.GeneralActivityInfo.SetBtnText("RoadBookEnterName_Text"), ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender());
        i = 0 === i;
        this.GetItem(2).SetUIActive(!i);
        this.GetItem(3).SetUIActive(i)
    }
    OnRefreshView()
    {
        this._Vl();
        this.ZGe()
    }
    _Vl()
    {
        this.ExpComponent.SetProgress(this.ActivityBaseData.GetCurrentExp(); this.ActivityBaseData.GetCurrentTargetExp(); this.ActivityBaseData.TravelLevel === this.ActivityBaseData.MaxTravelLevel);
        this.ExpComponent.SetLevel(this.ActivityBaseData.TravelLevel)
    }
    ZGe()
    {
        this.GeneralActivityInfo.SetFunctionRedDotVisible(this.ActivityBaseData.RedPointShowState)
    }
}
exports.ActivitySubViewRoadBook = ActivitySubViewRoadBook;
class RoadBookExpComponent extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIArtText], [1, UE.UISprite], [2, UE.UIText], [3, UE.UIText]]
    }
    OnStart()
    {
        this.GetText(3)?.ShowTextNew("RoadBookCurrentLevelExp_Text")
    }
    SetProgress(i, e, t)
    {
        t ? (this.GetSprite(1).SetFillAmount(1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "RoadBookLevelMax_Text")) : (this.GetSprite(1).SetFillAmount(MathUtils_1.MathUtils.Clamp(i / e, 0, 1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "RoadBookExp_Text", i, e))
    }
    SetLevel(i)
    {
        this.GetArtText(0).SetText(i.toString())
    }
}
//# sourceMappingURL=ActivitySubViewRoadBook.js.map
