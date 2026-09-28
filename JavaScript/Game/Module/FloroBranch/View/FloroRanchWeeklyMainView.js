"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloroRanchWeeklyMainView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
FloroRanchController_1 = require("../FloroRanchController");
FloroRanchDefine_1 = require("../FloroRanchDefine");
FloroRanchHandBookSmallSlotItem_1 = require("./Item/FloroRanchHandBookSmallSlotItem");
FloroRanchRaceItem_1 = require("./Item/FloroRanchRaceItem");
FloroRanchSkillItem_1 = require("./Item/FloroRanchSkillItem");
class FloroRanchWeeklyMainView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.CNe = void 0;
        this.XAu = 0;
        this.wmo = 0;
        this.YAu = [];
        this.lat = void 0;
        this.h3p = void 0;
        this.l3p = [];
        this.ZEu = void 0;
        this.pct = !1;
        this.kD_ = () =>
        {
            var e = new FloroRanchHandBookSmallSlotItem_1.FloroRanchHandBookSmallSlotItem;
            return e.SetActivityDataType(1), e.BindClickCallback(this._3p), e
        };
        this._3p = e =>
        {
            e = this.h3p.GetLayoutItemList().indexOf(e);
            if (!(e < 0 || this.l3p.length <= 0))
            {
                e = {
                    RefreshDataList: [...this.l3p],
                    DefaultIndex: e,
                    ActivityDataType: 1
                };
                UiManager_1.UiManager.OpenView("FloroRanchRecommendTipView", e);
                for (const t of this.h3p.GetLayoutItemList()) t.OnDeselected()
            }
        };
        this.KAu = () => new FloroRanchRaceItem_1.FloroRanchRaceItem;
        this.D5C = (e, t) =>
        {
            1 === e && this.d3p(t)
        };
        this.d$p = e =>
        {
            1 === e && this.lat?.RefreshRedDot()
        };
        this.Er0 = () =>
        {
            this.m3p();
            this.Ir0();
            this.Yov()
        };
        this.Alv = () =>
        {
            this.Yov()
        };
        this.A81 = () =>
        {
            if (!this.pct)
                if (ModelManager_1.ModelManager.GameModeModel.IsMulti) ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_ConnectBan");
                else if (this.CNe.HasUnFinishedSubIns())
            {
                this.pct = !0;
                const o = this.CNe.GetUnFinishedSubDungeonData();
                var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(510);
                i = this.CNe.GetSavedStage();
                t.SetTextArgs(i.toString());
                let e = t.IsEscViewTriggerCallBack = !1;
                t.FunctionMap.set(1, () =>
                {
                    e = !0, FloroRanchController_1.FloroRanchController.SendFloroRanchAbandonArchiveRequest(this.CNe.Id, o.Id; e =>
                    {
                        this.pct = !1, e && this.u3p()
                    })
                }), t.FunctionMap.set(2, () =>
                {
                    e = !0, FloroRanchController_1.FloroRanchController.SendFloroRanchStartPlayRequest(this.CNe.Id, o.Id, void 0, void 0; e =>
                    {
                        e || (this.pct = !1)
                    })
                });
                t.DestroyFunction = () =>
                {
                    e || (this.pct = !1)
                }, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
            }
        };
        this.AMo = () =>
        {
            this.pct || this.CloseMe()
        };
        this.tPu = () =>
        {
            this.u3p()
        };
        this.Ryp = () =>
        {
            UiManager_1.UiManager.OpenView("FloroRanchHandBookView",
            {
                ActivityDataType: 1
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIText], [7, UE.SpineSkeletonAnimationComponent], [8, UE.UIItem], [15, UE.UIItem], [16, UE.UIText], [17, UE.UIGridLayout], [18, UE.UIItem], [19, UE.UIHorizontalLayout], [20, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [13, UE.UIText], [14, UE.UIText], [11, UE.UIButtonComponent], [12, UE.UIButtonComponent], [21, UE.UIText], [22, UE.UIText], [23, UE.UIText]];
        this.BtnBindInfo = [[2;
this.tPu], [1;
this.AMo], [12;
this.Ryp], [11;
this.A81]]
    }
    async OnBeforeStartAsync()
    {
        var e, t, i;
        this.CNe = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(1);
        this.CNe && (this.XAu = this.CNe.WeeklySubInstanceId; e = []; this.lat = new FloroRanchSkillItem_1.FloroRanchSkillItem; this.lat.ActivityDataType = 1, e.push(this.lat.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())); this.h3p = new GenericLayout_1.GenericLayout(this.GetGridLayout(17); this.kD_, void 0, !0, !1); this.ZEu = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(19); this.KAu), await Promise.all(e), await this.c3p(); e = ModelManager_1.ModelManager.FloroRanchModel.GetSkillStorageKeyByActivityType(1); e = LocalStorage_1.LocalStorage.GetPlayer(e, 0); this.d3p(e); t = (e = this.CNe.GetFloroRanchParamConfig()).Spine; e = e.SpineSkeletonData; i = t[t = 0 <= (i = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender()) && i < t.length && i < e.length ? i : 0]; e = e[t], await this.SetSpineAssetByPath(i, e; this.GetSpine(7)); t = FloroRanchDefine_1.FLORO_RANCH_OTHER_VIEW_SPINE_SCALE * FloroRanchDefine_1.FLORO_RANCH_WEEKLY_SPINE_SCALE_FACTOR; this.GetSpine(7).GetOwner().GetComponentByClass(UE.UIItem.StaticClass()).SetRelativeScale3D(new UE.Vector(t, t, t)); this.GetSpine(7)?.SetAnimation(0, "idle", !0); i = {
            UiText: this.GetText(16),
            ViewType: 0,
            Style: 2,
            ReportType: 8
        }, ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(i); this.pct = !1)
    }
    OnBeforeDestroy()
    {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(16));
        this.pct = !1
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FloroRanchSkillChange; this.D5C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FloroRanchSkillRedDotRefresh; this.d$p), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FloroRanchSettlement; this.Er0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FloroRanchSubInsHistoryUpdate; this.Alv)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FloroRanchSkillChange; this.D5C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FloroRanchSkillRedDotRefresh; this.d$p), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FloroRanchSettlement; this.Er0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FloroRanchSubInsHistoryUpdate; this.Alv)
    }
    OnBeforeShow()
    {
        this.m3p();
        this.Ir0();
        this.Yov()
    }
    OnBeforeHide()
    {
        this.pct = !1
    }
    async c3p()
    {
        var e = this.CNe.GetFloroRanchSubDungeonData(this.XAu);
        t = this.CNe.GetFloroRanchDungeonData(e.InstanceId);
        t = (this.GetText(13).ShowTextNew(t.GetDungeonName()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), "Farm_DungeonTarget"; e.GetMaxStage(); e.GetStageDay()); this.Yov(), ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTagConfig(e.TagId));
        t = (t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16), t.Name), e.RecommendCardsList);
        i = e.RecommendToysList;
        this.l3p.length = 0;
        for (const r of i) this.l3p.push(this.CNe.GetToyUnlockData(r));
        for (const s of t) this.l3p.push(this.CNe.GetCardUnlockData(s));
        await this.h3p.RefreshByDataAsync(this.l3p);
        this.h3p.GetLayoutItemList().forEach(e =>
        {
            e.GetRootItem().SetAlpha(1)
        });
        var i = e.SelectedRaceIds;
        o = [];
        for (const n of this.YAu = i) o.push(new FloroRanchDefine_1.FloroRanchSelectRaceData(n, e, 1));
        await this.ZEu.RefreshByDataAsync(o)
    }
    Yov()
    {
        var e = this.CNe.GetFloroRanchSubDungeonData(this.XAu);
        t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "FloroRanchDayNum", e.MaxDays), ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(e.MaxCoin));
        this.GetText(6)?.SetText(t);
        this.GetItem(4)?.SetUIActive(e.HasHistory)
    }
    d3p(e)
    {
        this.wmo = e;
        this.lat?.Refresh(e)
    }
    m3p()
    {
        var e = this.CNe.HasUnFinishedSubIns();
        this.GetButton(2).RootUIComp.SetUIActive(!e);
        this.GetButton(11).RootUIComp.SetUIActive(e)
    }
    Ir0()
    {
        var e = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyCurrentScore;
        e = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyMaxScore <= e;
        this.GetText(23).SetUIActive(e), e ? this.GetText(23).ShowTextNew("WeeklyFarm_ScoreMax") : (this.GetText(21).SetText(ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyCurrentScore.toString()); this.GetText(22).SetText("/" + ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyMaxScore.toString()));
        this.GetText(21).SetUIActive(!e);
        this.GetText(22).SetUIActive(!e)
    }
    u3p()
    {
        this.pct || (ModelManager_1.ModelManager.GameModeModel.IsMulti ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_ConnectBan") : this.YAu.includes(0) ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_ChooseRace") : 0 === this.wmo ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_ChooseSkill") : (this.pct = !0; this.GetButton(2)?.RootUIComp.SetUIActive(!1), FloroRanchController_1.FloroRanchController.SendFloroRanchStartPlayRequest(this.CNe.Id; this.XAu; this.YAu; this.wmo; e =>
        {
            e || (this.pct = !1; this.GetButton(2)?.RootUIComp.SetUIActive(!0))
        })))
    }
}
exports.FloroRanchWeeklyMainView = FloroRanchWeeklyMainView;
//# sourceMappingURL=FloroRanchWeeklyMainView.js.map
