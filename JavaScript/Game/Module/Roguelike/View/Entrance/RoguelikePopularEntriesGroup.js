"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePopularEntriesGroup = void 0;
const UE = require("ue"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    RoguelikePopularEntryItem_1 = require("./RoguelikePopularEntryItem");
class RoguelikePopularEntriesGroup extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.h2C = void 0, this.l2C = void 0, this._2C = void 0, this
            .SHC = void 0, this.MHC = void 0, this.EHC = void 0, this.Wtp = void 0, this.IsLastGroup = void 0,
            this.u2C = () => {
                return new RoguelikePopularEntryItem_1.RoguelikePopularEntryItem
            }, this.c2C = i => {
                this.Wtp.StopPlayingSequence(!1, !0), this.Wtp.PlayOrReplaySequenceByName(i ? "Close" :
                    "Start"), this.d2C()
                    .forEach(t => {
                        t.SetActiveState(i)
                    })
            }, this.m2C = i => {
                this.d2C()
                    .forEach(t => {
                        t.SetFocusState(i)
                    })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UISprite]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.SHC = new RoguelikePopularEntryItem_1.RoguelikePopularEntryItem, this.SHC.IsValid = !1, t.push(this
                .SHC.CreateByActorAsync(this.GetItem(3)
                    .GetOwner())), this.MHC = new RoguelikePopularEntryItem_1.RoguelikePopularEntryItem, this
            .MHC.IsValid = !1, t.push(this.MHC.CreateByActorAsync(this.GetItem(4)
                .GetOwner())), this.EHC = new RoguelikePopularEntryItem_1.RoguelikePopularEntryItem, this.EHC
            .IsValid = !1, t.push(this.EHC.CreateByActorAsync(this.GetItem(5)
                .GetOwner())), await Promise.all(t), this.Wtp = new LevelSequencePlayer_1.LevelSequencePlayer(
                this.GetItem(9)), this.GetItem(9)
            .SetUIActive(!0)
    }
    OnStart() {
        this.h2C = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.u2C), this.l2C =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.u2C), this._2C =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.u2C)
    }
    OnBeforeDestroy() {
        this.Pe && (this.Pe.ActiveStateChange = void 0, this.Pe.FocusStateChange = void 0)
    }
    async RefreshAsync(t, i, e) {
        var s = [],
            r = (this.Pe = t)
            .GroupDataListRow1,
            h = t.GroupDataListRow2,
            o = t.GroupDataListRow3,
            r = (s.push(this.h2C.RefreshByDataAsync(r)), s.push(this.l2C.RefreshByDataAsync(h)), s.push(this._2C
                    .RefreshByDataAsync(o)), 0 === r.length && this.SHC.SetEmpty(), 0 === h.length && this.MHC
                .SetEmpty(), 0 === o.length && this.EHC.SetEmpty(), await Promise.all(s), t.GetConfig());
        this.GetText(8)
            .SetText((r.Rate / 100)
                .toString() + "%"), this.GetText(8)
            .SetColor(UE.Color.FromHex(r.RateColor)), this.GetSprite(10)
            .SetUIActive(!t.IsUnlock && !t.IsActive), this.GetItem(6)
            .SetUIActive(!this.IsLastGroup?.(e)), this.c2C(t.IsActive), this.m2C(t.IsFocus), t
            .ActiveStateChange = this.c2C, t.FocusStateChange = this.m2C
    }
    d2C() {
        return [...this.h2C.GetLayoutItemList(), ...this.l2C.GetLayoutItemList(), ...this._2C
        .GetLayoutItemList()]
    }
    GetKey(t, i) {
        return t.Id
    }
}
exports.RoguelikePopularEntriesGroup = RoguelikePopularEntriesGroup;
//# sourceMappingURL=RoguelikePopularEntriesGroup.js.map
