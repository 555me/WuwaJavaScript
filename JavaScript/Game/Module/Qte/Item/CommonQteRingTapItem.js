"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteRingTapItem = void 0;
const UE = require("ue");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonQteSingleClickContext_1 = require("../CommonQte/CommonQteSingleClickContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
class CommonQteRingTapItem extends CommonQteItemBase_1.CommonQteItemBase
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.HE0 = void 0;
        this.$xt = e =>
        {
            "Start" === e ? this.IsQteEnd || (this.IsQteStart = !0; this.IsQteInteractive = !0) : "Success" !== e && "Fail" !== e && "Close" !== e || this.Destroy()
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem]]
    }
    OnStart()
    {
        super.OnStart();
        this.HE0 = this.GetButton(0);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.SPe.BindSequenceCloseEvent(this.$xt);
        this.HE0?.OnPointDownCallBack.Bind(() =>
        {
            this.OnInputCallback(this.QteAction, 0)
        });
        this.SetUiActive(!1)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.HE0?.OnPointDownCallBack.Unbind();
        this.SPe?.Clear()
    }
    IsContextMatched(e)
    {
        return e instanceof CommonQteSingleClickContext_1.CommonQteSingleClickContext
    }
    OnPlayQteStart()
    {
        this.SetUiActive(!0);
        this.SPe?.PlayLevelSequenceByName("Start")
    }
    OnInputPress()
    {
        this.CommonQteContext?.IsResponsible() && this.CommonQteContext.Response()
    }
    OnHandleQteEnd()
    {
        this.SPe?.StopCurrentSequence();
        this.CommonQteContext?.IsSuccess() ? this.SPe?.PlayLevelSequenceByName("Success") : this.SPe?.PlayLevelSequenceByName("Fail")
    }
    RefreshUiOffset()
    {
        var e;
        this.CommonQteContext && (e = this.CommonQteContext.GetUiConfig()) && (e = e.UIConfig; this.RootItem?.SetAnchorAlign(e.AnchorHAlign, e.AnchorVAlign); this.RootItem?.SetAnchorOffset(e.AnchorOffset); this.IsAttaching) && this.Reattach(this.CommonQteContext)
    }
}
exports.CommonQteRingTapItem = CommonQteRingTapItem;
//# sourceMappingURL=CommonQteRingTapItem.js.map
