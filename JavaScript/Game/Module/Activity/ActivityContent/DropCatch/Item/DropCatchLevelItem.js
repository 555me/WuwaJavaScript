"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchLevelItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    ROME_ICON_PATH = "/Game/Aki/UI/UIResources/Common/Atlas/Num/Roman/RomanB/SP_RomanA0{0}.SP_RomanA0{1}";
class DropCatchLevelItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.AQo = 0, this.NTt = () => {}, this.jYe = () => {
            this.NTt?.(this.AQo, this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UIExtendToggle],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.jYe]
        ]
    }
    SetClickCallback(t) {
        this.NTt = t
    }
    Refresh(t, e, s) {
        t && (this.AQo = t.CfgId, this.SetToggleSelect(e), e = (s + 1)
            .toString(), s = this.QiC(t.State ?? 0), this.SetSpriteByPath(StringUtils_1.StringUtils.Format(
                ROME_ICON_PATH, e, e), this.GetSprite(s), !1), this.GetItem(2)
            ?.SetUIActive(0 === t.State), this.GetItem(0)
            ?.SetUIActive(1 === t.State), this.GetItem(4)
            ?.SetUIActive(2 === t.State), this.GetItem(7)
            ?.SetUIActive(t.HasRedPoint))
    }
    OnSelected(t) {
        this.SetToggleSelect(!0)
    }
    OnDeselected(t) {
        this.SetToggleSelect(!1)
    }
    SetToggleSelect(t) {
        this.GetExtendToggle(6)
            ?.SetToggleStateForce(t ? 1 : 0, !1)
    }
    QiC(t) {
        switch (t) {
            case 1:
                return 1;
            case 2:
                return 5;
            default:
                return 3
        }
    }
}
exports.DropCatchLevelItem = DropCatchLevelItem;
//# sourceMappingURL=DropCatchLevelItem.js.map
