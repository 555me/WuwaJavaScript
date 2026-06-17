"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsWeaponUnlockView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    SurvivorsRogueCardDataFactory_1 = require("../../Card/SurvivorsRogueCardDataFactory"),
    SurvivorsRogueCardScrollItemBase_1 = require("../../Card/SurvivorsRogueCardScrollItemBase");
class SurvivorsWeaponUnlockView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.xqe = void 0, this.I5t = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIScrollViewWithScrollbarComponent]
        ], this.BtnBindInfo = [
            [0, this.I5t]
        ]
    }
    OnStart() {
        var e;
        ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData ? (e = this.OpenParam, this.xqe =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () =>
                new CardScrollItem, void 0, !0), this.xqe.RefreshByData(e)) : this.CloseMe()
    }
}
exports.SurvivorsWeaponUnlockView = SurvivorsWeaponUnlockView;
class CardScrollItem extends SurvivorsRogueCardScrollItemBase_1.SurvivorsRogueCardScrollItemBase {
    async RefreshAsync(e, r, i) {
        e = SurvivorsRogueCardDataFactory_1.SurvivorsRogueCardDataFactory.CreateGeneralWeapon(e);
        e.UseToggle = !0, await this.Apply(e)
    }
    OnCanExecuteChange() {
        return !1
    }
}
//# sourceMappingURL=SurvivorsWeaponUnlockView.js.map
