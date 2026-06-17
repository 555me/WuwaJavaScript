"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonKeySettingRowTypeItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class CommonKeySettingRowTypeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eWC = void 0, this.pcr = () => {
            this.eWC?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.pcr]
        ]
    }
    Refresh(t) {
        var e, i, s;
        1 === t.GetRowType() && (s = t.KeyTypeIconSpritePath, e = this.GetSprite(0), i = this.GetText(1),
            StringUtils_1.StringUtils.IsEmpty(s) ? e.SetUIActive(!1) : (this.SetSpriteByPath(t
                .KeyTypeIconSpritePath, e, !1), e.SetUIActive(!0)), s = t.KeyTypeName, StringUtils_1
            .StringUtils.IsEmpty(s) ? i.SetUIActive(!1) : (LguiUtil_1.LguiUtil.SetLocalTextNew(i, s), i
                .SetUIActive(!0)), t.HelpBtnCallBack ? this.SetHelpBtnCallBack(t.HelpBtnCallBack) : this
            .GetButton(2)
            .RootUIComp.SetUIActive(!1))
    }
    SetHelpBtnCallBack(t) {
        this.eWC = t, this.GetButton(2)
            .RootUIComp.SetUIActive(!0)
    }
}
exports.CommonKeySettingRowTypeItem = CommonKeySettingRowTypeItem;
//# sourceMappingURL=CommonKeySettingRowTypeItem.js.map
