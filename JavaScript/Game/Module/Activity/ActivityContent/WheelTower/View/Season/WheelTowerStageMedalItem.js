"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerStageMedalItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerStageMedalItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Jnv = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UITexture],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Jnv]
        ]
    }
    Refresh(e, r, t) {
        this.Znv(e);
        var s, e = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(e.GroupId);
        e && (s = 0 === e.CurrentMedalId, this.GetItem(1)
            ?.SetUIActive(s), this.GetItem(2)
            ?.SetUIActive(!s), s || (this.l3e(e, t), this.esv(e)))
    }
    Znv(e) {
        var r = e.HideDetails ?? !1;
        this.GetButton(0)
            ?.SetSelfInteractive(!e.DisableInteract), this.GetItem(2)
            ?.SetUIActive(!r)
    }
    l3e(e, r) {
        this.GetText(4)
            ?.SetText(r.toString()), this.GetText(6)
            ?.SetText(e.Progress.toString())
    }
    esv(e) {
        e = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigById(e.CurrentMedalId);
        e && (this.SetTextureByPath(e.Icon, this.GetTexture(5)), this.SetTextureByPath(e.Background, this
            .GetTexture(3)))
    }
}
exports.WheelTowerStageMedalItem = WheelTowerStageMedalItem;
//# sourceMappingURL=WheelTowerStageMedalItem.js.map
