"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteFullScreenLongPress = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonQteLongPressContext_1 = require("../CommonQte/CommonQteLongPressContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
class CommonQteFullScreenLongPress extends CommonQteItemBase_1.CommonQteItemBase
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.dbe = 0;
        this.$Xu = void 0;
        this.Tyr = void 0;
        this.Qtt = void 0;
        this.$xt = t =>
        {
            "Close2" === t ? this.Destroy() : "Close" === t && this.SPe?.PlayLevelSequenceByName("Loop")
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UITexture]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([4, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t;
        !Info_1.Info.IsInTouch() && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(4)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {
        super.OnStart();
        this.$Xu = this.GetButton(1);
        this.Tyr = this.GetTexture(3);
        this.$Xu?.OnPointDownCallBack.Bind(() =>
        {
            this.OnInputCallback(this.QteAction, 0)
        });
        this.$Xu?.OnPointUpCallBack.Bind(() =>
        {
            this.OnInputCallback(this.QteAction, 1)
        });
        this.$Xu?.OnPointCancelCallBack.Bind(() =>
        {
            this.OnInputCallback(this.QteAction, 1)
        });
        this.Qtt ? this.Qtt?.Hide() : this.GetItem(4)?.SetUIActive(!1);
        this.SetUiActive(!1);
        var t = this.GetItem(0);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(t);
        this.SetAttachRootItem(t);
        this.SPe.BindSequenceCloseEvent(this.$xt)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.$Xu?.OnPointDownCallBack.Unbind();
        this.$Xu?.OnPointUpCallBack.Unbind();
        this.$Xu?.OnPointCancelCallBack.Unbind();
        this.SPe?.Clear()
    }
    IsContextMatched(t)
    {
        return t instanceof CommonQteLongPressContext_1.CommonQteLongPressContext
    }
    OnRefreshActionUi(t)
    {
        Info_1.Info.IsInTouch() || this.Qtt?.RefreshByActionOrAxis(
        {
            ActionOrAxisName: t
        })
    }
    OnPlayQteStart()
    {
        this.SetUiActive(!0);
        this.SPe?.PlayLevelSequenceByName("Loop");
        this.IsMobile || this.Qtt?.Show();
        this.IsQteStart = !0;
        this.IsQteInteractive = !0
    }
    OnInputPress()
    {
        this.CommonQteContext?.IsResponsible() && (this.SPe?.PlayLevelSequenceByName("Start"); this.CommonQteContext.Response());
        this.$Xu?.SetSelectionState(2)
    }
    OnInputRelease()
    {
        this.CommonQteContext?.IsResponsible() && (this.SPe?.PlayLevelSequenceByName("Close"); this.CommonQteContext.ResponseEnd());
        this.$Xu?.SetSelectionState(0)
    }
    OnHandleQteEnd()
    {
        this.Qtt?.Hide();
        this.SPe?.StopCurrentSequence();
        this.SPe?.PlayLevelSequenceByName("Close2")
    }
    OnTickQteItem(t)
    {
        this.CommonQteContext && (this.dbe = this.CommonQteContext.GetProgress());
        this.Tyr?.SetFillAmount(this.dbe)
    }
    RefreshUiOffset()
    {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig; this.RootItem?.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.RootItem?.SetAnchorOffset(t.AnchorOffset); this.IsAttaching) && this.Reattach(this.CommonQteContext)
    }
}
exports.CommonQteFullScreenLongPress = CommonQteFullScreenLongPress;
//# sourceMappingURL=CommontQteFullScreenLongPress.js.map
