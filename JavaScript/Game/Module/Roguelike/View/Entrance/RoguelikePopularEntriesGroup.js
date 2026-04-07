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
        super(...arguments), this.Pe = void 0, this.oDC = void 0, this.nDC = void 0, this.sDC = void 0, this.G5C = void 0, this.O5C = void 0, this.F5C = void 0, this.oXC = void 0, this.IsLastGroup = void 0, this.aDC = () => {
            return new RoguelikePopularEntryItem_1.RoguelikePopularEntryItem
        }, this.hDC = i => {
            this.oXC.StopPlayingSequence(!1, !0), this.oXC.PlayOrReplaySequenceByName(i ? "Close" : "Start"), this.lDC().forEach(t => {
                t.SetActiveState(i)
            })
        }, this._DC = i => {
            this.lDC().forEach(t => {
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
        this.G5C = new RoguelikePopularEntryItem_1.RoguelikePopularEntryItem, this.G5C.IsValid = !1, t.push(this.G5C.CreateByActorAsync(this.GetItem(3).GetOwner())), this.O5C = new RoguelikePopularEntryItem_1.RoguelikePopularEntryItem, this.O5C.IsValid = !1, t.push(this.O5C.CreateByActorAsync(this.GetItem(4).GetOwner())), this.F5C = new RoguelikePopularEntryItem_1.RoguelikePopularEntryItem, this.F5C.IsValid = !1, t.push(this.F5C.CreateByActorAsync(this.GetItem(5).GetOwner())), await Promise.all(t), this.oXC = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(9)), this.GetItem(9).SetUIActive(!0)
    }
    OnStart() {
        this.oDC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.aDC), this.nDC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.aDC), this.sDC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.aDC)
    }
    OnBeforeDestroy() {
        this.Pe && (this.Pe.ActiveStateChange = void 0, this.Pe.FocusStateChange = void 0)
    }
    async RefreshAsync(t, i, e) {
        var s = [],
            r = (this.Pe = t).GroupDataListRow1,
            h = t.GroupDataListRow2,
            o = t.GroupDataListRow3,
            r = (s.push(this.oDC.RefreshByDataAsync(r)), s.push(this.nDC.RefreshByDataAsync(h)), s.push(this.sDC.RefreshByDataAsync(o)), 0 === r.length && this.G5C.SetEmpty(), 0 === h.length && this.O5C.SetEmpty(), 0 === o.length && this.F5C.SetEmpty(), await Promise.all(s), t.GetConfig());
        this.GetText(8).SetText((r.Rate / 100).toString() + "%"), this.GetText(8).SetColor(UE.Color.FromHex(r.RateColor)), this.GetSprite(10).SetUIActive(!t.IsUnlock && !t.IsActive), this.GetItem(6).SetUIActive(!this.IsLastGroup?.(e)), this.hDC(t.IsActive), this._DC(t.IsFocus), t.ActiveStateChange = this.hDC, t.FocusStateChange = this._DC
    }
    lDC() {
        return [...this.oDC.GetLayoutItemList(), ...this.nDC.GetLayoutItemList(), ...this.sDC.GetLayoutItemList()]
    }
    GetKey(t, i) {
        return t.Id
    }
}
exports.RoguelikePopularEntriesGroup = RoguelikePopularEntriesGroup;
//# sourceMappingURL=RoguelikePopularEntriesGroup.js.map