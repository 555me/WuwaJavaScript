"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DeckRenameInputView = void 0;
const CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
CommonInputViewBase_1 = require("./CommonInputViewBase");
class DeckRenameInputView extends CommonInputViewBase_1.CommonInputViewBase
{

    GetMinLimit()
    {

        return CommonParamById_1.configCommonParamById.GetIntArrayConfig("GroupNameLimit")[0]
    }
    GetMaxLimit()
    {

        return CommonParamById_1.configCommonParamById.GetIntArrayConfig("GroupNameLimit")[1]
    }
    InitExtraParam()
    {

        this.Hqe()
    }
    RefreshDuplicateName(e)
    {

        this.Hqe()
    }
    IsAllowMultiLine()
    {

        return !1
    }
    Hqe()
    {

        var e = this.InputText.Text !== this.InputData.InputText;
        i = StringUtils_1.StringUtils.GetStringRealCount(this.InputText.Text) > this.GetMaxLimit();
        this.ConfirmButton.SetSelfInteractive(e && !i)
    }
}
exports.DeckRenameInputView = DeckRenameInputView;
//# sourceMappingURL=DeckRenameInputView.js.map
