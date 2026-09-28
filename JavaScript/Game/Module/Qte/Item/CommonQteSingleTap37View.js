"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteSingleTap37View = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonQteLongPressContext_1 = require("../CommonQte/CommonQteLongPressContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
class CommonQteSingleTap37View extends CommonQteItemBase_1.CommonQteItemBase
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
            "Start" === t ? this.IsQteEnd || (this.SPe?.PlayLevelSequenceByName("Loop"); this.IsMobile || this.Qtt?.Show(); this.IsQteStart = !0; this.IsQteInteractive = !0) : "Close" === t && this.Destroy()
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([2, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t;
        !Info_1.Info.IsInTouch() && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(2)) && await this.Qtt.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {
        super.OnStart();
        this.$Xu = this.GetButton(0);
        this.Tyr = this.GetTexture(1);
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
        this.Qtt ? this.Qtt.Hide() : this.GetItem(2)?.SetUIActive(!1);
        this.SetUiActive(!1);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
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
        this.SPe?.PlayLevelSequenceByName("Start");
        this.IsQteInteractive && !this.IsMobile && this.Qtt?.Show()
    }
    OnInputPress()
    {
        this.CommonQteContext?.IsResponsible() && this.CommonQteContext.Response();
        this.$Xu?.SetSelectionState(2)
    }
    OnInputRelease()
    {
        this.CommonQteContext?.IsResponsible() && this.CommonQteContext.ResponseEnd();
        this.$Xu?.SetSelectionState(0)
    }
    OnHandleQteEnd()
    {
        this.Qtt?.Hide();
        this.SPe?.StopCurrentSequence();
        this.SPe?.PlayLevelSequenceByName("Close")
    }
    OnTickQteItem(t)
    {
        this.dbe = this.CommonQteContext.GetProgress();
        this.Tyr?.SetFillAmount(this.dbe)
    }
    RefreshUiOffset()
    {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig; this.RootItem?.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.RootItem?.SetAnchorOffset(t.AnchorOffset); this.RootItem?.SetUIRelativeRotation(t.AnchorRotation); this.IsAttaching) && this.Reattach(this.CommonQteContext)
    }
}
exports.CommonQteSingleTap37View = CommonQteSingleTap37View;
//# sourceMappingURL=CommonQteSingleTap37View.js.map
