"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueCardComponentWeaponItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    SurvivorsRogueCardAttributeItem_1 = require("./SurvivorsRogueCardAttributeItem"),
    SurvivorsRogueCardComponent_1 = require("./SurvivorsRogueCardComponent");
class SurvivorsRogueCardComponentWeaponItem extends SurvivorsRogueCardComponent_1.SurvivorsRogueCardComponent {
    constructor() {
        super(...arguments), this.iEd = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIItem]
        ]
    }
    OnGetResourceId() {
        return "UiItem_SurvivorsCardWeapon"
    }
    GetLayoutLevel() {
        return 0
    }
    async OnBeforeStartAsync() {
        this.iEd = new SurvivorsRogueCardAttributeItem_1.SurvivorsRogueCardAttributeItem, await this.iEd
            .CreateByActorAsync(this.GetItem(2)
                .GetOwner()), this.iEd.SetIsUp(!1)
    }
    OnRefresh(e, r, t) {
        e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(e);
        e ? (r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetQualityConfig(r), this.SetTextureByPath(r
                .WeaponBasePath, this.GetTexture(0)), this.SetTextureShowUntilLoaded(e.Icon, this
                .GetTexture(1)), t && (r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig
                .GetPropertyConfig(t), this.iEd.SetTextureIcon(r?.Icon)), this.iEd.SetActive(void 0 !== t),
            this.SetActive(!0)) : this.SetActive(!1)
    }
}
exports.SurvivorsRogueCardComponentWeaponItem = SurvivorsRogueCardComponentWeaponItem;
//# sourceMappingURL=SurvivorsRogueCardComponentWeaponItem.js.map
