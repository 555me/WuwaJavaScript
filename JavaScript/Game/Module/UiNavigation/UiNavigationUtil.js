"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiNavigationUtil = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager");
class UiNavigationUtil {
    static GetFullPathOfActor(e) {
        var t;
        return e ? (t = (0, puerts_1.$ref)(""), UE.LGUIBPLibrary.GetFullPathOfActor(GlobalData_1.GlobalData.World,
            e, t), (0, puerts_1.$unref)(t)) : "null"
    }
    static GetKeyNameListByConfig(e) {
        var t = e.ActionName,
            e = e.AxisName;
        if (StringUtils_1.StringUtils.IsEmpty(t)) {
            if (!StringUtils_1.StringUtils.IsEmpty(e)) return (e = ModelManager_1.ModelManager.UiNavigationModel
                .GetPlatformKeyNameListByAxisName(e)) ? [e[0]] : []
        } else {
            e = ModelManager_1.ModelManager.UiNavigationModel.GetPlatformKeyNameDataByActionName(t);
            if (e) return e[1] ? e[0] : [e[0][0]]
        }
        return []
    }
}(exports.UiNavigationUtil = UiNavigationUtil)
.IncId = 0;
//# sourceMappingURL=UiNavigationUtil.js.map
