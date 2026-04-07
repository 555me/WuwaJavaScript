"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryActivitySubView = void 0;
const UE = require("ue"),
    LanguageSystem_1 = require("../../../../../Core/Common/LanguageSystem"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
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
    MAX_SUB_ACTIVITY_ENTER_COUNT = 4;
class AnniversaryActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.AnniversaryData = void 0, this.WFC = [], this.KFC = new Map, this.AzC = new UE.FName("percent"), this.wep = new UE.Rotator(0, 180, 0), this.Pep = new UE.Rotator(0, 0, 0), this.Aep = !1, this.hKC = void 0, this.Uep = void 0, this.Dep = void 0, this.UzC = e => {
            if ("Start" === e) {
                var r, e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetAnniversaryEntranceAll();
                if (e)
                    for (const i of e) this.DzC(i.Id) && (r = this.KFC.get(i.Id)) && r.PlayUnlockSequence()
            }
        }, this.rOe = () => {
            var e = new AnniversaryPersonalRewardItem_1.AnniversaryPersonalRewardItem;
            return e.SetClickCallback(this.K$1), e
        }, this.VOe = () => new AnniversaryEnterRewardProgressItem_1.AnniversaryEnterRewardProgressItem, this.K$1 = e => {
            this.AnniversaryData && (this.AnniversaryData.TargetPersonalCanReceive(e) ? ActivityControllerHolder_1.ActivityControllerHolder.AnniversaryActivityController.RequestThemePersonalScore(this.AnniversaryData) : (e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveById(e)) && this.T9C(e.MotorPreviewId, e.DropId))
        }, this.zFC = () => {
            var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(AnniversaryDefine_1.ANNIVERSARY_TIME_MACHINE_ACTIVITY_ID);
            e && e.IsUnLock && ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(AnniversaryDefine_1.ANNIVERSARY_TIME_MACHINE_ACTIVITY_ID)
        }, this.xep = () => {
            this.Aep = !this.Aep, this.Bep(this.Aep)
        }, this.JFC = () => {
            this.ZFC(), this.eNC(), this.aNC()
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
            [25, UE.UIItem]
        ], this.BtnBindInfo = [
            [13, this.zFC],
            [22, this.xep]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAnniversaryActivityRewardUpdate, this.JFC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.JFC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAnniversaryActivityRewardUpdate, this.JFC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.JFC)
    }
    OnSetData() {
        this.AnniversaryData = this.ActivityBaseData;
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_AnniversaryActivityFirstClick),
            r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig?.GetAnniversaryEntranceAll();
        if (r)
            for (const t of r) {
                var i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(t.ActivityId);
                i && i.IsUnLock() && !e.Has(t.Id) && e?.Add(t.Id)
            }
    }
    OnStart() {
        this.kep()
    }
    OnBeforeShow() {
        ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask(8), this.LevelSequencePlayer?.BindSequenceCloseEvent(this.UzC), this.Bep(this.Aep), this.qep()
    }
    async OnBeforeStartAsync() {
        this.hKC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(15), this.rOe), this.Uep = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(24), this.VOe);
        var r = [],
            i = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward() ?? [];
        for (let e = 0; e < i.length; e++) e < MAX_WORLD_REWARD_COUNT && r.push(this.tNC(i[e].Id, 6 + e));
        for (let e = 0; e < MAX_SUB_ACTIVITY_ENTER_COUNT; e++) r.push(this.iNC(e + 1, 9 + e));
        r.push(this.Gep()), await Promise.all(r)
    }
    async iNC(e, r) {
        var r = this.GetItem(r)?.GetOwner(),
            i = this.R9C(e);
        await i.CreateThenShowByActorAsync(r), i.SetClickCallback(() => {
            this.rNC(e)
        }), this.KFC.set(e, i)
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
    async tNC(e, r) {
        var r = this.GetItem(r)?.GetOwner(),
            i = new AnniversaryWorldRewardItem_1.AnniversaryWorldRewardItem;
        await i.CreateThenShowByActorAsync(r), i.SetClickCallback(() => {
            this.oNC(e)
        }), this.WFC.push(i)
    }
    async Gep() {
        var e = this.GetItem(21)?.GetOwner(),
            r = new AnniversaryPersonalRewardItem_1.AnniversaryPersonalRewardItem;
        await r.CreateThenShowByActorAsync(e), this.Dep = r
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
            case CommonDefine_1.CHT:
                e = "T_AnniversaryCelebrationLogo_TC";
                break;
            case CommonDefine_1.ENGLISH_ISO639_1:
                e = "T_AnniversaryCelebrationLogo_EN";
                break;
            case CommonDefine_1.KOREAN_ISO639_1:
                e = "T_AnniversaryCelebrationLogo_KR"
        }
        var r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.TrySetTextureByPath(r, this.GetTexture(0))
    }
    OnTimer(e) {
        this.nNC()
    }
    YFC(e) {
        e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(e);
        if (e && 0 !== e.size)
            for (var [r] of e) {
                if (35 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(r)?.ItemType) {
                    ControllerHolder_1.ControllerHolder.RoleController.OpenOrnamentPreviewView(r);
                    break
                }
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(r);
                break
            }
    }
    nNC() {
        var e, r;
        this.ActivityBaseData && (e = this.ActivityBaseData.EndOpenTime, (r = TimeUtil_1.TimeUtil.GetServerTime()) < e) && (e = e - r, r = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat(e), this.GetText(1)?.SetText(r.CountDownText))
    }
    sNC() {
        if (this.AnniversaryData) {
            var e = this.GetText(2);
            if (e) {
                var r = this.AnniversaryData.GetWorldCurProgressId(),
                    r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveById(r)?.Percent ?? 0,
                    i = (r / 100).toFixed(1),
                    n = (e.SetText(i + "%"), ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward());
                if (n && 0 !== n.length) {
                    var s = r;
                    let t = 0;
                    for (let i = 0; i < MAX_WORLD_REWARD_COUNT; i++) {
                        let e = 1e4,
                            r = 0;
                        s >= (e = i < n.length ? n[i].Percent : e) ? r = 1 : e > t && (r = (s - t) / (e - t));
                        var a = Math.max(0, Math.min(r, 1));
                        this.GetTexture(3 + i)?.SetFillAmount(a), this.GetTexture(18 + i)?.SetCustomMaterialScalarParameter(this.AzC, a), t = e
                    }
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
            var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward() ?? [],
                i = this.AnniversaryData.GetWorldCurProgressId(),
                t = this.AnniversaryData.GetWorldRewardIds();
            for (let e = 0; e < this.WFC.length; e++) {
                var n = this.WFC[e],
                    s = r[e],
                    a = i >= s.Id,
                    o = t.includes(s.Id),
                    s = {
                        CfgId: s.Id,
                        State: a ? o ? 2 : 1 : 0
                    };
                n.Refresh(s, !1, e)
            }
        }
    }
    eNC() {
        if (this.AnniversaryData) {
            var t = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveAll();
            if (t && 0 !== t.length) {
                var n = this.AnniversaryData.GetPersonalRewardIds(),
                    s = this.AnniversaryData.GetPersonalCurProgress();
                let i = 0;
                var a = [];
                for (let r = 0; r < t.length; r++) {
                    var o = t[r],
                        _ = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveById(o.Id);
                    if (_) {
                        let e = 0;
                        n.includes(o.Id) ? e = 2 : s >= _.Progress && (e = 1);
                        var v = s >= _.Progress ? 1 : (s - i) / (_.Progress - i),
                            o = {
                                CfgId: o.Id,
                                State: e,
                                CurProgress: v
                            };
                        if (r === t.length - 1) {
                            this.Dep?.Refresh(o, !1, r);
                            break
                        }
                        a.push(o), i = _.Progress
                    }
                }
                this.hKC?.RefreshByData(a)
            }
        }
    }
    hNC() {
        if (this.AnniversaryData)
            for (var [e, r] of this.KFC) {
                e = this.AnniversaryData.GetTargetSubActivityData(e);
                e && r.Refresh(e)
            }
    }
    Bep(e) {
        this.GetItem(23)?.SetUIActive(e);
        var r = e ? this.wep : this.Pep;
        this.GetButton(22)?.RootUIComp?.SetUIRelativeRotation(r), e && this.qep()
    }
    oNC(e) {
        (this.AnniversaryData?.GetWorldCanReceiveRewardIds())?.includes(e) ? ActivityControllerHolder_1.ActivityControllerHolder.AnniversaryActivityController?.RequestThemeWorldScore(this.AnniversaryData) : (e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveById(e)) && this.T9C(e.MotorPreviewId, e.DropId)
    }
    T9C(e, r) {
        0 < e ? ControllerHolder_1.ControllerHolder.MotorcycleDiyController?.OpenMotorGeneralPreviewView(e) : 0 < r && this.YFC(r)
    }
    rNC(e) {
        this.AnniversaryData && (e = this.AnniversaryData.GetTargetSubActivityData(e)) && (0 === e.GetCurrentState() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("Activity_Anniversary2_Lock") : e.FirstClickOpenView())
    }
    DzC(e) {
        var r, e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetAnniversaryEntranceById(e);
        return !!e && !(!(r = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e.ActivityId)) || !r.IsUnLock() || ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_AnniversaryActivityFirstClick)?.Has(e.ActivityId))
    }
    qep() {
        if (this.AnniversaryData) {
            var r = [];
            for (let e = 1; e <= MAX_SUB_ACTIVITY_ENTER_COUNT; e++) {
                var i = this.AnniversaryData.GetTargetSubActivityData(e);
                i && r.push(i)
            }
            this.Uep?.RefreshByData(r)
        }
    }
}
exports.AnniversaryActivitySubView = AnniversaryActivitySubView;
//# sourceMappingURL=AnniversaryActivitySubView.js.map