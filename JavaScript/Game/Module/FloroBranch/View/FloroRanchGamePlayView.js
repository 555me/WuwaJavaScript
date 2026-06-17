"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchGamePlayView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    Macro_1 = require("../../../../Core/Preprocessor/Macro"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    FloroRanchTipData_1 = require("../Data/FloroRanchTipData"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchDefine_1 = require("../FloroRanchDefine"),
    FloroRanchCommonTipItem_1 = require("./Item/FloroRanchCommonTipItem"),
    FloroRanchCurrencyItem_1 = require("./Item/FloroRanchCurrencyItem"),
    FloroRanchDayProgressItem_1 = require("./Item/FloroRanchDayProgressItem"),
    FloroRanchDebugInfoPanel_1 = require("./Item/FloroRanchDebugInfoPanel"),
    FloroRanchPopupRewardPanel_1 = require("./Item/FloroRanchPopupRewardPanel"),
    FloroRanchTerrainTipItem_1 = require("./Item/FloroRanchTerrainTipItem"),
    FloroRanchUiCardItem_1 = require("./Item/FloroRanchUiCardItem"),
    FloroRanchUiRoleSkillItem_1 = require("./Item/FloroRanchUiRoleSkillItem"),
    FloroRanchUiTerrainItem_1 = require("./Item/FloroRanchUiTerrainItem"),
    FloroRanchUiToyItem_1 = require("./Item/FloroRanchUiToyItem"),
    TERRAIN_ITEM_START_INDEX = 24;
class FloroRanchGamePlayView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.uqu = 0, this.Vhu = [], this.cWu = void 0, this.CNe = void 0, this.IOu =
            void 0, this.MOu = void 0, this.tqu = void 0, this.iqu = void 0, this.c3u = void 0, this.d3u =
            void 0, this.m3u = void 0, this.f3u = void 0, this.tM1 = void 0, this.Zge = 0, this.cV0 = void 0,
            this.Yuu = new Map, this.zuu = new Map, this.Juu = new Map, this.xpu = void 0, this.cqu = void 0,
            this.P9u = void 0, this.TOu = i => {
                var e = this.Yuu.get(i)
                    .GetEntity(),
                    t = this.zuu.get(i)
                    .GetEntity(),
                    e = !e && !t;
                this.Yuu.get(i)
                    .SetInteractive(!e)
            }, this.zpe = i => {
                var e = i.EntityType,
                    i = i.CheckGetComponent(0)
                    .Point;
                1 === e ? (i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetTerrainEntityByPoint(i),
                    this.Ied(void 0, i)) : 2 === e && this.Ted(void 0), this.RefreshCurrencyInfo()
            }, this.Ied = (i, e) => {
                this.IOu.ChangeTipInfo(1, i, e), this.jt_()
            }, this.bOu = i => {
                var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetTerrainEntityByPoint(i),
                    i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCardEntityByPoint(i);
                this.IOu.ChangeTipInfo(1, i, e), this.jt_()
            }, this.Ted = i => {
                this.IOu.ChangeTipInfo(2, i, void 0), this.jt_()
            }, this.ROu = i => {
                i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetToyEntityByPoint(i);
                this.IOu.ChangeTipInfo(2, i, void 0), this.jt_()
            }, this.$3u = i => {
                i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCardEntityByPoint(i);
                i ? this.IOu.ChangeTipInfo(1, i, void 0) : this.IOu.ChangeTipInfo(0, void 0, void 0), this.wOu()
            }, this.dbu = () => {
                this.IOu.Clear(), this.jt_(), this.TLt()
            }, this.W3u = i => {
                "Close" === i && this.c3u?.SetUiActive(!1)
            }, this.Q3u = i => {
                "Close" === i && this.d3u?.SetUiActive(!1)
            }, this.bRu = () => {
                this.RefreshCurrencyInfo(), "Hit" === this.tM1?.GetCurrentSequence() ? this.tM1
                    ?.ReplaySequenceByKey("Hit") : this.tM1?.PlayLevelSequenceByName("Hit")
            }, this.AQu = () => {
                this.RefreshCurrencyInfo()
            }, this.kdu = i => {
                this.ROu(i)
            }, this.qdu = i => {
                this.bOu(i)
            }, this._Cu = i => {
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.CanFsmInsertSkillTask() ? (this.dbu(),
                        UiManager_1.UiManager.OpenView("FloroRanchSkillTipView", i)) : ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByTextId("FloroRanchSkillCantUse")
            }, this.Vdu = () => {
                var i;
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.CanFsmInsertSkillTask() ? (this.dbu(), this
                    .SetMaskPanelActive(!0), this.SetNewDayButtonActive(!1), i = ModelManager_1.ModelManager
                    .FloroRanchGamePlayModel.SubInstanceId, FloroRanchController_1.FloroRanchController
                    .SendFloroRanchPlayNextDayRequest(this.CNe.Id, i, i => {
                        i && (this.RefreshCurrencyInfo(), this.uXa())
                    })) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                    "Farm_NextDayLock")
            }, this.xOu = () => {
                this.dbu(), UiManager_1.UiManager.OpenView("FloroRanchIncomeDetailView", this.$3u)
            }, this.UOu = () => {
                UiManager_1.UiManager.OpenView("FloroRanchGamePlayExplainView")
            }, this.M3u = () => {
                this.dbu(), ModelManager_1.ModelManager.FloroRanchGamePlayModel.ShowRecordView()
            }, this.x9u = () => {
                this.P9u.IsShowOrShowing ? this.P9u.Hide() : this.P9u.Show()
            }, this.Vzc = () => {
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_AnimalAllFull")
            }, this.jdu = () => {
                this.dbu(), ModelManager_1.ModelManager.FloroRanchGamePlayModel.PauseGame(), ModelManager_1
                    .ModelManager.FloroRanchGamePlayModel.OpenAndRecordView("FloroRanchPauseView")
            }, this.xvu = () => {
                this.dbu(), this.uqu = (this.uqu + 1) % this.Vhu.length;
                var i = this.Vhu[this.uqu],
                    e = (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                            .FloroRanchSpeed, i), ModelManager_1.ModelManager.FloroRanchGamePlayModel
                        .SetTimeDilation(i), i >= FloroRanchDefine_1.FLORO_RANCH_MAX_SPEED);
                e ? this.GetText(2)
                    .SetText("MAX") : this.GetText(2)
                    .SetText("×" + i.toFixed(1)), this.GetSprite(4)
                    .SetUIActive(0 !== this.uqu)
            }, this.mji = () => {
                this.dbu(), 1 === this.CNe?.ActivityDataType ? ControllerHolder_1.ControllerHolder
                    .HelpController.OpenHelpById(FloroRanchDefine_1.FLORO_RANCH_WEEKLY_GAME_PLAY_HELP_ID) :
                    ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(FloroRanchDefine_1
                        .FLORO_RANCH_GAME_PLAY_HELP_ID)
            }, this.N7c = () => {
                this.RefreshCurrencyInfo(), this.uXa()
            }, this.rqu = () => {
                this.gXc()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UISprite],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UITexture],
            [14, UE.UITexture],
            [15, UE.UIItem],
            [52, UE.UIText],
            [51, UE.UITexture],
            [54, UE.UIButtonComponent],
            [16, UE.UIItem],
            [17, UE.UIButtonComponent],
            [18, UE.SpineSkeletonAnimationComponent],
            [19, UE.UIItem],
            [20, UE.UIButtonComponent],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UIItem],
            [32, UE.UIItem],
            [33, UE.UIItem],
            [34, UE.UIItem],
            [35, UE.UIItem],
            [36, UE.UIItem],
            [37, UE.UIItem],
            [38, UE.UIItem],
            [39, UE.UIItem],
            [40, UE.UIItem],
            [41, UE.UIItem],
            [42, UE.UIItem],
            [43, UE.UIItem],
            [44, UE.UIItem],
            [45, UE.UIItem],
            [46, UE.UIItem],
            [47, UE.UIItem],
            [48, UE.UIText],
            [49, UE.UIButtonComponent],
            [50, UE.UIItem],
            [53, UE.UIText],
            [55, UE.UIButtonComponent],
            [56, UE.UIButtonComponent],
            [57, UE.UIItem],
            [58, UE.UITexture],
            [59, UE.UIButtonComponent],
            [60, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jdu],
            [3, this.xvu],
            [5, this.mji],
            [20, this._Cu],
            [17, this.Vdu],
            [54, this.xOu],
            [49, this.dbu],
            [55, this.UOu],
            [6, this.M3u],
            [56, this.x9u],
            [59, this.Vzc]
        ]
    }
    async OnBeforeStartAsync() {
        this.CNe = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData(), this.IOu =
            new FloroRanchTipData_1.FloroRanchTipData, this.dqu(), await this.qcu();
        var e = [];
        e.push(this.Uvu()), e.push(this.pSu()), e.push(this.mqu()), e.push(this.oqu()), e.push(this.nqu());
        for (let i = 0; i < FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT; i++) e.push(this.tcu(i)), e.push(
            this.CreateSpineItem(i));
        for (let i = 0; i < ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount; i++) e.push(this
            .rcu(i));
        this.MOu = new FloroRanchCurrencyItem_1.FloroRanchCurrencyItem;
        var i = this.GetItem(1),
            i = (e.push(this.MOu.CreateThenShowByActorAsync(i.GetOwner())), await Promise.all(e), this.m3u =
                new LevelSequencePlayer_1.LevelSequencePlayer(this.c3u.GetRootItem()), this.m3u
                .BindSequenceCloseEvent(this.W3u), this.f3u = new LevelSequencePlayer_1.LevelSequencePlayer(this
                    .d3u.GetRootItem()), this.f3u.BindSequenceCloseEvent(this.Q3u), this.tM1 =
                new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(15)), ModelManager_1.ModelManager
                .PlayerInfoModel.GetPlayerGender()),
            t = this.CNe.GetFloroRanchParamConfig(),
            s = t.Spine,
            t = t.SpineSkeletonData,
            i = 0 <= i && i < s.length && i < t.length ? i : 0,
            s = s[i],
            t = t[i],
            i = (await this.SetSpineAssetByPath(s, t, this.GetSpine(18)), 1 === this.CNe.ActivityDataType),
            s = FloroRanchDefine_1.FLORO_RANCH_GAME_PLAY_SPINE_SCALE * (i ? FloroRanchDefine_1
                .FLORO_RANCH_WEEKLY_SPINE_SCALE_FACTOR : 1),
            t = (this.GetSpine(18)
                .GetOwner()
                .GetComponentByClass(UE.UIItem.StaticClass())
                .SetRelativeScale3D(new UE.Vector(s, s, s)), this.CNe.ActivityDataType);
        this.GetItem(60)
            .SetUIActive(0 === t)
    }
    OnBeforeShow() {
        this.SetNewDayButtonActive(!1), this.SetMaskPanelActive(!1), this.SetShowButtonActive(!1), this
            .RefreshCurrencyInfo(), this.uXa(), this.GetSpine(18)
            .SetAnimation(0, "idle", !0), this.GetItem(45)
            .SetUIActive(!1), this.GetItem(47)
            .SetUIActive(!1);
        for (const i of ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetShowTerrainEntityList()) i
            .GetUiItemComponent()
            .PlayShowAnim();
        for (const e of ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetShowToyEntityList()) e
            .GetUiItemComponent()
            .PlayShowAnim();
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.RoleEntity.GetUiItemComponent()
            .PlayShowAnim()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFloroRanchStageInfoRefresh, this.N7c),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFloroRanchCardEntityCountChange, this.rqu)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFloroRanchStageInfoRefresh, this.N7c),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFloroRanchCardEntityCountChange, this
                .rqu)
    }
    async BindTerrainItem(i) {
        var e = i.CheckGetComponent(0)
            .Point;
        let t = this.Yuu.get(e);
        return t || (await this.tcu(e), t = this.Yuu.get(e)), t.BindData(i), t
    }
    async tcu(i) {
        var e = new FloroRanchUiTerrainItem_1.FloroRanchUiTerrainItem;
        i < 0 || i > FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT ? Log_1.Log.CheckError() && Log_1.Log
            .Error("FloroRanch", 78, "TerrainItem index is out of range: " + i) : (await e
                .CreateThenShowByActorAsync(this.GetItem(TERRAIN_ITEM_START_INDEX + i)
                    .GetOwner()), e.BindClickPosCallback(() => {
                    this.qdu(i)
                }), e.BindEntityChangedCallback(this.TOu), e.SetInteractive(!1), this.Yuu.set(i, e))
    }
    async BindToyItem(i) {
        var e = i.CheckGetComponent(0)
            .Point;
        let t = this.Juu.get(e);
        return t || (await this.rcu(e), t = this.Juu.get(e)), t.BindData(i), t
    }
    async rcu(i) {
        var e, t, s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount;
        i < 0 || s <= i ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 78,
            "ToyItem index is out of range: " + i) : ((s = new FloroRanchUiToyItem_1.FloroRanchUiToyItem)
            .BindClickCallback(() => {
                this.kdu(i)
            }), t = this.GetItem(22), e = this.GetItem(21), t = LguiUtil_1.LguiUtil.CopyItem(t, e), await s
            .CreateThenShowByActorAsync(t.GetOwner()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp",
                107, "charsiew : [CreateToyItem] : ---------------", ["point", i]), this.Juu.set(i, s))
    }
    async BindSpineItem(i) {
        var e = i.CheckGetComponent(0)
            .Point;
        let t = this.zuu.get(e);
        return t || (await this.CreateSpineItem(e), t = this.zuu.get(e)), t.BindData(i), t.ResetLayer(), t
    }
    async CreateSpineItem(i) {
        var e = this.GetItem(45),
            t = this.GetItem(44),
            s = new FloroRanchUiCardItem_1.FloroRanchUiCardItem,
            e = LguiUtil_1.LguiUtil.CopyItem(e, t),
            t = (await s.CreateByActorAsync(e.GetOwner()), s.BindEntityChangedCallback(this.TOu), s
                .BindMoveCurve(this.cWu), this.Yuu.get(i)
                .GetRootActor()
                .GetTransform());
        s.FollowPosition(t), this.zuu.set(i, s)
    }
    async BindRoleSkillItem(i) {
        return this.cqu || await this.mqu(), this.cqu.BindData(i), this.cqu
    }
    async mqu() {
        this.cqu || (this.cqu = new FloroRanchUiRoleSkillItem_1.FloroRanchUiRoleSkillItem, this.cqu
            .BindClickSkillCallback(this._Cu), await this.cqu.CreateThenShowByActorAsync(this.GetItem(19)
                .GetOwner()))
    }
    async Uvu() {
        var i = this.GetItem(7);
        this.d3u = new FloroRanchTerrainTipItem_1.FloroRanchTerrainTipItem, await this.d3u
            .CreateByResourceIdAsync("PnlMapInfo", i, !1), this.c3u = new FloroRanchCommonTipItem_1
            .FloroRanchCommonTipItem, await this.c3u.CreateByResourceIdAsync("PnlCardItemInfo", i, !1), this
            .GetButton(56)
            .RootUIComp.SetUIActive(!1)
    }
    async pSu() {
        this.xpu = new FloroRanchPopupRewardPanel_1.FloroRanchPopupRewardPanel, await this.xpu
            .CreateThenShowByActorAsync(this.GetItem(46)
                .GetOwner()), this.xpu.BindCoinChangeCallBack(this.bRu), this.xpu.BindDiamondChangeCallBack(this
                .AQu)
    }
    dqu() {
        var i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId,
            i = this.CNe.GetFloroRanchSubDungeonData(i)
            .IsEndlessMode,
            i = (this.Vhu = i ? FloroRanchDefine_1.floroRanchEndlessSpeedList : FloroRanchDefine_1
                .floroRanchSpeedList, LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.FloroRanchSpeed, FloroRanchDefine_1.FLORO_RANCH_DEFAULT_SPEED));
        i && (this.uqu = this.Vhu.indexOf(i), -1 === this.uqu) && (this.uqu = this.Vhu.length - 1), i = this
            .Vhu[this.uqu], LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .FloroRanchSpeed, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("FloroRanch", 78,
                `speed: ${i}, CurSpeedIndex: ` + this.uqu), ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .SetTimeDilation(i), i === FloroRanchDefine_1.FLORO_RANCH_MAX_SPEED ? this.GetText(2)
            .SetText("MAX") : this.GetText(2)
            .SetText("×" + i.toFixed(1)), this.GetSprite(4)
            .SetUIActive(0 !== this.uqu)
    }
    async oqu() {
        this.tqu = new FloroRanchDayProgressItem_1.FloroRanchDayProgressItem;
        var i = this.GetItem(16);
        await this.tqu.CreateByResourceIdAsync("PnlDayStateB", i, !1)
    }
    async nqu() {
        this.iqu = new FloroRanchDayProgressItem_1.FloroRanchDayProgressItem;
        var i = this.GetItem(16);
        await this.iqu.CreateByResourceIdAsync("PnlDayState", i, !1)
    }
    async qcu() {
        const e = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(
            "/Game/Aki/UI/UIResources/UiActivity/Curve/Pasture/Curve_ItemMove.Curve_ItemMove", UE
            .CurveFloat, i => {
                this.cWu = i, e.SetResult(void 0)
            }, 100, this.MemoryTag), await e.Promise
    }
    RefreshCurrencyInfo() {
        var i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.CoinData,
            e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.DiamondData,
            t = i.GetAmount(),
            s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.StageTarget,
            t = (this.GetText(12)
                .SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(t) + "/" + ModelManager_1
                    .ModelManager.FloroRanchModel.GetCoinText(s)), this.GetTexture(14)
                .SetFillAmount(t / s), this.MOu.SetCurrencyData(e), ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.GetLastDayIncome());
        this.GetText(52)
            .SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(t)), this.SetTextureByPath(i
                .ConfigData.GetSmallIcon(), this.GetTexture(51)), this.SetTextureByPath(i.ConfigData
                .GetSmallIcon(), this.GetTexture(13))
    }
    uXa() {
        var i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId,
            i = this.CNe.GetFloroRanchSubDungeonData(i),
            e = this.CNe.GetFloroRanchDungeonData(i.InstanceId),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), e.GetDungeonName()), ModelManager_1
                .ModelManager.FloroRanchGamePlayModel.CurStage),
            t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsEndlessMode,
            e = (t ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Farm_Stage1", e) : (i = i
                    .GetMaxStage(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Farm_Stage2", e, i)),
                this.iqu.SetUiActive(t), this.tqu.SetUiActive(!t), ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.RemindDay),
            i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.StageDayCount;
        (t ? this.iqu : this.tqu)
        .RefreshDay(e, i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), "Farm_DaySum", ModelManager_1
            .ModelManager.FloroRanchGamePlayModel.TotalDayCount), this.gXc()
    }
    SetNewDayButtonActive(i) {
        this.GetButton(17)
            ?.RootUIComp.SetUIActive(i)
    }
    SetShowButtonActive(i) {
        this.GetButton(6)
            ?.RootUIComp.SetUIActive(i)
    }
    SetMaskPanelActive(i) {
        this.GetItem(50)
            ?.SetUIActive(i)
    }
    SetToyPanelActive(i) {
        this.GetItem(21)
            ?.SetUIActive(i)
    }
    async PlayNewDayAnim() {
        var i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.TotalDayCount;
        1 !== i && await this.UiViewSequence.PlaySequenceAsync("NewDay", new CustomPromise_1.CustomPromise),
            1 === i && this.PlayFloroAudio(1), this.RefreshCurrencyInfo(), this.uXa()
    }
    jt_() {
        var i = this.IOu.LastMainEntityData,
            e = this.IOu.LastSubEntityData,
            t = this.IOu.MainEntityData,
            s = this.IOu.SubEntityData,
            r = this.IOu.LastTipType,
            a = this.IOu.TipType,
            r = 0 === r || 0 === a;
        t ? this.C3u(r) : i && this.p3u(r), s ? this.y3u(r) : e && this.S3u(r), this.wOu()
    }
    S3u(i = !0) {
        this.f3u.PlayLevelSequenceByName("Close"), i || (this.f3u.EndSequenceLastFrame("Close"), this.d3u
            ?.SetUiActive(!1))
    }
    p3u(i = !0) {
        this.m3u.PlayLevelSequenceByName("Close"), i || (this.m3u.EndSequenceLastFrame("Close"), this.c3u
            ?.SetUiActive(!1))
    }
    y3u(i = !0) {
        var e = this.IOu.SubEntityData,
            e = (this.d3u.RefreshInfoTipByEntity(e), this.IOu.MainEntityData);
        this.iVu(!!e ? FloroRanchDefine_1.FLORO_RANCH_TERRAIN_TIP_HEIGHT_SHORT : FloroRanchDefine_1
                .FLORO_RANCH_TERRAIN_TIP_HEIGHT_HIGHER), this.f3u.PlayLevelSequenceByName("Start"), i || this
            .f3u.EndSequenceLastFrame("Start"), this.MLt()
    }
    C3u(i = !0) {
        var e = this.IOu.MainEntityData;
        this.c3u?.RefreshInfoTipByParam({
                TipType: 0,
                EntityData: e,
                RemoveCallback: this.zpe,
                CurrencyData: void 0
            }), this.m3u.PlayLevelSequenceByName("Start"), i || this.m3u.EndSequenceLastFrame("Start"), this
            .MLt()
    }
    iVu(i) {
        var e = this.d3u?.GetRootItem();
        e && e.SetHeight(i)
    }
    wOu() {
        this.K3u(this.IOu.LastTipType, this.IOu.LastMainEntityData, this.IOu.LastSubEntityData, !1), this.K3u(
            this.IOu.TipType, this.IOu.MainEntityData, this.IOu.SubEntityData, !0)
    }
    K3u(i, e, t, s) {
        if (1 === i) {
            let i = -1;
            e ? i = e.GetPoint() : t && (i = t.GetPoint());
            t = this.Yuu.get(i);
            t && t.SetSelectState(s)
        }
        2 === i && (t = e?.GetPoint() ?? -1, i = this.Juu.get(t)) && i.SetSelectState(s)
    }
    MLt() {
        this.GetButton(49)
            .RootUIComp.SetUIActive(!0)
    }
    TLt() {
        this.GetButton(49)
            .RootUIComp.SetUIActive(!1)
    }
    async ShowPopupReward(i, e, t) {
        var s = this.GetTexture(13),
            r = s.GetUIWorldPosition();
        r.X += s.GetWidth() / 2, this.xpu.BindCoinTargetPos(r), await this.xpu.ShowPopupReward(i, e, t)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.SetTimeDilation(1), ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.IsExit || ModelManager_1.ModelManager.FloroRanchGamePlayModel.ExitGame(!1)
    }
    PlayFloroAudio(i) {
        0 !== this.Zge && AudioSystem_1.AudioSystem.ExecuteAction(this.Zge, 0), void 0 !== this.cV0 &&
            TimerSystem_1.GameplayTimerSystem.Has(this.cV0) && (TimerSystem_1.GameplayTimerSystem.Remove(this
                .cV0), this.cV0 = void 0);
        var e, t = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRandomAudioDataByType(i, this.CNe
                .GetVoiceCharacterType()),
            s = t.GetAudioText(),
            t = t.GetAudioEvent();
        "" !== s && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(48), s), this.GetItem(47)
                .SetUIActive(!0), "" !== t ? this.Zge = AudioSystem_1.AudioSystem.PostEvent(t, void 0, {
                    CallbackMask: 1,
                    CallbackHandler: (i, e) => {
                        0 === i && this.GetItem(47)
                            ?.SetUIActive(!1)
                    }
                }) : this.cV0 = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                    this.GetItem(47)
                        ?.SetUIActive(!1), this.cV0 = void 0
                }, FloroRanchDefine_1.FLORO_RANCH_CHAT_PANEL_HIDE_DELAY), 0 === i) && (e = ModelManager_1
                .ModelManager.FloroRanchGamePlayModel.RoleEntity) && e.GetUiItemComponent()
            .PlaySkillAnim()
    }
    gXc() {
        var i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.OwnCardEntityCount;
        let e = "#ffffff";
        i >= this.CNe.CardLimitCount ? e = "#ff5d5d" : i >= FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT &&
            (e = "#fec455"), this.GetText(53)
            .SetText(`<color=${e}>${i}</color>/` + FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT)
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        if (0 !== i.length) {
            var e, t, s = i[0];
            if ("FirstTerrainWithCard" === s)
                for (let i = 0; i < FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT; i++)
                    if (ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCardEntityByPoint(i)) return (e =
                        this.Yuu.get(i)
                        ?.GetRootItem()) ? [e, e] : void 0;
            if ("Tips" === s) return (t = this.c3u?.GetRootItem()) ? [t, t] : void 0;
            if ("RemoveBtn" === s) return (t = this.c3u?.GetGuideUiItem("0")) ? [t, t] : void 0;
            if ("FirstTerrainWithRedCard" === s)
                for (let i = 0; i < FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT; i++) {
                    var r = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCardEntityByPoint(i);
                    if (r) {
                        var r = r.CheckGetComponent(1);
                        if (r && 2 === r.CardData?.GetCardSpecialEffect()) return (r = this.Yuu.get(i)
                            ?.GetRootItem()) ? [r, r] : void 0
                    }
                }
            return "ToyItem" === s && (t = Number(i[1]), s = this.Juu.get(t)) ? [s.GetRootItem(), s
            .GetRootItem()] : void 0
        }
    }
}
exports.FloroRanchGamePlayView = FloroRanchGamePlayView;
//# sourceMappingURL=FloroRanchGamePlayView.js.map
