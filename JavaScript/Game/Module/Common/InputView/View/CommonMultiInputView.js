"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonMultiInputView = void 0;
const Info_1 = require("../../../../../Core/Common/Info");
CommonInputViewDefine_1 = require("../Model/CommonInputViewDefine");
CommonInputViewBase_1 = require("./CommonInputViewBase");
class CommonMultiInputView extends CommonInputViewBase_1.CommonInputViewBase
{

    GetMaxLimit()
    {

        return CommonInputViewDefine_1.MAX_MULTI_LENGTH
    }
    IsAllowMultiLine()
    {

        return !Info_1.Info.IsIosPlatform()
    }
}
exports.CommonMultiInputView = CommonMultiInputView;
//# sourceMappingURL=CommonMultiInputView.js.map
