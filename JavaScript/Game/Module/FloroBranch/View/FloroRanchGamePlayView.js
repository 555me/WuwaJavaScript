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
        super(...arguments), this.uqu = 0, this.Vhu = [], this.cWu = void 0, this.CNe = void 0, this.IOu = void 0, this.MOu = void 0, this.tqu = void 0, this.iqu = void 0, this.c3u = void 0, this.d3u = void 0, this.m3u = void 0, this.f3u = void 0, this.tM1 = void 0, this.Zge = 0, this.Yuu = new Map, this.zuu = new Map, this.Juu = new Map, this.xpu = void 0, this.cqu = void 0, this.P9u = void 0, this.TOu = e => {
            var i = this.Yuu.get(e).GetEntity(),
                t = this.zuu.get(e).GetEntity(),
                i = !i && !t;
            this.Yuu.get(e).SetInteractive(!i)
        }, this.zpe = e => {
            var i = e.EntityType,
                e = e.CheckGetComponent(0).Point;
            1 === i ? (e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetTerrainEntityByPoint(e), this.Ied(void 0, e)) : 2 === i && this.Ted(void 0), this.RefreshCurrencyInfo()
        }, this.Ied = (e, i) => {
            this.IOu.ChangeTipInfo(1, e, i), this.jt_()
        }, this.bOu = e => {
            var i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetTerrainEntityByPoint(e),
                e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCardEntityByPoint(e);
            this.IOu.ChangeTipInfo(1, e, i), this.jt_()
        }, this.Ted = e => {
            this.IOu.ChangeTipInfo(2, e, void 0), this.jt_()
        }, this.ROu = e => {
            e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetToyEntityByPoint(e);
            this.IOu.ChangeTipInfo(2, e, void 0), this.jt_()
        }, this.$3u = e => {
            e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCardEntityByPoint(e);
            e ? this.IOu.ChangeTipInfo(1, e, void 0) : this.IOu.ChangeTipInfo(0, void 0, void 0), this.wOu()
        }, this.dbu = () => {
            this.IOu.Clear(), this.jt_(), this.TLt()
        }, this.W3u = e => {
            "Close" === e && this.c3u?.SetUiActive(!1)
        }, this.Q3u = e => {
            "Close" === e && this.d3u?.SetUiActive(!1)
        }, this.bRu = () => {
            this.RefreshCurrencyInfo(), "Hit" === this.tM1?.GetCurrentSequence() ? this.tM1?.ReplaySequenceByKey("Hit") : this.tM1?.PlayLevelSequenceByName("Hit")
        }, this.AQu = () => {
            this.RefreshCurrencyInfo()
        }, this.kdu = e => {
            this.ROu(e)
        }, this.qdu = e => {
            this.bOu(e)
        }, this._Cu = e => {
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.CanFsmInsertSkillTask() ? (this.dbu(), UiManager_1.UiManager.OpenView("FloroRanchSkillTipView", e)) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("FloroRanchSkillCantUse")
        }, this.Vdu = () => {
            var e;
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.CanFsmInsertSkillTask() ? (this.dbu(), this.SetMaskPanelActive(!0), this.SetNewDayButtonActive(!1), e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId, FloroRanchController_1.FloroRanchController.SendFloroRanchPlayNextDayRequest(this.CNe.Id, e, e => {
                e && (this.RefreshCurrencyInfo(), this.uXa())
            })) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_NextDayLock")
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
            this.dbu(), ModelManager_1.ModelManager.FloroRanchGamePlayModel.PauseGame(), ModelManager_1.ModelManager.FloroRanchGamePlayModel.OpenAndRecordView("FloroRanchPauseView")
        }, this.xvu = () => {
            this.dbu(), this.uqu = (this.uqu + 1) % this.Vhu.length;
            var e = this.Vhu[this.uqu],
                i = (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSpeed, e), ModelManager_1.ModelManager.FloroRanchGamePlayModel.SetTimeDilation(e), e >= FloroRanchDefine_1.FLORO_RANCH_MAX_SPEED);
            i ? this.GetText(2).SetText("MAX") : this.GetText(2).SetText("×" + e.toFixed(1)), this.GetSprite(4).SetUIActive(0 !== this.uqu)
        }, this.mji = () => {
            this.dbu(), ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(FloroRanchDefine_1.FLORO_RANCH_GAME_PLAY_HELP_ID)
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
            [59, UE.UIButtonComponent]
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
        this.CNe = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(), this.IOu = new FloroRanchTipData_1.FloroRanchTipData, this.dqu(), await this.qcu();
        var i = [];
        i.push(this.Uvu()), i.push(this.pSu()), i.push(this.mqu()), i.push(this.oqu()), i.push(this.nqu());
        for (let e = 0; e < FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT; e++) i.push(this.tcu(e)), i.push(this.CreateSpineItem(e));
        for (let e = 0; e < ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount; e++) i.push(this.rcu(e));
        this.MOu = new FloroRanchCurrencyItem_1.FloroRanchCurrencyItem;
        var e = this.GetItem(1);
        i.push(this.MOu.CreateThenShowByActorAsync(e.GetOwner())), await Promise.all(i), this.m3u = new LevelSequencePlayer_1.LevelSequencePlayer(this.c3u.GetRootItem()), this.m3u.BindSequenceCloseEvent(this.W3u), this.f3u = new LevelSequencePlayer_1.LevelSequencePlayer(this.d3u.GetRootItem()), this.f3u.BindSequenceCloseEvent(this.Q3u), this.tM1 = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(15))
    }
    OnBeforeShow() {
        this.SetNewDayButtonActive(!1), this.SetMaskPanelActive(!1), this.SetShowButtonActive(!1), this.RefreshCurrencyInfo(), this.uXa(), this.GetSpine(18).SetAnimation(0, "idle", !0), this.GetItem(45).SetUIActive(!1), this.GetItem(47).SetUIActive(!1);
        for (const e of ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetShowTerrainEntityList()) e.GetUiItemComponent().PlayShowAnim();
        for (const i of ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetShowToyEntityList()) i.GetUiItemComponent().PlayShowAnim();
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.RoleEntity.GetUiItemComponent().PlayShowAnim()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFloroRanchStageInfoRefresh, this.N7c), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFloroRanchCardEntityCountChange, this.rqu)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFloroRanchStageInfoRefresh, this.N7c), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFloroRanchCardEntityCountChange, this.rqu)
    }
    async BindTerrainItem(e) {
        var i = e.CheckGetComponent(0).Point;
        let t = this.Yuu.get(i);
        return t || (await this.tcu(i), t = this.Yuu.get(i)), t.BindData(e), t
    }
    async tcu(e) {
        var i = new FloroRanchUiTerrainItem_1.FloroRanchUiTerrainItem;
        e < 0 || e > FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 78, "TerrainItem index is out of range: " + e) : (await i.CreateThenShowByActorAsync(this.GetItem(TERRAIN_ITEM_START_INDEX + e).GetOwner()), i.BindClickPosCallback(() => {
            this.qdu(e)
        }), i.BindEntityChangedCallback(this.TOu), i.SetInteractive(!1), this.Yuu.set(e, i))
    }
    async BindToyItem(e) {
        var i = e.CheckGetComponent(0).Point;
        let t = this.Juu.get(i);
        return t || (await this.rcu(i), t = this.Juu.get(i)), t.BindData(e), t
    }
    async rcu(e) {
        var i, t, s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount;
        e < 0 || s <= e ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 78, "ToyItem index is out of range: " + e) : ((s = new FloroRanchUiToyItem_1.FloroRanchUiToyItem).BindClickCallback(() => {
            this.kdu(e)
        }), t = this.GetItem(22), i = this.GetItem(21), t = LguiUtil_1.LguiUtil.CopyItem(t, i), await s.CreateThenShowByActorAsync(t.GetOwner()), this.Juu.set(e, s))
    }
    async BindSpineItem(e) {
        var i = e.CheckGetComponent(0).Point;
        let t = this.zuu.get(i);
        return t || (await this.CreateSpineItem(i), t = this.zuu.get(i)), t.BindData(e), t.ResetLayer(), t
    }
    async CreateSpineItem(e) {
        var i = this.GetItem(45),
            t = this.GetItem(44),
            s = new FloroRanchUiCardItem_1.FloroRanchUiCardItem,
            i = LguiUtil_1.LguiUtil.CopyItem(i, t),
            t = (await s.CreateByActorAsync(i.GetOwner()), s.BindEntityChangedCallback(this.TOu), s.BindMoveCurve(this.cWu), this.Yuu.get(e).GetRootActor().GetTransform());
        s.FollowPosition(t), this.zuu.set(e, s)
    }
    async BindRoleSkillItem(e) {
        return this.cqu || await this.mqu(), this.cqu.BindData(e), this.cqu
    }
    async mqu() {
        this.cqu || (this.cqu = new FloroRanchUiRoleSkillItem_1.FloroRanchUiRoleSkillItem, this.cqu.BindClickSkillCallback(this._Cu), await this.cqu.CreateThenShowByActorAsync(this.GetItem(19).GetOwner()))
    }
    async Uvu() {
        var e = this.GetItem(7);
        this.d3u = new FloroRanchTerrainTipItem_1.FloroRanchTerrainTipItem, await this.d3u.CreateByResourceIdAsync("PnlMapInfo", e, !1), this.c3u = new FloroRanchCommonTipItem_1.FloroRanchCommonTipItem, await this.c3u.CreateByResourceIdAsync("PnlCardItemInfo", e, !1), this.GetButton(56).RootUIComp.SetUIActive(!1)
    }
    async pSu() {
        this.xpu = new FloroRanchPopupRewardPanel_1.FloroRanchPopupRewardPanel, await this.xpu.CreateThenShowByActorAsync(this.GetItem(46).GetOwner()), this.xpu.BindCoinChangeCallBack(this.bRu), this.xpu.BindDiamondChangeCallBack(this.AQu)
    }
    dqu() {
        var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId,
            e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().GetFloroRanchSubDungeonData(e).IsEndlessMode,
            e = (this.Vhu = e ? FloroRanchDefine_1.floroRanchEndlessSpeedList : FloroRanchDefine_1.floroRanchSpeedList, LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSpeed, FloroRanchDefine_1.FLORO_RANCH_DEFAULT_SPEED));
        e && (this.uqu = this.Vhu.indexOf(e), -1 === this.uqu) && (this.uqu = this.Vhu.length - 1), e = this.Vhu[this.uqu], LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSpeed, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("FloroRanch", 78, `speed: ${e}, CurSpeedIndex: ` + this.uqu), ModelManager_1.ModelManager.FloroRanchGamePlayModel.SetTimeDilation(e), e === FloroRanchDefine_1.FLORO_RANCH_MAX_SPEED ? this.GetText(2).SetText("MAX") : this.GetText(2).SetText("×" + e.toFixed(1)), this.GetSprite(4).SetUIActive(0 !== this.uqu)
    }
    async oqu() {
        this.tqu = new FloroRanchDayProgressItem_1.FloroRanchDayProgressItem;
        var e = this.GetItem(16);
        await this.tqu.CreateByResourceIdAsync("PnlDayStateB", e, !1)
    }
    async nqu() {
        this.iqu = new FloroRanchDayProgressItem_1.FloroRanchDayProgressItem;
        var e = this.GetItem(16);
        await this.iqu.CreateByResourceIdAsync("PnlDayState", e, !1)
    }
    async qcu() {
        const i = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync("/Game/Aki/UI/UIResources/UiActivity/Curve/Pasture/Curve_ItemMove.Curve_ItemMove", UE.CurveFloat, e => {
            this.cWu = e, i.SetResult(void 0)
        }, 100, this.MemoryTag), await i.Promise
    }
    RefreshCurrencyInfo() {
        var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.CoinData,
            i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.DiamondData,
            t = e.GetAmount(),
            s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.StageTarget,
            t = (this.GetText(12).SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(t) + "/" + ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(s)), this.GetTexture(14).SetFillAmount(t / s), this.MOu.SetCurrencyData(i), ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetLastDayIncome());
        this.GetText(52).SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(t)), this.SetTextureByPath(e.ConfigData.GetSmallIcon(), this.GetTexture(51)), this.SetTextureByPath(e.ConfigData.GetSmallIcon(), this.GetTexture(13))
    }
    uXa() {
        var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId,
            e = this.CNe.GetFloroRanchSubDungeonData(e),
            i = this.CNe.GetFloroRanchDungeonData(e.InstanceId),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), i.GetDungeonName()), ModelManager_1.ModelManager.FloroRanchGamePlayModel.CurStage),
            t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsEndlessMode,
            i = (t ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Farm_Stage1", i) : (e = e.GetMaxStage(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Farm_Stage2", i, e)), this.iqu.SetUiActive(t), this.tqu.SetUiActive(!t), ModelManager_1.ModelManager.FloroRanchGamePlayModel.RemindDay),
            e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.StageDayCount;
        (t ? this.iqu : this.tqu).RefreshDay(i, e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), "Farm_DaySum", ModelManager_1.ModelManager.FloroRanchGamePlayModel.TotalDayCount), this.gXc()
    }
    SetNewDayButtonActive(e) {
        this.GetButton(17)?.RootUIComp.SetUIActive(e)
    }
    SetShowButtonActive(e) {
        this.GetButton(6)?.RootUIComp.SetUIActive(e)
    }
    SetMaskPanelActive(e) {
        this.GetItem(50)?.SetUIActive(e)
    }
    SetToyPanelActive(e) {
        this.GetItem(21)?.SetUIActive(e)
    }
    async PlayNewDayAnim() {
        var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.TotalDayCount;
        1 !== e && await this.UiViewSequence.PlaySequenceAsync("NewDay", new CustomPromise_1.CustomPromise), 1 === e && this.PlayFloroAudio(1), this.RefreshCurrencyInfo(), this.uXa()
    }
    jt_() {
        var e = this.IOu.LastMainEntityData,
            i = this.IOu.LastSubEntityData,
            t = this.IOu.MainEntityData,
            s = this.IOu.SubEntityData,
            a = this.IOu.LastTipType,
            r = this.IOu.TipType,
            a = 0 === a || 0 === r;
        t ? this.C3u(a) : e && this.p3u(a), s ? this.y3u(a) : i && this.S3u(a), this.wOu()
    }
    S3u(e = !0) {
        this.f3u.PlayLevelSequenceByName("Close"), e || (this.f3u.EndSequenceLastFrame("Close"), this.d3u?.SetUiActive(!1))
    }
    p3u(e = !0) {
        this.m3u.PlayLevelSequenceByName("Close"), e || (this.m3u.EndSequenceLastFrame("Close"), this.c3u?.SetUiActive(!1))
    }
    y3u(e = !0) {
        var i = this.IOu.SubEntityData,
            i = (this.d3u.RefreshInfoTipByEntity(i), this.IOu.MainEntityData);
        this.iVu(!!i ? FloroRanchDefine_1.FLORO_RANCH_TERRAIN_TIP_HEIGHT_SHORT : FloroRanchDefine_1.FLORO_RANCH_TERRAIN_TIP_HEIGHT_HIGHER), this.f3u.PlayLevelSequenceByName("Start"), e || this.f3u.EndSequenceLastFrame("Start"), this.MLt()
    }
    C3u(e = !0) {
        var i = this.IOu.MainEntityData;
        this.c3u?.RefreshInfoTipByParam({
            TipType: 0,
            EntityData: i,
            RemoveCallback: this.zpe,
            CurrencyData: void 0
        }), this.m3u.PlayLevelSequenceByName("Start"), e || this.m3u.EndSequenceLastFrame("Start"), this.MLt()
    }
    iVu(e) {
        var i = this.d3u?.GetRootItem();
        i && i.SetHeight(e)
    }
    wOu() {
        this.K3u(this.IOu.LastTipType, this.IOu.LastMainEntityData, this.IOu.LastSubEntityData, !1), this.K3u(this.IOu.TipType, this.IOu.MainEntityData, this.IOu.SubEntityData, !0)
    }
    K3u(e, i, t, s) {
        if (1 === e) {
            let e = -1;
            i ? e = i.GetPoint() : t && (e = t.GetPoint());
            t = this.Yuu.get(e);
            t && t.SetSelectState(s)
        }
        2 === e && (t = i?.GetPoint() ?? -1, e = this.Juu.get(t)) && e.SetSelectState(s)
    }
    MLt() {
        this.GetButton(49).RootUIComp.SetUIActive(!0)
    }
    TLt() {
        this.GetButton(49).RootUIComp.SetUIActive(!1)
    }
    async ShowPopupReward(e, i, t) {
        var s = this.GetTexture(13),
            a = s.GetUIWorldPosition();
        a.X += s.GetWidth() / 2, this.xpu.BindCoinTargetPos(a), await this.xpu.ShowPopupReward(e, i, t)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.SetTimeDilation(1), ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsExit || ModelManager_1.ModelManager.FloroRanchGamePlayModel.ExitGame(!1)
    }
    PlayFloroAudio(e) {
        0 !== this.Zge && AudioSystem_1.AudioSystem.ExecuteAction(this.Zge, 0);
        var i = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRandomAudioDataByType(e),
            t = i.GetAudioText(),
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(48), t), this.GetItem(47).SetUIActive(!0), i.GetAudioEvent());
        this.Zge = AudioSystem_1.AudioSystem.PostEvent(t, void 0, {
            CallbackMask: 1,
            CallbackHandler: (e, i) => {
                0 === e && this.GetItem(47)?.SetUIActive(!1)
            }
        }), 0 === e && (i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.RoleEntity) && i.GetUiItemComponent().PlaySkillAnim()
    }
    gXc() {
        var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.OwnCardEntityCount;
        let i = "#ffffff";
        e >= this.CNe.CardLimitCount ? i = "#ff5d5d" : e >= FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT && (i = "#fec455"), this.GetText(53).SetText(`<color=${i}>${e}</color>/` + FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (0 !== e.length) {
            var i, t, e = e[0];
            if ("FirstTerrainWithCard" === e)
                for (let e = 0; e < FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT; e++)
                    if (ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCardEntityByPoint(e)) return (i = this.Yuu.get(e)?.GetRootItem()) ? [i, i] : void 0;
            if ("Tips" === e) return (t = this.c3u?.GetRootItem()) ? [t, t] : void 0;
            if ("RemoveBtn" === e) return (t = this.c3u?.GetGuideUiItem("0")) ? [t, t] : void 0;
            if ("FirstTerrainWithRedCard" === e)
                for (let e = 0; e < FloroRanchDefine_1.FLORO_RANCH_TERRAIN_ITEM_COUNT; e++) {
                    var s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCardEntityByPoint(e);
                    if (s) {
                        var s = s.CheckGetComponent(1);
                        if (s && 2 === s.CardData?.GetCardSpecialEffect()) return (s = this.Yuu.get(e)?.GetRootItem()) ? [s, s] : void 0
                    }
                }
        }
    }
}
exports.FloroRanchGamePlayView = FloroRanchGamePlayView;
//# sourceMappingURL=FloroRanchGamePlayView.js.map