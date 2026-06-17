"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsTalentUnlockView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SurvivorsTalentTreeMediumItemGrid_1 = require("./SurvivorsTalentTreeMediumItemGrid");
class SurvivorsTalentUnlockView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.s4e = void 0, this.B1d = () => new SurvivorsTalentTreeMediumItemGrid_1
            .SurvivorsTalentTreeMediumItemGrid, this.Jvt = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Jvt]
        ]
    }
    async OnBeforeStartAsync() {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.B1d);
        var e, i, t = this.OpenParam;
        t && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Tag), e = this.GetHorizontalLayout(2)
            .GetRootComponent(), i = this.GetText(4), e.SetUIActive(!1), i.SetUIActive(!1), 3 === t
            .ShowType ? (e.SetUIActive(!0), await this.s4e.RefreshByDataAsync(t.UnlockItem)) : (i
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.Desc, t.DescParams)
                ))
    }
}
exports.SurvivorsTalentUnlockView = SurvivorsTalentUnlockView;
//# sourceMappingURL=SurvivorsTalentUnlockView.js.map
