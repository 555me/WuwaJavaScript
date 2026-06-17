"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FeiXueCheckDetailItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    FeiXueDefine_1 = require("../FeiXueDefine");
class FeiXueCheckDetailItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), FeiXueDefine_1.FEIXUE_CHECK_DETAIL_TEXT_ID)
    }
}
exports.FeiXueCheckDetailItem = FeiXueCheckDetailItem;
//# sourceMappingURL=FeiXueCheckDetailItem.js.map
