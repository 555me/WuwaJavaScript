"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CardSkillComponent = void 0;
const UE = require("ue"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer"),
    CardComponentBase_1 = require("../CardComponentBase");
class CardSkillComponent extends CardComponentBase_1.CardComponentBase {
    constructor() {
        super(...arguments), this.SkillBtnClick = void 0, this.Sequence = void 0, this.Data = void 0, this.WEu =
            () => {
                this.SkillBtnClick()
            }, this.$xt = t => {
                "NorToUse" === t ? this.GetItem(0)
                    .SetUIActive(!1) : "UseToNor" === t || "UseToCd" === t ? this.GetButton(3)
                    .RootUIComp.SetUIActive(!1) : "CdToNor" === t && this.GetSprite(2)
                    .SetUIActive(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.WEu]
        ]
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Sequence
            .BindOnEndSequenceEvent(this.$xt)
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    b$m() {
        this.Sequence.StopPrevSequence(!1, !0), this.Sequence.PlaySequence("UseToNor"), this.GetItem(0)
            .SetUIActive(!0)
    }
    R$m() {
        this.Sequence.StopPrevSequence(!1, !0), this.Sequence.PlaySequence("NorToUse"), this.GetItem(0)
            .SetUIActive(!0), this.GetButton(3)
            .RootUIComp.SetUIActive(!0)
    }
    w$m() {
        this.Sequence.StopPrevSequence(!1, !0), this.Sequence.PlaySequence("CdToNor"), this.GetSprite(1)
            .SetUIActive(!0)
    }
    L$m() {
        this.Sequence.StopPrevSequence(!1, !0), this.Sequence.PlaySequence("UseToCd"), this.GetItem(0)
            .SetUIActive(!0), this.GetButton(3)
            .RootUIComp.SetUIActive(!1), this.GetSprite(2)
            .SetUIActive(!0)
    }
    Refresh(t) {
        t.InFight ? (this.SetActive(!0), t.InSelect && t.SkillCd <= 0 ? this.TriggerCanUseState() : this
            .TriggerNormalState(t)) : this.SetActive(!1), this.Data = t
    }
    TriggerCanUseState() {
        this.R$m()
    }
    TriggerNormalState(t) {
        var s = !!this.Data?.SkillCd && 0 < this.Data.SkillCd;
        0 < t.SkillCd ? s || this.L$m() : s ? this.w$m() : !t.InSelect && this.Data?.InSelect && this.b$m()
    }
}
exports.CardSkillComponent = CardSkillComponent;
//# sourceMappingURL=CardSkillComponent.js.map
