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
        super(...arguments), this.AnniversaryData = void 0, this.M8C = [], this.E8C = new Map, this.Zop = new UE
            .FName("percent"), this.h1p = new UE.Rotator(0, 180, 0), this.l1p = new UE.Rotator(0, 0, 0), this
            ._1p = !1, this.SZC = void 0, this.u1p = void 0, this.c1p = void 0, this.Okp = new LguiFloatTween_1
            .LguiFloatTween, this.Fkp = !1, this.Nkp = void 0, this.rOe = () => {
                var e = new AnniversaryPersonalRewardItem_1.AnniversaryPersonalRewardItem;
                return e.SetClickCallback(this.K$1), e
            }, this.VOe = () => new AnniversaryEnterRewardProgressItem_1.AnniversaryEnterRewardProgressItem,
            this.K$1 = e => {
                this.AnniversaryData && (this.AnniversaryData.TargetPersonalCanReceive(e) ?
                    ActivityControllerHolder_1.ActivityControllerHolder.AnniversaryActivityController
                    .RequestThemePersonalScore(this.AnniversaryData) : (e = ConfigManager_1.ConfigManager
                        .AnniversaryActivityConfig.GetPersonProgressCurveById(e)) && this.yQC(e
                        .MotorPreviewId, e.DropId))
            }, this.Vkp = e => {
                this.Hkp(e)
            }, this.jkp = () => {
                this.AnniversaryData?.MarkWorldProgressNumberTweenPlayedToday()
            }, this.L8C = () => {
                var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(AnniversaryDefine_1
                    .ANNIVERSARY_TIME_MACHINE_ACTIVITY_ID);
                e && e.IsUnLock ? ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(
                        AnniversaryDefine_1.ANNIVERSARY_TIME_MACHINE_ACTIVITY_ID) : ControllerHolder_1
                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Activity_Anniversary2_Lock")
            }, this.d1p = () => {
                this._1p = !this._1p, this.m1p(this._1p)
            }, this.skp = () => {
                this.AnniversaryData?.IsPreviousProgressFull() || this.AnniversaryData
                ?.IsCurrentProgressFull() ? (this.k8C(), this.w8C(), this.P8C(), this.q8C()) :
                    ActivityController_1.ActivityController.ShowActivityRefreshAndBackToBattleView()
            }, this.b8C = () => {
                this.w8C(), this.P8C(), this.q8C()
            }, this.zdp = e => {
                if (e === AnniversaryDefine_1.ANNIVERSARY_TIME_MACHINE_ACTIVITY_ID) this.byp();
                else
                    for (var [i, t] of this.E8C) ConfigManager_1.ConfigManager.AnniversaryActivityConfig
                        .GetAnniversaryEntranceById(i)
                        ?.ActivityId === e && (t?.RefreshRedDotItem(), t?.RefreshFinished())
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
            [13, this.L8C],
            [22, this.d1p],
            [27, this.d1p]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAnniversaryActivityRewardUpdate, this.b8C),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.b8C),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.zdp),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CrossDay, this.skp)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAnniversaryActivityRewardUpdate, this.b8C),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.b8C),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.zdp),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CrossDay, this.skp)
    }
    OnSetData() {
        this.AnniversaryData = this.ActivityBaseData, ActivityControllerHolder_1.ActivityControllerHolder
            .AnniversaryActivityController.SetCheckedOpenActivity(!1)
    }
    OnStart() {
        this.g1p()
    }
    OnBeforeShow() {
        this.Fkp = !1, ControllerHolder_1.ControllerHolder.ActivityController.EnableRefreshTimer(TimeUtil_1
                .TimeUtil.InverseMillisecond), ControllerHolder_1.ControllerHolder.SplashScreenController
            .FinishCurTask(8), this.m1p(this._1p), this.f1p(), this.byp(), AudioSystem_1.AudioSystem.PostEvent(
                LOOP_ANNIVERSARY_ACTIVITY_BGM)
    }
    OnBeforeHide() {
        this.Nkp = void 0, this.Okp.KillTween(), AudioSystem_1.AudioSystem.ExecuteAction(
            LOOP_ANNIVERSARY_ACTIVITY_BGM, 0), this._1p = !1, this.m1p(this._1p)
    }
    OnBeforeDestroy() {
        this.Okp.Destroy()
    }
    async OnBeforeStartAsync() {
        this.SZC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(15), this.rOe), this.u1p =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(24), this.VOe);
        var i = [],
            t = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward() ?? [];
        for (let e = 0; e < t.length; e++) e < MAX_WORLD_REWARD_COUNT && i.push(this.A8C(t[e].Id, 6 + e));
        for (let e = 0; e < MAX_SUB_ACTIVITY_ENTER_COUNT; e++) i.push(this.U8C(e + 1, 9 + e));
        i.push(this.C1p()), await Promise.all(i), this.$kp()
    }
    OnSequenceStart(e) {
        if ("Start" === e) {
            e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetAnniversaryEntranceAll();
            if (e)
                for (const t of e) {
                    var i = this.AnniversaryData?.GetTargetSubActivityData(t.Id);
                    i && i.NeedPlayUnlockSequence() && (i = this.E8C.get(t.Id)) && i.PlayUnlockSequence()
                }
        }
    }
    OnSequenceClose(e) {
        "Start" === e && (this.Fkp = !0, this.Wkp())
    }
    async U8C(e, i) {
        var i = this.GetItem(i)
            ?.GetOwner(),
            t = this.SQC(e);
        await t.CreateThenShowByActorAsync(i), t.SetClickCallback(() => {
            this.D8C(e)
        }), this.E8C.set(e, t)
    }
    SQC(e) {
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
    async A8C(e, i) {
        var i = this.GetItem(i)
            ?.GetOwner(),
            t = new AnniversaryWorldRewardItem_1.AnniversaryWorldRewardItem;
        await t.CreateThenShowByActorAsync(i), t.SetClickCallback(() => {
            this.x8C(e)
        }), this.M8C.push(t)
    }
    async C1p() {
        var e = this.GetItem(21)
            ?.GetOwner(),
            i = new AnniversaryPersonalRewardItem_1.AnniversaryPersonalRewardItem;
        await i.CreateThenShowByActorAsync(e), i.SetClickCallback(this.K$1), this.c1p = i
    }
    OnRefreshView() {
        this.AnniversaryData && (this.B8C(), this.k8C(), this.q8C(), this.w8C(), this.P8C(), this.O8C())
    }
    g1p() {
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
        this.B8C(), this.Jdp()
    }
    R8C(e) {
        e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(e);
        if (e && 0 !== e.size)
            for (var [i] of e) {
                if (35 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i)
                    ?.ItemType) {
                    ControllerHolder_1.ControllerHolder.RoleController.OpenOrnamentPreviewView(i);
                    break
                }
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(i);
                break
            }
    }
    B8C() {
        var e, i, t;
        this.ActivityBaseData && ([e, i] = ModelManager_1.ModelManager.ActivityModel
            .GetTimeVisibleAndRemainTime(this.ActivityBaseData), t = this.GetText(1)) && (t.SetUIActive(e),
            t.SetText(i))
    }
    $kp() {
        this.Okp.BindUpdateTween(this.Vkp), this.Okp.BindCompleteTween(this.jkp)
    }
    Hkp(e) {
        var i = this.GetText(2);
        i && (e = (e / 100)
            .toFixed(1), i.SetText(e + "%"))
    }
    Kkp(e) {
        if (e <= 0) return 0;
        var i = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveAll();
        if (!i) return 0;
        let t = -1,
            r = 0;
        for (const s of i) s.Id < e && s.Id > t && (t = s.Id, r = s.Percent);
        return r
    }
    Wkp() {
        if (this.Nkp && this.Fkp)
            if (this.AnniversaryData?.NeedPlayWorldProgressNumberTweenToday()) {
                const {
                    StartPercent: e,
                    EndPercent: i
                } = this.Nkp;
                this.Nkp = void 0, e !== i && this.Okp.PlayTween(e, i, WORLD_PROGRESS_TEXT_TWEEN_DURATION)
            } else {
                const i = this.Nkp.EndPercent;
                this.Nkp = void 0, void this.Hkp(i)
            }
    }
    k8C() {
        if (this.AnniversaryData && this.GetText(2)) {
            var e = this.AnniversaryData.GetWorldCurProgressId(),
                i = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveById(e)
                ?.Percent ?? 0,
                e = this.Kkp(e),
                t = (this.Okp.KillTween(), this.AnniversaryData.NeedPlayWorldProgressNumberTweenToday()),
                r = this.AnniversaryData.IsPreviousProgressFull(),
                s = (!t || e === i || r ? (this.Nkp = void 0, this.Hkp(i), r && t && this.AnniversaryData
                        .MarkWorldProgressNumberTweenPlayedToday()) : (this.Hkp(e), this.Nkp = {
                        StartPercent: e,
                        EndPercent: i
                    }, this.Wkp()), ConfigManager_1.ConfigManager.AnniversaryActivityConfig
                    .GetWorldProgressCurveHadReward());
            if (s && 0 !== s.length) {
                var n = i;
                let r = 0;
                for (let t = 0; t < MAX_WORLD_REWARD_COUNT; t++) {
                    let e = 1e4,
                        i = 0;
                    n >= (e = t < s.length ? s[t].Percent : e) ? i = 1 : e > r && (i = (n - r) / (e - r));
                    var a = Math.max(0, Math.min(i, 1));
                    this.GetTexture(3 + t)
                        ?.SetFillAmount(a), this.GetTexture(18 + t)
                        ?.SetCustomMaterialScalarParameter(this.Zop, a), r = e
                }
            }
        }
    }
    q8C() {
        var e = this.AnniversaryData?.GetPersonalCurProgress() ?? 0;
        this.GetText(14)
            ?.SetText(e.toString())
    }
    w8C() {
        if (this.AnniversaryData) {
            var i = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward() ??
                [],
                t = this.AnniversaryData.GetWorldCurProgressId(),
                r = this.AnniversaryData.GetWorldRewardIds();
            for (let e = 0; e < this.M8C.length; e++) {
                var s = this.M8C[e],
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
    P8C() {
        if (this.AnniversaryData) {
            var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveAll();
            if (r && 0 !== r.length) {
                var s = this.AnniversaryData.GetPersonalRewardIds(),
                    n = this.AnniversaryData.GetPersonalCurProgress();
                let t = 0;
                var a = [];
                for (let i = 0; i < r.length; i++) {
                    var o = r[i],
                        _ = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveById(o
                            .Id);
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
                            this.c1p?.Refresh(o, !1, i);
                            break
                        }
                        a.push(o), t = _.Progress
                    }
                }
                this.SZC?.RefreshByData(a)
            }
        }
    }
    O8C() {
        if (this.AnniversaryData)
            for (var [e, i] of this.E8C) {
                e = this.AnniversaryData.GetTargetSubActivityData(e);
                e && i.Refresh(e)
            }
    }
    Jdp() {
        if (this.AnniversaryData)
            for (const e of this.E8C) e[1]?.OnTipsTimerTick()
    }
    m1p(e) {
        this.GetItem(23)
            ?.SetUIActive(e);
        var i = e ? this.h1p : this.l1p;
        this.GetButton(22)
            ?.RootUIComp?.SetUIRelativeRotation(i), e && this.f1p()
    }
    x8C(e) {
        (this.AnniversaryData?.GetWorldCanReceiveRewardIds())
        ?.includes(e) ? ActivityControllerHolder_1.ActivityControllerHolder.AnniversaryActivityController
            ?.RequestThemeWorldScore(this.AnniversaryData) : (e = ConfigManager_1.ConfigManager
                .AnniversaryActivityConfig.GetWorldProgressCurveById(e)) && this.yQC(e.MotorPreviewId, e.DropId)
    }
    yQC(e, i) {
        0 < e ? ControllerHolder_1.ControllerHolder.MotorcycleDiyController?.OpenMotorGeneralPreviewView(e) :
            0 < i && this.R8C(i)
    }
    D8C(e) {
        var i;
        this.AnniversaryData && (e = this.AnniversaryData.GetTargetSubActivityData(e)) && (0 === (i = e
                .GetCurrentState()) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController
            .ShowTipsByTextId("Activity_Anniversary2_Lock") : 3 === i ? ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("Activity_Anniversary2_Finish") : e
            .FirstClickOpenView())
    }
    f1p() {
        if (this.AnniversaryData) {
            var i = [];
            for (let e = 1; e <= MAX_SUB_ACTIVITY_ENTER_COUNT; e++) {
                var t = this.AnniversaryData.GetTargetSubActivityData(e);
                t && i.push(t)
            }
            this.u1p?.RefreshByData(i)
        }
    }
    byp() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(AnniversaryDefine_1
            .ANNIVERSARY_TIME_MACHINE_ACTIVITY_ID);
        this.GetItem(26)
            ?.SetUIActive(e?.RedPointShowState)
    }
}
exports.AnniversaryActivitySubView = AnniversaryActivitySubView;
//# sourceMappingURL=AnniversaryActivitySubView.js.map
