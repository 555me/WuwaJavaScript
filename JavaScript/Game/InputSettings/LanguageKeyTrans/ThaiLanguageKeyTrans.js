"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ThaiLanguageKeyTrans = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
LanguageKeyTransBase_1 = require("./LanguageKeyTransBase");
class ThaiLanguageKeyTrans extends LanguageKeyTransBase_1.LanguageKeyTransBase
{

    GetOtherPcKey(e)
    {

        return e.ThaiKeyName
    }
    GetActionPcKeys(e)
    {

        return e.ThaiPcKeys
    }
    GetAxisPcKeys(e)
    {

        return e.ThaiPcKeys
    }
    GetCombinationActionPcKeys(e)
    {

        return e.ThaiPcKeys
    }
    GetPcKeyIconPath(e)
    {

        return StringUtils_1.StringUtils.IsBlank(e.ThaiKeyIconPath) ? e.KeyIconPath : e.ThaiKeyIconPath
    }
}
exports.ThaiLanguageKeyTrans = ThaiLanguageKeyTrans;
//# sourceMappingURL=ThaiLanguageKeyTrans.js.map
