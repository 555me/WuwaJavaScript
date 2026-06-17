"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FrenchLanguageKeyTrans = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
LanguageKeyTransBase_1 = require("./LanguageKeyTransBase");
class FrenchLanguageKeyTrans extends LanguageKeyTransBase_1.LanguageKeyTransBase
{

    GetOtherPcKey(e)
    {

        return e.FrenchKeyName
    }
    GetActionPcKeys(e)
    {

        return e.FrancePcKeys
    }
    GetAxisPcKeys(e)
    {

        return e.FrancePcKeys
    }
    GetCombinationActionPcKeys(e)
    {

        return e.FrancePcKeys
    }
    GetPcKeyIconPath(e)
    {

        return StringUtils_1.StringUtils.IsBlank(e.FrenchKeyIconPath) ? e.KeyIconPath : e.FrenchKeyIconPath
    }
}
exports.FrenchLanguageKeyTrans = FrenchLanguageKeyTrans;
//# sourceMappingURL=FrenchLanguageKeyTrans.js.map
