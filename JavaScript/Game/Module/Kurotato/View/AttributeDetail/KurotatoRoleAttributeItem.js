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
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText]
        ]
    }
    OnStart() {
        this.GetText(5)?.SetUIActive(!1), this.GetItem(6)?.SetUIActive(!1), this.GetItem(7)?.SetUIActive(!1)
    }
    Update(t) {
        this.GetSprite(1).useChangeColor = this.GridIndex % 2 == 1;
        var r = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t.AttrId);
        this.SetTextureByPath(r.Icon, this.GetTexture(2)), this.GetText(3).ShowTextNew(r.ShowName), this.GetText(4).SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(t.AttrId, t.Value))
    }
}
exports.KurotatoRoleAttributeItem = KurotatoRoleAttributeItem;
//# sourceMappingURL=KurotatoRoleAttributeItem.js.map