"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpUtil = exports.itemTipsFunctionList = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ItemDefines_1 = require("../../../Item/Data/ItemDefines"),
    TotalTopUpPreviewPersonalizedSubView_1 = require("./View/PreviewSubView/TotalTopUpPreviewPersonalizedSubView"),
    TotalTopUpPreviewRoleSubView_1 = require("./View/PreviewSubView/TotalTopUpPreviewRoleSubView"),
    TotalTopUpPreviewWeaponSubView_1 = require("./View/PreviewSubView/TotalTopUpPreviewWeaponSubView"),
    subViewConstructorMap = new Map([
        [1, TotalTopUpPreviewRoleSubView_1.TotalTopUpPreviewRoleSubView],
        [2, TotalTopUpPreviewWeaponSubView_1.TotalTopUpPreviewWeaponSubView],
        [3, TotalTopUpPreviewPersonalizedSubView_1.TotalTopUpPreviewPersonalizedSubView]
    ]),
    checkIsEquipBuffItem = (e, o) => {
        o = o?.Parameters.get(ItemDefines_1.EItemFunctionType.EquipBuffItem);
        return !!(o && 0 < o)
    },
    showEquipBuffItemTips = (e, o) => {
        ControllerHolder_1.ControllerHolder.SkinController.OpenEquipBuffItemShowView(e)
    };
exports.itemTipsFunctionList = [
    [checkIsEquipBuffItem, showEquipBuffItemTips]
];
class TotalTopUpUtil {
    static GetPreviewSubViewConstructor(e) {
        return subViewConstructorMap.get(e)
    }
    static Debug(e, ...o) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityTotalTopUp", 95, e, ...o)
    }
    static Error(e, ...o) {
        Log_1.Log.CheckError() && Log_1.Log.Error("ActivityTotalTopUp", 95, e, ...o)
    }
}
exports.TotalTopUpUtil = TotalTopUpUtil;
//# sourceMappingURL=TotalTopUpDefine.js.map