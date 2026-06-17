"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPickRoleRewardView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    TotalTopUpDefine_1 = require("../TotalTopUpDefine"),
    TotalTopUpViewModel_1 = require("../TotalTopUpViewModel"),
    TotalTopUpPickRoleChoicePanel_1 = require("./CharPickView/TotalTopUpPickRoleChoicePanel"),
    TotalTopUpPickRoleItemPanel_1 = require("./CharPickView/TotalTopUpPickRoleItemPanel"),
    TotalTopUpPickRoleRolePanel_1 = require("./CharPickView/TotalTopUpPickRoleRolePanel");
class TotalTopUpPickRoleRewardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yil = void 0, this.lqe = void 0, this.CBg = void 0, this.vwc = void 0, this
            .ykg = void 0, this.Vgt = () => {
                this.CloseMe()
            }, this.sOt = () => {
                this.yil?.Claim(() => {
                    this.CloseMe()
                })
            }, this.pBg = i => {
                this.yil?.SelectItem(i.Index), this.bl()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.sOt]
        ]
    }
    async OnBeforeStartAsync() {
        var i, e;
        this.OpenParam instanceof TotalTopUpViewModel_1.TotalTopUpPickRoleViewModel ? (this.yil = this
            .OpenParam, i = [], this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this
            .lqe.SetCloseCallBack(this.Vgt), this.CBg = new TotalTopUpPickRoleChoicePanel_1
            .TotalTopUpPickRoleChoicePanel(this.yil.ItemDataList), this.CBg.SetSelectCallback(this.pBg), e =
            this.CBg.CreateByActorAsync(this.GetItem(3)
                .GetOwner()), i.push(e), this.vwc = new TotalTopUpPickRoleRolePanel_1
            .TotalTopUpPickRoleRolePanel, e = this.vwc.CreateByActorAsync(this.GetItem(1)
                .GetOwner()), i.push(e), this.ykg = new TotalTopUpPickRoleItemPanel_1
            .TotalTopUpPickRoleItemPanel, e = this.ykg.CreateByActorAsync(this.GetItem(2)
                .GetOwner()), i.push(e), await Promise.all(i), this.CBg.SetUiActive(!0), this.vwc
            .SetUiActive(!0), this.ykg.SetUiActive(!0)) : TotalTopUpDefine_1.TotalTopUpUtil.Error(
            "角色选择界面参数错误")
    }
    OnStart() {
        this.CBg?.SelectItem(this.yil?.FirstCanClaimIndex ?? 0)
    }
    bl() {
        var i;
        this.yil && (i = this.yil.CanClaim, this.GetItem(4)
            .SetUIActive(!i), this.GetButton(5)
            .RootUIComp.SetUIActive(i), this.GetItem(1)
            .SetUIActive(this.yil.IsRole), this.GetItem(2)
            .SetUIActive(!this.yil.IsRole), this.vwc?.Refresh(this.yil), this.ykg?.Refresh(this.yil))
    }
}
exports.TotalTopUpPickRoleRewardView = TotalTopUpPickRoleRewardView;
//# sourceMappingURL=TotalTopUpPickRoleRewardView.js.map
