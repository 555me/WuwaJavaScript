"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteRingTapItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonQteSingleClickContext_1 = require("../CommonQte/CommonQteSingleClickContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
class CommonQteRingTapItem extends CommonQteItemBase_1.CommonQteItemBase
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.YE0 = void 0;
        this.Qtt = void 0;
        this.$xt = t =>
        {
            "Start" === t ? this.IsQteEnd || (this.IsQteStart = !0; this.IsQteInteractive = !0; this.IsMobile) || this.Qtt?.Show() : "Success" !== t && "Fail" !== t && "Close" !== t || this.Destroy()
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([2, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t;
        !Info_1.Info.IsInTouch() && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(2)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {
        super.OnStart();
        this.YE0 = this.GetButton(0);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.SPe.BindSequenceCloseEvent(this.$xt);
        this.YE0?.OnPointDownCallBack.Bind(() =>
        {
            this.OnInputCallback(this.QteAction, 0)
        });
        this.SetUiActive(!1)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.YE0?.OnPointDownCallBack.Unbind();
        this.SPe?.Clear()
    }
    OnRefreshActionUi(t)
    {
        this.Qtt?.RefreshByActionOrAxis(
        {
            ActionOrAxisName: t
        });
        this.Qtt?.Show()
    }
    IsContextMatched(t)
    {
        return t instanceof CommonQteSingleClickContext_1.CommonQteSingleClickContext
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
        this.Qtt?.Hide();
        this.SPe?.StopCurrentSequence();
        this.CommonQteContext?.IsSuccess() ? this.SPe?.PlayLevelSequenceByName("Success") : this.SPe?.PlayLevelSequenceByName("Fail")
    }
    RefreshUiOffset()
    {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig; this.RootItem?.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.RootItem?.SetAnchorOffset(t.AnchorOffset); this.IsAttaching) && this.Reattach(this.CommonQteContext)
    }
}
exports.CommonQteRingTapItem = CommonQteRingTapItem;
//# sourceMappingURL=CommonQteRingTapItem.js.map
