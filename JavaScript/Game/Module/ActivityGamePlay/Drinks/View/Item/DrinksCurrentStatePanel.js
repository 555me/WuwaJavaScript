"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksCurrentStatePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
class DrinksCurrentStatePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ItemList = [], this.Item0 = void 0, this.Item1 = void 0, this.Item2 = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.Item0 = new DrinksFlavorValueItem, e.push(this.Item0.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())), this.Item1 = new DrinksFlavorValueItem, e.push(this.Item1
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())), this.Item2 = new DrinksFlavorValueItem, e.push(this.Item2
            .CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), await Promise.all(e), this.ItemList.push(this.Item0), this.ItemList.push(this
            .Item1), this.ItemList.push(this.Item2)
    }
    OnStart() {
        for (const e of this.ItemList) e.RefreshState(!1, ["0"], !1)
    }
    RefreshItem(e, t, s, i = "", r = !1) {
        s = [s];
        "" !== i && s.push(i), this.ItemList[e].RefreshState(t, s, r)
    }
    UpdateStep() {
        var e = ModelManager_1.ModelManager.DrinksModel.GetCurStep(),
            t = ModelManager_1.ModelManager.DrinksModel.GetCurrentFlavorValueOnStart(),
            s = ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData();
        if (0 === e) this.OnDrinkSelected(s.DrinkBase[0]);
        else if (1 === e) this.OnDrinkSelected(s.DrinkBase[1]);
        else if (2 === e) {
            var i = new Set;
            if (s.Batching)
                for (const r of s.Batching) i.add(r);
            this.OnBatchingSelected(i)
        } else
            for (let e = 0; e < t.length; e++) this.RefreshItem(e, !1, String(t[e]), "", !1)
    }
    RefreshOnEnterSeq() {
        var t = ModelManager_1.ModelManager.DrinksModel.GetCurrentFlavorValueForce();
        for (let e = 0; e < t.length; e++) this.RefreshItem(e, !1, String(t[e]), "", !1)
    }
    OnDrinkSelected(e) {
        var t = ModelManager_1.ModelManager.DrinksModel.GetCurrentFlavorValue();
        if (0 === e)
            for (let e = 0; e < 3; e++) this.RefreshItem(e, !1, String(t[e]), "", !1);
        else {
            var s, i = ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(e),
                r = ModelManager_1.ModelManager.DrinksModel.GetDrinksFlavorRange(i.DrinkId);
            for (let e = 0; e < 3; e++) i.Flavor.has(e) ? (s = r.get(e), s = t[e] + s[0] + "~" + (t[e] + s[1]),
                this.RefreshItem(e, i.Flavor.has(e), "" + t[e], s, !0)) : this.RefreshItem(e, i.Flavor.has(
                e), "" + t[e], "", !0)
        }
    }
    OnBatchingSelected(t) {
        var e, s, i = ModelManager_1.ModelManager.DrinksModel.GetCurrentFlavorValue(),
            r = [0, 0, 0];
        for (const a of t)
            for ([e, s] of ConfigManager_1.ConfigManager.DrinksConfig.GetBatching(a)
                .Flavor) r[e] += s;
        for (let e = 0; e < 3; e++) this.RefreshItem(e, 0 !== r[e], String(i[e]), 0 === r[e] ? "" : String(i[
            e] + r[e]), 0 < t.size)
    }
}
exports.DrinksCurrentStatePanel = DrinksCurrentStatePanel;
class DrinksFlavorValueItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OldActive = !1, this.LevelSequence = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText]
        ]
    }
    OnStart() {
        this.LevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    RefreshState(e, t, s) {
        this.Smu(e), this.TE1(t, s)
    }
    TE1(e, t) {
        this.GetText(2)
            ?.SetUIActive(1 === e.length), this.GetText(4)
            ?.SetUIActive(1 < e.length), this.GetText(5)
            ?.SetUIActive(1 < e.length), 1 === e.length ? (this.GetText(2)
                ?.SetText(e[0]), this.RootItem?.SetAlpha(t ? .5 : 1)) : (this.GetText(4)
                ?.SetText(e[0]), this.GetText(5)
                ?.SetText(e[1]), this.RootItem?.SetAlpha(1))
    }
    Smu(e) {
        e === this.OldActive && !e || ((this.OldActive = e) ? (this.LevelSequence?.IsPlayingSequence("Close") &&
            this.LevelSequence?.StopCurrentSequence(!1, !0), this.LevelSequence
            ?.PlayLevelSequenceByName("Start")) : (this.LevelSequence?.IsPlayingSequence("Start") &&
            this.LevelSequence?.StopCurrentSequence(!1, !0), this.LevelSequence
            ?.PlayLevelSequenceByName("Close")))
    }
}
//# sourceMappingURL=DrinksCurrentStatePanel.js.map
