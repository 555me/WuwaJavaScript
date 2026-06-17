"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GamepadPhoneMessageButton = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    PhoneMsgController_1 = require("../../../PhoneMessage/PhoneMsgController"),
    PhoneMessageButtonHelper_1 = require("../../../PhoneMessage/View/PhoneMessageButtonHelper");
class GamepadPhoneMessageButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Vug = void 0, this.Fr = () => {
            PhoneMsgController_1.PhoneMsgController.OpenAndJumpShowTipShortMessage(1, 1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UINiagara]
        ], this.BtnBindInfo = [
            [0, this.Fr]
        ]
    }
    OnStart() {
        this.GetItem(1)
            .SetUIActive(!1), this.Vug = new PhoneMessageButtonHelper_1.PhoneMessageButtonHelper(this.RootItem,
                this.RootActor, this.GetItem(1), this.GetSprite(2), this.GetItem(4), this.GetTexture(5), this
                .GetItem(6), this.GetUiNiagara(7), (e, s) => {
                    this.SetTextureByPath(e, s)
                }), this.Vug.Init()
    }
    OnShowGamepadTopPanel() {
        this.Vug?.OnShowBattleChildView()
    }
    OnHideGamepadTopPanel() {
        this.Vug?.OnHideBattleChildView()
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.Vug?.Clear()
    }
    CheckAndPlayPhoneSequence() {
        this.Vug?.CheckAndPlayPhoneSequence()
    }
    PopShowHeadIcon() {
        this.Vug?.PopShowHeadIcon()
    }
    HideHeadIcon() {
        this.Vug?.HideHeadIcon()
    }
}
exports.GamepadPhoneMessageButton = GamepadPhoneMessageButton;
//# sourceMappingURL=GamepadPhoneMessageButton.js.map
