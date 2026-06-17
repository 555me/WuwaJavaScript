"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureSlotScrollItem = void 0;
const UE = require("ue"),
    RomanNumeralUtils_1 = require("../../../../../Core/Utils/RomanNumeralUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class FurnitureSlotScrollItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnItemSelected = void 0, this.z8u = t => {
            1 === t && this.OnItemSelected?.(this.GridIndex ?? 0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.z8u]
        ]
    }
    Refresh(t, s, e) {
        this.Pe = t, this.RefreshItemToggle(), this.RefreshRedDot(), this.RefreshLine(), this.RefreshTagIndex(),
            this.RefreshIcon()
    }
    RefreshItemToggle() {
        this.GetExtendToggle(0)
            .SetToggleState(this.Pe?.IsSelected ? 1 : 0)
    }
    RefreshRedDot() {
        this.GetItem(2)
            .SetUIActive(this.Pe?.RedDotShowState ?? !1)
    }
    RefreshLine() {
        this.GetItem(5)
            .SetUIActive(this.Pe?.LineShowState ?? !1)
    }
    RefreshTagIndex() {
        var t = this.Pe?.ShowTagIndex ?? !1;
        this.GetItem(3)
            .SetUIActive(t), t && (t = RomanNumeralUtils_1.RomanNumeralUtils.ConvertToRoman(this.Pe?.TagIndex ??
                    0), this.GetText(4)
                .SetText(t))
    }
    RefreshIcon() {
        var t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureTagConfig(this.Pe?.TagId ?? 0);
        t && (t = 0 < (this.Pe?.PlacedFurnitureId ?? 0) ? t.OccupiedIcon : t.EmptyIcon, this.SetSpriteByPath(t,
            this.GetSprite(1), !1))
    }
}
exports.FurnitureSlotScrollItem = FurnitureSlotScrollItem;
//# sourceMappingURL=FurnitureSlotScrollItem.js.map
