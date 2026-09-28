"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CoopActivityView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityController_1 = require("../../ActivityController");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
CoopDefines_1 = require("./CoopDefines");
CoopEntranceView_1 = require("./CoopEntranceView");
class CoopActivityView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.GeneralInfo = void 0;
        this.uuf = void 0;
        this.wNe = e =>
        {
            e === this.Data?.Id && (this.GeneralInfo?.SetFunctionRedDotVisible(this.Data.IsAnyRoleHasRedDot() || this.Data.IsHasCoopSpRewardRedDot()); this.Kwn())
        };
        this.eje = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                UiManager_1.UiManager.OpenView("CoopEntranceView"; this.Data)
            })
        };
        this.YDo = () =>
        {
            UiManager_1.UiManager.OpenView("CoopSpRewardView"; this.Data)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    OnSetData()
    {
        this.Data = this.ActivityBaseData
    }
    async OnBeforeStartAsync()
    {
        var e = [];
        e = (this.GeneralInfo = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo; this.uuf = new CoopEntranceView_1.CoopRewardButton; this.uuf.ClickCallback = this.YDo; this.GeneralInfo.SetData(this.Data); this.GeneralInfo.SetClickFunc(this.eje), e.push(this.uuf.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())), e.push(this.GeneralInfo.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), await Promise.all(e), ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender());
        e = 0 === e;
        this.GetItem(3)?.SetUIActive(e);
        this.GetItem(1)?.SetUIActive(!e);
        this.GetItem(4)?.SetUIActive(e);
        this.GetItem(2)?.SetUIActive(!e)
    }
    OnBeforeShow()
    {
        this.GeneralInfo?.SetBtnText(CoopDefines_1.COOP_ROLE_TRACKING_TASK);
        this.GeneralInfo?.SetFunctionRedDotVisible(this.Data.IsAnyRoleHasRedDot() || this.Data.IsHasCoopSpRewardRedDot());
        this.Kwn()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    Kwn()
    {
        var e = this.Data.GetClaimedRewardCount();
        this.uuf?.RefreshRewardCount(e);
        this.uuf?.SetRedDotShow(this.Data.IsHasCoopSpRewardRedDot())
    }
}
exports.CoopActivityView = CoopActivityView;
//# sourceMappingURL=CoopActivityView.js.map
