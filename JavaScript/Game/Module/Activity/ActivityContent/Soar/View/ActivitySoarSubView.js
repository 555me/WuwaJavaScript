"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivitySoarSubView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo");
class ActivitySoarSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.CommonInfoPanel = void 0, this.MHd = !1, this
            .tWt = () => {
                this.ActivityBaseData.SaveFirstClick(), UiManager_1.UiManager.OpenView("QuestView", this
                    .ActivityBaseData.GetQuestId())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UINiagara]
        ]
    }
    async OnBeforeStartAsync() {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.CommonInfoPanel
            .SetData(this.ActivityBaseData), await this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(
                    0)
                .GetOwner()), this.CommonInfoPanel.SetBtnText("LongShanStage_Join01"), this.CommonInfoPanel
            .SetClickFunc(this.tWt);
        var i = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        this.GetItem(5)
            ?.SetUIActive(i), this.GetItem(4)
            ?.SetUIActive(!i)
    }
    OnRefreshView() {
        var i = ModelManager_1.ModelManager.FunctionModel.IsOpen(10026010),
            e = (this.GetItem(2)
                ?.SetUIActive(!i), this.GetSprite(1)
                ?.SetUIActive(i), this.GetUiNiagara(7)
                ?.SetUIActive(i), i ? "JinZhouFly_FunctionUnLock" : "JinZhouFly_FunctionLock"),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e), i ? "JinZhouFly_FunctionUnLockDes" :
                "JinZhouFly_FunctionLockDes"),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e), this.CommonInfoPanel?.OnRefreshView(),
                this.ActivityBaseData.RedPointShowState),
            e = (this.CommonInfoPanel?.SetFunctionRedDotVisible(i), ModelManager_1.ModelManager.QuestNewModel
                .CheckQuestFinished(this.ActivityBaseData.GetQuestId()));
        e && ((i = this.CommonInfoPanel?.GetFunctional())
            .FunctionButton.SetUiActive(!1), i.SetPanelConditionVisible(!1), i
            .SetActivatePanelConditionVisible(!0), i.SetActivateTextByTextId("DangoMonopoly_title_21"))
    }
    OnTimer(i) {
        this.MHd || this.ActivityBaseData.CheckIfInShowTime() || (this.MHd = !0, ModelManager_1.ModelManager
            .ActivityModel.RefreshShowingActivities())
    }
}
exports.ActivitySoarSubView = ActivitySoarSubView;
//# sourceMappingURL=ActivitySoarSubView.js.map
