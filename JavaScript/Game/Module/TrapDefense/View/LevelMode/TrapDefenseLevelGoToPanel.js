"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseLevelGoToPanel = void 0;
const UE = require("ue"),
    LevelGeneralDefine_1 = require("../../../../LevelGamePlay/LevelGeneralDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiModel_1 = require("../../../../Ui/UiModel"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseLevelGoToPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LevelData = void 0, this.OnClickBtnGoTo = () => {
            var e;
            ModelManager_1.ModelManager.GameModeModel.IsMulti ? ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("Trapdefence_NoOlineTpye") : (e = () => {
                        ModelManager_1.ModelManager.TrapDefenseModel.RequestStartChallenge(this.LevelData)
                    }, !this.LevelData.IsLeaved && ModelManager_1.ModelManager.TrapDefenseModel
                    .CheckNextLevelThreshold(this.LevelData, e, UiModel_1.UiModel.NormalStack.Peek()) ||
                    ModelManager_1.ModelManager.TrapDefenseModel?.RequestStartChallenge(this.LevelData))
        }
    }
    async Init(e) {
        await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnClickBtnGoTo]
        ]
    }
    UpdateData(e) {
        var i;
        (this.LevelData = e)
        .IsUnlock ? (this.GetItem(7)
            ?.SetUIActive(e.IsUnlock), this.Kcd()) : (i = e.IsReachOpenTime(), this.GetItem(1)
            ?.SetUIActive(!i), this.MJc(!0), i ? (this.GetItem(7)
                ?.SetUIActive(e.IsUnlockCondition), e.IsUnlockCondition ? this.Kcd() : this
                .UpdateLockConditionInfo()) : (this.MJc(!1), this.GetText(2)
                ?.SetText(e.GetUnlockTimeFormat()), this.GetItem(3)
                ?.SetUIActive(!1)))
    }
    Kcd() {
        this.MJc(!0), this.GetItem(3)
            ?.SetUIActive(!1), this.GetItem(1)
            ?.SetUIActive(!1)
    }
    MJc(e) {
        this.GetButton(0)
            ?.SetSelfInteractive(e)
    }
    UpdateLockConditionInfo() {
        var [e, i, t, s] = this.LevelData.GetOpenConditionLockCondition();
        switch (e) {
            case LevelGeneralDefine_1.ELevelGeneralCondition.TrapDefensePassFullStar:
                this.MJc(!1), this.GetItem(3)
                    ?.SetUIActive(!1), this.GetItem(1)
                    ?.SetUIActive(!0), this.GetText(2)
                    ?.ShowTextNew(t);
                break;
            case LevelGeneralDefine_1.ELevelGeneralCondition.TrapDefenseTotalStar:
                var a = ModelManager_1.ModelManager.TrapDefenseModel.GetAllGetStarByLevel() + "/" + i;
                this.GetItem(3)
                    ?.SetUIActive(!0), this.GetItem(1)
                    ?.SetUIActive(!1), this.GetText(5)
                    ?.SetText(a), this.MJc(!1);
                break;
            case LevelGeneralDefine_1.ELevelGeneralCondition.TrapDefenseChallengeStar:
                this.MJc(!1), this.GetItem(3)
                    ?.SetUIActive(!0), this.GetItem(1)
                    ?.SetUIActive(!1);
                a = Number(s.get("ChallengeId")), a = ModelManager_1.ModelManager.TrapDefenseModel
                    .LevelDataFromIdMap.get(a), a = a ? a.ReachTargetIndexList.length : 0;
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t, a, i);
                break;
            default:
                this.Kcd()
        }
    }
}
exports.TrapDefenseLevelGoToPanel = TrapDefenseLevelGoToPanel;
//# sourceMappingURL=TrapDefenseLevelGoToPanel.js.map
