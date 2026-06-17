"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CelebrationUtils = void 0;
const LanguageSystem_1 = require("../../../../../Core/Common/LanguageSystem"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
class CelebrationUtils {
    static GetActivityLogo() {
        return LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.CHS ?
            "/Game/Aki/UI/UIResources/UiActivity/Image/WelfareB/T_ActivityWelfareBIcon.T_ActivityWelfareBIcon" :
            "/Game/Aki/UI/UIResources/UiActivity/Image/WelfareB/T_ActivityWelfareBIconE.T_ActivityWelfareBIconE"
    }
}
exports.CelebrationUtils = CelebrationUtils;
//# sourceMappingURL=CelebrationUtils.js.map
