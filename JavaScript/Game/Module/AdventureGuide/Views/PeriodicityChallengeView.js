"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PeriodicityChallengeView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    PeriodicityChallengeItem_1 = require("./PeriodicityChallengeItem"),
    PeriodicityChallengeTypeItem_1 = require("./PeriodicityChallengeTypeItem");
class PeriodicityChallengeView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.$8i = void 0, this.a8e = 4, this.H6e = void 0, this.s8e = [], this.r8e =
            void 0, this.$am = void 0, this.l8e = void 0, this._8e = void 0, this.Wam = () => {
                var e = new PeriodicityChallengeTypeItem_1.PeriodicityChallengeTypeItem;
                return e.BindOnToggleFunc(this.Qam), e.BindCanToggleExecuteChange(this.Kam), e
            }, this.Xam = () => {
                return new PeriodicityChallengeItem_1.PeriodicityChallengeItem
            }, this.Qam = (e, i) => {
                this.a8e = e, this.H6e?.SetToggleState(0, !1), this.H6e = i;
                e = this.s8e.indexOf(this.a8e), 0 <= e && this.r8e.SelectGridProxy(e, !1), i = ConfigManager_1
                    .ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(this.a8e);
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdventureHelpBtn, i.HelpGroupId), this
                    .uLg(), this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this._8e
                    ?.PlayLevelSequenceByName("Switch")
            }, this.Kam = e => this.a8e !== e, this.GOe = void 0, this.kOe = e => {
                this.cLg(), this.uLg()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    uLg() {
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e)[1];
        this.$am?.RefreshByData(this.e1m(e))
    }
    cLg() {
        const e = this.s8e.indexOf(this.a8e);
        this.r8e.RefreshByData(this.ADg(), void 0, () => {
            this.r8e.UnsafeGetGridProxy(e)
                ?.OnlySetSelectToggle(1)
        })
    }
    ADg() {
        var i = this.s8e.length,
            t = new Array;
        for (let e = 0; e < i; e++) {
            var r = ModelManager_1.ModelManager.WeeklyRogueModel.CycleId;
            29 === this.s8e[e] && 0 === r || t.push(this.s8e[e])
        }
        return t
    }
    e1m(e) {
        var i, t = [],
            r = new Map;
        for (const l of e) {
            let e = r.get(l.Conf.DetectionTitlePanel);
            (e = e || [])
            .push(l), r.set(l.Conf.DetectionTitlePanel, e)
        }
        for ([, i] of r) {
            ModelManager_1.ModelManager.AdventureGuideModel.IsTowerType(i[0].Conf.PeriodicityChallengeType) && i
                .sort((e, i) => {
                    var t = e.GetTargetTowerIsUnlock() ? 1 : 0,
                        r = i.GetTargetTowerIsUnlock() ? 1 : 0;
                    return t != r ? r - t : (r = e.GetTargetTowerDifficulty(), e = i
                        .GetTargetTowerDifficulty(), t ? e - r : r - e)
                });
            for (let e = 0; e < i.length; e++) {
                var s, h, o = {
                    Data: i[e],
                    Title: 0 < i[e].Conf.DetectionTitlePanel && e < 1
                };
                29 === this.a8e && (s = (h = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityDataNew)
                    .FreeCount, h = h.FreeCountMax, o.TopTips = {
                        TitleTips: "Text_WeeklyRogue_FreeTime_Title",
                        Args: [],
                        TxtNum: s + "/" + h
                    }), t.push(o)
            }
        }
        return t
    }
    async OnBeforeStartAsync() {
        await ControllerHolder_1.ControllerHolder.TowerController.RefreshTower()
    }
    OnStart() {
        this.$am = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this
            .Xam), this.r8e = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this
                .GetItem(2)
                .GetOwner(), this.Wam);
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetAllCanShowDungeonTypeList(
            "PeriodicityChallengeView");
        this.s8e = e, this.l8e = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this._8e =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Irg()
    }
    OnBeforeShow() {
        this.$8i = this.ExtraParams;
        var e = this.$8i,
            e = "PeriodicityChallengeView" === e?.OpenTabViewName ? e?.OpenParam : this.a8e;
        let i = 0;
        void 0 !== e && 0 <= (e = this.s8e.indexOf(Number(e))) && (i = e);
        e = this.ADg();
        this.r8e.RefreshByData(e, void 0, () => {
            this.r8e.SelectGridProxy(i, !1), this.r8e.ScrollToGridIndex(i), this.r8e.UnsafeGetGridProxy(
                    i)
                ?.SetSelectToggle()
        }), this.l8e?.PlayLevelSequenceByName("Start")
    }
    OnBeforeDestroy() {
        this.l8e?.Clear(), this.l8e = void 0, this._8e?.Clear(), this._8e = void 0, this.Trg()
    }
    Irg() {
        return !this.GOe && (this.kot(), !0)
    }
    Trg() {
        return !!this.GOe && (this.xHe(), !0)
    }
    kot() {
        this.GOe = TimerSystem_1.GameplayTimerSystem.Forever(this.kOe, TimeUtil_1.TimeUtil.InverseMillisecond,
            void 0, void 0)
    }
    xHe() {
        TimerSystem_1.GameplayTimerSystem.Remove(this.GOe), this.GOe = void 0
    }
}
exports.PeriodicityChallengeView = PeriodicityChallengeView;
//# sourceMappingURL=PeriodicityChallengeView.js.map
