"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryActivitySubView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    LanguageSystem_1 = require("../../../../../Core/Common/LanguageSystem"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiFloatTween_1 = require("../../../Util/Lgui/LguiFloatTween"),
    ActivityController_1 = require("../../ActivityController"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    AnniversaryDefine_1 = require("./AnniversaryDefine"),
    AnniversarySubActivityAnniversaryGift_1 = require("./AnniversarySubActivityAnniversaryGift"),
    AnniversarySubActivityDangoRun_1 = require("./AnniversarySubActivityDangoRun"),
    AnniversarySubActivityPinball_1 = require("./AnniversarySubActivityPinball"),
    AnniversarySubActivityWuWuPack_1 = require("./AnniversarySubActivityWuWuPack"),
    AnniversaryActivityEnterItem_1 = require("./Item/AnniversaryActivityEnterItem"),
    AnniversaryEnterRewardProgressItem_1 = require("./Item/AnniversaryEnterRewardProgressItem"),
    AnniversaryPersonalRewardItem_1 = require("./Item/AnniversaryPersonalRewardItem"),
    AnniversaryWorldRewardItem_1 = require("./Item/AnniversaryWorldRewardItem"),
    MAX_WORLD_REWARD_COUNT = 3,
    MAX_SUB_ACTIVITY_ENTER_COUNT = 4,
    LOOP_ANNIVERSARY_ACTIVITY_BGM = "map_huodong_2ndanni_main",
    WORLD_PROGRESS_TEXT_TWEEN_DURATION = 1.25;
class AnniversaryActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.AnniversaryData = void 0, this.WFC = [], this.KFC = new Map, this.AzC = new UE.FName("percent"), this.wep = new UE.Rotator(0, 180, 0), this.Pep = new UE.Rotator(0, 0, 0), this.Aep = !1, this.hKC = void 0, this.Uep = void 0, this.Dep = void 0, this.nmp = new LguiFloatTween_1.LguiFloatTween, this.smp = !1, this.hmp = void 0, this.rOe = () => {
            var e = new AnniversaryPersonalRewardItem_1.AnniversaryPersonalRewardItem;
            return e.SetClickCallback(this.K$1), e
        }, this.VOe = () => new AnniversaryEnterRewardProgressItem_1.AnniversaryEnterRewardProgressItem, this.K$1 = e => {
            this.AnniversaryData && (this.AnniversaryData.TargetPersonalCanReceive(e) ? ActivityControllerHolder_1.ActivityControllerHolder.AnniversaryActivityController.RequestThemePersonalScore(this.AnniversaryData) : (e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveById(e)) && this.T9C(e.MotorPreviewId, e.DropId))
        }, this.lmp = e => {
            this._mp(e)
        }, this.ump = () => {
            this.AnniversaryData?.MarkWorldProgressNumberTweenPlayedToday()
        }, this.zFC = () => {
            var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(AnniversaryDefine_1.ANNIVERSARY_TIME_MACHINE_ACTIVITY_ID);
            e && e.IsUnLock ? ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(AnniversaryDefine_1.ANNIVERSARY_TIME_MACHINE_ACTIVITY_ID) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Activity_Anniversary2_Lock")
        }, this.xep = () => {
            this.Aep = !this.Aep, this.Bep(this.Aep)
        }, this.Ddp = () => {
            this.AnniversaryData?.IsPreviousProgressFull() || this.AnniversaryData?.IsCurrentProgressFull() ? (this.sNC(), this.ZFC(), this.eNC(), this.aNC()) : ActivityController_1.ActivityController.ShowActivityRefreshAndBackToBattleView()
        }, this.JFC = () => {
            this.ZFC(), this.eNC(), this.aNC()
        }, this._op = e => {
            if (e === AnniversaryDefine_1.ANNIVERSARY_TIME_MACHINE_ACTIVITY_ID) this.slp();
            else
                for (var [i, t] of this.KFC) ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetAnniversaryEntranceById(i)?.ActivityId === e && (t?.RefreshRedDotItem(), t?.RefreshFinished())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIText],
            [15, UE.UIHorizontalLayout],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UITexture],
            [19, UE.UITexture],
            [20, UE.UITexture],
            [21, UE.UIItem],
            [22, UE.UIButtonComponent],
            [23, UE.UIItem],
            [24, UE.UIVerticalLayout],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [13, this.zFC],
            [22, this.xep],
            [27, this.xep]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAnniversaryActivityRewardUpdate, this.JFC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.JFC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this._op), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CrossDay, this.Ddp)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAnniversaryActivityRewardUpdate, this.JFC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.JFC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this._op), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CrossDay, this.Ddp)
    }
    OnSetData() {
        this.AnniversaryData = this.ActivityBaseData, ActivityControllerHolder_1.ActivityControllerHolder.AnniversaryActivityController.SetCheckedOpenActivity(!1)
    }
    OnStart() {
        this.kep()
    }
    OnBeforeShow() {
        this.smp = !1, ControllerHolder_1.ControllerHolder.ActivityController.EnableRefreshTimer(TimeUtil_1.TimeUtil.InverseMillisecond), ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask(8), this.Bep(this.Aep), this.qep(), this.slp(), AudioSystem_1.AudioSystem.PostEvent(LOOP_ANNIVERSARY_ACTIVITY_BGM)
    }
    OnBeforeHide() {
        this.hmp = void 0, this.nmp.KillTween(), AudioSystem_1.AudioSystem.ExecuteAction(LOOP_ANNIVERSARY_ACTIVITY_BGM, 0), this.Aep = !1, this.Bep(this.Aep)
    }
    OnBeforeDestroy() {
        this.nmp.Destroy()
    }
    async OnBeforeStartAsync() {
        this.hKC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(15), this.rOe), this.Uep = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(24), this.VOe);
        var i = [],
            t = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward() ?? [];
        for (let e = 0; e < t.length; e++) e < MAX_WORLD_REWARD_COUNT && i.push(this.tNC(t[e].Id, 6 + e));
        for (let e = 0; e < MAX_SUB_ACTIVITY_ENTER_COUNT; e++) i.push(this.iNC(e + 1, 9 + e));
        i.push(this.Gep()), await Promise.all(i), this.dmp()
    }
    OnSequenceStart(e) {
        if ("Start" === e) {
            e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetAnniversaryEntranceAll();
            if (e)
                for (const t of e) {
                    var i = this.AnniversaryData?.GetTargetSubActivityData(t.Id);
                    i && i.NeedPlayUnlockSequence() && (i = this.KFC.get(t.Id)) && i.PlayUnlockSequence()
                }
        }
    }
    OnSequenceClose(e) {
        "Start" === e && (this.smp = !0, this.mmp())
    }
    async iNC(e, i) {
        var i = this.GetItem(i)?.GetOwner(),
            t = this.R9C(e);
        await t.CreateThenShowByActorAsync(i), t.SetClickCallback(() => {
            this.rNC(e)
        }), this.KFC.set(e, t)
    }
    R9C(e) {
        switch (e) {
            case 1:
                return new AnniversarySubActivityAnniversaryGift_1.AnniversarySubActivityAnniversaryGiftUiItem;
            case 2:
                return new AnniversarySubActivityPinball_1.AnniversarySubActivityPinballUiItem;
            case 3:
                return new AnniversarySubActivityWuWuPack_1.AnniversarySubActivityWuWuPackUiItem;
            case 4:
                return new AnniversarySubActivityDangoRun_1.AnniversarySubActivityDangoRunUiItem;
            default:
                return new AnniversaryActivityEnterItem_1.AnniversaryActivityEnterItem
        }
    }
    async tNC(e, i) {
        var i = this.GetItem(i)?.GetOwner(),
            t = new AnniversaryWorldRewardItem_1.AnniversaryWorldRewardItem;
        await t.CreateThenShowByActorAsync(i), t.SetClickCallback(() => {
            this.oNC(e)
        }), this.WFC.push(t)
    }
    async Gep() {
        var e = this.GetItem(21)?.GetOwner(),
            i = new AnniversaryPersonalRewardItem_1.AnniversaryPersonalRewardItem;
        await i.CreateThenShowByActorAsync(e), i.SetClickCallback(this.K$1), this.Dep = i
    }
    OnRefreshView() {
        this.AnniversaryData && (this.nNC(), this.sNC(), this.aNC(), this.ZFC(), this.eNC(), this.hNC())
    }
    kep() {
        let e = "T_AnniversaryCelebrationLogo_EN";
        switch (LanguageSystem_1.LanguageSystem.PackageLanguage) {
            case CommonDefine_1.CHS:
                e = "T_AnniversaryCelebrationLogo_CN";
                break;
            case CommonDefine_1.ENGLISH_ISO639_1:
                e = "T_AnniversaryCelebrationLogo_EN"
        }
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.TrySetTextureByPath(i, this.GetTexture(0))
    }
    OnTimer(e) {
        this.nNC(), this.uop()
    }
    YFC(e) {
        e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(e);
        if (e && 0 !== e.size)
            for (var [i] of e) {
                if (35 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i)?.ItemType) {
                    ControllerHolder_1.ControllerHolder.RoleController.OpenOrnamentPreviewView(i);
                    break
                }
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(i);
                break
            }
    }
    nNC() {
        var e, i, t;
        this.ActivityBaseData && ([e, i] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this.ActivityBaseData), t = this.GetText(1)) && (t.SetUIActive(e), t.SetText(i))
    }
    dmp() {
        this.nmp.BindUpdateTween(this.lmp), this.nmp.BindCompleteTween(this.ump)
    }
    _mp(e) {
        var i = this.GetText(2);
        i && (e = (e / 100).toFixed(1), i.SetText(e + "%"))
    }
    gmp(e) {
        if (e <= 0) return 0;
        var i = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveAll();
        if (!i) return 0;
        let t = -1,
            r = 0;
        for (const s of i) s.Id < e && s.Id > t && (t = s.Id, r = s.Percent);
        return r
    }
    mmp() {
        if (this.hmp && this.smp)
            if (this.AnniversaryData?.NeedPlayWorldProgressNumberTweenToday()) {
                const {
                    StartPercent: e,
                    EndPercent: i
                } = this.hmp;
                this.hmp = void 0, e !== i && this.nmp.PlayTween(e, i, WORLD_PROGRESS_TEXT_TWEEN_DURATION)
            } else {
                const i = this.hmp.EndPercent;
                this.hmp = void 0, void this._mp(i)
            }
    }
    sNC() {
        if (this.AnniversaryData && this.GetText(2)) {
            var e = this.AnniversaryData.GetWorldCurProgressId(),
                i = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveById(e)?.Percent ?? 0,
                e = this.gmp(e),
                t = (this.nmp.KillTween(), this.AnniversaryData.NeedPlayWorldProgressNumberTweenToday()),
                r = this.AnniversaryData.IsPreviousProgressFull(),
                s = (!t || e === i || r ? (this.hmp = void 0, this._mp(i), r && t && this.AnniversaryData.MarkWorldProgressNumberTweenPlayedToday()) : (this._mp(e), this.hmp = {
                    StartPercent: e,
                    EndPercent: i
                }, this.mmp()), ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward());
            if (s && 0 !== s.length) {
                var n = i;
                let r = 0;
                for (let t = 0; t < MAX_WORLD_REWARD_COUNT; t++) {
                    let e = 1e4,
                        i = 0;
                    n >= (e = t < s.length ? s[t].Percent : e) ? i = 1 : e > r && (i = (n - r) / (e - r));
                    var a = Math.max(0, Math.min(i, 1));
                    this.GetTexture(3 + t)?.SetFillAmount(a), this.GetTexture(18 + t)?.SetCustomMaterialScalarParameter(this.AzC, a), r = e
                }
            }
        }
    }
    aNC() {
        var e = this.AnniversaryData?.GetPersonalCurProgress() ?? 0;
        this.GetText(14)?.SetText(e.toString())
    }
    ZFC() {
        if (this.AnniversaryData) {
            var i = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward() ?? [],
                t = this.AnniversaryData.GetWorldCurProgressId(),
                r = this.AnniversaryData.GetWorldRewardIds();
            for (let e = 0; e < this.WFC.length; e++) {
                var s = this.WFC[e],
                    n = i[e],
                    a = t >= n.Id,
                    o = r.includes(n.Id),
                    n = {
                        CfgId: n.Id,
                        State: a ? o ? 2 : 1 : 0
                    };
                s.Refresh(n, !1, e)
            }
        }
    }
    eNC() {
        if (this.AnniversaryData) {
            var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveAll();
            if (r && 0 !== r.length) {
                var s = this.AnniversaryData.GetPersonalRewardIds(),
                    n = this.AnniversaryData.GetPersonalCurProgress();
                let t = 0;
                var a = [];
                for (let i = 0; i < r.length; i++) {
                    var o = r[i],
                        _ = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveById(o.Id);
                    if (_) {
                        let e = 0;
                        s.includes(o.Id) ? e = 2 : n >= _.Progress && (e = 1);
                        var h = n >= _.Progress ? 1 : (n - t) / (_.Progress - t),
                            o = {
                                CfgId: o.Id,
                                State: e,
                                CurProgress: h
                            };
                        if (i === r.length - 1) {
                            this.Dep?.Refresh(o, !1, i);
                            break
                        }
                        a.push(o), t = _.Progress
                    }
                }
                this.hKC?.RefreshByData(a)
            }
        }
    }
    hNC() {
        if (this.AnniversaryData)
            for (var [e, i] of this.KFC) {
                e = this.AnniversaryData.GetTargetSubActivityData(e);
                e && i.Refresh(e)
            }
    }
    uop() {
        if (this.AnniversaryData)
            for (const e of this.KFC) e[1]?.OnTipsTimerTick()
    }
    Bep(e) {
        this.GetItem(23)?.SetUIActive(e);
        var i = e ? this.wep : this.Pep;
        this.GetButton(22)?.RootUIComp?.SetUIRelativeRotation(i), e && this.qep()
    }
    oNC(e) {
        (this.AnniversaryData?.GetWorldCanReceiveRewardIds())?.includes(e) ? ActivityControllerHolder_1.ActivityControllerHolder.AnniversaryActivityController?.RequestThemeWorldScore(this.AnniversaryData) : (e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveById(e)) && this.T9C(e.MotorPreviewId, e.DropId)
    }
    T9C(e, i) {
        0 < e ? ControllerHolder_1.ControllerHolder.MotorcycleDiyController?.OpenMotorGeneralPreviewView(e) : 0 < i && this.YFC(i)
    }
    rNC(e) {
        var i;
        this.AnniversaryData && (e = this.AnniversaryData.GetTargetSubActivityData(e)) && (0 === (i = e.GetCurrentState()) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Activity_Anniversary2_Lock") : 3 === i ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Activity_Anniversary2_Finish") : e.FirstClickOpenView())
    }
    qep() {
        if (this.AnniversaryData) {
            var i = [];
            for (let e = 1; e <= MAX_SUB_ACTIVITY_ENTER_COUNT; e++) {
                var t = this.AnniversaryData.GetTargetSubActivityData(e);
                t && i.push(t)
            }
            this.Uep?.RefreshByData(i)
        }
    }
    slp() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(AnniversaryDefine_1.ANNIVERSARY_TIME_MACHINE_ACTIVITY_ID);
        this.GetItem(26)?.SetUIActive(e?.RedPointShowState)
    }
}
exports.AnniversaryActivitySubView = AnniversaryActivitySubView;
//# sourceMappingURL=AnniversaryActivitySubView.js.map