"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerDeTermSelectViewNew = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine");
ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController");
BabelTowerController_1 = require("../BabelTowerController");
BabelTowerDesRightItem_1 = require("./BabelTowerDesRightItem");
BabelTowerQuickItem_1 = require("./BabelTowerQuickItem");
BabelTowerSvBuffItem_1 = require("./BabelTowerSvBuffItem");
class BabelTowerDeTermSelectViewNew extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.r60 = void 0;
        this.o60 = void 0;
        this.n60 = void 0;
        this.s60 = !1;
        this.kMS = !1;
        this.f$v = new Map;
        this.ovc = () =>
        {
            this.o60 && (this.o60.RefreshBuffList(); this.o60.RefreshStarNum());
            this.n60 && this.n60.SetLevelId(this.OpenParam)
        };
        this.a60 = t =>
        {
            this.r60?.SetStarNum(t);
            this.h60(t)
        };
        this.l60 = t =>
        {
            this.r60?.RefreshBuffList(t)
        };
        this.w90 = t =>
        {
            this.r60?.RefreshBuffList(t)
        };
        this._60 = t =>
        {
            this.o60?.ApplyQuickSelectDeTerms(t.BuffGroup);
            this.o60?.SetQuickSelectComponentsOpacity(this.n60?.GetSelectedQuickIndex() ?? -1);
            this.r60?.RefreshBuffList();
            this.n60?.RefreshQuickListWithSelection()
        };
        this.NMv = () =>
        {
            this.o60?.ClearAllSelect();
            this.o60?.SetQuickSelectComponentsOpacity(this.n60?.GetSelectedQuickIndex() ?? -1);
            this.r60?.RefreshBuffList()
        };
        this.aa_ = (t, i) =>
        {
            var e;
            i <= 0 || ((e = this.o60?.FindMutexGroupItemByDeTermId(i)) && e.HandleToggle(i, void 0); e = {
                IsDeTerm: !0,
                ConfigId: i,
                ShowWays: !0
            }, UiManager_1.UiManager.OpenView("BabelTowerItemInfoView", e))
        };
        this.u60 = t =>
        {
            this.o60?.ScrollToDeTerm(t)
        };
        this.Ud_ = () =>
        {
            BabelTowerController_1.BabelTowerController.GetBabelTowerData().CheckIfInOpenTime() ? UiManager_1.UiManager.OpenView("BabelTowerQuestView") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("BabelTowerIsNotOpen")
        };
        this.c60 = () =>
        {
            this.s60 ? this.xFv() : this.BFv()
        };
        this.spv = () =>
        {
            this.s60 ? this.xFv() : (this.Uoy(!1); this.CloseMe())
        };
        this.kFv = () =>
        {
            this.UiViewSequence.RemoveSequenceFinishEvent("Switch_In"; this.kFv);
            this.s60 = !0;
            this.C$v();
            this.GetItem(5)?.SetUIActive(!1);
            this.GetItem(6)?.SetUIActive(!0);
            this.o60?.SetActionButtonsVisible(!1, !1);
            this.o60?.SetQuickSelectPanelVisible(!0)
        };
        this.GFv = () =>
        {
            this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.GFv);
            this.kMS = !1;
            this.s60 = !1;
            var t = this.OpenParam;
            t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t)?.IsDifficult ?? !1;
            this.o60?.SetActionButtonsVisible(t, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "BabelTowerDeTermSelectViewShow")
        };
        this.qFv = () =>
        {
            this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.qFv);
            this.s60 = !1;
            this.f$v.clear();
            this.o60?.SetActionButtonsVisible(!0, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "BabelTowerDeTermSelectViewShow")
        };
        this.KAt = () =>
        {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(271);
            t.FunctionMap.set(2, () =>
            {
                this.n60?.ClearSelection();
                this.o60?.ClearAllSelect();
                this.o60?.SetQuickSelectComponentsOpacity(this.n60?.GetSelectedQuickIndex() ?? -1);
                this.r60?.RefreshBuffList()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        };
        this.Uoy = t =>
        {
            var i = ModelManager_1.ModelManager.BabelTowerModel.GetSelectedDeTermList();
            e = ModelManager_1.ModelManager.BabelTowerModel.GetCurrentDeTermStar();
            s = this.OpenParam;
            h = this.n60?.GetSelectedQuickIndex() ?? -1;
            BabelTowerController_1.BabelTowerController.SubmitDeTermSelectionAndJump(s, i, e, t, h)
        };
        this.L3e = () =>
        {
            var t;
            0 <= (this.n60?.GetSelectedQuickIndex() ?? -1) ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(539)).FunctionMap.set(2, () =>
            {
                this.EZ0()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.EZ0()
        };
        this.O2m = () =>
        {
            var t = ModelManager_1.ModelManager.BabelTowerModel.GetCurrentDeTermStar();
            i = this.OpenParam;
            t < ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(i).PassStar ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(277)).FunctionMap.set(2, () =>
            {
                this.Uoy(!0)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.Uoy(!0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UITexture], [3, UE.UITexture], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.Ud_]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetHomeBtnShowState(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance());
        this.lqe.SetCloseCallBack(() =>
        {
            this.spv()
        });
        this.r60 = new BabelTowerDesRightItem_1.BabelTowerDesRightItem, await this.r60.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.r60.OnClickGoBtn = this.O2m;
        this.r60.OnBuffClick = this.u60;
        this.o60 = new BabelTowerSvBuffItem_1.BabelTowerSvBuffItem, await this.o60.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.o60.OnBuffClick = this.aa_;
        this.o60.OnDeTermToggle = this.l60;
        this.o60.OnDesRightRefresh = this.w90;
        this.o60.OnQuickSelectClick = this.c60;
        this.o60.OnClearClick = this.KAt;
        this.o60.OnConfirmClick = this.L3e;
        this.o60.OnRefreshStarNum = this.a60;
        this.n60 = new BabelTowerQuickItem_1.BabelTowerQuickItem, await this.n60.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
        this.n60.OnQuickSelectApplied = this._60;
        this.n60.OnQuickSelectCleared = this.NMv;
        this.d60()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo; this.ovc)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo; this.ovc)
    }
    OnStart()
    {
        var t = this.OpenParam;
        ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.clear();
        ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectIndex = 0;
        this.g60(t);
        this.o60?.SetLevelId(t);
        this.r60?.SetLevelId(t);
        this.r60?.RefreshBuffList();
        this.n60?.SetLevelId(t);
        this.Og()
    }
    g60(t)
    {
        var i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t);
        if (i)
        {
            var e, s, h;
            r = BabelTowerController_1.BabelTowerController.GetBabelTowerData();
            o = ModelManager_1.ModelManager.BabelTowerModel.ClearedDeTerms;
            if (0 < i.FixBabelDeTermds?.length)
                for (const n of i.FixBabelDeTermds) ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTerm(n) && (e = {
                    State: 3,
                    SelectIndex: ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectIndex++
                }, ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.set(n, e));
            for (const a of i.BabelTowerDeTermMutexArray)
                for (const l of ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTermMutual(a).MutexDeTermGroup)
                    for (const _ of ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTermByGroupId(l)) r.GetDeTermIsLock(_.Id) ? (s = {
                        State: 1,
                        SelectIndex: ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectIndex++
                    }, ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.set(_.Id, s)) : r.GetDeTermIsUse(t, _.Id) ? (s = {
                        State: o.has(_.Id) ? 0 : 2,
                        SelectIndex: ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectIndex++
                    }, ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.set(_.Id, s)) : (h = {
                        State: 0,
                        SelectIndex: ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectIndex++
                    }, ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.set(_.Id, h))
        }
    }
    OnBeforeShow()
    {
        var t, i;
        this.Og();
        this.f60();
        this.o60 && (0 <= (t = this.n60?.GetSelectedQuickIndex() ?? -1) && (i = this.OpenParam; i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(i)?.InstId ?? 0; i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerQuickByInstId(i)?.[t]) && this.o60.ApplyQuickSelectDeTerms(i.BuffGroup); this.o60.RefreshBuffList(); this.o60.RefreshStarNum());
        this.r60 && (this.r60.SetLevelId(this.OpenParam); this.r60.RefreshBuffList());
        this.n60 && (this.n60.SetLevelId(this.OpenParam); this.n60.RefreshQuickListWithSelection())
    }
    Og()
    {
        var t = this.OpenParam;
        i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t);
        let e = 0;
        e = i.IsDifficult ? BabelTowerController_1.BabelTowerController.GetBabelTowerData().HardLevelDataMap.get(t)?.rAu ?? 0 : BabelTowerController_1.BabelTowerController.GetBabelTowerData().NormalLevelDataMap.get(t)?.rAu ?? 0;
        this.r60?.SetMaxRecordText(e)
    }
    f60()
    {
        var t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.OpenParam);
        i = t?.IsDifficult ?? !1;
        this.GetTexture(2)?.SetUIActive(i);
        this.GetTexture(3)?.SetUIActive(i), i && t?.BossTexture && this.SetTextureByPath(t.BossTexture; this.GetTexture(3))
    }
    h60(t)
    {
        var i = this.OpenParam;
        i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(i);
        i = ModelManager_1.ModelManager.BabelTowerModel.CalculateDifficultyConfigByStarNum(i.ActivityId, t);
        i && (t = UE.Color.FromHex(i.TextBgColor); this.r60?.SetColorBg(t); this.r60?.SetDifficultyText(i.DifficultyTextKey))
    }
    BFv()
    {
        this.o60?.SetQuickSelectPanelVisible(!0);
        this.o60?.SetQuickSelectComponentsOpacity(this.n60?.GetSelectedQuickIndex() ?? -1);
        const t = this.n60?.GetFirstQuickItem();
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_In"; this.kFv);
        this.UiViewSequence.StopSequenceByKey("Switch_Out", !0, !0);
        this.PlayOrReplaySequence("Switch_In");
        this.UiViewSequence.AddSequenceFinishEvent("Switch_In"; this.kFv, !0);
        this.n60?.PlayContentAnimController(), t && this.n60?.BindLateUpdate(() =>
        {
            ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t, !0);
            this.n60?.UnBindLateUpdate()
        })
    }
    C$v()
    {
        var t, i;
        this.f$v.clear();
        for ([t, i] of ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo) this.f$v.set(t,
        {
            ...i
        })
    }
    p$v()
    {
        var t, i;
        e = ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo;
        e.clear();
        for ([t, i] of this.f$v) e.set(t,
        {
            ...i
        });
        this.f$v.clear()
    }
    xFv()
    {
        this.kMS || (this.kMS = !0; this.p$v(); this.n60?.ClearSelectionWithoutCallback(); this.r60?.RefreshBuffList(); this.o60?.RefreshBuffList(); this.o60?.RefreshStarNum(); this.GetItem(5)?.SetUIActive(!0); this.o60?.SetQuickSelectPanelVisible(!1); this.o60?.SetQuickSelectComponentsOpacity(-1); this.GetItem(6)?.SetUIActive(!1); this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.GFv); this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.qFv); this.UiViewSequence.StopSequenceByKey("Switch_In", !0, !0); this.PlayOrReplaySequence("Switch_Out"); this.UiViewSequence.AddSequenceFinishEvent("Switch_Out"; this.GFv, !0))
    }
    d60()
    {
        this.s60 = !1;
        this.GetItem(5)?.SetUIActive(!0);
        this.GetItem(6)?.SetUIActive(!1);
        var t = this.OpenParam;
        t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t)?.IsDifficult ?? !1;
        this.o60?.SetActionButtonsVisible(t, t);
        this.o60?.SetQuickSelectPanelVisible(!1);
        this.o60?.SetQuickSelectComponentsOpacity(this.n60?.GetSelectedQuickIndex() ?? -1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "BabelTowerDeTermSelectViewShow")
    }
    EZ0()
    {
        this.r60?.RefreshBuffList();
        this.o60?.RefreshBuffList();
        this.o60?.RefreshStarNum();
        this.GetItem(5)?.SetUIActive(!0);
        this.o60?.SetQuickSelectPanelVisible(!1);
        this.o60?.SetQuickSelectComponentsOpacity(-1);
        this.GetItem(6)?.SetUIActive(!1);
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.GFv);
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.qFv);
        this.UiViewSequence.StopSequenceByKey("Switch_In", !0, !0);
        this.PlayOrReplaySequence("Switch_Out");
        this.UiViewSequence.AddSequenceFinishEvent("Switch_Out"; this.qFv, !0)
    }
}
exports.BabelTowerDeTermSelectViewNew = BabelTowerDeTermSelectViewNew;
//# sourceMappingURL=BabelTowerDeTermSelectViewNew.js.map
