"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonMedalItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerSeasonMedalItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Jnv = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UISprite],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Jnv]
        ]
    }
    Refresh(e, r, s) {
        this.Znv(e);
        var t, e = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(e.GroupId);
        e && (t = 0 === e.CurrentMedalId, this.GetItem(1)
            ?.SetUIActive(t), this.GetItem(2)
            ?.SetUIActive(!t), t || (this.Nqe(e), this.esv(e)))
    }
    Znv(e) {
        this.GetButton(0)
            ?.SetSelfInteractive(!e.DisableInteract), this.GetItem(5)
            ?.SetUIActive(!e.HideDetails), this.GetItem(9)
            ?.SetUIActive(e.IsLast ?? !1)
    }
    Nqe(e) {
        var r = e.Progress,
            e = e.CurrentTarget,
            r = (this.GetText(7)
                ?.SetText(r + "/" + e), 0 < e ? r / e : 0);
        this.GetSprite(8)
            ?.SetFillAmount(r)
    }
    esv(e) {
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetMedalConfigById(e.CurrentMedalId);
        e && (this.GetText(6)
            ?.ShowTextNew(e.Name), this.SetTextureByPath(e.Icon, this.GetTexture(4)), this.SetTextureByPath(
                e.Background, this.GetTexture(3)))
    }
}
exports.WheelTowerSeasonMedalItem = WheelTowerSeasonMedalItem;
//# sourceMappingURL=WheelTowerSeasonMedalItem.js.map
