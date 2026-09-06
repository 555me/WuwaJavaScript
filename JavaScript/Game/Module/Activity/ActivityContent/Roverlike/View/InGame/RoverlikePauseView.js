"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikePauseView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeLevelInfoList_1 = require("../Level/Item/RoverlikeLevelInfoList");
RoverlikeLevelTipsItem_1 = require("./Item/RoverlikeLevelTipsItem");
class RoverlikePauseView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Qyi = void 0;
        this.W9v = void 0;
        this.I1v = void 0;
        this.Y9v = () =>
        {
            var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityId();
            e && ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueQuitRequest(e)
        };
        this.$Cv = () =>
        {
            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(545);
            e.FunctionMap.set(2, () =>
            {
                var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityId();
                i = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
                e && ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueResultRequest(e, i; e =>
                {
                    e && this.CloseMe()
                })
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
        };
        this.wXu = () =>
        {
            UiManager_1.UiManager.OpenView("MenuView")
        };
        this.I5t = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIScrollViewWithScrollbarComponent], [7, UE.UIItem], [8, UE.UIText]];
        this.BtnBindInfo = [[1;
this.Y9v], [2;
this.$Cv], [3;
this.wXu], [4;
this.I5t]]
    }
    async OnBeforeStartAsync()
    {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.I1v = new RoverlikeLevelInfoList_1.RoverlikeLevelInfoList(this.GetScrollViewWithScrollbar(6));
        this.W9v = new RoverlikeLevelTipsItem_1.RoverlikeLevelTipsItem, await Promise.all([this.W9v.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())])
    }
    OnBeforeShow()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData;
        e && (this.mGe(e); this.Q9v(e); e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetInsConfig(e)) && this.I1v?.RefreshByConfig(e)
    }
    mGe(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "RoverRogue_ProcessingStage", e.CurLayer, e.MaxLayer)
    }
    Q9v(e)
    {
        this.W9v?.Refresh(e, !0)
    }
}
exports.RoverlikePauseView = RoverlikePauseView;
//# sourceMappingURL=RoverlikePauseView.js.map
