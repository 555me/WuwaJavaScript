"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomManageConfigRenameInputView = void 0;
const CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
CommonInputViewBase_1 = require("./CommonInputViewBase");
class PhantomManageConfigRenameInputView extends CommonInputViewBase_1.CommonInputViewBase
{

    GetMaxLimit()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("PhantomSettingNameLength") ?? 20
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
        t = StringUtils_1.StringUtils.GetStringRealCount(this.InputText.Text) > this.GetMaxLimit();
        this.ConfirmButton.SetSelfInteractive(e && !t)
    }
}
exports.PhantomManageConfigRenameInputView = PhantomManageConfigRenameInputView;
//# sourceMappingURL=PhantomManageConfigRenameInputView.js.map
