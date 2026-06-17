"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseTagAttrItem = exports.TrapDefenseAttrItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class TrapDefenseAttrItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0, this.ClickCallBack = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(t) {
        this.ItemData = t;
        var e = this.GetTexture(0),
            s = this.GetText(1),
            r = this.GetText(2);
        s.ShowTextNew(t.NameKey), r.SetUIActive(!!t.Value), e.SetUIActive(!!t.IconPath), t.IconPath && this
            .SetTextureByPath(t.IconPath, e), t.Value && r.SetText(t.Value)
    }
}
exports.TrapDefenseAttrItem = TrapDefenseAttrItem;
class TrapDefenseTagAttrItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0, this.ClickCallBack = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(t) {
        this.ItemData = t;
        var e = this.GetSprite(0),
            s = this.GetText(1),
            r = this.GetText(2);
        s.ShowTextNew(t.NameKey), r.SetUIActive(!!t.Value), e.SetUIActive(!!t.IconPath), t.IconPath && this
            .SetSpriteByPath(t.IconPath, e, !1), t.Value && r.ShowTextNew(t.Value)
    }
}
exports.TrapDefenseTagAttrItem = TrapDefenseTagAttrItem;
//# sourceMappingURL=TrapDefenseAttrItem.js.map
