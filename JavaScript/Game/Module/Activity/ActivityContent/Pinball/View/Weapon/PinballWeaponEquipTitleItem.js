"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballWeaponEquipTitleItem = exports.PinballWeaponEquipTitleGridData = void 0;
const UE = require("ue"),
    SyncGridProxyAbstract_1 = require("../../../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballWeaponEquipTitleGridData {
    constructor(e) {
        this.Data = e
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        return new PinballWeaponEquipTitleItem
    }
}
exports.PinballWeaponEquipTitleGridData = PinballWeaponEquipTitleGridData;
class PinballWeaponEquipTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UISprite]
        ]
    }
    Refresh(e) {
        var t = this.GetText(2),
            i = e.DescTextData;
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, i.TextKey ?? "", ...i.Params), this.SetSpriteByPath(e
            .TypeIconPath, this.GetSprite(1), !1)
    }
}
exports.PinballWeaponEquipTitleItem = PinballWeaponEquipTitleItem;
//# sourceMappingURL=PinballWeaponEquipTitleItem.js.map
