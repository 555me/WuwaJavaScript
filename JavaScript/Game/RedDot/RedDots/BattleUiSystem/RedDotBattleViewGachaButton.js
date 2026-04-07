"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotBattleViewGachaButton = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotBattleViewGachaButton extends RedDotBase_1.RedDotBase {
    OnCheck() {
        var e = ModelManager_1.ModelManager.GachaModel.CheckNewGachaPool(),
            t = this.Zxg();
        return e || t
    }
    Zxg() {
        var e = ModelManager_1.ModelManager.GachaModel.GachaInfoArray;
        if (e)
            for (const a of e)
                if (5 === a.GetFirstValidPool()?.UiType) {
                    var t = 0 === a.UsePoolId,
                        o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FirstOpenCommonWeaponSelect, !1) ?? !1;
                    if (t && !o) return !0
                } return !1
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnOpenGachaChanged, EventDefine_1.EEventName.OnOpenCommonWeaponSelect]
    }
}
exports.RedDotBattleViewGachaButton = RedDotBattleViewGachaButton;
//# sourceMappingURL=RedDotBattleViewGachaButton.js.map