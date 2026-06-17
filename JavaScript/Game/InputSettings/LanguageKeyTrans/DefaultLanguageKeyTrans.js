"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DefaultLanguageKeyTrans = void 0;
const LanguageKeyTransBase_1 = require("./LanguageKeyTransBase");
class DefaultLanguageKeyTrans extends LanguageKeyTransBase_1.LanguageKeyTransBase
{

    GetOtherPcKey(e)
    {

        return e.KeyName
    }
    GetActionPcKeys(e)
    {

        return e.PcKeys
    }
    GetAxisPcKeys(e)
    {

        return e.PcKeys
    }
    GetCombinationActionPcKeys(e)
    {

        return e.PcKeys
    }
    GetPcKeyIconPath(e)
    {

        return e.KeyIconPath
    }
}
exports.DefaultLanguageKeyTrans = DefaultLanguageKeyTrans;
//# sourceMappingURL=DefaultLanguageKeyTrans.js.map
