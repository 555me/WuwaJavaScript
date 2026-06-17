"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CardEffectCountComponent = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    CardComponentBase_1 = require("../CardComponentBase");
class CardEffectCountComponent extends CardComponentBase_1.CardComponentBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.Layout = void 0, this.Sequence = void 0, this.Iqm = () =>
            new EffectCountItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UILayoutBase],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Layout =
            new GenericLayout_1.GenericLayout(this.GetLayoutBase(1), this.Iqm, this.GetItem(2)
                .GetOwner())
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    XNm() {
        this.GetText(0)
            .SetText(this.Data.EffectCount + "/" + this.Data.EffectCountMax)
    }
    async E$m() {
        this.XNm();
        var t = [];
        for (const s of this.Layout.GetLayoutItemList()) t.push(s.FullSequence());
        var e = new CustomPromise_1.CustomPromise;
        t.push(this.Sequence.PlaySequenceAsync("Full", e)), await Promise.all(t)
    }
    async I$m(e, s) {
        this.XNm();
        var i = this.Layout.GetLayoutItemList(),
            r = [];
        for (let t = e; t < s && !(t >= i.length); t++) r.push(i[t].ActiveSequence());
        await Promise.all(r)
    }
    async T$m() {
        this.XNm();
        var t = [];
        for (const e of this.Layout.GetLayoutItemList()) t.push(e.ResetSequence());
        await Promise.all(t)
    }
    YNm() {
        var e = [];
        for (let t = 0; t < this.Data.EffectCountMax; t++) {
            var s = {
                IsActive: t < this.Data.EffectCount
            };
            e.push(s)
        }
        this.Layout.RefreshByData(e)
    }
    Refresh(t) {
        var e;
        t.InFight ? (this.SetActive(!0), e = this.Data?.InFight ?? !1, t.InFight !== e && (this.Data = t, this
            .XNm(), this.YNm())) : this.SetActive(!1)
    }
    async RefreshEffect(t) {
        var e = this.Data.EffectCountMax,
            s = this.Data.EffectCount;
        (this.Data = t)
        .EffectCount === e ? await this.E$m() : t.EffectCount > s ? await this.I$m(s, t.EffectCount) : 0 === t
            .EffectCount && await this.T$m()
    }
}
exports.CardEffectCountComponent = CardEffectCountComponent;
class EffectCountItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Sequence = void 0, this.$xt = t => {
            "Use" === t ? (this.GetItem(2)
                    .SetUIActive(!1), this.GetItem(0)
                    .SetUIActive(!1)) : "Full" === t && this.GetItem(0)
                .SetUIActive(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Sequence
            .BindOnEndSequenceEvent(this.$xt), this.GetItem(2)
            .SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    Refresh(t) {
        this.GetItem(0)
            .SetUIActive(t.IsActive)
    }
    async ActiveSequence() {
        this.GetItem(0)
            .SetUIActive(!0);
        var t = new CustomPromise_1.CustomPromise;
        await this.Sequence.PlaySequenceAsync("Add", t)
    }
    async ResetSequence() {
        var t = new CustomPromise_1.CustomPromise;
        await this.Sequence.PlaySequenceAsync("Use", t)
    }
    async FullSequence() {
        this.GetItem(2)
            .SetUIActive(!0);
        var t = new CustomPromise_1.CustomPromise;
        await this.Sequence.PlaySequenceAsync("Full", t)
    }
}
//# sourceMappingURL=CardEffectCountComponent.js.map
