"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewSoundAreaView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    DetectionTabTypeById_1 = require("../../../../Core/Define/ConfigQuery/DetectionTabTypeById"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityDoubleRewardController_1 = require(
        "../../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    CommonDropDown_1 = require("../../Common/DropDown/CommonDropDown"),
    OneTextDropDownItem_1 = require("../../Common/DropDown/Item/OneText/OneTextDropDownItem"),
    OneTextTitleItem_1 = require("../../Common/DropDown/Item/OneText/OneTextTitleItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    RoleDevelopOverviewPanel_1 = require("../../RoleUi/RoleDevelop/View/RoleDevelopOverviewPanel"),
    RoleDevelopTabItem_1 = require("../../RoleUi/RoleDevelop/View/RoleDevelopTabItem"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../Util/ScrollView/MultiTemplateScrollView"),
    AdventureDefine_1 = require("../AdventureDefine"),
    AdventureGuideController_1 = require("../AdventureGuideController"),
    NewSoundDetectItem_1 = require("./NewSoundDetectItem"),
    NewSoundDetectTabItem_1 = require("./NewSoundDetectTabItem"),
    NewSoundSuitDropDownItem_1 = require("./NewSoundSuitDropDownItem"),
    NewSoundSuitDropDownTitle_1 = require("./NewSoundSuitDropDownTitle"),
    NewSoundTypeItem_1 = require("./NewSoundTypeItem"),
    ROLE_DEVELOP_TYPE = -1,
    PRE_OPEN_TAB_AREA = -1,
    PRE_OPEN_TAB_SORT = 9999;
class NewSoundAreaView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.$8i = void 0, this.r8e = void 0, this.zE0 = void 0, this.Scg = [], this
            .s8e = [], this.a8e = 4, this.H6e = void 0, this.ODu = void 0, this.qDu = void 0, this.JE0 = void 0,
            this.GDu = 0, this.ZE0 = 0, this.eI0 = new Array, this.l8e = void 0, this._8e = void 0, this.u8e =
            0, this.t5e = 0, this.i7i = new Array, this.Anl = !1, this.Ke0 = !1, this.wG0 = !1, this.Qe0 =
            void 0, this.Xe0 = void 0, this.A$f = void 0, this.Ye0 = void 0, this.si_ = t => {
                if (this.s8e)
                    for (let e = 0; e < this.s8e.length; e++) this.s8e[e] === t && this.r8e
                        ?.GetProxyByGridIndex(e)
                        ?.RefreshRedDotState()
            }, this.S9d = () => {
                this.Ke0 && this.r8e?.RefreshProxyDirectly(0), this.a8e === ROLE_DEVELOP_TYPE ? this.Ye0
                    ?.RefreshView() : this.p8e()
            }, this.FDu = e => new OneTextTitleItem_1.OneTextTitleItem(e), this.NDu = e =>
            new OneTextDropDownItem_1.OneTextDropDownItem(e), this.VDu = e => new NewSoundSuitDropDownTitle_1
            .NewSoundSuitDropDownTitle(e), this.jDu = e => {
                return new NewSoundSuitDropDownItem_1.NewSoundSuitDropDownItem(e)
            }, this.tI0 = e => {
                e = new NewSoundSuitDropDownTitle_1.NewSoundSuitDropDownTitle(e);
                return e.SetWeaponMode(!0), e
            }, this.iI0 = e => {
                e = new NewSoundSuitDropDownItem_1.NewSoundSuitDropDownItem(e);
                return e.SetWeaponMode(!0), e
            }, this.Wid = e => {
                ModelManager_1.ModelManager.AdventureGuideModel.CurrentShowLevel = e, EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.NewSoundAreaRefreshReward, e), this._8e
                ?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this._8e
                    ?.PlayLevelSequenceByName("Switch")
            }, this.Qid = e => {
                ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex = e, this.HDu(), this._8e
                    ?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this._8e
                    ?.PlayLevelSequenceByName("Switch")
            }, this.Kid = (e, t) => {
                this.Wid(t)
            }, this.Xid = (e, t) => {
                this.Qid(t)
            }, this.$Du = e => {
                var t = e === ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel ?
                    "Text_WorldCurrentLevelTag_Text" : "Text_WorldLevelTag_Text";
                return new LguiUtil_1.TableTextArgNew(t, e)
            }, this.WDu = e => {
                return Number(e)
            }, this.rI0 = e => {
                this.ZE0 = e, this.oI0(), this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey(
                    "Switch") : this._8e?.PlayLevelSequenceByName("Switch")
            }, this.nI0 = (e, t) => {
                this.rI0(t)
            }, this.sI0 = e => Number(e), this.gjg = (e, t) => {
                var i = [];
                for (const o of this.Scg) {
                    var r = o.Data;
                    r.Area !== e ? !r.IsVisible && "" === r.TabTextId || i.push(o) : !(r.IsVisible = t) &&
                        "" === r.TabTextId || i.push(o)
                }
                var s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(i);
                this.zE0?.RefreshByData(s)
            }, this.f8e = () => {
                UiManager_1.UiManager.OpenView("LordGymChallengeRecordView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIMultiTemplateScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIText],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIText],
            [22, UE.UITexture],
            [23, UE.UIText],
            [24, UE.UIMultiTemplateScrollViewComponent],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIText],
            [29, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UIItem],
            [32, UE.UIItem]
        ], this.BtnBindInfo = [
            [13, this.f8e]
        ]
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RedDotAdventureSecondaryUpdate, this.si_),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevTargetRoleIdChange, this.S9d)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RedDotAdventureSecondaryUpdate, this.si_),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange, this.S9d)
    }
    OnBeforeDestroy() {
        this.l8e?.Clear(), this.l8e = void 0, this._8e?.Clear(), this._8e = void 0, this.qDu?.Destroy(), this
            .JE0?.Destroy(), this.ODu?.Destroy()
    }
    async OnBeforeStartAsync() {
        var e = [],
            t = (this.ODu = new CommonDropDown_1.CommonDropDown(this.GetItem(15), this.NDu, this.FDu), e.push(
                    this.ODu.Init()), this.qDu = new CommonDropDown_1.CommonDropDown(this.GetItem(27), this.jDu,
                    this.VDu), e.push(this.qDu.Init()), this.JE0 = new CommonDropDown_1.CommonDropDown(this
                    .GetItem(32), this.iI0, this.tI0), e.push(this.JE0.Init()), this.A$f = new RegressPanel, e
                .push(this.A$f.CreateByActorAsync(this.GetItem(29)
                    .GetOwner())), this.Ye0 = new RoleDevelopOverviewPanel_1.RoleDevelopOverviewPanel, e.push(
                    this.Ye0.CreateByActorAsync(this.GetItem(31)
                        .GetOwner())), AdventureGuideController_1.AdventureGuideController.GetPlayerType());
        (t.includes(2) || t.includes(1)) && e.push(ActivityControllerHolder_1.ActivityControllerHolder
            .ActivityRegressController.NewTrialRoleGetNightmarePhantomInstInfoRequest()), await Promise.all(
            e)
    }
    OnStart() {
        this.Qe0 = (e, t) => {
                if (6 === this.a8e || 62 === this.a8e) {
                    var i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                            .RoleTutorialNew) ?? new Map,
                        [, r] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(
                            this.a8e);
                    for (const n of r) i.set(n.Conf.Id, !0);
                    LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                        .RoleTutorialNew, i)
                }
                var s, o;
                this.a8e = e, this.wG0 = !0, e === ROLE_DEVELOP_TYPE ? (this.A$f?.SetUiActive(!1), this.GDu = 0,
                    this.QDu(), this.H6e?.SetToggleState(0, !1), this.H6e = t, this.RefreshDungeonType(),
                    this.GetItem(26)
                    ?.SetUIActive(!1), this.GetItem(31)
                    ?.SetUIActive(!0), this.Ye0?.RefreshView(), this.GetItem(16)
                    ?.SetUIActive(!1), this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey(
                        "Switch") : this._8e?.PlayLevelSequenceByName("Switch")) : (this.GetItem(31)
                    ?.SetUIActive(!1), r = AdventureGuideController_1.AdventureGuideController
                    .GetPlayerType(), this.A$f?.SetUiActive((r.includes(2) || r.includes(1)) && 22 === this
                        .a8e), r = ConfigManager_1.ConfigManager.AdventureModuleConfig
                    .GetSecondaryGuideDataConf(e), this.GDu = r?.DropDownTypeId ?? 0, this.QDu(), this.H6e
                    ?.SetToggleState(0, !1), this.H6e = t, EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.AdventureHelpBtn, r.HelpGroupId), this.t5e = r.HelpGroupId, this
                    .RefreshDungeonType(), 2 !== this.GDu && 3 !== this.GDu && this.p8e(), 1 === this.GDu ?
                    this.Wid(ModelManager_1.ModelManager.AdventureGuideModel.CurrentShowLevel) : 2 === this
                    .GDu ? (ModelManager_1.ModelManager.AdventureGuideModel.HandleShowNightMareParam && (
                        ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex = 0, this
                        .qDu?.SetSelectedIndex(0)), this.Qid(ModelManager_1.ModelManager
                        .AdventureGuideModel.CurrentSelectSuitIndex)) : 3 === this.GDu && this.rI0(this
                    .ZE0), this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this
                    ._8e?.PlayLevelSequenceByName("Switch"), (e = ActivityDoubleRewardController_1
                        .ActivityDoubleRewardController.GetAdventureUpActivity(this.a8e)) ? (this.GetItem(
                            16)
                        .SetUIActive(!0), t = e.GetNumTxtAndParam(), LguiUtil_1.LguiUtil.SetLocalTextNew(
                            this.GetText(23), 0 < t[1] ? "Reward_doubling_tips" :
                            "Reward_doubling_end_tips", t[1], t[2]), this.GetText(17)
                        .SetUIActive(!1)) : ([r, e, t, s, o] = ModelManager_1.ModelManager
                        .ActivityRegressModel.GetDetectionDoubleDropTuple(this.a8e), r && (LguiUtil_1
                            .LguiUtil.SetLocalTextNew(this.GetText(17), s, e, t), LguiUtil_1.LguiUtil
                            .SetLocalTextNew(this.GetText(23), o), this.GetText(17)
                            .SetUIActive(!0)), this.GetItem(16)
                        .SetUIActive(r)))
            }, this.Xe0 = e => this.a8e !== e, this.r8e = new MultiTemplateScrollView_1.MultiTemplateScrollView(
                this.GetMultiTemplateScrollViewComponent(1)), this.zE0 = new MultiTemplateScrollView_1
            .MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(24)), ConfigManager_1
            .ConfigManager.PhantomBattleConfig.GetFetterGroupArray()
            .forEach(e => {
                this.i7i.push(e.Id)
            }), this.i7i.sort((e, t) => e - t), this.i7i.unshift(0), this.qDu.SetOnSelectCall(this.Xid), this
            .qDu.SetShowType(0), this.qDu.InitScroll(this.i7i, this.WDu, this.i7i.indexOf(ModelManager_1
                .ModelManager.AdventureGuideModel.CurrentSelectSuitIndex));
        ConfigManager_1.ConfigManager.MappingConfig.GetWeaponConfList()
            ?.forEach(e => {
                this.eI0.push(e.Value)
            }), this.eI0.sort((e, t) => e - t), this.eI0.unshift(0), this.JE0.SetOnSelectCall(this.nI0), this
            .JE0.SetShowType(0), this.JE0.InitScroll(this.eI0, this.sI0, 0), this.u8e = ModelManager_1
            .ModelManager.WorldLevelModel.CurWorldLevel - 1;
        var t = [];
        for (let e = AdventureDefine_1.WORLD_LEVEL_MIN; e <= AdventureDefine_1.WORLD_LEVEL_MAX; e++) t.push(e);
        this.ODu.SetOnSelectCall(this.Kid), this.ODu.SetShowType(0), this.ODu.InitScroll(t, this.$Du, this.u8e);
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetAllCanShowDungeonTypeList();
        this.s8e = e, this.l8e = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this._8e =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Bnl()
    }
    Bnl() {
        var e = this.ExtraParams,
            e = "NewSoundAreaView" === e.OpenTabViewName ? e.OpenParam : void 0;
        void 0 !== e && 0 < e && (this.Anl = !0)
    }
    wnl() {
        var e;
        this.Anl && (this.Anl = !1, e = this.zE0?.GetProxyByGridIndex(0)) && ControllerHolder_1.ControllerHolder
            .UiNavigationNewController.SetNavigationFocusForViewByRootItem(e.GetRootItem(), "Group3", !0)
    }
    p8e() {
        var [e, t] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
        e ? this.lY1(t) : this._Y1(t), this.$8i = void 0
    }
    _Y1(e) {
        var t = e.length;
        if (this.GetItem(26)
            .SetUIActive(!0), t) {
            const h = this.$8i?.NewSoundDetectTracingIdList;
            var i, r, s = e.sort((e, t) => {
                    e = h?.includes(e.Conf.Id), t = h?.includes(t.Conf.Id);
                    return e && !t ? -1 : t && !e ? 1 : 0
                }),
                o = [],
                n = ModelManager_1.ModelManager.WeeklyRogueModel.CycleId;
            for (let e = 0; e < t; e++) 29 === s[e]?.Conf?.Secondary && 0 === n || ((i =
                    new NewSoundDetectItem_1.NewSoundDetectItemData)
                .DetectRecordData = s[e], i.TracingList = h, (r = new AdventureDefine_1
                    .NewSoundDetectTabItemData)
                .Dungeon = i, o.push(new NewSoundDetectTabItem_1.NewSoundDetectTabItemDungeonData(r)));
            const a = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(o);
            a.ScrollToGridIndex = 0, this.zE0?.RefreshByData(a), this.wnl()
        } else {
            const a = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext([]);
            void this.zE0?.RefreshByData(a)
        }
    }
    lY1(e) {
        this.GetItem(26)
            .SetUIActive(!0);
        var t = new Map;
        const i = this.$8i?.NewSoundDetectTracingIdList;
        var r = ModelManager_1.ModelManager.AdventureGuideModel.HandleShowNightMareParam,
            e = (ModelManager_1.ModelManager.AdventureGuideModel.HandleShowNightMareParam = 0, e.sort((e,
            t) => {
                e = i?.includes(e.Conf.Id), t = i?.includes(t.Conf.Id);
                return e && !t ? -1 : t && !e ? 1 : 0
            })),
            s = [],
            o = [];
        for (const d of e)(ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(d) ? s :
                o)
            .push(d);
        if (0 < s.length) {
            e = new AdventureDefine_1.NewSoundDetectTabItemData, e = (e.Area = PRE_OPEN_TAB_AREA, e.Sort =
                PRE_OPEN_TAB_SORT, e.IsVisible = !0, new NewSoundDetectTabItem_1
                .NewSoundDetectPreOpenTitleData(e));
            e.OnClickCallBack = this.gjg, t.set(PRE_OPEN_TAB_AREA, e);
            for (const v of s) {
                var n = new NewSoundDetectItem_1.NewSoundDetectItemData,
                    h = (n.DetectRecordData = v, n.TracingList = i, n.NightMareParam = r, new AdventureDefine_1
                        .NewSoundDetectTabItemData);
                h.Area = PRE_OPEN_TAB_AREA, h.Dungeon = n, h.Sort = PRE_OPEN_TAB_SORT, h.IsVisible = !0, t.set(v
                    .Conf.Id, new NewSoundDetectTabItem_1.NewSoundDetectTabItemDungeonData(h))
            }
        }
        for (const w of o) {
            var a = w.DungeonDetectionRecord ? w.DungeonDetectionRecord.Conf.DetectionTabType : w
                .SilentAreaDetectionRecord?.Conf.DetectionTabType ?? 0;
            if (a) {
                if (!t.has(a)) {
                    var _ = DetectionTabTypeById_1.configDetectionTabTypeById.GetConfig(a);
                    if (!_) continue;
                    var l = new AdventureDefine_1.NewSoundDetectTabItemData,
                        _ = (l.Area = a, l.TabTextId = _.Text, l.IconPath = _.Icon, l.Sort = _.Order, l
                            .IsVisible = !0, new NewSoundDetectTabItem_1.NewSoundDetectTabItemTitleData(l));
                    _.OnClickCallBack = this.gjg, t.set(a, _)
                }
                var l = t.get(a)
                    .Data.Sort,
                    _ = new NewSoundDetectItem_1.NewSoundDetectItemData,
                    u = (_.DetectRecordData = w, _.TracingList = i, _.NightMareParam = r, new AdventureDefine_1
                        .NewSoundDetectTabItemData),
                    a = (u.Area = a, u.Dungeon = _, u.Sort = l, u.IsVisible = !0, new NewSoundDetectTabItem_1
                        .NewSoundDetectTabItemDungeonData(u));
                t.set(w.Conf.Id, a)
            }
        }
        this.Scg = Array.from(t.values())
            .sort((e, t) => t.Data.Sort - e.Data.Sort);
        e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
        e.ScrollToGridIndex = 0, this.zE0?.RefreshByData(e)
    }
    OnBeforeShow() {
        this.$8i = this.ExtraParams;
        var e = this.$8i,
            t = "NewSoundAreaView" === e?.OpenTabViewName || "DisposableChallengeView" === e?.OpenTabViewName,
            i = this.GetViewName(),
            r = "NewSoundAreaView" === i && ModelManager_1.ModelManager.FunctionModel.IsOpen(10097);
        let s = void 0,
            o = 0;
        var t = (s = t ? e?.OpenParam : this.wG0 ? this.a8e : r ? ROLE_DEVELOP_TYPE : 4) === ROLE_DEVELOP_TYPE,
            n = (t || void 0 === s || 0 <= (e = this.s8e.indexOf(Number(s))) && (o = e), this.s8e.length),
            h = new Array;
        for (let e = 0; e < n; e++) {
            var a = ModelManager_1.ModelManager.WeeklyRogueModel.CycleId;
            29 === this.s8e[e] && 0 === a || (a = {
                FromTabViewName: i,
                TypeId: this.s8e[e]
            }, h.push(a))
        }
        this.ze0(h, o, t), this.l8e?.PlayLevelSequenceByName("Start"), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.AdventureHelpBtn, this.t5e), "NewSoundAreaView" === i && (r =
                ModelManager_1.ModelManager.RedDotModel.GetRedDot("AdventureNewSoundAreaTab")) && r
            .IsRedDotActive() && AdventureGuideController_1.AdventureGuideController
            .RecordAdventureNewSoundAreaTabClick()
    }
    ze0(e, t, i) {
        var r = [];
        let s = t;
        var t = this.GetViewName();
        this.Ke0 = "NewSoundAreaView" === t && ModelManager_1.ModelManager.FunctionModel.IsOpen(10097), this
            .Ke0 && (t = {
                TypeId: ROLE_DEVELOP_TYPE
            }, r.push(new RoleDevelopTabItem_1.RoleDevelopTabItemData(t, this.Qe0, this.Xe0)), i || s++);
        for (const n of e) r.push(new NewSoundTypeItem_1.NewSoundTypeItemGridData(n, this.Qe0, this.Xe0));
        t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(r);
        t.ScrollToGridIndex = s, this.r8e.RefreshByData(t);
        const o = s;
        Promise.resolve()
            .then(() => {
                var e = this.r8e.GetProxyByGridIndex(o);
                e?.SetSelectToggle()
            })
    }
    RefreshDungeonType() {
        switch (this.GetItem(3)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(10)
            .SetUIActive(!1), this.GetItem(12)
            .SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!1), this.GetItem(9)
            .SetUIActive(!1), this.GetItem(18)
            .SetUIActive(!1), this.GetItem(20)
            .SetUIActive(!1), this.a8e) {
            case 18:
                this.v8e();
                break;
            case 5:
                this.M8e(), this.E8e();
                break;
            case 28:
                this.M8e(), this.bV_();
                break;
            case 7:
                this.M8e();
                break;
            case 61:
                this.S8e();
                break;
            case 62:
                this.y8e();
                break;
            case 6:
                this.I8e();
                break;
            case 29:
                this.M8e(), this.J4_()
        }
    }
    J4_() {
        this.GetItem(9)
            .SetUIActive(!0), this.GetItem(20)
            .SetUIActive(!0);
        var e = (ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityData)
            ?.GetCycleConfig();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(21), e.CycleName)
    }
    v8e() {
        this.GetItem(3)
            .SetUIActive(!0);
        var e = ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId(),
            t = ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(e.TokenItem) ?? 0;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "Roguelike_ActivityMain_Score", t, e
            .WeekTokenMaxCount)
    }
    E8e() {
        this.GetItem(9)
            .SetUIActive(!0), this.GetItem(10)
            .SetUIActive(!0);
        var e = ModelManager_1.ModelManager.TowerModel.GetMaxDifficulty(),
            e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetNewTowerDifficultTitle(e);
        this.GetText(11)
            ?.SetText(e), this.SetTowerBg("T_DevelopmentFrame7")
    }
    bV_() {
        this.GetItem(9)
            .SetUIActive(!0), this.GetItem(10)
            .SetUIActive(!0);
        var e = ModelManager_1.ModelManager.ShipTowerModel.GetCurrentStageSeasonName2();
        this.GetText(11)
            ?.SetText(e), this.SetTowerBg("T_DevelopmentTitle6")
    }
    SetTowerBg(e) {
        var t = this.GetTexture(22),
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetTextureShowUntilLoaded(e, t)
    }
    S8e() {
        this.GetItem(9)
            .SetUIActive(!0), this.GetItem(12)
            .SetUIActive(!0)
    }
    y8e() {
        this.GetItem(9)
            .SetUIActive(!0), this.GetItem(18)
            .SetUIActive(!0)
    }
    I8e() {
        this.GetItem(9)
            .SetUIActive(!0), this.GetItem(14)
            .SetUIActive(!0)
    }
    M8e() {
        var t = this.GetItem(6),
            i = (t?.SetUIActive(!0), this.GetText(8)),
            r = this.GetText(7);
        if (7 === this.a8e) {
            r.SetUIActive(!1);
            var s = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e)[1];
            let e = 0;
            if (1 === s[0].Type) {
                var o = s[0].Conf.MarkId;
                if (!o) return void t.SetUIActive(!1);
                e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(o)
                    ?.Reward
            } else {
                if (!s[0].Conf.DungeonId) return void t.SetUIActive(!1);
                e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s[0].Conf.SubDungeonId)
                    ?.RewardId
            }
            i.SetUIActive(!0);
            var o = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardConfig(e)
                ?.SharedId;
            o ? (s = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeShareConfig(o), o =
                ModelManager_1.ModelManager.ExchangeRewardModel.GetExchangeRewardShareCount(o), o = (s = s
                    .MaxCount) - o, LguiUtil_1.LguiUtil.SetLocalText(i, AdventureGuideController_1
                    .RECEIVED_COUNT, o + "/" + s)) : t.SetUIActive(!1)
        } else 5 === this.a8e ? (i?.SetUIActive(!1), r.SetUIActive(!0), o = ModelManager_1.ModelManager
            .TowerModel.GetSeasonCountDownData()
            .CountDownText, r.SetText(o)) : 28 === this.a8e ? (i?.SetUIActive(!1), r.SetUIActive(!0), s =
            ModelManager_1.ModelManager.ShipTowerModel.GetSeasonCountDownData()
            .CountDownText, r.SetText(s)) : 29 === this.a8e && (i?.SetUIActive(!1), r.SetUIActive(!0), t =
            ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.GetCycleCountDownData()
            .CountDownText, r.SetText(t))
    }
    OnBeforeHide() {
        UiManager_1.UiManager.IsViewShow("PowerView") && UiManager_1.UiManager.CloseView("PowerView"), this
            .SetExtraParams(void 0)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (1 !== e.length || isNaN(Number(e[0]))) Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 53,
            "聚焦引导extraParam项配置有误", ["configParams", e]);
        else {
            e = Number(e[0]);
            if (0 === e) return (t = this.zE0?.GetProxyByGridIndex(0)) && (t = t.GetRootItem()) ? [t, t] :
                void 0;
            var t = this.s8e.indexOf(e);
            if (0 <= t) {
                e = this.r8e?.GetProxyByGridIndex(t);
                if (e) {
                    e = e.GetButtonItem();
                    if (e) return this.r8e?.ScrollView.ScrollToGridIndex(t), [e, e]
                }
            }
        }
    }
    QDu() {
        var e, t;
        0 === this.GDu ? this.GetItem(19)
            .SetUIActive(!1) : (this.GetItem(19)
                .SetUIActive(!0), this.GetItem(15)
                ?.SetUIActive(1 === this.GDu), e = 2 === this.GDu, t = 3 === this.GDu, this.qDu?.GetRootItem()
                .SetUIActive(e), this.JE0?.GetRootItem()
                .SetUIActive(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(28), ConfigManager_1
                    .ConfigManager.AdventureModuleConfig.GetDropDownConfig(this.GDu)
                    ?.Text ?? ""))
    }
    HDu() {
        var [e, t] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
        let i = [];
        if (ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex)
            for (const r of t) r.Conf.PhantomFetterGroup.includes(ModelManager_1.ModelManager
                .AdventureGuideModel.CurrentSelectSuitIndex) && i.push(r);
        else i = t;
        e ? this.lY1(i) : this._Y1(i), this.$8i = void 0
    }
    oI0() {
        var [e, t] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
        let i = [];
        if (this.ZE0)
            for (const r of t) r.Conf.WeaponFetterGroup.includes(this.ZE0) && i.push(r);
        else i = t;
        e ? this.lY1(i) : this._Y1(i), this.$8i = void 0
    }
}
exports.NewSoundAreaView = NewSoundAreaView;
class RegressPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Ftl = "", this.tFe = void 0, this.GOe = void 0, this.CNe = void 0, this.kOe =
            () => {
                var e;
                this.CNe && this.CNe.CheckIfInShowTime() && (e = ModelManager_1.ModelManager.ActivityModel
                    .GetRemainTimeText(this.CNe.EndShowTime, this.Ftl), this.GetText(0)
                    .SetText(e))
            }, this.nFe = () => {
                return new RoleItem
            }, this.Wpa = () => {
                var e = {
                    SubView: 3,
                    OpenType: ModelManager_1.ModelManager.ActivityRegressModel.CheckIfInShowTime ? 0 : 1
                };
                UiManager_1.UiManager.OpenView("ActivityRegressMainView", e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.Wpa]
        ]
    }
    OnStart() {
        this.Ftl = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RegressPanelRemainTime"), this.tFe =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.nFe);
        var e = ModelManager_1.ModelManager.ActivityRegressModel.GetGachaPoolUpRole(),
            e = (this.tFe.RefreshByData(e), ModelManager_1.ModelManager.ActivityRegressModel.CheckIfInShowTime);
        this.CNe = e ? this.CNe = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData :
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController.ActivityData,
            this.GOe = TimerSystem_1.GameplayTimerSystem.Forever(this.kOe, TimeUtil_1.TimeUtil
                .InverseMillisecond), this.kOe()
    }
    jm() {
        TimerSystem_1.GameplayTimerSystem.Has(this.GOe) && (TimerSystem_1.GameplayTimerSystem.Remove(this.GOe),
            this.GOe = void 0)
    }
    OnBeforeDestroy() {
        this.jm()
    }
}
class RoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    Refresh(e, t, i) {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        e && this.SetTextureShowUntilLoaded(e.RoleHeadIcon, this.GetTexture(0))
    }
}
//# sourceMappingURL=NewSoundAreaView.js.map
