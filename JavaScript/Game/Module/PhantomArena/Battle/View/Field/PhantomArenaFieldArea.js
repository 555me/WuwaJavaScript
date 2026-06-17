"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaFieldArea = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    PhantomArenaFieldItem_1 = require("./PhantomArenaFieldItem");
class PhantomArenaFieldArea extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ViewProxy = void 0, this.FieldItem = void 0, this.Sequence = void 0, this
            .FieldData = void 0, this.nHm = (i, t) => {
                this.ViewProxy.FieldPointerEnter(i, t, !1)
            }, this.$xt = i => {
                "Close" === i && this.FieldItem.SetFieldItemActive(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UINiagara],
            [3, UE.UINiagara],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UITexture],
            [7, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        this.FieldItem = new PhantomArenaFieldItem_1.PhantomArenaFieldItem, this.FieldItem
            .SetInteractClickCallback(this.ViewProxy.FieldInteractClick), this.FieldItem
            .SetFinishSkillInteractCallback(this.ViewProxy.FieldFinishSkillInteract), this.FieldItem
            .SetPointerEnterCallback(this.nHm), this.FieldItem.SetPointerExitCallback(this.ViewProxy
                .FieldPointerExit), await this.FieldItem.CreateByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Sequence
            .BindOnEndSequenceEvent(this.$xt)
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    Puf() {
        var i, t;
        this.FieldData.CardData && (i = this.GetUiNiagara(2), t = this.GetUiNiagara(3), StringUtils_1
            .StringUtils.IsBlank(this.FieldData.FieldLightColor) || i.SetColor(UE.Color.FromHex(this
                .FieldData.FieldLightColor)), StringUtils_1.StringUtils.IsBlank(this.FieldData
                .FieldReleaseColor) || t.SetColor(UE.Color.FromHex(this.FieldData.FieldReleaseColor)))
    }
    async Duf() {
        var i;
        this.FieldData.CardData && (i = [], StringUtils_1.StringUtils.IsBlank(this.FieldData
                .FieldSkillTexRelease) || i.push(this.SetTextureAsync(this.FieldData.FieldSkillTexRelease,
                this.GetTexture(4))), StringUtils_1.StringUtils.IsBlank(this.FieldData.FieldSkillTexBg) || i
            .push(this.SetTextureAsync(this.FieldData.FieldSkillTexBg, this.GetTexture(5))), StringUtils_1
            .StringUtils.IsBlank(this.FieldData.FieldSkillTexIcon) || i.push(this.SetTextureAsync(this
                .FieldData.FieldSkillTexIcon, this.GetTexture(6))), StringUtils_1.StringUtils.IsBlank(this
                .FieldData.FieldTexSmokeColor) || this.GetTexture(7)
            ?.SetColor(UE.Color.FromHex(this.FieldData.FieldTexSmokeColor)), await Promise.all(i))
    }
    async Auf() {
        var i = new CustomPromise_1.CustomPromise;
        this.FieldData.CardData?.IsNpcCard ? await this.Sequence.PlaySequenceAsync("ReleaseNPC", i, !0) :
            await this.Sequence.PlaySequenceAsync("ReleasePlayer", i, !0)
    }
    async Refresh(i) {
        this.FieldData = i, this.Puf(), await Promise.all([this.FieldItem.Refresh(i), this.Duf()])
    }
    async RefreshSelf() {
        this.Puf(), await Promise.all([this.FieldItem.RefreshSelf(), this.Duf()])
    }
    async TriggerSkill() {
        this.Puf(), this.FieldItem.UseSkill(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), this
            .FieldItem.GetFieldDesc()), await this.Auf()
    }
    ResetSkillTrigger() {
        this.FieldItem.ResetSkill()
    }
    RegisterViewProxy(i) {
        this.ViewProxy = i
    }
    SwitchFieldState(i) {
        this.FieldData.CardData && i ? (this.FieldItem.SetFieldItemActive(!0), this.Sequence.PlaySequence(
            "Start")) : this.Sequence.PlaySequence("Close")
    }
}
exports.PhantomArenaFieldArea = PhantomArenaFieldArea;
//# sourceMappingURL=PhantomArenaFieldArea.js.map
