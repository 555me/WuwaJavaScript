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
        super(...arguments), this.ncC = void 0, this.scC = void 0, this.acC = void 0, this.hcC = void 0, this.osa = void 0, this.rsa = void 0, this.rki = () => {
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
        this.ncC = new WheelTowerCoverRecordItem_1.WheelTowerCoverRecordItem, this.scC = new WheelTowerCoverRecordItem_1.WheelTowerCoverRecordItem, this.acC = new WheelTowerCoverRecordResetScoreItem_1.WheelTowerCoverRecordResetScoreItem, this.hcC = new WheelTowerCoverRecordResetBossItem_1.WheelTowerCoverRecordResetBossItem, await Promise.all([this.ncC.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.scC.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.acC.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), this.hcC.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())])
    }
    OnStart() {
        var e = this.OpenParam,
            o = (this.osa = e.OnClickConfirm, this.rsa = e.OnClickCancel, e.IsEndless ? "WheelTowerModeTitle_Endless" : "WheelTowerModeTitle_Normal");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "WheelTowerRecordPopup_Title", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o), e.TeamNum.toString()), this.ncC.Refresh(e.BeforeData), this.scC.Refresh(e.AfterData), this.acC.Refresh(e.BeforeData, e.AfterData), this.hcC.Refresh(e.BeforeData, e.AfterData), ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips = !1
    }
}
exports.WheelTowerCoverRecordPopupView = WheelTowerCoverRecordPopupView;
//# sourceMappingURL=WheelTowerCoverRecordPopupView.js.map