"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleFavorUtil = void 0;
const LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
class RoleFavorUtil
{
    static GetCurLanguageCvName(e)
    {
        var r = ConfigManager_1.ConfigManager.RoleFavorConfig?.GetFavorRoleInfoConfig(e);
        if (void 0 === r) return StringUtils_1.EMPTY_STRING;
        e = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(e);
        switch (LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(e).AudioCode)
        {
            case CommonDefine_1.CHINESE_ISO639_1:
                return r.CVNameCn;
            case CommonDefine_1.JAPANESE_ISO639_1:
                return r.CVNameJp;
            case CommonDefine_1.ENGLISH_ISO639_1:
                return r.CVNameEn;
            case CommonDefine_1.KOREAN_ISO639_1:
                return r.CVNameKo;
            default:
                return r.CVNameCn
        }
    }
}
exports.RoleFavorUtil = RoleFavorUtil;
//# sourceMappingURL=RoleFavorUtil.js.map
