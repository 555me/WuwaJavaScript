"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoRoleAttributeItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    KurotatoUtil_1 = require("../../KurotatoUtil");
class KurotatoRoleAttributeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ScrollViewDelegate = void 0
    }
    Refresh(t, r, e) {
        this.Update(t)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText]
        ]
    }
    Update(t) {
        this.GetSprite(0)
            .useChangeColor = this.GridIndex % 2 == 1;
        var r = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t.AttrId),
            r = (this.SetTextureByPath(r.Icon, this.GetTexture(1)), this.GetText(2)
                .ShowTextNew(r.ShowName), this.GetText(3)
                .ShowTextNew(r.Desc), this.GetText(4));
        r.SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(t.AttrId, t.Value)), KurotatoUtil_1
            .KurotatoUtil.SetAttrValueColor(r, t.Value, t.BaseValue)
    }
}
exports.KurotatoRoleAttributeItem = KurotatoRoleAttributeItem;
//# sourceMappingURL=KurotatoRoleAttributeItem.js.map
