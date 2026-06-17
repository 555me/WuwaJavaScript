"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerHardLevelStarItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class BabelTowerHardLevelStarItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.i60 = void 0, this.ISC = () => {
            this.i60?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIArtText],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.ISC]
        ]
    }
    SetLookBtnClickCallback(e) {
        this.i60 = e
    }
    RefreshStar(e) {
        var t = this.GetArtText(1);
        t && t.SetText((e < 10 ? "0" : "") + e)
    }
    SetDifficultyBg(e) {
        var t = this.GetSprite(2);
        t && (e = UE.Color.FromHex(e), t.SetColor(e))
    }
    SetDifficultyText(e) {
        var t = this.GetText(3);
        t && LguiUtil_1.LguiUtil.SetLocalTextNew(t, e)
    }
    SetDeBuffNum(e) {
        var t = this.GetText(4);
        t && LguiUtil_1.LguiUtil.SetLocalTextNew(t, "Babel_fuhe", e)
    }
    SetNameText(e) {
        var t = this.GetText(5);
        t && LguiUtil_1.LguiUtil.SetLocalTextNew(t, e)
    }
}
exports.BabelTowerHardLevelStarItem = BabelTowerHardLevelStarItem;
//# sourceMappingURL=BabelTowerHardLevelStarItem.js.map
