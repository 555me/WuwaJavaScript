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
RoleViewViewModel_1 = require("../../../../RoleUi/View/ViewData/RoleViewViewModel");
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
        this.l6v = void 0;
        this._6v = void 0;
        this.e0t = void 0;
        this.yil = void 0;
        this.eRm = void 0;
        this.b7e = () =>
        {
            this.eRm?.(this.MSr.CurrentSelectRoleId; this.MSr.CurrentSelectFetterRecommendInfo.GetRecommendFetterGroupId(); this.MSr.CurrentSelectFirstVisionMonsterId);
            this.CloseMe()
        };
        this.Usa = () =>
        {
            this.CloseMe()
        };
        this.OnClickGuideBtn = () =>
        {
            var e = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.MSr.CurrentSelectRoleId);
            ControllerHolder_1.ControllerHolder.PhantomBattleController.OpenPhantomBattleFetterView(this.MSr.CurrentSelectFetterRecommendInfo.GetRecommendFetterGroupId(); this.MSr.CurrentSelectRoleId, e)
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
            this._6v?.RefreshSimpleMode()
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
        this.u6v();
        this.c6v();
        this.U3e();
        this.GPd(), await Promise.all([this.d6v();
this.m6v()])
    }
    u6v()
    {
        this.MSr = new VisionNewRecommendProxy_1.VisionNewRecommendProxy;
        this.MSr.MainViewSequence = this.UiViewSequence
    }
    GPd()
    {
        this.e0t = new ButtonItem_1.ButtonItem(this.GetItem(4));
        this.OpenParam.IsFromRoleDev ? this.e0t.SetFunction(this.b7e) : this.e0t.SetFunction(this.OnClickPreviewBtn)
    }
    U3e()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.Usa);
        this.lqe.SetTitleLocalText("PrefabTextItem_PhantomRecommend_Text")
    }
    async d6v()
    {
        this.l6v = new VisionNewRecommendLeftPanelView_1.VisionNewRecommendLeftPanelView(this.MSr);
        var e = this.OpenParam;
        this.MSr.CurrentSelectRoleId = e.RoleId, await this.l6v.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    async m6v()
    {
        this._6v = new VisionNewRecommendRightPanelView_1.VisionNewRecommendRightPanelView(this.MSr), await this._6v.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    OnHandlePostLoadScene(e)
    {
        var i;
        this.SceneLoaded && !UiSceneManager_1.UiSceneManager.HasRoleSystemRoleActor() && (i = this.MSr.CurrentSelectRoleId; this.yil = new RoleViewViewModel_1.RoleViewViewModel(i, !0); this.yil.HandleLoadScene())
    }
    OnHandleReleaseScene()
    {
        this.Vhv()
    }
    Vhv()
    {
        this.yil && this.yil.HandleReleaseScene();
        this.yil = void 0
    }
    G5p()
    {
        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        e && (e = e.Model, UiModelUtil_1.UiModelUtil.StopFade(e), UiModelUtil_1.UiModelUtil.SetDitherEffect(e, 1), UiModelUtil_1.UiModelUtil.SetVisible(e, !0))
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
    OnBeforeDestroy()
    {
        this.Vhv();
        this.G5p()
    }
    OnStart()
    {
        this.g6v()
    }
    g6v()
    {
        var e = this.MSr.IsSimpleMode ? 1 : 0;
        this.GetExtendToggle(1)?.SetToggleState(e, !1, !1, !0)
    }
    c6v()
    {
        var e = this.OpenParam;
        this.eRm = e.SuccessCallBack;
        this.MSr.GetSelectedFetterGroupIdCallBack = e.GetSelectedFetterGroupIdCallBack;
        this.MSr.GetSelectedFirstVisionMonsterIdCallBack = e.GetSelectedFirstVisionMonsterIdCallBack;
        this.MSr.IsFromRoleDev = e.IsFromRoleDev
    }
}
exports.VisionNewRecommendView = VisionNewRecommendView;
//# sourceMappingURL=VisionNewRecommendView.js.map
