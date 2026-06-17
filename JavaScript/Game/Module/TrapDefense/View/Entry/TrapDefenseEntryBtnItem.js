"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseEntryBtnItem = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseEntryBtnItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.Mode = e, this.eje = () => {
            var e;
            1 === this.Mode ? (e = ModelManager_1.ModelManager.TrapDefenseModel.LevelModeData
                    .GetNextChallengeData(), ModelManager_1.ModelManager.TrapDefenseModel
                    .OpenViewMainLevelMode(e?.Id, e?.Config.Difficulty)) : ModelManager_1.ModelManager
                .TrapDefenseModel.OpenViewRougeLevelMode()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIArtText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.eje]
        ]
    }
    OnStart() {
        this.K8e(), this.RefreshByMode()
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindRedDot("TrapDefenseMainLevel"), RedDotController_1
            .RedDotController.UnBindRedDot("TrapDefenseRougeLevel")
    }
    RefreshUnlockTimer() {
        var e;
        ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData.ModeIsOpen() || (e = ModelManager_1
            .ModelManager.TrapDefenseModel.RougeModeData.GetUnlockRemainTime(), e = TimeUtil_1.TimeUtil
            .GetRemainTimeDataFormat3(e)
            .CountDownText ?? "", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7),
                "TrapDefense_RougeUnlock_Countdown", e))
    }
    RefreshByMode() {
        1 === this.Mode ? this.RZc() : 2 === this.Mode && this.wZc()
    }
    RZc() {
        var [e, t] = ModelManager_1.ModelManager.TrapDefenseModel.LevelModeData.GetModeStarProgress(), e = (this
            .GetArtText(3)
            .SetText(e + "/" + t), ModelManager_1.ModelManager.TrapDefenseModel.LevelModeData
            .GetNextChallengeData());
        e ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e.Config.Name), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(5), e.GetDifficultyUiInfo()
                .NameKey)) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), ""), this.GetText(5)
            .SetText(""))
    }
    wZc() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData.ModeIsOpen(),
            [t, i] = (this.GetText(2)
                .SetUIActive(e), ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData
                .GetModeStarProgress()),
            t = (this.GetArtText(3)
                .SetText(t + "/" + i), ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData
                .GetEndlessPassedMaxWaveTimes()),
            i = (this.GetText(4)
                .SetUIActive(0 < t), this.GetText(5)
                .SetUIActive(0 < t), 0 < t && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                    "TrapDefenseEndlessRogueBestRecord"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                    5), "TrapDefenseEndlessRogueBestWaves", t)), ModelManager_1.ModelManager.TrapDefenseModel
                .RougeModeData.CanEnterRougeMode());
        this.GetItem(8)
            .SetUIActive(e && i), this.GetItem(9)
            .SetUIActive(!e || !i), this.RefreshUnlockTimer(), e ? !i && ModelManager_1.ModelManager
            .TrapDefenseModel.RougeModeData.GetUnlockRemainTime() <= 0 && LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(7), "TrapDefense_RougeUnlock_StageLimit") : LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(7), "TrapDefense_RougeUnlock_TimeLimit")
    }
    K8e() {
        var e = this.GetItem(6);
        1 === this.Mode ? RedDotController_1.RedDotController.BindRedDot("TrapDefenseMainLevel", e) :
            RedDotController_1.RedDotController.BindRedDot("TrapDefenseRougeModeOpen", e)
    }
}
exports.TrapDefenseEntryBtnItem = TrapDefenseEntryBtnItem;
//# sourceMappingURL=TrapDefenseEntryBtnItem.js.map
