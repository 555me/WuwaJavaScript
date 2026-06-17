"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueCaptionItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    RoguelikeDefine_1 = require("../../Roguelike/Define/RoguelikeDefine");
class WeeklyRogueCaptionItem extends UiPanelBase_1.UiPanelBase {
    constructor(e = !0) {
        super(), this.NeedCurrency = e, this.lqe = void 0, this.Y9u = () => {}, this.tlo = () => {
            this.Y9u && this.Y9u()
        }, this.Mlo = () => {
            UiManager_1.UiManager.OpenView("WeeklyRogueInfo")
        }, this._V_ = () => {
            ModelManager_1.ModelManager.WeeklyRogueModel.ChangeDescMode()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIExtendToggle],
            [3, UE.UIText],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.tlo],
            [2, this._V_],
            [4, this.Mlo]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner()), this.NeedCurrency && await this.lqe.SetCurrencyItemList([RoguelikeDefine_1
            .INSIDE_CURRENCY_ID
        ]), this.Oqe()
    }
    SetCloseCallBack(e) {
        this.Y9u = e
    }
    Oqe() {
        var e = 0 === ModelManager_1.ModelManager.WeeklyRogueModel.DescMode ? 1 : 0;
        this.GetExtendToggle(2)
            .SetToggleState(e, !1)
    }
}
exports.WeeklyRogueCaptionItem = WeeklyRogueCaptionItem;
//# sourceMappingURL=WeeklyRogueCaptionItem.js.map
