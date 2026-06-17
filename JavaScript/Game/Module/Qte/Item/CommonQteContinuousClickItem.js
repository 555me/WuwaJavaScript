"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteContinuousClickItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    CommonQteContinuousClickContext_1 = require("../CommonQte/CommonQteContinuousClickContext"),
    CommonQteItemBase_1 = require("./CommonQteItemBase");
class CommonQteContinuousClickItem extends CommonQteItemBase_1.CommonQteItemBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.dbe = 0, this.$Xu = void 0, this.Tyr = void 0, this.gQc =
            void 0, this.Qtt = void 0, this.$xt = t => {
                "Start" === t ? this.IsQteEnd || (this.SPe?.PlayLevelSequenceByName("Tips"), this.IsMobile ||
                        this.Qtt?.Show(), this.IsQteStart = !0, this.IsQteInteractive = !0) : "Close" === t &&
                    this.Destroy()
            }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UISliderComponent]
        ], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([5, UE.UIItem]), this
            .ComponentRegisterInfos.push([6, UE.UIItem]))
    }
    async OnBeforeStartAsync() {
        var t;
        !this.IsMobile && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, t = this.GetItem(6)) &&
            await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart() {
        var t;
        super.OnStart(), this.$Xu = this.GetButton(0), this.Tyr = this.GetTexture(1), this.gQc = this.GetSlider(
                4), this.gQc?.SetValue(1), this.gQc?.SetSelfInteractive(!1), this.GetItem(3)
            ?.SetUIActive(!1), this.GetText(2)
            ?.SetUIActive(!1), this.$Xu?.OnPointDownCallBack.Bind(() => {
                this.OnInputCallback(this.QteAction, 0)
            }), this.Qtt ? this.Qtt?.Hide() : this.GetItem(6)
            ?.SetUIActive(!1), this.SetUiActive(!1), Info_1.Info.IsInTouch() ? this.SPe =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem) : (t = this.GetItem(5), this.SPe =
                new LevelSequencePlayer_1.LevelSequencePlayer(t), this.SetAttachRootItem(t)), this.SPe
            .BindSequenceCloseEvent(this.$xt)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.$Xu?.OnPointDownCallBack.Unbind(), this.SPe?.Clear()
    }
    IsContextMatched(t) {
        return t instanceof CommonQteContinuousClickContext_1.CommonQteContinuousClickContext
    }
    OnRefreshActionUi(t) {
        this.IsMobile || (this.Qtt?.RefreshByActionOrAxis({
            ActionOrAxisName: t
        }), this.Qtt?.Show())
    }
    TryApplyQteUiConfig(t) {
        t?.HideProgressBar && this.GetItem(1)
            .SetUIActive(!1);
        var t = t?.UIConfig.TextId,
            i = this.GetText(2);
        t && (LguiUtil_1.LguiUtil.SetLocalTextNew(i, t), i?.SetUIActive(!0)), this.GetItem(3)
            ?.SetUIActive(!!this.CommonQteContext && !this.CommonQteContext.IsPermanent)
    }
    OnPlayQteStart() {
        this.SetUiActive(!0), this.SPe?.PlayLevelSequenceByName("Start")
    }
    OnInputPress() {
        this.CommonQteContext?.IsResponsible() && (this.CommonQteContext.Response(), this.Nqe())
    }
    OnHandleQteEnd() {
        this.SPe?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName("Close")
    }
    OnTickQteItem(t) {
        this.CommonQteContext.IsPermanent || this.gQc?.SetValue(this.CommonQteContext
        .GetRemainingTimeProgress()), this.Nqe()
    }
    Nqe() {
        this.CommonQteContext && (this.dbe = .01 * this.CommonQteContext.CurrentEnergyPercent), this.Tyr
            ?.SetFillAmount(this.dbe)
    }
    RefreshUiOffset() {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig, this.RootItem
            ?.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign), this.RootItem?.SetAnchorOffset(t
            .AnchorOffset), this.IsAttaching) && this.Reattach(this.CommonQteContext)
    }
}
exports.CommonQteContinuousClickItem = CommonQteContinuousClickItem;
//# sourceMappingURL=CommonQteContinuousClickItem.js.map
