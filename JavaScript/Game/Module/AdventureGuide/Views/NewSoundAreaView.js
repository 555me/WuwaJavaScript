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
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase");
UiManager_1 = require("../../../Ui/UiManager");
ActivityDoubleRewardController_1 = require("../../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
ActivityManager_1 = require("../../Activity/ActivityManager");
CommonDropDown_1 = require("../../Common/DropDown/CommonDropDown");
OneTextDropDownItem_1 = require("../../Common/DropDown/Item/OneText/OneTextDropDownItem");
OneTextTitleItem_1 = require("../../Common/DropDown/Item/OneText/OneTextTitleItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
RoleDevelopOverviewPanel_1 = require("../../RoleUi/RoleDevelop/View/RoleDevelopOverviewPanel");
RoleDevelopTabItem_1 = require("../../RoleUi/RoleDevelop/View/RoleDevelopTabItem");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
MultiTemplateScrollView_1 = require("../../Util/ScrollView/MultiTemplateScrollView");
AdventureDefine_1 = require("../AdventureDefine");
AdventureGuideController_1 = require("../AdventureGuideController");
NewSoundDetectItem_1 = require("./NewSoundDetectItem");
NewSoundDetectTabItem_1 = require("./NewSoundDetectTabItem");
NewSoundSuitDropDownItem_1 = require("./NewSoundSuitDropDownItem");
NewSoundSuitDropDownTitle_1 = require("./NewSoundSuitDropDownTitle");
NewSoundTypeItem_1 = require("./NewSoundTypeItem");
ROLE_DEVELOP_TYPE = -1;
PRE_OPEN_TAB_AREA = -1;
PRE_OPEN_TAB_SORT = 9999;
class NewSoundAreaView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.r8e = void 0;
        this.oI0 = void 0;
        this.Scg = [];
        this.s8e = [];
        this.a8e = 4;
        this.H6e = void 0;
        this.ODu = void 0;
        this.qDu = void 0;
        this.nI0 = void 0;
        this.GDu = 0;
        this.sI0 = 0;
        this.aI0 = new Array;
        this.l8e = void 0;
        this._8e = void 0;
        this.u8e = 0;
        this.t5e = 0;
        this.i7i = new Array;
        this.Anl = !1;
        this.I4M = void 0;
        this.ze0 = !1;
        this.sO0 = !1;
        this.Je0 = void 0;
        this.Ze0 = void 0;
        this.A$f = void 0;
        this.et0 = void 0;
        this.si_ = t =>
        {
            if (this.s8e)
                for (let e = 0; e < this.s8e.length; e++) this.s8e[e] === t && this.r8e?.GetProxyByGridIndex(e)?.RefreshRedDotState()
        };
        this.S9d = () =>
        {
            this.ze0 && this.r8e?.RefreshProxyDirectly(0);
            this.et0?.RefreshView(!0);
            this.a8e !== ROLE_DEVELOP_TYPE && this.p8e()
        };
        this.FDu = e => new OneTextTitleItem_1.OneTextTitleItem(e);
        this.NDu = e => new OneTextDropDownItem_1.OneTextDropDownItem(e);
        this.VDu = e => new NewSoundSuitDropDownTitle_1.SuitTitleItem(e);
        this.jDu = e =>
        {
            return new NewSoundSuitDropDownItem_1.NewSoundSuitDropDownItem(e)
        };
        this.hI0 = e => new NewSoundSuitDropDownTitle_1.WeaponTitleItem(e);
        this.lI0 = e => new NewSoundSuitDropDownItem_1.NewSoundWeaponDropDownItem(e);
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
        this.Kid = (e, t) =>
        {
            this.Wid(t)
        };
        this.Xid = (e, t) =>
        {
            this.Qid(t)
        };
        this.$Du = e =>
        {
            var t = e === ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel ? "Text_WorldCurrentLevelTag_Text" : "Text_WorldLevelTag_Text";
            return new LguiUtil_1.TableTextArgNew(t, e)
        };
        this.WDu = e =>
        {
            return Number(e)
        };
        this._I0 = e =>
        {
            this.sI0 = e;
            this.uI0();
            this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this._8e?.PlayLevelSequenceByName("Switch")
        };
        this.cI0 = (e, t) =>
        {
            this._I0(t)
        };
        this.dI0 = e => Number(e);
        this.gjg = (e, t) =>
        {
            var i = [];
            for (const h of this.Scg)
            {
                var s = h.Data;
                s.Area !== e ? !s.IsVisible && "" === s.TabTextId || i.push(h) : !(s.IsVisible = t) && "" === s.TabTextId || i.push(h)
            }
            var r = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(i);
            this.oI0?.RefreshByData(r)
        };
        this.boy = !1;
        this.f8e = () =>
        {
            UiManager_1.UiManager.OpenView("LordGymChallengeRecordView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIMultiTemplateScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIText], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIItem], [13, UE.UIButtonComponent], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIText], [22, UE.UITexture], [23, UE.UIText], [24, UE.UIMultiTemplateScrollViewComponent], [25, UE.UIItem], [26, UE.UIItem], [27, UE.UIItem], [28, UE.UIText], [29, UE.UIItem], [30, UE.UIItem], [31, UE.UIItem], [32, UE.UIItem]];
        this.BtnBindInfo = [[13;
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
        this.l8e?.Clear();
        this.l8e = void 0;
        this._8e?.Clear();
        this._8e = void 0;
        this.qDu?.Destroy();
        this.nI0?.Destroy();
        this.ODu?.Destroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.S9d)
    }
    async OnBeforeStartAsync()
    {
        var e = [];
        t = (this.ODu = new CommonDropDown_1.CommonDropDown(this.GetItem(15); this.NDu; this.FDu), e.push(this.ODu.Init()); this.qDu = new CommonDropDown_1.CommonDropDown(this.GetItem(27); this.jDu; this.VDu), e.push(this.qDu.Init()); this.nI0 = new CommonDropDown_1.CommonDropDown(this.GetItem(32); this.lI0; this.hI0), e.push(this.nI0.Init()); this.A$f = new RegressPanel, e.push(this.A$f.CreateByActorAsync(this.GetItem(29).GetOwner())); this.et0 = new RoleDevelopOverviewPanel_1.RoleDevelopOverviewPanel, e.push(this.et0.CreateByActorAsync(this.GetItem(31).GetOwner())), AdventureGuideController_1.AdventureGuideController.GetPlayerType());
        (t.includes(2) || t.includes(1)) && e.push(ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController.NewTrialRoleGetNightmarePhantomInstInfoRequest()), await Promise.all(e)
    }
    OnStart()
    {
        this.Je0 = (e, t) =>
        {
            if (6 === this.a8e || 62 === this.a8e)
            {
                var [, i] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
                for (const h of i) ModelManager_1.ModelManager.AdventureGuideModel.SetRoleTutorialNew(h.Conf.Id)
            }
            var s, r;
            this.a8e = e;
            this.sO0 = !0;
            e === ROLE_DEVELOP_TYPE ? (this.A$f?.SetUiActive(!1); this.GDu = 0; this.QDu(); this.H6e?.SetToggleState(0, !1); this.H6e = t; this.RefreshDungeonType(); this.GetItem(26)?.SetUIActive(!1); this.GetItem(31)?.SetUIActive(!0); this.et0?.RefreshView(); this.GetItem(16)?.SetUIActive(!1); this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this._8e?.PlayLevelSequenceByName("Switch")) : (this.GetItem(31)?.SetUIActive(!1); i = ((i = AdventureGuideController_1.AdventureGuideController.GetPlayerType()).includes(2) || i.includes(1) || !!this.A$f?.CanShowV2Activity()) && 22 === this.a8e; this.A$f?.SetUiActive(i); i = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(e); this.GDu = i?.DropDownTypeId ?? 0; this.QDu(); this.H6e?.SetToggleState(0, !1); this.H6e = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdventureHelpBtn, i.HelpGroupId); this.t5e = i.HelpGroupId; this.RefreshDungeonType(), 2 !== this.GDu && 3 !== this.GDu && this.p8e(); 1 === this.GDu ? this.Wid(ModelManager_1.ModelManager.AdventureGuideModel.CurrentShowLevel) : 2 === this.GDu ? ((ModelManager_1.ModelManager.AdventureGuideModel.HandleShowNightMareParam || this.Anl) && (ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex = 0; this.qDu?.SetSelectedIndex(0)); this.Qid(ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex)) : 3 === this.GDu && this._I0(this.sI0); this.Anl = !1; this._8e?.GetCurrentSequence() ? this._8e?.ReplaySequenceByKey("Switch") : this._8e?.PlayLevelSequenceByName("Switch"), (e = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetAdventureUpActivity(this.a8e)) ? (this.GetItem(16).SetUIActive(!0); t = e.GetNumTxtAndParam(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(23), 0 < t[1] ? "Reward_doubling_tips" : "Reward_doubling_end_tips", t[1], t[2]); this.GetText(17).SetUIActive(!1)) : ([i, e, t, s, r] = ModelManager_1.ModelManager.ActivityRegressModel.GetDetectionDoubleDropTuple(this.a8e), i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17), s, e, t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(23), r); this.GetText(17).SetUIActive(!0)); this.GetItem(16).SetUIActive(i)))
        };
        this.Ze0 = e => this.a8e !== e;
        this.r8e = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(1));
        this.oI0 = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(24)), ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupArray().forEach(e =>
        {
            this.i7i.push(e.Id)
        });
        this.i7i.sort((e, t) => e - t);
        this.i7i.unshift(0);
        this.qDu.SetOnSelectCall(this.Xid);
        this.qDu.SetShowType(0);
        this.qDu.InitScroll(this.i7i; this.WDu; this.i7i.indexOf(ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex), !1);
        ConfigManager_1.ConfigManager.MappingConfig.GetWeaponConfList()?.forEach(e =>
        {
            this.aI0.push(e.Value)
        });
        this.aI0.sort((e, t) => e - t);
        this.aI0.unshift(0);
        this.nI0.SetOnSelectCall(this.cI0);
        this.nI0.SetShowType(0);
        this.nI0.InitScroll(this.aI0; this.dI0, 0, !1);
        this.u8e = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel - 1;
        var t = [];
        for (let e = AdventureDefine_1.WORLD_LEVEL_MIN; e <= AdventureDefine_1.WORLD_LEVEL_MAX; e++) t.push(e);
        this.ODu.SetOnSelectCall(this.Kid);
        this.ODu.SetShowType(0);
        this.ODu.InitScroll(t; this.$Du; this.u8e, !1);
        ModelManager_1.ModelManager.AdventureGuideModel.CurrentShowLevel = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel;
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetAllCanShowDungeonTypeList(this.GetViewName());
        this.s8e = e;
        this.l8e = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this._8e = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.Bnl(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.S9d)
    }
    Bnl()
    {
        var e = this.ExtraParams;
        t = "NewSoundAreaView" === e.OpenTabViewName;
        i = t ? e.OpenParam : void 0;
        this.I4M = t ? e.JumpToGridId : void 0, (void 0 !== i && 0 < i || void 0 !== this.I4M) && (this.Anl = !0)
    }
    T4M(e)
    {
        var t = this.R4M(e);
        e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(e);
        e.ScrollToGridIndex = t;
        this.oI0?.RefreshByData(e)
    }
    R4M(e)
    {
        return this.Anl && void 0 !== this.I4M && 0 <= (e = e.findIndex(e => e.Data?.Dungeon?.DetectRecordData?.Conf?.Id === this.I4M)) ? e : 0
    }
    p8e()
    {
        var [e, t] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
        e ? this.lY1(t) : this._Y1(t);
        this.$8i = void 0
    }
    _Y1(e)
    {
        var t = e.length;
        if (this.GetItem(26).SetUIActive(!0), t)
        {
            const n = this.$8i?.NewSoundDetectTracingIdList;
            var i, s;
            r = e.sort((e, t) =>
            {
                e = n?.includes(e.Conf.Id);
                t = n?.includes(t.Conf.Id);
                return e && !t ? -1 : t && !e ? 1 : 0
            });
            h = [];
            o = ModelManager_1.ModelManager.WeeklyRogueModel.CycleId;
            for (let e = 0; e < t; e++) 29 === r[e]?.Conf?.Secondary && 0 === o || ((i = new NewSoundDetectItem_1.NewSoundDetectItemData).DetectRecordData = r[e]; i.TracingList = n; i.JumpToGridId = this.Anl ? this.I4M : 0; i.JumpToGridSquenceStartTimeSecond = 0, (s = new AdventureDefine_1.NewSoundDetectTabItemData).Dungeon = i, h.push(new NewSoundDetectTabItem_1.NewSoundDetectTabItemDungeonData(s)));
            this.Scg = h;
            this.T4M(h)
        }
        else e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext([]);
        this.oI0?.RefreshByData(e)
    }
    lY1(e)
    {
        this.GetItem(26).SetUIActive(!0);
        var t = new Map;
        const i = this.$8i?.NewSoundDetectTracingIdList;
        var s = ModelManager_1.ModelManager.AdventureGuideModel.HandleShowNightMareParam;
        e = (ModelManager_1.ModelManager.AdventureGuideModel.HandleShowNightMareParam = 0, e.sort((e, t) =>
        {
            e = i?.includes(e.Conf.Id);
            t = i?.includes(t.Conf.Id);
            return e && !t ? -1 : t && !e ? 1 : 0
        }));
        r = [];
        h = [];
        for (const d of e)(ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(d) ? r : h).push(d);
        if (0 < r.length)
        {
            e = new AdventureDefine_1.NewSoundDetectTabItemData;
            e = (e.Area = PRE_OPEN_TAB_AREA; e.TabTextId = "AdventurePreOpenTab"; e.Sort = PRE_OPEN_TAB_SORT; e.IsVisible = !0, new NewSoundDetectTabItem_1.NewSoundDetectPreOpenTitleData(e));
            e.OnClickCallBack = this.gjg, t.set(PRE_OPEN_TAB_AREA, e);
            for (const u of r)
            {
                var o = new NewSoundDetectItem_1.NewSoundDetectItemData;
                n = (o.DetectRecordData = u; o.TracingList = i; o.NightMareParam = s; o.JumpToGridId = this.Anl ? this.I4M : 0; o.JumpToGridSquenceStartTimeSecond = 0, new AdventureDefine_1.NewSoundDetectTabItemData);
                n.Area = PRE_OPEN_TAB_AREA;
                n.Dungeon = o;
                n.Sort = PRE_OPEN_TAB_SORT;
                n.IsVisible = !0, t.set(u.Conf.Id, new NewSoundDetectTabItem_1.NewSoundDetectTabItemDungeonData(n))
            }
        }
        for (const w of h)
        {
            var a = w.DungeonDetectionRecord ? w.DungeonDetectionRecord.Conf.DetectionTabType : w.SilentAreaDetectionRecord?.Conf.DetectionTabType ?? 0;
            if (a)
            {
                if (!t.has(a))
                {
                    var _ = DetectionTabTypeById_1.configDetectionTabTypeById.GetConfig(a);
                    if (!_) continue;
                    var l = new AdventureDefine_1.NewSoundDetectTabItemData;
                    _ = (l.Area = a; l.TabTextId = _.Text; l.IconPath = _.Icon; l.Sort = _.Order; l.IsVisible = !0, new NewSoundDetectTabItem_1.NewSoundDetectTabItemTitleData(l));
                    _.OnClickCallBack = this.gjg, t.set(a, _)
                }
                var l = t.get(a).Data.Sort;
                _ = new NewSoundDetectItem_1.NewSoundDetectItemData;
                v = (_.DetectRecordData = w; _.TracingList = i; _.NightMareParam = s; _.JumpToGridId = this.Anl ? this.I4M : 0; _.JumpToGridSquenceStartTimeSecond = 0, new AdventureDefine_1.NewSoundDetectTabItemData);
                a = (v.Area = a; v.Dungeon = _; v.Sort = l; v.IsVisible = !0, new NewSoundDetectTabItem_1.NewSoundDetectTabItemDungeonData(v));
                t.set(w.Conf.Id, a)
            }
        }
        this.Scg = Array.from(t.values()).sort((e, t) => t.Data.Sort - e.Data.Sort);
        this.T4M(this.Scg)
    }
    OnBeforeShow()
    {
        this.boy && !this.KyS() || (this.iw1(); this.boy = !0);
        this.l8e?.PlayLevelSequenceByName("Start"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdventureHelpBtn; this.t5e)
    }
    KyS()
    {
        var e = this.ExtraParams;
        return ("NewSoundAreaView" === e?.OpenTabViewName || "DisposableChallengeView" === e?.OpenTabViewName) && 0 < (e?.OpenParam ?? 0)
    }
    iw1()
    {
        this.$8i = this.ExtraParams;
        var e = this.$8i;
        t = "NewSoundAreaView" === e?.OpenTabViewName || "DisposableChallengeView" === e?.OpenTabViewName;
        i = this.GetViewName();
        s = "NewSoundAreaView" === i && ModelManager_1.ModelManager.FunctionModel.IsOpen(10097);
        let r = void 0;
        h = (t ? (r = e?.OpenParam, e && (e.OpenParam = void 0)) : r = this.sO0 ? this.a8e : s ? ROLE_DEVELOP_TYPE : 4, 0);
        var t = r === ROLE_DEVELOP_TYPE;
        o = (t || void 0 === r || 0 <= (e = this.s8e.indexOf(Number(r))) && (h = e); this.s8e.length);
        n = new Array;
        for (let e = 0; e < o; e++)
        {
            var a = ModelManager_1.ModelManager.WeeklyRogueModel.CycleId;
            29 === this.s8e[e] && 0 === a || (a = {
                FromTabViewName: i,
                TypeId: this.s8e[e]
            }, n.push(a))
        }
        this.tt0(n, h, t), "NewSoundAreaView" === i && (s = ModelManager_1.ModelManager.RedDotModel.GetRedDot("AdventureNewSoundAreaTab")) && s.IsRedDotActive() && AdventureGuideController_1.AdventureGuideController.RecordAdventureNewSoundAreaTabClick()
    }
    tt0(e, t, i)
    {
        var s = [];
        let r = t;
        var t = this.GetViewName();
        this.ze0 = "NewSoundAreaView" === t && ModelManager_1.ModelManager.FunctionModel.IsOpen(10097);
        this.ze0 && (t = {
            TypeId: ROLE_DEVELOP_TYPE
        }, s.push(new RoleDevelopTabItem_1.RoleDevelopTabItemData(t; this.Je0; this.Ze0)), i || r++);
        for (const o of e) s.push(new NewSoundTypeItem_1.NewSoundTypeItemGridData(o; this.Je0; this.Ze0));
        t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(s);
        t.ScrollToGridIndex = r;
        this.r8e.RefreshByData(t);
        const h = r;
        Promise.resolve().then(() =>
        {
            var e = this.r8e.GetProxyByGridIndex(h);
            e?.SetSelectToggle()
        })
    }
    RefreshDungeonType()
    {
        switch (this.GetItem(3).SetUIActive(!1); this.GetItem(6).SetUIActive(!1); this.GetItem(10).SetUIActive(!1); this.GetItem(12).SetUIActive(!1); this.GetItem(14).SetUIActive(!1); this.GetItem(9).SetUIActive(!1); this.GetItem(18).SetUIActive(!1); this.GetItem(20).SetUIActive(!1); this.a8e)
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
        this.GetItem(9).SetUIActive(!0);
        this.GetItem(20).SetUIActive(!0);
        var e = (ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityData)?.GetCycleConfig();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(21), e.CycleName)
    }
    v8e()
    {
        this.GetItem(3).SetUIActive(!0);
        var e = ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId();
        t = ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(e.TokenItem) ?? 0;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "Roguelike_ActivityMain_Score", t, e.WeekTokenMaxCount)
    }
    E8e()
    {
        this.GetItem(9).SetUIActive(!0);
        this.GetItem(10).SetUIActive(!0);
        var e = ModelManager_1.ModelManager.TowerModel.GetMaxDifficulty();
        e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetNewTowerDifficultTitle(e);
        this.GetText(11)?.SetText(e);
        this.SetTowerBg("T_DevelopmentFrame7")
    }
    bV_()
    {
        this.GetItem(9).SetUIActive(!0);
        this.GetItem(10).SetUIActive(!0);
        var e = ModelManager_1.ModelManager.ShipTowerModel.GetCurrentStageSeasonName2();
        this.GetText(11)?.SetText(e);
        this.SetTowerBg("T_DevelopmentTitle6")
    }
    SetTowerBg(e)
    {
        var t = this.GetTexture(22);
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetTextureShowUntilLoaded(e, t)
    }
    S8e()
    {
        this.GetItem(9).SetUIActive(!0);
        this.GetItem(12).SetUIActive(!0)
    }
    y8e()
    {
        this.GetItem(9).SetUIActive(!0);
        this.GetItem(18).SetUIActive(!0)
    }
    I8e()
    {
        this.GetItem(9).SetUIActive(!0);
        this.GetItem(14).SetUIActive(!0)
    }
    M8e()
    {
        var t = this.GetItem(6);
        i = (t?.SetUIActive(!0); this.GetText(8));
        s = this.GetText(7);
        if (7 === this.a8e)
        {
            s.SetUIActive(!1);
            var r = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e)[1];
            let e = 0;
            if (1 === r[0].Type)
            {
                var h = r[0].Conf.MarkId;
                if (!h) return void t.SetUIActive(!1);
                e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(h)?.Reward
            }
            else
            {
                if (!r[0].Conf.DungeonId) return void t.SetUIActive(!1);
                e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(r[0].Conf.SubDungeonId)?.RewardId
            }
            i.SetUIActive(!0);
            var h = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardConfig(e)?.SharedId;
            h ? (r = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeShareConfig(h); h = ModelManager_1.ModelManager.ExchangeRewardModel.GetExchangeRewardShareCount(h); h = (r = r.MaxCount) - h, LguiUtil_1.LguiUtil.SetLocalText(i, AdventureGuideController_1.RECEIVED_COUNT, h + "/" + r)) : t.SetUIActive(!1)
        }
        else 5 === this.a8e ? (i?.SetUIActive(!1); s.SetUIActive(!0); h = ModelManager_1.ModelManager.TowerModel.GetSeasonCountDownData().CountDownText; s.SetText(h)) : 28 === this.a8e ? (i?.SetUIActive(!1); s.SetUIActive(!0); r = ModelManager_1.ModelManager.ShipTowerModel.GetSeasonCountDownData().CountDownText; s.SetText(r)) : 29 === this.a8e && (i?.SetUIActive(!1); s.SetUIActive(!0); t = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.GetCycleCountDownData().CountDownText; s.SetText(t))
    }
    OnBeforeHide()
    {
        UiManager_1.UiManager.IsViewShow("PowerView") && UiManager_1.UiManager.CloseView("PowerView");
        this.SetExtraParams(void 0)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        if (1 !== e.length || isNaN(Number(e[0]))) Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 54, "聚焦引导extraParam项配置有误", ["configParams", e]);
        else
        {
            e = Number(e[0]);
            if (0 === e) return (t = this.oI0?.GetProxyByGridIndex(0)) && (t = t.GetRootItem()) ? [t, t] : void 0;
            var t = this.s8e.indexOf(e);
            if (0 <= t)
            {
                e = this.r8e?.GetProxyByGridIndex(t);
                if (e)
                {
                    e = e.GetButtonItem();
                    if (e) return this.r8e?.ScrollView.ScrollToGridIndex(t), [e, e]
                }
            }
        }
    }
    QDu()
    {
        var e, t;
        0 === this.GDu ? this.GetItem(19).SetUIActive(!1) : (this.GetItem(19).SetUIActive(!0); this.GetItem(15)?.SetUIActive(1 === this.GDu); e = 2 === this.GDu; t = 3 === this.GDu, e && this.Pcv(); this.qDu?.GetRootItem().SetUIActive(e); this.nI0?.GetRootItem().SetUIActive(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(28), ConfigManager_1.ConfigManager.AdventureModuleConfig.GetDropDownConfig(this.GDu)?.Text ?? ""))
    }
    Pcv()
    {
        var [, e] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
        const t = new Set;
        for (const s of e)
            for (const r of s.Conf.PhantomFetterGroup) t.add(r);
        var e = [0, ...this.i7i.filter(e => 0 !== e && t.has(e))];
        i = ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex;
        i = (0 === i || t.has(i) || (ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex = 0), e.indexOf(ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex));
        this.qDu.InitScroll(e; this.WDu, 0 <= i ? i : 0, !1)
    }
    HDu()
    {
        var [e, t] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
        let i = [];
        if (ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex)
            for (const s of t) s.Conf.PhantomFetterGroup.includes(ModelManager_1.ModelManager.AdventureGuideModel.CurrentSelectSuitIndex) && i.push(s);
        else i = t;
        e ? this.lY1(i) : this._Y1(i);
        this.$8i = void 0
    }
    uI0()
    {
        var [e, t] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(this.a8e);
        let i = [];
        if (this.sI0)
            for (const s of t) s.Conf.WeaponFetterGroup.includes(this.sI0) && i.push(s);
        else i = t;
        e ? this.lY1(i) : this._Y1(i);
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
        this.WhS = void 0;
        this.KhS = void 0;
        this.QhS = !1;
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
            if (ModelManager_1.ModelManager.ActivityRegressModel.CheckIfInShowTime)
            {
                const e = {
                    SubView: 3,
                    OpenType: 0
                };
                void UiManager_1.UiManager.OpenView("ActivityRegressMainView", e)
            }
            else if (this.XhS(); this.QhS && this.WhS) this.WhS.OpenAdventureV2View();
            else
            {
                const e = {
                    SubView: 3,
                    OpenType: 1
                };
                UiManager_1.UiManager.OpenView("ActivityRegressMainView", e)
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[3;
this.Wpa]]
    }
    XhS()
    {
        this.WhS = ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks.Proto_NewPlayerSupportActivityV2);
        this.KhS = this.WhS?.ActivityData;
        this.QhS = ModelManager_1.ModelManager.PlayerInfoModel.NewbieGuideV2 && void 0 !== this.KhS && this.KhS.CheckIfInShowTime()
    }
    CanShowV2Activity()
    {
        return this.XhS();
        this.QhS
    }
    OnStart()
    {
        this.Ftl = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RegressPanelRemainTime");
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.nFe);
        var e = ModelManager_1.ModelManager.ActivityRegressModel.CheckIfInShowTime;
        t = (this.XhS(); this.YhS(e));
        this.tFe.RefreshByData(t), e ? this.CNe = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData : this.QhS ? this.CNe = this.KhS : this.CNe = ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController?.ActivityData;
        this.GOe = TimerSystem_1.GameplayTimerSystem.Forever(this.kOe, TimeUtil_1.TimeUtil.InverseMillisecond);
        this.kOe()
    }
    YhS(e)
    {
        return !e && this.QhS && this.WhS ? this.WhS.CollectAdventureV2RoleIds() : ModelManager_1.ModelManager.ActivityRegressModel.GetGachaPoolUpRole()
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
    Refresh(e, t, i)
    {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        e && this.SetTextureShowUntilLoaded(e.RoleHeadIcon; this.GetTexture(0))
    }
}
//# sourceMappingURL=NewSoundAreaView.js.map
