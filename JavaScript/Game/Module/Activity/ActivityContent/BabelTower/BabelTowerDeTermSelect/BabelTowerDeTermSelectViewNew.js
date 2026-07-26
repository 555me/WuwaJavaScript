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
        this.t60 = void 0;
        this.i60 = void 0;
        this.r60 = void 0;
        this.o60 = !1;
        this.Rqv = new Map;
        this.ovc = () =>
        {
            this.i60 && (this.i60.RefreshBuffList(); this.i60.RefreshStarNum());
            this.r60 && this.r60.SetLevelId(this.OpenParam)
        };
        this.n60 = t =>
        {
            this.t60?.SetStarNum(t);
            this.s60(t)
        };
        this.a60 = t =>
        {
            this.t60?.RefreshBuffList(t)
        };
        this.c90 = t =>
        {
            this.t60?.RefreshBuffList(t)
        };
        this.h60 = t =>
        {
            this.i60?.ApplyQuickSelectDeTerms(t.BuffGroup);
            this.i60?.SetQuickSelectComponentsOpacity(this.r60?.GetSelectedQuickIndex() ?? -1);
            this.t60?.RefreshBuffList();
            this.r60?.RefreshQuickListWithSelection()
        };
        this.Apv = () =>
        {
            this.i60?.ClearAllSelect();
            this.i60?.SetQuickSelectComponentsOpacity(this.r60?.GetSelectedQuickIndex() ?? -1);
            this.t60?.RefreshBuffList()
        };
        this.aa_ = (t, i) =>
        {
            var e;
            i <= 0 || ((e = this.i60?.FindMutexGroupItemByDeTermId(i)) && e.HandleToggle(i, void 0); e = {
                IsDeTerm: !0,
                ConfigId: i,
                ShowWays: !0
            }, UiManager_1.UiManager.OpenView("BabelTowerItemInfoView", e))
        };
        this.l60 = t =>
        {
            this.i60?.ScrollToDeTerm(t)
        };
        this.Ud_ = () =>
        {
            BabelTowerController_1.BabelTowerController.GetBabelTowerData().CheckIfInOpenTime() ? UiManager_1.UiManager.OpenView("BabelTowerQuestView") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("BabelTowerIsNotOpen")
        };
        this._60 = () =>
        {
            this.o60 ? this.TAv() : this.RAv()
        };
        this._dv = () =>
        {
            this.o60 ? this.TAv() : this.CloseMe()
        };
        this.LAv = () =>
        {
            this.UiViewSequence.RemoveSequenceFinishEvent("Switch_In"; this.LAv);
            this.o60 = !0;
            this.Lqv();
            this.GetItem(5)?.SetUIActive(!1);
            this.GetItem(6)?.SetUIActive(!0);
            this.i60?.SetActionButtonsVisible(!1, !1);
            this.i60?.SetQuickSelectPanelVisible(!0)
        };
        this.wAv = () =>
        {
            this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.wAv);
            this.o60 = !1;
            var t = this.OpenParam;
            t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t)?.IsDifficult ?? !1;
            this.i60?.SetActionButtonsVisible(t, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "BabelTowerDeTermSelectViewShow")
        };
        this.bAv = () =>
        {
            this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.bAv);
            this.o60 = !1;
            this.Rqv.clear();
            this.i60?.SetActionButtonsVisible(!0, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "BabelTowerDeTermSelectViewShow")
        };
        this.KAt = () =>
        {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(271);
            t.FunctionMap.set(2, () =>
            {
                this.r60?.ClearSelection();
                this.i60?.ClearAllSelect();
                this.i60?.SetQuickSelectComponentsOpacity(this.r60?.GetSelectedQuickIndex() ?? -1);
                this.t60?.RefreshBuffList()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        };
        this.m8v = t =>
        {
            var i = ModelManager_1.ModelManager.BabelTowerModel.GetSelectedDeTermList();
            e = ModelManager_1.ModelManager.BabelTowerModel.GetCurrentDeTermStar();
            s = this.OpenParam;
            h = this.r60?.GetSelectedQuickIndex() ?? -1;
            BabelTowerController_1.BabelTowerController.SubmitDeTermSelectionAndJump(s, i, e, t, h)
        };
        this.L3e = () =>
        {
            var t;
            0 <= (this.r60?.GetSelectedQuickIndex() ?? -1) ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(539)).FunctionMap.set(2, () =>
            {
                this.Cz0()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.Cz0()
        };
        this.O2m = () =>
        {
            var t = ModelManager_1.ModelManager.BabelTowerModel.GetCurrentDeTermStar();
            i = this.OpenParam;
            t < ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(i).PassStar ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(277)).FunctionMap.set(2, () =>
            {
                this.m8v(!0)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.m8v(!0)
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
            this._dv()
        });
        this.t60 = new BabelTowerDesRightItem_1.BabelTowerDesRightItem, await this.t60.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.t60.OnClickGoBtn = this.O2m;
        this.t60.OnBuffClick = this.l60;
        this.i60 = new BabelTowerSvBuffItem_1.BabelTowerSvBuffItem, await this.i60.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.i60.OnBuffClick = this.aa_;
        this.i60.OnDeTermToggle = this.a60;
        this.i60.OnDesRightRefresh = this.c90;
        this.i60.OnQuickSelectClick = this._60;
        this.i60.OnClearClick = this.KAt;
        this.i60.OnConfirmClick = this.L3e;
        this.i60.OnRefreshStarNum = this.n60;
        this.r60 = new BabelTowerQuickItem_1.BabelTowerQuickItem, await this.r60.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
        this.r60.OnQuickSelectApplied = this.h60;
        this.r60.OnQuickSelectCleared = this.Apv;
        this.u60()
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
        this.d60(t);
        this.i60?.SetLevelId(t);
        this.t60?.SetLevelId(t);
        this.t60?.RefreshBuffList();
        this.r60?.SetLevelId(t);
        this.Og()
    }
    d60(t)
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
        this.m60();
        this.i60 && (0 <= (t = this.r60?.GetSelectedQuickIndex() ?? -1) && (i = this.OpenParam; i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(i)?.InstId ?? 0; i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerQuickByInstId(i)?.[t]) && this.i60.ApplyQuickSelectDeTerms(i.BuffGroup); this.i60.RefreshBuffList(); this.i60.RefreshStarNum());
        this.t60 && (this.t60.SetLevelId(this.OpenParam); this.t60.RefreshBuffList());
        this.r60 && (this.r60.SetLevelId(this.OpenParam); this.r60.RefreshQuickListWithSelection())
    }
    Og()
    {
        var t = this.OpenParam;
        i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t);
        let e = 0;
        e = i.IsDifficult ? BabelTowerController_1.BabelTowerController.GetBabelTowerData().HardLevelDataMap.get(t)?.rAu ?? 0 : BabelTowerController_1.BabelTowerController.GetBabelTowerData().NormalLevelDataMap.get(t)?.rAu ?? 0;
        this.t60?.SetMaxRecordText(e)
    }
    m60()
    {
        var t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.OpenParam);
        i = t?.IsDifficult ?? !1;
        this.GetTexture(2)?.SetUIActive(i);
        this.GetTexture(3)?.SetUIActive(i), i && t?.BossTexture && this.SetTextureByPath(t.BossTexture; this.GetTexture(3))
    }
    s60(t)
    {
        var i = this.OpenParam;
        i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(i);
        i = ModelManager_1.ModelManager.BabelTowerModel.CalculateDifficultyConfigByStarNum(i.ActivityId, t);
        i && (t = UE.Color.FromHex(i.TextBgColor); this.t60?.SetColorBg(t); this.t60?.SetDifficultyText(i.DifficultyTextKey))
    }
    RAv()
    {
        this.i60?.SetQuickSelectPanelVisible(!0);
        this.i60?.SetQuickSelectComponentsOpacity(this.r60?.GetSelectedQuickIndex() ?? -1);
        const t = this.r60?.GetFirstQuickItem();
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_In"; this.LAv);
        this.UiViewSequence.StopSequenceByKey("Switch_Out", !0, !0);
        this.PlayOrReplaySequence("Switch_In");
        this.UiViewSequence.AddSequenceFinishEvent("Switch_In"; this.LAv, !0);
        this.r60?.PlayContentAnimController(), t && this.r60?.BindLateUpdate(() =>
        {
            ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t, !0);
            this.r60?.UnBindLateUpdate()
        })
    }
    Lqv()
    {
        var t, i;
        this.Rqv.clear();
        for ([t, i] of ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo) this.Rqv.set(t,
        {
            ...i
        })
    }
    wqv()
    {
        var t, i;
        e = ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo;
        e.clear();
        for ([t, i] of this.Rqv) e.set(t,
        {
            ...i
        });
        this.Rqv.clear()
    }
    TAv()
    {
        this.wqv();
        this.r60?.ClearSelectionWithoutCallback();
        this.t60?.RefreshBuffList();
        this.i60?.RefreshBuffList();
        this.i60?.RefreshStarNum();
        this.GetItem(5)?.SetUIActive(!0);
        this.i60?.SetQuickSelectPanelVisible(!1);
        this.i60?.SetQuickSelectComponentsOpacity(-1);
        this.GetItem(6)?.SetUIActive(!1);
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.wAv);
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.bAv);
        this.UiViewSequence.StopSequenceByKey("Switch_In", !0, !0);
        this.PlayOrReplaySequence("Switch_Out");
        this.UiViewSequence.AddSequenceFinishEvent("Switch_Out"; this.wAv, !0)
    }
    u60()
    {
        this.o60 = !1;
        this.GetItem(5)?.SetUIActive(!0);
        this.GetItem(6)?.SetUIActive(!1);
        var t = this.OpenParam;
        t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t)?.IsDifficult ?? !1;
        this.i60?.SetActionButtonsVisible(t, t);
        this.i60?.SetQuickSelectPanelVisible(!1);
        this.i60?.SetQuickSelectComponentsOpacity(this.r60?.GetSelectedQuickIndex() ?? -1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "BabelTowerDeTermSelectViewShow")
    }
    Cz0()
    {
        this.t60?.RefreshBuffList();
        this.i60?.RefreshBuffList();
        this.i60?.RefreshStarNum();
        this.GetItem(5)?.SetUIActive(!0);
        this.i60?.SetQuickSelectPanelVisible(!1);
        this.i60?.SetQuickSelectComponentsOpacity(-1);
        this.GetItem(6)?.SetUIActive(!1);
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.wAv);
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.bAv);
        this.UiViewSequence.StopSequenceByKey("Switch_In", !0, !0);
        this.PlayOrReplaySequence("Switch_Out");
        this.UiViewSequence.AddSequenceFinishEvent("Switch_Out"; this.bAv, !0)
    }
}
exports.BabelTowerDeTermSelectViewNew = BabelTowerDeTermSelectViewNew;
//# sourceMappingURL=BabelTowerDeTermSelectViewNew.js.map
