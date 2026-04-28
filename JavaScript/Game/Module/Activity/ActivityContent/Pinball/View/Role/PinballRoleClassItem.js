"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleClassItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballRoleClassIconItem_1 = require("./PinballRoleClassIconItem");
class PinballRoleClassItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OOC = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.OOC = new PinballRoleClassIconItem_1.PinballRoleClassIconItem, await this.OOC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    Refresh(t) {
        var e = {
            IconPath: t.IconPath,
            BgColor: t.BgColor
        };
        this.OOC.Refresh(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Name)
    }
}
exports.PinballRoleClassItem = PinballRoleClassItem;
//# sourceMappingURL=PinballRoleClassItem.js.map