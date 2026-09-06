"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LordGymExitHandler = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
LordGymDefine_1 = require("../../../LordGym/LordGymDefine");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class LordGymExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{
    Checker()
    {
        return ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon()
    }
    HandleExit(e)
    {
        var r = this.jiv();
        r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(r);
        r.IsEscViewTriggerCallBack = !1, r.FunctionMap.set(0, e?.CancelBack), r.FunctionMap.set(1, () =>
        {
            this.XPv(), ControllerHolder_1.ControllerHolder.LordGymController.ClearChallengeFailViewDelay()
        }), r.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon().then(e =>
            {
                e && ControllerHolder_1.ControllerHolder.LordGymController.ClearChallengeFailViewDelay()
            }).finally(() =>
            {
                e?.CancelBack && e.CancelBack()
            })
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
    XPv()
    {
        var e;
        r = this.$iv();
        void 0 === r || !(r = this.YPv(r)) || (e = this.GQ0()) <= 0 || (ControllerHolder_1.ControllerHolder.TowerController.ClearAllHatredInTower(); e = {
            LordEntranceSetId: r.EntranceSetId,
            LordEntranceId: e,
            IsPlaySpecialSequence: !0,
            DefaultLordId: ModelManager_1.ModelManager.LordGymModel?.CurrentChallengeLordGymId
        }, UiManager_1.UiManager.OpenView(r.ViewName, e))
    }
    YPv(e)
    {
        switch (e)
        {
            case 1:
                return {
                    ViewName: "LordGymFirstDifficultySelectView", EntranceSetId: LordGymDefine_1.FIRST_VIES_PARAM
                };
            case 2:
                return {
                    ViewName: "LordGymSecondDifficultySelectView", EntranceSetId: LordGymDefine_1.SECOND_VIES_PARAM
                };
            case 3:
                return {
                    ViewName: "LordGymThirdDifficultySelectView", EntranceSetId: LordGymDefine_1.THIRD_VIES_PARAM
                };
            case 4:
                return {
                    ViewName: "LordGymThird5DifficultySelectView", EntranceSetId: LordGymDefine_1.THIRD5_VIES_PARAM
                };
            default:
                return
        }
    }
    GQ0()
    {
        var e = ModelManager_1.ModelManager.LordGymModel?.CurrentChallengeLordGymId ?? 0;
        if (0 < e)
        {
            e = ModelManager_1.ModelManager.LordGymModel.GetEntranceIdByLordId(e);
            if (0 < e) return e
        }
        return ModelManager_1.ModelManager.LordGymModel?.EntranceEntityId ?? 0
    }
    jiv()
    {
        switch (this.$iv())
        {
            case 4:
                return 535;
            case 3:
                return 416;
            case 1:
            case 2:
                return 533;
            default:
                return 416
        }
    }
    $iv()
    {
        var e = ModelManager_1.ModelManager.LordGymModel?.CurrentChallengeLordGymId ?? 0;
        return !(e <= 0) && (e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(e)) ? e.Version : void 0
    }
}
exports.LordGymExitHandler = LordGymExitHandler;
//# sourceMappingURL=LordGymExitHanlder.js.map
