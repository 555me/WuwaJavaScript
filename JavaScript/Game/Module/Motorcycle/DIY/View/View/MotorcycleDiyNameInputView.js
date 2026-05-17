"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyNameInputView = void 0;
const CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    CommonInputViewBase_1 = require("../../../../Common/InputView/View/CommonInputViewBase");
class MotorcycleDiyNameInputView extends CommonInputViewBase_1.CommonInputViewBase {
    OnAddEventListener() {
        super.OnAddEventListener()
    }
    OnRemoveEventListener() {
        super.OnRemoveEventListener()
    }
    GetMaxLimit() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("MotorOutlookPresetNameLength")
    }
    InitExtraParam() {
        this.Hqe()
    }
    RefreshDuplicateName(e) {
        this.Hqe()
    }
    IsAllowMultiLine() {
        return !1
    }
    Hqe() {
        var e = StringUtils_1.StringUtils.GetStringRealCount(this.InputText.Text) > this.GetMaxLimit();
        this.ConfirmButton.SetSelfInteractive(!e)
    }
}
exports.MotorcycleDiyNameInputView = MotorcycleDiyNameInputView;
//# sourceMappingURL=MotorcycleDiyNameInputView.js.map