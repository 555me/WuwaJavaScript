"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendView = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../Ui/UiManager");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
UiSceneManager_1 = require("../../../../UiComponent/UiSceneManager");
UiModelUtil_1 = require("../../../../UiModel/UiModelUtil");
VisionNewRecommendLeftPanelView_1 = require("./VisionNewRecommendLeftPanelView");
VisionNewRecommendProxy_1 = require("./VisionNewRecommendProxy");
VisionNewRecommendRightPanelView_1 = require("./VisionNewRecommendRightPanelView");
class VisionNewRecommendView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.MSr = void 0;
        this.ary = void 0;
        this.hry = void 0;
        this.e0t = void 0;
        this.eRm = void 0;
        this.b7e = () =>
        {
            this.eRm?.(this.MSr.CurrentSelectRoleId; this.MSr.CurrentSelectFetterRecommendInfo.GetPlanId(); this.MSr.CurrentSelectFirstVisionMonsterId);
            this.CloseMe()
        };
        this.Usa = () =>
        {
            this.CloseMe()
        };
        this.OnClickGuideBtn = () =>
        {
            var e = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.MSr.CurrentSelectRoleId);
            ControllerHolder_1.ControllerHolder.PhantomBattleController.OpenPhantomBattleFetterView(this.MSr.CurrentSelectFetterRecommendInfo.GetRecommendFetterGroupId(); this.MSr.CurrentSelectRoleId, e; this.MSr.CurrentSelectFetterRecommendInfo.BuildFetterList())
        };
        this.OnClickTrackBtn = () =>
        {
            ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashCollectTabView(this.MSr.CurrentSelectFirstVisionMonsterId)
        };
        this.OnClickPreviewBtn = () =>
        {
            var e = {
                Proxy: this.MSr,
                OnApplySuccess: () =>
                {
                    this.CloseMe()
                }
            };
            UiManager_1.UiManager.OpenView("VisionNewRecommendPreviewView", e)
        };
        this.OnClickSimpleToggle = () =>
        {
            this.MSr.IsSimpleMode = 1 === this.GetExtendToggle(1)?.GetToggleState();
            this.hry?.RefreshSimpleMode()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIExtendToggle], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.OnClickSimpleToggle]]
    }
    async OnBeforeStartAsync()
    {
        this.lry();
        this._ry();
        this.U3e();
        this.GPd(), await Promise.all([this.ury();
this.cry()])
    }
    lry()
    {
        this.MSr = new VisionNewRecommendProxy_1.VisionNewRecommendProxy;
        this.MSr.MainViewSequence = this.UiViewSequence
    }
    GPd()
    {
        this.e0t = new ButtonItem_1.ButtonItem(this.GetItem(4));
        this.OpenParam.IsFromRoleDev ? (this.e0t.TrySetLocalTextNew("PhantomRecommend_Button05"); this.e0t.SetFunction(this.b7e)) : (this.e0t.TrySetLocalTextNew("PhantomRecommend_Button03"); this.e0t.SetFunction(this.OnClickPreviewBtn))
    }
    U3e()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.Usa);
        this.lqe.SetTitleLocalText("PrefabTextItem_PhantomRecommend_Text")
    }
    async ury()
    {
        this.ary = new VisionNewRecommendLeftPanelView_1.VisionNewRecommendLeftPanelView(this.MSr);
        var e = this.OpenParam;
        this.MSr.CurrentSelectRoleId = e.RoleId, await this.ary.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    async cry()
    {
        this.hry = new VisionNewRecommendRightPanelView_1.VisionNewRecommendRightPanelView(this.MSr), await this.hry.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    OnHandleReleaseScene()
    {
        this.q5p()
    }
    q5p()
    {
        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        e && (e = e.Model, UiModelUtil_1.UiModelUtil.StopFade(e), UiModelUtil_1.UiModelUtil.SetDitherEffect(e, 0), UiModelUtil_1.UiModelUtil.SetVisible(e, !1))
    }
    OnBeforeShow()
    {
        this.q5p()
    }
    OnStart()
    {
        this.dry()
    }
    dry()
    {
        var e = this.MSr.IsSimpleMode ? 1 : 0;
        this.GetExtendToggle(1)?.SetToggleState(e, !1, !1, !0)
    }
    _ry()
    {
        var e = this.OpenParam;
        this.eRm = e.SuccessCallBack;
        this.MSr.GetSelectedPlanIdCallBack = e.GetSelectedPlanIdCallBack;
        this.MSr.GetSelectedFirstVisionMonsterIdCallBack = e.GetSelectedFirstVisionMonsterIdCallBack;
        this.MSr.IsFromRoleDev = e.IsFromRoleDev
    }
}
exports.VisionNewRecommendView = VisionNewRecommendView;
//# sourceMappingURL=VisionNewRecommendView.js.map
