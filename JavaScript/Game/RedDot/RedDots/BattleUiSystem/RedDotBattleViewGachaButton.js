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
            t = this.Zxg(),
            a = this.vGp();
        return e || t || a
    }
    Zxg() {
        var e = ModelManager_1.ModelManager.GachaModel.GachaInfoArray;
        if (e)
            for (const r of e)
                if (5 === r.GetFirstValidPool()
                    ?.UiType) {
                    var t = 0 === r.UsePoolId,
                        a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                            .FirstOpenCommonWeaponSelect, !1) ?? !1;
                    if (t && !a) return !0
                } return !1
    }
    vGp() {
        var e = ModelManager_1.ModelManager.GachaModel.GachaInfoArray;
        if (e)
            for (const a of e)
                if (0 < a.GachaAccumulateId) {
                    var t = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(a
                        .GachaAccumulateId);
                    if (t && 0 < t.GetUnTakeRewardNum()) return !0
                } return !1
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnOpenGachaChanged, EventDefine_1.EEventName.OnOpenCommonWeaponSelect,
            EventDefine_1.EEventName.GachaAccumulateRedDot
        ]
    }
}
exports.RedDotBattleViewGachaButton = RedDotBattleViewGachaButton;
//# sourceMappingURL=RedDotBattleViewGachaButton.js.map
