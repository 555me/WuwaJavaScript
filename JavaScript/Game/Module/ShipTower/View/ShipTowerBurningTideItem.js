"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShipTowerBurningTideItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class ShipTowerBurningTideItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Nll = void 0, this.xvi = void 0, this.SPe = void 0, this.yct = e => {
            "Start" === e ? this.jpu("Loop2") : "Start2" === e && this.jpu("Loop1")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.Nll = new UE.Rotator(0, 0, 0), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .RootItem), this.SPe.BindSequenceCloseEvent(this.yct), this.xvi = this.GetText(2), this.xvi
            .SetText("0%")
    }
    UpdateValue(e, t) {
        var i = e / t,
            s = (this.GetSprite(0)
                ?.SetFillAmount(i), this.Nll.Yaw = -360 * i, this.GetItem(4)
                ?.SetUIRelativeRotation(this.Nll), Math.floor(100 * i));
        this.xvi.SetText(s + "%"), this.xvi.useChangeColor = t <= e, 1 <= i ? this.jpu("Immortal") : this.jpu(
            "Start2")
    }
    jpu(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("ShipTower", 78, "ShipTowerBurningTideItem 播放序列", [
            "sequenceName", e
        ]), this.SPe?.StopCurrentSequence(), this.SPe?.PlaySequencePurely(e)
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.SPe = void 0
    }
}
exports.ShipTowerBurningTideItem = ShipTowerBurningTideItem;
//# sourceMappingURL=ShipTowerBurningTideItem.js.map
