"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoPopupWeaponBuildItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    KurotatoUtil_1 = require("../../KurotatoUtil");
class KurotatoPopupWeaponBuildItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.DdC = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIVerticalLayout],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this.DdC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), () => new InfoItem)
    }
    Refresh(t) {
        var e = ModelManager_1.ModelManager.KurotatoModel.GetWeaponBuildLevelByBuildId(t.BuildId),
            t = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponBuildById(t.BuildId),
            t = [{
                Description: KurotatoUtil_1.KurotatoUtil.GetEffectDescription(t.OneEffects),
                IsActive: 1 <= e
            }, {
                Description: KurotatoUtil_1.KurotatoUtil.GetEffectDescription(t.TwoEffects),
                IsActive: 2 <= e
            }, {
                Description: KurotatoUtil_1.KurotatoUtil.GetEffectDescription(t.ThreeEffect),
                IsActive: 3 <= e
            }, {
                Description: KurotatoUtil_1.KurotatoUtil.GetEffectDescription(t.FourEffect),
                IsActive: 4 <= e
            }, {
                Description: KurotatoUtil_1.KurotatoUtil.GetEffectDescription(t.FiveEffect),
                IsActive: 5 <= e
            }];
        this.DdC.RefreshByData(t)
    }
}
exports.KurotatoPopupWeaponBuildItem = KurotatoPopupWeaponBuildItem;
class InfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    Refresh(t, e, r) {
        this.GetText(0).ShowTextNew(t.Description)
    }
}
//# sourceMappingURL=KurotatoPopupWeaponBuildItem.js.map