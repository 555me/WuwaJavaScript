"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NewSoundAreaView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
DetectionTabTypeById_1 = require("../../../../Core/Define/ConfigQuery/DetectionTabTypeById");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase");
UiManager_1 = require("../../../Ui/UiManager");
ActivityDoubleRewardController_1 = require("../../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
CommonDropDown_1 = require("../../Common/DropDown/CommonDropDown");
OneTextDropDownItem_1 = require("../../Common/DropDown/Item/OneText/OneTextDropDownItem");
OneTextTitleItem_1 = require("../../Common/DropDown/Item/OneText/OneTextTitleItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
RoleDevelopOverviewPanel_1 = require("../../RoleUi/RoleDevelop/View/RoleDevelopOverviewPanel");
RoleDevelopTabItem_1 = require("../../RoleUi/RoleDevelop/View/RoleDevelopTabItem");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
MultiTemplateScrollView_1 = require("../../Util/ScrollView/MultiTemplateScrollView");
AdventureDefine_1 = require("../AdventureDefine");
AdventureGuideController_1 = require("../AdventureGuideController");
NewSoundDetectItem_1 = require("./NewSoundDetectItem");
NewSoundDetectTabItem_1 = require("./NewSoundDetectTabItem");
NewSoundSuitDropDownItem_1 = require("./NewSoundSuitDropDownItem");
NewSoundSuitDropDownTitle_1 = require("./NewSoundSuitDropDownTitle");
NewSoundTypeItem_1 = require("./NewSoundTypeItem");
ROLE_DEVELOP_TYPE = -1;
class NewSoundAreaView extends UiTabViewBase_1.UiTabViewBase
{

    constructor()
    {

        super(...arguments);
        this.$8i = void 0;
        this.r8e = void 0;
        this.n8e = void 0;
        this.hY1 = void 0;
        this.Scg = [];
        this.s8e = [];
        this.a8e = 4;
        this.H6e = void 0;
        this.ODu = void 0;
        this.qDu = void 0;
        this.GDu = 0;
        this.l8e = void 0;
        this._8e = void 0;
        this.u8e = 0;
        this.t5e = 0;
        this.i7i = new Array;
        this.Anl = !1;
        this.H7p = !1;
        this.Is0 = !1;
        this.j7p = void 0;
        this.$7p = void 0;
        this.A$f = void 0;
        this.W7p = void 0;
        this.si_ = i =>
        {

            if (this.s8e)
                for (let e = 0; e < this.s8e.length; e++) this.s8e[e] === i && this.r8e?.GetProxyByGridIndex(e)?.RefreshRedDotState()
        };
        this.S9d = () =>
        {

            this.H7p && this.r8e?.RefreshProxyDirectly(0);
            this.W7p?.RefreshView(!0);
            this.a8e !== ROLE_DEVELOP_TYPE && this.p8e()
        };
        this.FDu = e => new OneTextTitleItem_1.OneTextTitleItem(e);
        this.NDu = e => new OneTextDropDownItem_1.OneTextDropDownItem(e);
        this.VDu = e => new NewSoundSuitDropDownTitle_1.NewSoundSuitDropDownTitle(e);
        this.jDu = e =>
        {

            return new NewSoundSuitDropDownItem_1.NewSoundSuitDropDownItem(e)
        };
        this.Pnl = () =>
        {

            this.wnl();
            this.n8e?.SetAnimFinishDelegate(void 0)
        };
        this.Wid = e =>
        {

            ModelManager_1.ModelManager.AdventureGuideModel.CurrentShowLevel = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.NewSoundAreaRefreshReward, e);
            this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this._8e?.PlayLevelSequenceByName("Switch")
        };
        this.Qid = e =>
        {

            ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex = e;
            this.HDu();
            this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this._8e?.PlayLevelSequenceByName("Switch")
        };
        this.Kid = (e, i) =>
        {

            this.Wid(i)
        };
        this.Xid = (e, i) =>
        {

            this.Qid(i)
        };
        this.$Du = e =>
        {

            var i = e === ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel ? "Text_WorldCurrentLevelTag_Text" : "Text_WorldLevelTag_Text";
            return new LguiUtil_1.TableTextArgNew(i, e)
        };
        this.WDu = e =>
        {

            return Number(e)
        };
        this.gjg = (e, i) =>
        {

            var t = [];
            for (const o of this.Scg)
            {

                var r = o.Data;
                r.Area !== e ? !r.IsVisible && "" === r.TabTextId || t.push(o) : !(r.IsVisible = i) && "" === r.TabTextId || t.push(o)
            }
            var s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(t);
            this.hY1?.RefreshByData(s)
        };
        this.f8e = () =>
        {

            UiManager_1.UiManager.OpenView("LordGymChallengeRecordView")
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIMultiTemplateScrollViewComponent], [2, UE.UIItem], [3, UE.UILoopScrollViewComponent], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIText], [14, UE.UIItem], [15, UE.UIButtonComponent], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIText], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIItem], [23, UE.UIText], [24, UE.UITexture], [25, UE.UIText], [26, UE.UIMultiTemplateScrollViewComponent], [27, UE.UIItem], [28, UE.UIItem], [29, UE.UIItem], [30, UE.UIText], [31, UE.UIItem], [32, UE.UIItem], [33, UE.UIItem]];
        this.BtnBindInfo = [[15;
this.f8e]]
    }
    AddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RedDotAdventureSecondaryUpdate; this.si_)
    }
    RemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RedDotAdventureSecondaryUpdate; this.si_)
    }
    OnBeforeDestroy()
    {

        this.n8e?.ClearGridProxies();
        this.l8e?.Clear();
        this.l8e = void 0;
        this._8e?.Clear();
        this._8e = void 0;
        this.qDu?.Destroy();
        this.ODu?.Destroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.S9d)
    }
    async OnBeforeStartAsync()
    {

        var e = [];
        i = (this.ODu = new CommonDropDown_1.CommonDropDown(this.GetItem(17); this.NDu; this.FDu), e.push(this.ODu.Init()); this.qDu = new CommonDropDown_1.CommonDropDown(this.GetItem(29); this.jDu; this.VDu), e.push(this.qDu.Init()); this.A$f = new RegressPanel, e.push(this.A$f.CreateByActorAsync(this.GetItem(31).GetOwner())); this.W7p = new RoleDevelopOverviewPanel_1.RoleDevelopOverviewPanel, e.push(this.W7p.CreateByActorAsync(this.GetItem(33).GetOwner())), AdventureGuideController_1.AdventureGuideController.GetPlayerType());
        (i.includes(2) || i.includes(1)) && e.push(ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController.NewTrialRoleGetNightmarePhantomInstInfoRequest()), await Promise.all(e)
    }
    OnStart()
    {

        this.j7p = (e, i) =>
        {

            if (6 === this.a8e || 62 === this.a8e)
            {

                var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleTutorialNew) ?? new Map,
                    [, r] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
                for (const n of r) t.set(n.Conf.Id, !0);
                LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleTutorialNew, t)
            }
            var s, o;
            this.a8e = e;
            this.Is0 = !0;
            e === ROLE_DEVELOP_TYPE ? (this.A$f?.SetUiActive(!1); this.GDu = 0; this.QDu(); this.H6e?.SetToggleState(0, !1); this.H6e = i; this.RefreshDungeonType(); this.GetItem(28)?.SetUIActive(!1); this.n8e?.SetTargetRootComponentActive(!1); this.GetItem(33)?.SetUIActive(!0); this.W7p?.RefreshView(); this.GetItem(18)?.SetUIActive(!1); this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this._8e?.PlayLevelSequenceByName("Switch")) : (this.GetItem(33)?.SetUIActive(!1); r = AdventureGuideController_1.AdventureGuideController.GetPlayerType(); this.A$f?.SetUiActive((r.includes(2) || r.includes(1)) && 22 === this.a8e); r = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(e); this.GDu = r?.DropDownTypeId ?? 0; this.QDu(); this.H6e?.SetToggleState(0, !1); this.H6e = i, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdventureHelpBtn, r.HelpGroupId); this.t5e = r.HelpGroupId; this.RefreshDungeonType(), 2 !== this.GDu && this.p8e(); 1 === this.GDu ? this.Wid(ModelManager_1.ModelManager.AdventureGuideModel.CurrentShowLevel) : 2 === this.GDu && (ModelManager_1.ModelManager.AdventureGuideModel.HandleShowNightMareParam && (ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex = 0; this.qDu?.SetSelectedIndex(0)); this.Qid(ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex)); this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this._8e?.PlayLevelSequenceByName("Switch"), (e = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetAdventureUpActivity(this.a8e)) ? (this.GetItem(18).SetUIActive(!0); i = e.GetNumTxtAndParam(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(25), 0 < i[1] ? "Reward_doubling_tips" : "Reward_doubling_end_tips", i[1], i[2]); this.GetText(19).SetUIActive(!1)) : ([r, e, i, s, o] = ModelManager_1.ModelManager.ActivityRegressModel.GetDetectionDoubleDropTuple(this.a8e), r && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(19), s, e, i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(25), o); this.GetText(19).SetUIActive(!0)); this.GetItem(18).SetUIActive(r)))
        };
        this.$7p = e => this.a8e !== e;
        this.r8e = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(1));
        this.n8e = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(3); this.GetItem(2).GetOwner(), () => new NewSoundDetectItem_1.NewSoundDetectItem, !0);
        this.n8e.SetAnimFinishDelegate(this.Pnl);
        this.hY1 = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(26));
        ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupArray().forEach(e =>
        {

            this.i7i.push(e.Id)
        });
        this.i7i.sort((e, i) => e - i);
        this.i7i.unshift(0);
        this.qDu.SetOnSelectCall(this.Xid);
        this.qDu.SetShowType(0);
        this.qDu.InitScroll(this.i7i; this.WDu; this.i7i.indexOf(ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex));
        this.u8e = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel - 1;
        var i = [];
        for (let e = AdventureDefine_1.WORLD_LEVEL_MIN; e <= AdventureDefine_1.WORLD_LEVEL_MAX; e++) i.push(e);
        this.ODu.SetOnSelectCall(this.Kid);
        this.ODu.SetShowType(0);
        this.ODu.InitScroll(i; this.$Du; this.u8e);
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetAllCanShowDungeonTypeList();
        this.s8e = e;
        this.l8e = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this._8e = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.Bnl(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.S9d)
    }
    Bnl()
    {

        var e = this.ExtraParams;
        e = "NewSoundAreaView" === e.OpenTabViewName ? e.OpenParam : void 0;
        void 0 !== e && 0 < e && (this.Anl = !0)
    }
    wnl()
    {

        var e;
        this.Anl && (this.Anl = !1; e = this.n8e.UnsafeGetGridProxy(0)) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForViewByRootItem(e.GetRootItem(), "Group3", !0)
    }
    p8e()
    {

        var [e, i] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
        e ? this.lY1(i) : this._Y1(i);
        this.$8i = void 0
    }
    _Y1(e)
    {

        var i = e.length;
        if (this.GetItem(28).SetUIActive(!1); this.n8e.SetTargetRootComponentActive(!0), i)
        {

            const n = this.$8i?.NewSoundDetectTracingIdList;
            var t;
            r = e.sort((e, i) =>
            {

                e = n?.includes(e.Conf.Id);
                i = n?.includes(i.Conf.Id);
                return e && !i ? -1 : i && !e ? 1 : 0
            });
            s = new Array;
            o = ModelManager_1.ModelManager.WeeklyRogueModel.CycleId;
            for (let e = 0; e < i; e++) 29 === r[e]?.Conf?.Secondary && 0 === o || ((t = new NewSoundDetectItem_1.NewSoundDetectItemData).DetectRecordData = r[e]; t.TracingList = n, s.push(t));
            this.n8e.RefreshByData(s, !1, () =>
            {

                this.n8e?.ScrollToGridIndex(0)
            })
        }
    }
    lY1(e)
    {

        this.GetItem(28).SetUIActive(!0);
        this.n8e.SetTargetRootComponentActive(!1);
        var i = new Map;
        const t = this.$8i?.NewSoundDetectTracingIdList;
        var r = ModelManager_1.ModelManager.AdventureGuideModel.HandleShowNightMareParam;
        e = (ModelManager_1.ModelManager.AdventureGuideModel.HandleShowNightMareParam = 0, e.sort((e, i) =>
        {

            e = t?.includes(e.Conf.Id);
            i = t?.includes(i.Conf.Id);
            return e && !i ? -1 : i && !e ? 1 : 0
        }));
        for (const a of e)
        {

            var s = a.DungeonDetectionRecord ? a.DungeonDetectionRecord.Conf.DetectionTabType : a.SilentAreaDetectionRecord?.Conf.DetectionTabType ?? 0;
            if (s)
            {

                if (!i.has(s))
                {

                    var o = DetectionTabTypeById_1.configDetectionTabTypeById.GetConfig(s);
                    if (!o) continue;
                    var n = new AdventureDefine_1.NewSoundDetectTabItemData;
                    o = (n.Area = s; n.TabTextId = o.Text; n.IconPath = o.Icon; n.Sort = o.Order; n.IsVisible = !0, new NewSoundDetectTabItem_1.NewSoundDetectTabItemTitleData(n));
                    o.OnClickCallBack = this.gjg, i.set(s, o)
                }
                var n = i.get(s).Data.Sort;
                o = new NewSoundDetectItem_1.NewSoundDetectItemData;
                h = (o.DetectRecordData = a; o.TracingList = t; o.NightMareParam = r, new AdventureDefine_1.NewSoundDetectTabItemData);
                s = (h.Area = s; h.Dungeon = o; h.Sort = n; h.IsVisible = !0, new NewSoundDetectTabItem_1.NewSoundDetectTabItemDungeonData(h));
                i.set(a.Conf.Id, s)
            }
        }
        this.Scg = Array.from(i.values()).sort((e, i) => i.Data.Sort - e.Data.Sort);
        e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
        e.ScrollToGridIndex = 0;
        this.hY1?.RefreshByData(e)
    }
    OnBeforeShow()
    {

        this.$8i = this.ExtraParams;
        var e = this.$8i;
        i = "NewSoundAreaView" === e?.OpenTabViewName || "DisposableChallengeView" === e?.OpenTabViewName;
        t = this.GetViewName();
        r = "NewSoundAreaView" === t && ModelManager_1.ModelManager.FunctionModel.IsOpen(10097);
        let s = void 0;
        o = 0;
        var i = (s = i ? e?.OpenParam : this.Is0 ? this.a8e : r ? ROLE_DEVELOP_TYPE : 4) === ROLE_DEVELOP_TYPE;
        n = (i || void 0 === s || 0 <= (e = this.s8e.indexOf(Number(s))) && (o = e); this.s8e.length);
        h = new Array;
        for (let e = 0; e < n; e++)
        {

            var a = ModelManager_1.ModelManager.WeeklyRogueModel.CycleId;
            29 === this.s8e[e] && 0 === a || (a = {

                FromTabViewName: t,
                TypeId: this.s8e[e]
            }, h.push(a))
        }
        this.K7p(h, o, i);
        this.l8e?.PlayLevelSequenceByName("Start"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdventureHelpBtn; this.t5e), "NewSoundAreaView" === t && (r = ModelManager_1.ModelManager.RedDotModel.GetRedDot("AdventureNewSoundAreaTab")) && r.IsRedDotActive() && AdventureGuideController_1.AdventureGuideController.RecordAdventureNewSoundAreaTabClick()
    }
    K7p(e, i, t)
    {

        var r = [];
        let s = i;
        var i = this.GetViewName();
        this.H7p = "NewSoundAreaView" === i && ModelManager_1.ModelManager.FunctionModel.IsOpen(10097);
        this.H7p && (i = {

            TypeId: ROLE_DEVELOP_TYPE
        }, r.push(new RoleDevelopTabItem_1.RoleDevelopTabItemData(i; this.j7p; this.$7p)), t || s++);
        for (const n of e) r.push(new NewSoundTypeItem_1.NewSoundTypeItemGridData(n; this.j7p; this.$7p));
        i = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(r);
        i.ScrollToGridIndex = s;
        this.r8e.RefreshByData(i);
        const o = s;
        Promise.resolve().then(() =>
        {

            var e = this.r8e.GetProxyByGridIndex(o);
            e?.SetSelectToggle()
        })
    }
    RefreshDungeonType()
    {

        switch (this.GetItem(5).SetUIActive(!1); this.GetItem(8).SetUIActive(!1); this.GetItem(12).SetUIActive(!1); this.GetItem(14).SetUIActive(!1); this.GetItem(16).SetUIActive(!1); this.GetItem(11).SetUIActive(!1); this.GetItem(20).SetUIActive(!1); this.GetItem(22).SetUIActive(!1); this.a8e)
        {

            case 18:
                this.v8e();
                break;
            case 5:
                this.M8e();
                this.E8e();
                break;
            case 28:
                this.M8e();
                this.bV_();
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
                this.M8e();
                this.J4_()
        }
    }
    J4_()
    {

        this.GetItem(11).SetUIActive(!0);
        this.GetItem(22).SetUIActive(!0);
        var e = (ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityData)?.GetCycleConfig();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(23), e.CycleName)
    }
    v8e()
    {

        this.GetItem(5).SetUIActive(!0);
        var e = ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId();
        i = ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(e.TokenItem) ?? 0;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "Roguelike_ActivityMain_Score", i, e.WeekTokenMaxCount)
    }
    E8e()
    {

        this.GetItem(11).SetUIActive(!0);
        this.GetItem(12).SetUIActive(!0);
        var e = ModelManager_1.ModelManager.TowerModel.GetMaxDifficulty();
        e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetNewTowerDifficultTitle(e);
        this.GetText(13)?.SetText(e);
        this.SetTowerBg("T_DevelopmentFrame7")
    }
    bV_()
    {

        this.GetItem(11).SetUIActive(!0);
        this.GetItem(12).SetUIActive(!0);
        var e = ModelManager_1.ModelManager.ShipTowerModel.GetCurrentStageSeasonName2();
        this.GetText(13)?.SetText(e);
        this.SetTowerBg("T_DevelopmentTitle6")
    }
    SetTowerBg(e)
    {

        var i = this.GetTexture(24);
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetTextureShowUntilLoaded(e, i)
    }
    S8e()
    {

        this.GetItem(11).SetUIActive(!0);
        this.GetItem(14).SetUIActive(!0)
    }
    y8e()
    {

        this.GetItem(11).SetUIActive(!0);
        this.GetItem(20).SetUIActive(!0)
    }
    I8e()
    {

        this.GetItem(11).SetUIActive(!0);
        this.GetItem(16).SetUIActive(!0)
    }
    M8e()
    {

        var i = this.GetItem(8);
        t = (i?.SetUIActive(!0); this.GetText(10));
        r = this.GetText(9);
        if (7 === this.a8e)
        {

            r.SetUIActive(!1);
            var s = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e)[1];
            let e = 0;
            if (1 === s[0].Type)
            {

                var o = s[0].Conf.MarkId;
                if (!o) return void i.SetUIActive(!1);
                e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(o)?.Reward
            }
            else
            {

                if (!s[0].Conf.DungeonId) return void i.SetUIActive(!1);
                e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s[0].Conf.SubDungeonId)?.RewardId
            }
            t.SetUIActive(!0);
            var o = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardConfig(e)?.SharedId;
            o ? (s = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeShareConfig(o); o = ModelManager_1.ModelManager.ExchangeRewardModel.GetExchangeRewardShareCount(o); o = (s = s.MaxCount) - o, LguiUtil_1.LguiUtil.SetLocalText(t, AdventureGuideController_1.RECEIVED_COUNT, o + "/" + s)) : i.SetUIActive(!1)
        }
        else 5 === this.a8e ? (t?.SetUIActive(!1); r.SetUIActive(!0); o = ModelManager_1.ModelManager.TowerModel.GetSeasonCountDownData().CountDownText; r.SetText(o)) : 28 === this.a8e ? (t?.SetUIActive(!1); r.SetUIActive(!0); s = ModelManager_1.ModelManager.ShipTowerModel.GetSeasonCountDownData().CountDownText; r.SetText(s)) : 29 === this.a8e && (t?.SetUIActive(!1); r.SetUIActive(!0); i = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.GetCycleCountDownData().CountDownText; r.SetText(i))
    }
    OnBeforeHide()
    {

        UiManager_1.UiManager.IsViewShow("PowerView") && UiManager_1.UiManager.CloseView("PowerView");
        this.SetExtraParams(void 0)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {

        if (1 !== e.length || isNaN(Number(e[0]))) Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 53, "聚焦引导extraParam项配置有误", ["configParams", e]);
        else
        {

            e = Number(e[0]);
            if (0 === e) return (i = this.n8e.GetGridByDisplayIndex(0)) ? [i, i] : void 0;
            var i = this.s8e.indexOf(e);
            if (0 <= i)
            {

                e = this.r8e?.GetProxyByGridIndex(i);
                if (e)
                {

                    e = e.GetButtonItem();
                    if (e) return this.r8e?.ScrollView.ScrollToGridIndex(i), [e, e]
                }
            }
        }
    }
    QDu()
    {

        0 === this.GDu ? this.GetItem(21).SetUIActive(!1) : (this.GetItem(21).SetUIActive(!0); this.GetItem(17)?.SetUIActive(1 === this.GDu); this.GetItem(29)?.SetUIActive(2 === this.GDu), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(30), ConfigManager_1.ConfigManager.AdventureModuleConfig.GetDropDownConfig(this.GDu)?.Text ?? ""))
    }
    HDu()
    {

        var [e, i] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
        let t = [];
        if (ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex)
            for (const r of i) r.Conf.PhantomFetterGroup.includes(ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex) && t.push(r);
        else t = i;
        e ? this.lY1(t) : this._Y1(t);
        this.$8i = void 0
    }
}
exports.NewSoundAreaView = NewSoundAreaView;
class RegressPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Ftl = "";
        this.tFe = void 0;
        this.GOe = void 0;
        this.CNe = void 0;
        this.kOe = () =>
        {

            var e;
            this.CNe && this.CNe.CheckIfInShowTime() && (e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.CNe.EndShowTime; this.Ftl); this.GetText(0).SetText(e))
        };
        this.nFe = () =>
        {

            return new RoleItem
        };
        this.Wpa = () =>
        {

            var e = {

                SubView: 3,
                OpenType: ModelManager_1.ModelManager.ActivityRegressModel.CheckIfInShowTime ? 0 : 1
            };
            UiManager_1.UiManager.OpenView("ActivityRegressMainView", e)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[3;
this.Wpa]]
    }
    OnStart()
    {

        this.Ftl = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RegressPanelRemainTime");
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.nFe);
        var e = ModelManager_1.ModelManager.ActivityRegressModel.GetGachaPoolUpRole();
        e = (this.tFe.RefreshByData(e), ModelManager_1.ModelManager.ActivityRegressModel.CheckIfInShowTime);
        this.CNe = e ? this.CNe = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData : ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController.ActivityData;
        this.GOe = TimerSystem_1.GameplayTimerSystem.Forever(this.kOe, TimeUtil_1.TimeUtil.InverseMillisecond);
        this.kOe()
    }
    jm()
    {

        TimerSystem_1.GameplayTimerSystem.Has(this.GOe) && (TimerSystem_1.GameplayTimerSystem.Remove(this.GOe); this.GOe = void 0)
    }
    OnBeforeDestroy()
    {

        this.jm()
    }
}
class RoleItem extends GridProxyAbstract_1.GridProxyAbstract
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    Refresh(e, i, t)
    {

        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        e && this.SetTextureShowUntilLoaded(e.RoleHeadIcon; this.GetTexture(0))
    }
}
//# sourceMappingURL=NewSoundAreaView.js.map
