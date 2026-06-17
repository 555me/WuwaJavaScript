"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchRoleItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    DropCatchActivityController_1 = require("../DropCatchActivityController"),
    ROME_ICON_PATH = "/Game/Aki/UI/UIResources/Common/Atlas/Num/Roman/RomanB/SP_RomanA0{0}.SP_RomanA0{1}";
class DropCatchRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.AQo = 0, this.MqC = 0, this.gQl = !1, this.NTt = () => {}, this.jYe = () => {
            var t;
            this.gQl && (DropCatchActivityController_1.DropCatchActivityController.SetNewRoleClicked(this
                    .AQo), t = DropCatchActivityController_1.DropCatchActivityController
                .IsNewRoleClicked(this.AQo), this.GetItem(5)
                ?.SetUIActive(t)), this.NTt?.(this.MqC, this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.jYe]
        ]
    }
    Refresh(t, i, s) {
        t && (this.AQo = t.RoleCfgId, this.MqC = t.BookCfgId, this.gQl = t.IsUnlock, this.SetToggleSelect(i), (
                t = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleById(this.AQo)) && (this
                .GetTexture(2)
                ?.SetUIActive(this.gQl), this.GetTexture(3)
                ?.SetUIActive(!this.gQl), this.gQl ? (this.SetTextureByPath(t.RoleTexturePath, this
                        .GetTexture(2)), this.GetText(1)
                    ?.ShowTextNew(t.Name)) : (this.SetTextureByPath(t.SilhouettePath, this.GetTexture(6)),
                    this.GetText(1)
                    ?.ShowTextNew("CoinCatch_Character_UnlockName"))), i = (s + 1)
            .toString(), this.SetSpriteByPath(StringUtils_1.StringUtils.Format(ROME_ICON_PATH, i, i), this
                .GetSprite(4), !1), this.GetItem(3)
            ?.SetUIActive(!this.gQl), t = this.gQl && DropCatchActivityController_1
            .DropCatchActivityController.IsNewRoleClicked(this.AQo), this.GetItem(5)
            ?.SetUIActive(t))
    }
    SetClickCallback(t) {
        this.NTt = t
    }
    OnSelected(t) {
        this.SetToggleSelect(!0)
    }
    OnDeselected(t) {
        this.SetToggleSelect(!1)
    }
    SetToggleSelect(t) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(t ? 1 : 0, !1)
    }
}
exports.DropCatchRoleItem = DropCatchRoleItem;
//# sourceMappingURL=DropCatchRoleItem.js.map
