"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyEditFrameItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyEditFrameItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.rEg = 0, this.OnClickToggleBack = void 0, this.jbe = () => {
            this.rEg && this.OnClickToggleBack?.(this.rEg, this.GetExtendToggle(0), this.GetItem(6))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    Refresh(t, e, i) {
        this.rEg = t.ItemId;
        var r = this.GetTexture(1),
            s = this.GetTexture(2),
            a = this.GetTexture(3),
            h = this.GetItem(4),
            o = this.GetItem(5),
            n = this.GetItem(6),
            M = this.GetItem(7),
            d = this.GetItem(8),
            n = (n.SetUIActive(!1), M.SetUIActive(!1), d.SetUIActive(!1), o.SetUIActive(!1), ModelManager_1
                .ModelManager.MotorcycleDiyModel.GetSelectedFrameId()),
            d = n === t.ItemId,
            o = (h.SetUIActive(d), ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(t.ItemId)),
            n = (4 === o && M.SetUIActive(!0), ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(
                t.ItemId)),
            h = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(n.QualityId),
            o = (this.SetTextureByPath(n.ModelIconPath, r), this.SetTextureByPath(h.FramePath, s), this
                .SetTextureByPath(h.FrameShinePath, a), d ? 1 : 0);
        this.GetExtendToggle(0)
            .SetToggleState(o, !1)
    }
    OnSelected() {
        this.jbe()
    }
}
exports.MotorcycleDiyEditFrameItem = MotorcycleDiyEditFrameItem;
//# sourceMappingURL=MotorcycleDiyEditFrameItem.js.map
