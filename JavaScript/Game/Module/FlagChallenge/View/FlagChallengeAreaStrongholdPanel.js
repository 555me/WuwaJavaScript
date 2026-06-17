"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeAreaStrongholdPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityDescriptionTypeA_1 = require(
        "../../Activity/ActivityContent/UniversalComponents/Content/ActivityDescriptionTypeA"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    FlagChallengeStateItem_1 = require("./FlagChallengeStateItem");
class FlagChallengeAreaStrongholdPanel extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.Pe = void 0, this.LOe = void 0, this.DNe = void 0, this.wAt = void 0, this.fuo = void 0,
            this.dct = void 0, this.nqe = () => {
                var e = this.Pe.StrongholdConfig.ChallengeLevelId,
                    t = ModelManager_1.ModelManager.FlagChallengeBattleModel;
                t.IsInFlagChallengeDungeon && t.LevelId === e ? (ControllerHolder_1.ControllerHolder
                        .WorldMapController.TryTeleportByEntityId(this.Pe.GetMarkId()), UiManager_1.UiManager
                        .CloseView("FlagChallengeAreaDetailView"), UiManager_1.UiManager.IsViewOpen(
                            "FlagChallengePauseView") && UiManager_1.UiManager.CloseView(
                            "FlagChallengePauseView"), UiManager_1.UiManager.IsViewOpen(
                            "FlagChallengeSettleView") && UiManager_1.UiManager.CloseView(
                            "FlagChallengeSettleView")) : ControllerHolder_1.ControllerHolder
                    .FlagChallengeController.OpenFlagChallengeSelectRoleView(this.LOe, e, this.Pe.Id)
            }, this.LOe = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIArtText],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.nqe]
        ]
    }
    async OnBeforeStartAsync() {
        this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, await this.DNe
            .CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.fuo = new FlagChallengeStateItem_1.FlagChallengeLockItem, await this.fuo
            .CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner()), this.fuo.SetText("Morale_32_RegionSelect_Locked"), this.dct =
            new FlagChallengeStateItem_1.FlagChallengeCompleteItem, await this.dct.CreateThenShowByActorAsync(
                this.GetItem(8)
                .GetOwner()), this.dct.SetText("Morale_32_Region_Completed"), this.wAt = new ButtonItem_1
            .ButtonItem(this.GetItem(4)), this.wAt.SetFunction(this.nqe);
        var e = ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon ?
            "Morale_32_RegionSelect_TeleportButt" : "Morale_32_RegionSelect_StartButt";
        this.wAt.SetLocalTextNew(e)
    }
    RefreshView(e) {
        this.Pe = ModelManager_1.ModelManager.FlagChallengeModel.GetStrongholdData(e);
        var t, i, e = this.Pe.StrongholdConfig,
            a = ConfigManager_1.ConfigManager.UiResourceConfig,
            l = (this.SetTextureByPath(e.MonsterIconPath, this.GetTexture(5)), this.GetArtText(1)
                .SetText(e.MonsterLevel.toString()), this.rhC(e.MonsterLevel)),
            a = (this.SetTextureByPath(a.GetResourcePath(l), this.GetTexture(0)), this.DNe.SetContentByTextId(e
                    .MonsterDesc), this.GetSprite(2)
                .SetUIActive(this.Pe.IsPass), this.Pe.IsUnlocked()),
            l = this.GetButton(4),
            e = this.GetItem(8);
        a ? (i = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe), t = this.Pe
                .StrongholdConfig.ChallengeLevelId, i = i.GetLevelData(t)
                .IsCompleted(), l.RootUIComp.SetUIActive(!i), e.SetUIActive(i)) : (l.RootUIComp.SetUIActive(!1),
                e.SetUIActive(!1)), this.GetItem(7)
            .SetUIActive(!a)
    }
    rhC(e) {
        switch (ModelManager_1.ModelManager.FlagChallengeModel.GetLevelDiffType(this.LOe, e)) {
            case 0:
                return "T_EnemyFlagChallengeLevelGreenBg";
            case 1:
                return "T_EnemyFlagChallengeLevelYellowBg";
            case 2:
                return "T_EnemyFlagChallengeLevelRedBg"
        }
        return "T_EnemyFlagChallengeLevelGreenBg"
    }
}
exports.FlagChallengeAreaStrongholdPanel = FlagChallengeAreaStrongholdPanel;
//# sourceMappingURL=FlagChallengeAreaStrongholdPanel.js.map
