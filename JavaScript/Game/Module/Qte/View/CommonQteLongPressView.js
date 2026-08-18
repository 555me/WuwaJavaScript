"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteLongPressView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../Ui/UiManager");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../Util/LguiUtil");
CommonQteLongPressContext_1 = require("../CommonQte/CommonQteLongPressContext");
CommonQteViewBase_1 = require("./CommonQteViewBase");
class CommonQteLongPressItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$Xu = void 0;
        this.Tyr = void 0;
        this.DOt = void 0;
        this.Qtt = void 0;
        this.WXu = void 0;
        this.eUl = !1
    }
    OnRegisterComponent()
    {
        this.eUl = Info_1.Info.IsInTouch();
        this.eUl ? this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIText]] : this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        var t;
        !this.eUl && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(3)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {
        this.eUl;
        this.$Xu = this.GetButton(0);
        this.Tyr = this.GetTexture(1);
        this.DOt = this.GetSprite(2);
        this.Tyr?.SetFillAmount(0);
        this.$Xu?.OnPointDownCallBack.Bind(() =>
        {
            this.WXu?.OnPress()
        });
        this.$Xu?.OnPointUpCallBack.Bind(() =>
        {
            this.WXu?.OnRelease()
        });
        this.$Xu?.OnPointCancelCallBack.Bind(() =>
        {
            this.WXu?.OnRelease()
        });
        this.Qtt?.Hide()
    }
    OnBeforeDestroy()
    {
        this.$Xu?.OnPointDownCallBack.Unbind();
        this.$Xu?.OnPointUpCallBack.Unbind();
        this.$Xu?.OnPointCancelCallBack.Unbind();
        this.WXu = void 0
    }
    SetQteView(t)
    {
        this.WXu = t || void 0
    }
    RefreshAction(t)
    {
        this.eUl || this.Qtt?.RefreshByActionOrAxis(
        {
            ActionOrAxisName: t
        })
    }
    RefreshIcon(t)
    {
        this.DOt?.SetSprite(t, !1);
        this.DOt?.SetUIActive(!0)
    }
    RefreshProgress(t)
    {
        this.Tyr?.SetFillAmount(t)
    }
    ShowKeyItem()
    {
        this.Qtt?.Show()
    }
    HideKeyItem()
    {
        this.Qtt?.Hide()
    }
    SetQteText(t)
    {
        var e;
        t ? (e = this.GetText(this.eUl ? 4 : 5), LguiUtil_1.LguiUtil.SetLocalTextNew(e, t), e?.SetUIActive(!0); this.GetItem(this.eUl ? 3 : 4)?.SetUIActive(!0)) : this.GetItem(this.eUl ? 3 : 4)?.SetUIActive(!1)
    }
}
class CommonQteLongPressView extends CommonQteViewBase_1.CommonQteViewBase
{
    constructor()
    {
        super(...arguments);
        this.QXu = void 0;
        this.SPe = void 0;
        this.$xt = t =>
        {
            "Start" === t ? this.IsQteEnd || (this.IsMobile || this.QXu?.ShowKeyItem(); this.IsQteStart = !0; this.IsQteInteractive = !0) : "Close" === t && UiManager_1.UiManager.CloseView("CommonQteLongPressView")
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.QXu = new CommonQteLongPressItem;
        var t = this.GetItem(0);
        t && (await this.QXu?.CreateByActorAsync(t.GetOwner()); this.QXu.SetQteView(this))
    }
    OnStart()
    {
        super.OnStart();
        this.QXu?.SetUiActive(!1);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(0));
        this.SPe.BindSequenceCloseEvent(this.$xt)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.SPe?.Clear();
        this.QXu?.SetQteView(void 0)
    }
    IsContextMatched(t)
    {
        return t instanceof CommonQteLongPressContext_1.CommonQteLongPressContext
    }
    OnRefreshActionUi(t)
    {
        this.QXu?.RefreshAction(t)
    }
    TryApplyQteUiConfig(t)
    {
        t = t?.UIConfig.TextId ?? "";
        this.QXu?.SetQteText(t)
    }
    OnRefreshIcon(t)
    {
        this.QXu?.RefreshIcon(t)
    }
    OnPlayQteStart()
    {
        this.QXu?.SetUiActive(!0);
        this.SPe?.PlayLevelSequenceByName("Start"), !this.IsMobile && this.IsQteInteractive && this.QXu?.ShowKeyItem()
    }
    OnPress()
    {
        this.OnInputCallback(this.QteAction, 0)
    }
    OnRelease()
    {
        this.OnInputCallback(this.QteAction, 1)
    }
    OnInputPress()
    {
        this.CommonQteContext?.IsResponsible() && this.CommonQteContext.Response()
    }
    OnInputRelease()
    {
        this.CommonQteContext?.IsResponsible() && this.CommonQteContext.ResponseEnd()
    }
    OnHandleQteEnd()
    {
        this.QXu?.HideKeyItem();
        this.SPe?.StopCurrentSequence();
        this.SPe?.PlayLevelSequenceByName("Close")
    }
    OnTickQteView(t)
    {
        this.QXu?.RefreshProgress(this.CommonQteContext.GetProgress())
    }
    RefreshUiOffset()
    {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig; this.QXu?.GetRootItem().SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.QXu?.GetRootItem().SetAnchorOffset(t.AnchorOffset))
    }
}
exports.CommonQteLongPressView = CommonQteLongPressView;
//# sourceMappingURL=CommonQteLongPressView.js.map
