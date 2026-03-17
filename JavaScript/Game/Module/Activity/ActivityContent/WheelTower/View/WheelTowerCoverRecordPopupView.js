"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerCoverRecordPopupView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    WheelTowerCoverRecordItem_1 = require("../Component/CoverRecord/WheelTowerCoverRecordItem"),
    WheelTowerCoverRecordResetBossItem_1 = require("../Component/CoverRecord/WheelTowerCoverRecordResetBossItem"),
    WheelTowerCoverRecordResetScoreItem_1 = require("../Component/CoverRecord/WheelTowerCoverRecordResetScoreItem");
class WheelTowerCoverRecordPopupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.H_C = void 0, this.j_C = void 0, this.$_C = void 0, this.W_C = void 0, this.osa = void 0, this.rsa = void 0, this.rki = () => {
            this.rsa?.(), this.CloseMe()
        }, this.p5t = () => {
            this.osa?.(), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.rki],
            [6, this.p5t]
        ]
    }
    async OnBeforeStartAsync() {
        this.H_C = new WheelTowerCoverRecordItem_1.WheelTowerCoverRecordItem, this.j_C = new WheelTowerCoverRecordItem_1.WheelTowerCoverRecordItem, this.$_C = new WheelTowerCoverRecordResetScoreItem_1.WheelTowerCoverRecordResetScoreItem, this.W_C = new WheelTowerCoverRecordResetBossItem_1.WheelTowerCoverRecordResetBossItem, await Promise.all([this.H_C.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.j_C.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.$_C.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), this.W_C.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())])
    }
    OnStart() {
        var e = this.OpenParam,
            o = (this.osa = e.OnClickConfirm, this.rsa = e.OnClickCancel, e.IsEndless ? "WheelTowerModeTitle_Endless" : "WheelTowerModeTitle_Normal");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "WheelTowerRecordPopup_Title", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o), e.TeamNum.toString()), this.H_C.Refresh(e.BeforeData), this.j_C.Refresh(e.AfterData), this.$_C.Refresh(e.BeforeData, e.AfterData), this.W_C.Refresh(e.BeforeData, e.AfterData), ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips = !1
    }
}
exports.WheelTowerCoverRecordPopupView = WheelTowerCoverRecordPopupView;
//# sourceMappingURL=WheelTowerCoverRecordPopupView.js.map