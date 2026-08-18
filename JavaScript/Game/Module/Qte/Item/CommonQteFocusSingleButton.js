"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteFocusSingleButton = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonQteSingleClickContext_1 = require("../CommonQte/CommonQteSingleClickContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
class CommonQteFocusSingleButton extends CommonQteItemBase_1.CommonQteItemBase
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.$Xu = void 0;
        this.Qtt = void 0;
        this.$xt = t =>
        {
            "Start" === t ? this.IsQteEnd || (this.SPe?.PlayLevelSequenceByName("Loop"); this.IsMobile || this.Qtt?.Show(); this.IsQteStart = !0; this.IsQteInteractive = !0) : "Close" === t && this.Destroy()
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([2, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t;
        !Info_1.Info.IsInTouch() && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(2)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {
        super.OnStart();
        this.$Xu = this.GetButton(1);
        this.$Xu?.OnPointDownCallBack.Bind(() =>
        {
            this.OnInputCallback(this.QteAction, 0)
        });
        this.Qtt ? this.Qtt?.Hide() : this.GetItem(2)?.SetUIActive(!1);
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
        this.SPe?.Clear()
    }
    IsContextMatched(t)
    {
        return t instanceof CommonQteSingleClickContext_1.CommonQteSingleClickContext
    }
    OnRefreshActionUi(t)
    {
        Info_1.Info.IsInTouch() || (this.Qtt?.RefreshByActionOrAxis(
        {
            ActionOrAxisName: t
        }); this.Qtt?.Show())
    }
    OnPlayQteStart()
    {
        this.SetUiActive(!0);
        this.SPe?.PlayLevelSequenceByName("Start"), !this.IsMobile && this.IsQteInteractive && this.Qtt?.Show()
    }
    OnInputPress()
    {
        this.CommonQteContext?.IsResponsible() && this.CommonQteContext.Response()
    }
    OnHandleQteEnd()
    {
        this.SPe?.StopCurrentSequence();
        this.SPe?.PlayLevelSequenceByName("Close")
    }
    RefreshUiOffset()
    {
        var t, e;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (e = t.UIConfig; this.RootItem?.SetAnchorAlign(e.AnchorHAlign, e.AnchorVAlign); this.RootItem?.SetAnchorOffset(e.AnchorOffset); this.IsAttaching && this.Reattach(this.CommonQteContext); e = this.GetButton(1)?.RootUIComp) && (e.SetAnchorAlign(t.ButtonAnchorHAlign, t.ButtonAnchorVAlign); e.SetAnchorOffset(t.ButtonOffset))
    }
}
exports.CommonQteFocusSingleButton = CommonQteFocusSingleButton;
//# sourceMappingURL=CommonQteFocusSingleButton.js.map
