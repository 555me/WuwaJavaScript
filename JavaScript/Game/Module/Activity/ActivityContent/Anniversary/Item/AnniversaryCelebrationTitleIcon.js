"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryCelebrationTitleIcon = void 0;
const UE = require("ue"),
    LanguageSystem_1 = require("../../../../../../Core/Common/LanguageSystem"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ActivityCaptionDecorationTagBase_1 = require("../../../View/Caption/ActivityCaptionDecorationTagBase");
class AnniversaryCelebrationTitleIcon extends ActivityCaptionDecorationTagBase_1.ActivityCaptionDecorationTagBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    OnCaptionTagRefresh(e) {
        var n = LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.CHS ?
            "T_AnniversaryCelebrationLogo_CN" : "T_AnniversaryCelebrationLogo_EN",
            n = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(n);
        this.TrySetTextureByPath(n, this.GetTexture(0))
    }
}
exports.AnniversaryCelebrationTitleIcon = AnniversaryCelebrationTitleIcon;
//# sourceMappingURL=AnniversaryCelebrationTitleIcon.js.map
