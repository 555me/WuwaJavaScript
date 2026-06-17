"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksFlavorBubblePanel = void 0;
const UE = require("ue"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
class DrinksFlavorBubblePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Bubble1 = void 0, this.Bubble2 = void 0, this.BubbleList = [], this
            .OriginPos = Vector_1.Vector.Create()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.Bubble1 = new DrinksFlavorBubble, this.BubbleList.push(this.Bubble1), e.push(this.Bubble1
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), this.Bubble2 = new DrinksFlavorBubble, this.BubbleList.push(this.Bubble2), e
            .push(this.Bubble2.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())), await Promise.all(e)
    }
    OnAfterShow() {
        this.OriginPos.FromUeVector(this.RootItem.GetUIWorldPosition())
    }
    RefreshOnStart() {
        this.Bubble1.SetUiActive(!1), this.Bubble2.SetUiActive(!1)
    }
    Refresh() {
        var e, t, s = ModelManager_1.ModelManager.DrinksModel.GetCurStep(),
            i = ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData(),
            r = [0, 0, 0];
        if (2 === s) {
            if (!i.Batching) return;
            for (const o of i.Batching)
                for ([e, t] of ConfigManager_1.ConfigManager.DrinksConfig.GetBatching(o)
                    .Flavor) r[e] += t
        } else {
            var a, h, s = 0 === s ? 0 : 1;
            for ([a, h] of ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(i.DrinkBase[s])
                .Flavor) r[a] = h
        }
        let n = 0;
        for (let e = 0; e < 3; e++) 0 < r[e] && (n < this.BubbleList.length && this.yXf(n, e, r[e]), n++);
        for (let e = n; e < this.BubbleList.length; e++) this.BubbleList[e].SetUiActive(!1)
    }
    yXf(e, t, s) {
        var i = this.RootItem.GetUIWorldPosition(),
            r = i.X + this.RootItem.GetWidth() / 2 * (e < 1 ? -1 : 1),
            a = i.Z + this.RootItem.GetHeight() / 2,
            h = i.Z - this.RootItem.GetHeight() / 2,
            i = MathUtils_1.MathUtils.GetRandomFloatNumber(Math.min(i.X, r), Math.max(i.X, r)),
            r = MathUtils_1.MathUtils.GetRandomFloatNumber(a, h);
        this.BubbleList[e].SetUiActive(!0), this.BubbleList[e].Refresh(t, s, i, r)
    }
}
exports.DrinksFlavorBubblePanel = DrinksFlavorBubblePanel;
class DrinksFlavorBubble extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Location = Vector_1.Vector.Create(0, 0, 0), this.SequencePlayer = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetText(1)
            ?.SetText("+0")
    }
    Refresh(e, t, s, i) {
        e = ConfigManager_1.ConfigManager.DrinksConfig.GetFlavorType(e);
        this.SetTextureByPath(e.Icon, this.GetTexture(0)), this.GetText(1)
            ?.SetText("+" + t), this.Location.X = s, this.Location.Z = i, this.RootItem.SetUIWorldLocation(this
                .Location.ToUeVectorOld()), this.SequencePlayer?.PlayLevelSequenceByName("Start")
    }
}
//# sourceMappingURL=DrinksFlavorBubblePanel.js.map
