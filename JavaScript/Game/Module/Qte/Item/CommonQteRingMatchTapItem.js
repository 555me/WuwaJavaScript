"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteRingMatchTapItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonQteSingleClickContext_1 = require("../CommonQte/CommonQteSingleClickContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
OPPORTUNITY_SEQUENCE = "Opportunity";
class CommonQteRingMatchTapItem extends CommonQteItemBase_1.CommonQteItemBase
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.HE0 = void 0;
        this.jE0 = .7;
        this.$E0 = .9;
        this.Qtt = void 0;
        this.$xt = t =>
        {
            var e;
            "Start" === t ? this.IsQteEnd || !this.CommonQteContext || (this.IsQteStart = !0; this.IsQteInteractive = !0; e = 0 < this.CommonQteContext.Duration ? 1 / this.CommonQteContext.Duration * CommonDefine_1.MILLIONSECOND_PER_SECOND : void 0; this.SPe?.PlayLevelSequenceByName(OPPORTUNITY_SEQUENCE, !1, e); this.IsMobile) || this.Qtt?.Show() : "Success" !== t && "Fail" !== t && "Close" !== t || this.Destroy()
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([4, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t;
        !Info_1.Info.IsInTouch() && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(4)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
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
    TryApplyQteUiConfig(t)
    {
        t && (this.jE0 = t.ProgressResponseStart; this.$E0 = t.ProgressResponseEnd)
    }
    OnPlayQteStart()
    {
        this.SetUiActive(!0);
        this.SPe?.PlayLevelSequenceByName("Start")
    }
    OnInputPress()
    {
        var t;
        this.CommonQteContext?.IsResponsible() && ((t = 0 < (t = this.CommonQteContext.Duration) ? this.CommonQteContext.PassTime / t : 0) >= this.jE0 && t <= this.$E0 ? this.CommonQteContext.Response() : this.CommonQteContext.QteFail())
    }
    OnHandleQteEnd()
    {
        this.Qtt?.Hide();
        this.SPe?.StopCurrentSequence();
        this.SPe?.StopSequenceByKey(OPPORTUNITY_SEQUENCE, !1);
        this.CommonQteContext?.IsSuccess() ? this.SPe?.PlayLevelSequenceByName("Success") : this.SPe?.PlayLevelSequenceByName("Fail")
    }
    RefreshUiOffset()
    {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig; this.RootItem?.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.RootItem?.SetAnchorOffset(t.AnchorOffset); this.RootItem?.SetUIRelativeRotation(t.AnchorRotation); this.IsAttaching) && this.Reattach(this.CommonQteContext)
    }
}
exports.CommonQteRingMatchTapItem = CommonQteRingMatchTapItem;
//# sourceMappingURL=CommonQteRingMatchTapItem.js.map
