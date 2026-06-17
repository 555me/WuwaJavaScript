"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyNameInputView = void 0;
const CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    CommonInputViewBase_1 = require("../../../../Common/InputView/View/CommonInputViewBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    DEFAULT_TEXT_COMPONENT_INDEX = 6;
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
    RefreshTips(e) {
        super.RefreshTips(e), 0 === e && this.Hqe()
    }
    IsAllowMultiLine() {
        return !1
    }
    Hqe() {
        var e = this.InputText.GetText(),
            t = StringUtils_1.StringUtils.GetStringRealCount(e);
        t > this.GetMaxLimit() ? this.ConfirmButton.SetSelfInteractive(!1) : (e = !0 === this.InputData
            .NeedCheckBlank && 0 < e.length && StringUtils_1.StringUtils.CheckIsOnlyBlank(e), this.InputData
            .IsCheckNone && (0 === t || e) ? (0 === t && (t = this.GetText(DEFAULT_TEXT_COMPONENT_INDEX),
                LguiUtil_1.LguiUtil.SetLocalTextNew(t, "DIYProjectTips01")), super.RefreshTips(e ? 5 :
                1), this.ConfirmButton.SetSelfInteractive(!1)) : (super.RefreshTips(0), this.ConfirmButton
                .SetSelfInteractive(!0)))
    }
}
exports.MotorcycleDiyNameInputView = MotorcycleDiyNameInputView;
//# sourceMappingURL=MotorcycleDiyNameInputView.js.map
