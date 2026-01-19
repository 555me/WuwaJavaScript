"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CardElementCountItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    CardElementItem_1 = require("./CardElementItem");
class CardElementCountItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.zeu = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.zeu = new CardElementItem_1.CardElementItem, await this.zeu.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    Refresh(t, e = 0, r) {
        this.Pe = t, this.Hxt(), this.d7s()
    }
    Hxt() {
        this.zeu.Refresh(this.Pe.ElementId), this.zeu.SetActive(0 !== this.Pe.ElementId)
    }
    d7s() {
        var t = this.Pe.Count.toString(),
            e = this.Pe.All.toString();
        this.GetText(1).SetText(StringUtils_1.StringUtils.Format("{0}/{1}", t, e))
    }
}
exports.CardElementCountItem = CardElementCountItem;
//# sourceMappingURL=CardElementCountItem.js.map