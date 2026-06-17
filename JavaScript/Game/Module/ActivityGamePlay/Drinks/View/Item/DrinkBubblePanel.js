"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksBubblePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
class DrinksBubblePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Bubble1 = void 0, this.Bubble2 = void 0, this.Bubble3 = void 0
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
        this.Bubble1 = new DrinksBubbleItem, e.push(this.Bubble1.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())), this.Bubble2 = new DrinksBubbleItem, e.push(this.Bubble2
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())), this.Bubble3 = new DrinksBubbleItem, e.push(this.Bubble3
            .CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), await Promise.all(e)
    }
    OnBeforeShow() {
        this.Bubble1.SetUiActive(!1), this.Bubble2.SetUiActive(!1), this.Bubble3.SetUiActive(!1)
    }
    UpdateState(e) {
        var s = ModelManager_1.ModelManager.DrinksModel.GetCurStep(),
            t = ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData();
        4 === s ? (this.Bubble1.SetIsVisible(!1), this.Bubble2.SetIsVisible(!1), this.Bubble3.SetIsVisible(!
            1)) : 0 === s ? (this.Bubble2.SetIsVisible(!1), this.Bubble3.SetIsVisible(!1), this.Bubble1
                .SetIsVisible(0 !== t.DrinkBase[0], e), 0 !== t.DrinkBase[0] && this.Bubble1.Update(!1, t
                    .DrinkBase[0])) : 1 === s ? (this.Bubble2.SetIsVisible(!1), this.Bubble3.SetIsVisible(!1),
                this.Bubble1.SetIsVisible(0 !== t.DrinkBase[1], e), 0 !== t.DrinkBase[1] && this.Bubble1.Update(
                    !1, t.DrinkBase[1])) : (s = t.Batching ?? [], this.Bubble2.SetIsVisible(2 === s.length, e),
                this.Bubble3.SetIsVisible(2 === s.length, e), this.Bubble1.SetIsVisible(1 === s.length, e),
                1 === s.length ? this.Bubble1.Update(!0, s[0]) : 2 === s.length && (this.Bubble2.Update(!0, s[
                    0]), this.Bubble3.Update(!0, s[1])))
    }
    HideBubble() {
        this.Bubble1.SetIsVisible(!1), this.Bubble2.SetIsVisible(!1), this.Bubble3.SetIsVisible(!1)
    }
}
exports.DrinksBubblePanel = DrinksBubblePanel;
class DrinksBubbleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SequencePlayer = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    SetIsVisible(e, s = !1) {
        e === this.IsUiActiveInHierarchy() && !e || s || (this.SequencePlayer?.StopSequenceByKey("Start"), this
            .SequencePlayer?.StopSequenceByKey("Close"), this.SequencePlayer?.PlayLevelSequenceByName(e ?
                "Start" : "Close"))
    }
    Update(e, s) {
        let t = "";
        t = e ? ConfigManager_1.ConfigManager.DrinksConfig.GetBatching(s)
            .Icon : ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(s)
            .DrinkIcon, this.SetTextureByPath(t, this.GetTexture(0))
    }
}
//# sourceMappingURL=DrinkBubblePanel.js.map
