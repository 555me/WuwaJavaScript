"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaSealItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer");
class PhantomArenaSealItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Sequence = void 0, this.IsInSeal = !1, this.$xt = e => {
            "Unlock" === e && this.SetActive(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Sequence
            .BindOnEndSequenceEvent(this.$xt)
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    async ShowSeal(e) {
        this.IsInSeal ? await this.SetSealText(e) : (this.IsInSeal = !0, this.SetActive(!0), this.GetText(0)
            .SetText(e.toString()), e = new CustomPromise_1.CustomPromise, await this.Sequence
            .PlaySequenceAsync("Lock", e))
    }
    async HideSeal() {
        var e;
        this.IsInSeal && (this.IsInSeal = !1, e = new CustomPromise_1.CustomPromise, await this.Sequence
            .PlaySequenceAsync("Unlock", e))
    }
    async SetSealText(e) {
        this.GetText(0)
            .SetText(e.toString());
        e = new CustomPromise_1.CustomPromise;
        await this.Sequence.PlaySequenceAsync("Switch", e)
    }
    async RefreshSeal(e, s) {
        e ? await this.ShowSeal(s) : await this.HideSeal()
    }
}
exports.PhantomArenaSealItem = PhantomArenaSealItem;
//# sourceMappingURL=PhantomArenaSealItem.js.map
