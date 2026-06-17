"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoPopupWeaponBuildItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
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
    Refresh(e) {
        const r = ModelManager_1.ModelManager.KurotatoModel.GetWeaponBuildLevelByBuildId(e.BuildId);
        e = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponBuildById(e.BuildId);
        this.GetText(0)
            .ShowTextNew(e.Name);
        var t = [e.OneEffects, e.TwoEffects, e.ThreeEffect, e.FourEffect, e.FiveEffect, e.SixEffect].map((e,
                t) => ({
                    Level: t + 1,
                    Description: KurotatoUtil_1.KurotatoUtil.GetItemAttrDisplayList(e, !0)
                        .map(e => e.Text)
                        .join(","),
                    BuildLevel: r,
                    IsArrowLevel: !1
                }))
            .filter(e => !StringUtils_1.StringUtils.IsEmpty(e.Description));
        let i = -1;
        for (let e = t.length - 1; 0 <= e; e--)
            if (t[e].Level <= r) {
                i = e;
                break
            } 0 <= i && (t[i].IsArrowLevel = !0), this.DdC.RefreshByData(t)
    }
}
exports.KurotatoPopupWeaponBuildItem = KurotatoPopupWeaponBuildItem;
class InfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite]
        ]
    }
    Refresh(e, t, r) {
        this.GetText(0)
            .SetText(`(${e.Level.toString()}) ` + e.Description), e.Level > e.BuildLevel ? this.GetText(0)
            .SetColor(UE.Color.FromHex("#909090")) : this.GetText(0)
            .SetColor(UE.Color.FromHex("#ffffff")), this.GetSprite(1)
            .SetUIActive(e.IsArrowLevel)
    }
}
//# sourceMappingURL=KurotatoPopupWeaponBuildItem.js.map
