"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PeriodicityChallengeTypeItem = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ActivityDoubleRewardController_1 = require(
        "../../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    TowerData_1 = require("../../TowerDetailUi/TowerData"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class PeriodicityChallengeTypeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.q8e = 4, this.G8e = void 0, this.W5e = void 0, this.H5e = void 0, this.A5e =
        () => !this.W5e || this.W5e(this.q8e), this.N8e = e => {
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
            [12, UE.UIItem],
            [13, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnStart() {
        this.H5e = this.GetExtendToggle(0), this.H5e?.CanExecuteChange.Bind(this.A5e), this.GetItem(2)
            .SetUIActive(!1), this.GetItem(12)
            .SetUIActive(!1), this.GetText(10)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1)
    }
    BindOnToggleFunc(i) {
        this.G8e = (e, t) => {
            i(e, t)
        }
    }
    BindCanToggleExecuteChange(e) {
        this.W5e = e
    }
    Refresh(e, t, i) {
        this.q8e = e;
        var e = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(this.q8e),
            r = this.GetText(4);
        LguiUtil_1.LguiUtil.SetLocalTextNew(r, e.Text), this.SetSpriteByPath(e.Icon, this.GetSprite(3), !1),
            this.SetSpriteByPath(e.Icon, this.GetSprite(13), !1), this.H5e.SetToggleState(0, !1), this
            .RefreshSubText(), this.RefreshDoubleIcon()
    }
    RefreshSubText() {
        let e = void 0;
        var t;
        5 === this.q8e ? e = this.oMd() : 28 === this.q8e ? e = this.nMd() : 29 === this.q8e ? e = this.rMd() :
            30 === this.q8e && (e = this.QfC()), e && (this.GetItem(7)
                .SetUIActive(e.IsFinish), this.GetItem(2)
                .SetUIActive(e.RedPoint), this.GetText(8)
                .SetText(e.SubText), (t = ConfigManager_1.ConfigManager.AdventureModuleConfig
                    .GetSecondaryGuideDataConf(this.q8e))
                ?.TimeOutDay) && this.IsTimeOutType() && (t = e.LeftTime <= t.TimeOutDay * TimeUtil_1.TimeUtil
                .OneDaySeconds, this.GetItem(12)
                .SetUIActive(t))
    }
    oMd() {
        var e, t, i, r, s;
        if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10055)) return r = ModelManager_1.ModelManager
            .TowerModel, e = MathUtils_1.MathUtils.LongToNumber(r.TowerEndTime) - TimeUtil_1.TimeUtil
            .GetServerTime(), t = r.GetDifficultyMaxStars(TowerData_1.VARIATION_RISK_DIFFICULTY), i = r
            .GetDifficultyAllStars(TowerData_1.VARIATION_RISK_DIFFICULTY), r = r
            .GetDifficultyRewardProgress(TowerData_1.VARIATION_RISK_DIFFICULTY), s = ModelManager_1
            .ModelManager.TowerModel.GetMaxDifficulty(), s = ConfigManager_1.ConfigManager.TowerClimbConfig
            .GetNewTowerDifficultTitle(s), {
                LeftTime: 0 < e ? e : 0,
                CurrentNum: t,
                TotalNum: i,
                IsFinish: 1 === r,
                RedPoint: ModelManager_1.ModelManager.TowerModel.GetLoopTowerIsClickSeason() <
                    ModelManager_1.ModelManager.TowerModel.CurrentSeason,
                SubText: s
            }
    }
    nMd() {
        var e, t, i, r = ActivityControllerHolder_1.ActivityControllerHolder.ActivityShipTowerController?.Data;
        if (r && r.IsUnLock()) return [t, i] = (e = ModelManager_1.ModelManager.ShipTowerModel)
            .GetEndlessRewardProgressNumData(), {
                LeftTime: e.GetRemainTime(),
                CurrentNum: t,
                TotalNum: i,
                IsFinish: t === i && 0 !== t,
                RedPoint: r.HasNewCycle(),
                SubText: e.GetCurrentStageSeasonName2()
            }
    }
    rMd() {
        var e, t, i, r = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityDataNew;
        if (r && r.IsUnLock()) return e = r.Score ?? 0, t = r.GetCycleConfig()
            ?.MaxScore ?? 0, i = (ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityData)
            ?.GetCycleConfig()
            ?.CycleName ?? "", {
                LeftTime: r.GetCycleRemainTime() ?? 0,
                CurrentNum: e,
                TotalNum: t,
                IsFinish: r.IsScoreRewardAllReceive(),
                RedPoint: r.HasNewCycle(),
                SubText: ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(i) ?? ""
            }
    }
    QfC() {
        var e, t = ModelManager_1.ModelManager.WheelTowerModel.ActivityData;
        if (t && t.IsUnLock() && t.IsInCycle()) return e = t.IsLevelUnlocked(!0) ?
            "WheelTowerModeTitle_Endless" : "WheelTowerModeTitle_Normal", {
                LeftTime: t.GetCycleRemainTime() ?? 0,
                CurrentNum: 0,
                TotalNum: 0,
                IsFinish: t.GetExDataFinishShowState(),
                RedPoint: t.CheckFirstOpenPage(),
                SubText: ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(e) ?? ""
            }
    }
    RefreshDoubleIcon() {
        var e = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetAdventureUpActivity(this
            .q8e),
            t = ModelManager_1.ModelManager.ActivityRegressModel.IsHasDoubleDrop(this.q8e),
            e = void 0 !== e || t;
        this.GetItem(1)
            .SetUIActive(e)
    }
    OnSelected(e) {
        e && this.SetSelectToggle(1)
    }
    SetSelectToggle(e = 1) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(e, !1, !0), this.G8e(this.q8e, this.H5e)
    }
    OnlySetSelectToggle(e = 1) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(e, !1, !0)
    }
    GetSelfToggle() {
        return this.GetExtendToggle(0)
    }
    GetButtonItem() {
        return this.GetExtendToggle(0)
            ?.RootUIComp
    }
    IsTimeOutType() {
        return 5 === this.q8e || 28 === this.q8e || 29 === this.q8e || 30 === this.q8e
    }
}
exports.PeriodicityChallengeTypeItem = PeriodicityChallengeTypeItem;
//# sourceMappingURL=PeriodicityChallengeTypeItem.js.map
