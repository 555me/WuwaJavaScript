"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleRevivePopupView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
class PinballBattleRevivePopupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.G5C = void 0, this.pDe = void 0, this.a5C = () => {
            return new PinballBattleReviveRoleHeadItem
        }, this.J$1 = () => {
            this.pDe?.CancelCallback?.(), this.CloseMe()
        }, this.eW1 = () => {
            this.pDe?.ConfirmCallback?.(), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.J$1],
            [4, this.eW1]
        ]
    }
    OnStart() {
        this.pDe = this.OpenParam, this.G5C = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0),
            this.a5C, this.GetItem(1)
            .GetOwner());
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel,
            t = e.FormationData?.map(e => e.Q6n) ?? [],
            t = (this.G5C?.RefreshByData(t), e.MaxReviveTime - e.UsedReviveTime);
        this.GetText(2)
            ?.SetText(t + "/" + e.MaxReviveTime)
    }
    OnBeforeShow() {
        this.ChildPopView?.SetBackBtnShowState(!1), this.ChildPopView?.PopItem.SetMaskResponsibleState(!1)
    }
}
exports.PinballBattleRevivePopupView = PinballBattleRevivePopupView;
class PinballBattleReviveRoleHeadItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    Refresh(e, t, i) {
        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e);
        this.SetTextureShowUntilLoaded(e.CircleIcon, this.GetTexture(0))
    }
}
//# sourceMappingURL=PinballBattleRevivePopupView.js.map
