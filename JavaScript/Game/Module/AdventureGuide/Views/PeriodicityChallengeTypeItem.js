"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PeriodicityChallengeTypeItem = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ActivityDoubleRewardController_1 = require("../../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    TowerData_1 = require("../../TowerDetailUi/TowerData"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class PeriodicityChallengeTypeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.q8e = 4, this.G8e = void 0, this.W5e = void 0, this.H5e = void 0, this.A5e = () => !this.W5e || this.W5e(this.q8e), this.N8e = e => {
            1 === e && this.G8e(this.q8e, this.H5e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [4, UE.UIText],
            [8, UE.UIText],
            [3, UE.UISprite],
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [7, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnStart() {
        this.H5e = this.GetExtendToggle(0), this.H5e?.CanExecuteChange.Bind(this.A5e), this.GetItem(2).SetUIActive(!1), this.GetItem(12).SetUIActive(!1), this.GetText(10).SetUIActive(!1), this.GetItem(11).SetUIActive(!1)
    }
    BindOnToggleFunc(i) {
        this.G8e = (e, t) => {
            i(e, t), this.BNe()
        }
    }
    BindCanToggleExecuteChange(e) {
        this.W5e = e
    }
    Refresh(e, t, i) {
        this.q8e = e;
        var e = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(this.q8e),
            r = this.GetText(4);
        LguiUtil_1.LguiUtil.SetLocalTextNew(r, e.Text), this.SetSpriteByPath(e.Icon, this.GetSprite(3), !1), this.H5e.SetToggleState(0, !1), this.RefreshSubText(), this.RefreshDoubleIcon()
    }
    RefreshSubText() {
        let e = void 0;
        var t;
        5 === this.q8e ? e = this.oMd() : 28 === this.q8e ? e = this.nMd() : 29 === this.q8e && (e = this.rMd()), e && (this.GetItem(7).SetUIActive(e.IsFinish), this.GetItem(2).SetUIActive(e.RedPoint), this.GetText(8).SetText(e.SubText), (t = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(this.q8e))?.TimeOutDay) && this.IsTimeOutType() && (t = e.LeftTime <= t.TimeOutDay * TimeUtil_1.TimeUtil.OneDaySeconds, this.GetItem(12).SetUIActive(t))
    }
    oMd() {
        var e, t, i, r, a;
        if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10055)) return r = ModelManager_1.ModelManager.TowerModel, e = MathUtils_1.MathUtils.LongToNumber(r.TowerEndTime) - TimeUtil_1.TimeUtil.GetServerTime(), t = r.GetDifficultyMaxStars(TowerData_1.VARIATION_RISK_DIFFICULTY), i = r.GetDifficultyAllStars(TowerData_1.VARIATION_RISK_DIFFICULTY), r = r.GetDifficultyRewardProgress(TowerData_1.VARIATION_RISK_DIFFICULTY), a = ModelManager_1.ModelManager.TowerModel.GetMaxDifficulty(), a = ConfigManager_1.ConfigManager.TowerClimbConfig.GetNewTowerDifficultTitle(a), {
            LeftTime: 0 < e ? e : 0,
            CurrentNum: t,
            TotalNum: i,
            IsFinish: 1 === r,
            RedPoint: ModelManager_1.ModelManager.AdventureGuideModel.GetPeriodicityRedDot(3, ModelManager_1.ModelManager.TowerModel.CurrentSeason),
            SubText: a
        }
    }
    nMd() {
        var e, t, i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityShipTowerController?.Data;
        if (i && i.IsUnLock()) return [e, t] = (i = ModelManager_1.ModelManager.ShipTowerModel).GetEndlessRewardProgressNumData(), {
            LeftTime: i.GetRemainTime(),
            CurrentNum: e,
            TotalNum: t,
            IsFinish: e === t && 0 !== e,
            RedPoint: ModelManager_1.ModelManager.AdventureGuideModel.GetPeriodicityRedDot(6, ModelManager_1.ModelManager.ShipTowerModel.CurSeason),
            SubText: i.GetCurrentStageSeasonName2()
        }
    }
    rMd() {
        var e, t, i, r = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityDataNew;
        if (r && r.IsUnLock()) return e = r.Score ?? 0, t = r.GetCycleConfig()?.MaxScore ?? 0, i = (ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityData)?.GetCycleConfig()?.CycleName ?? "", {
            LeftTime: r.GetCycleRemainTime() ?? 0,
            CurrentNum: e,
            TotalNum: t,
            IsFinish: r.IsScoreRewardAllReceive(),
            RedPoint: ModelManager_1.ModelManager.AdventureGuideModel.GetPeriodicityRedDot(7, ModelManager_1.ModelManager.WeeklyRogueModel.CycleId),
            SubText: ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(i) ?? ""
        }
    }
    RefreshDoubleIcon() {
        var e = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetAdventureUpActivity(this.q8e),
            t = ModelManager_1.ModelManager.ActivityRegressModel.IsHasDoubleDrop(this.q8e),
            e = void 0 !== e || t;
        this.GetItem(1).SetUIActive(e)
    }
    BNe() {
        this.GetItem(2).IsUIActiveSelf() && (this.GetItem(2).SetUIActive(!1), 5 === this.q8e ? ModelManager_1.ModelManager.AdventureGuideModel.SetPeriodicityRedDot(3, ModelManager_1.ModelManager.TowerModel.CurrentSeason) : 28 === this.q8e ? ModelManager_1.ModelManager.AdventureGuideModel.SetPeriodicityRedDot(6, ModelManager_1.ModelManager.ShipTowerModel.CurSeason) : 29 === this.q8e && ModelManager_1.ModelManager.AdventureGuideModel.SetPeriodicityRedDot(7, ModelManager_1.ModelManager.WeeklyRogueModel.CycleId))
    }
    OnSelected(e) {
        e && this.SetSelectToggle(1)
    }
    SetSelectToggle(e = 1) {
        this.GetExtendToggle(0).SetToggleStateForce(e, !1, !0), this.G8e(this.q8e, this.H5e)
    }
    OnlySetSelectToggle(e = 1) {
        this.GetExtendToggle(0).SetToggleStateForce(e, !1, !0)
    }
    GetSelfToggle() {
        return this.GetExtendToggle(0)
    }
    GetButtonItem() {
        return this.GetExtendToggle(0)?.RootUIComp
    }
    IsTimeOutType() {
        return 5 === this.q8e || 28 === this.q8e || 29 === this.q8e
    }
}
exports.PeriodicityChallengeTypeItem = PeriodicityChallengeTypeItem;
//# sourceMappingURL=PeriodicityChallengeTypeItem.js.map