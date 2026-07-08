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
        this.g50 = void 0;
        this.f50 = void 0;
        this.C50 = void 0;
        this.p50 = !1;
        this.WRv = new Map;
        this.ovc = () =>
        {
            this.f50 && (this.f50.RefreshBuffList(); this.f50.RefreshStarNum());
            this.C50 && this.C50.SetLevelId(this.OpenParam)
        };
        this.v50 = t =>
        {
            this.g50?.SetStarNum(t);
            this.y50(t)
        };
        this.S50 = t =>
        {
            this.g50?.RefreshBuffList(t)
        };
        this.I70 = t =>
        {
            this.g50?.RefreshBuffList(t)
        };
        this.M50 = t =>
        {
            this.f50?.ApplyQuickSelectDeTerms(t.BuffGroup);
            this.f50?.SetQuickSelectComponentsOpacity(this.C50?.GetSelectedQuickIndex() ?? -1);
            this.g50?.RefreshBuffList();
            this.C50?.RefreshQuickListWithSelection()
        };
        this.edv = () =>
        {
            this.f50?.ClearAllSelect();
            this.f50?.SetQuickSelectComponentsOpacity(this.C50?.GetSelectedQuickIndex() ?? -1);
            this.g50?.RefreshBuffList()
        };
        this.aa_ = (t, i) =>
        {
            var e;
            i <= 0 || ((e = this.f50?.FindMutexGroupItemByDeTermId(i)) && e.HandleToggle(i, void 0); e = {
                IsDeTerm: !0,
                ConfigId: i,
                ShowWays: !0
            }, UiManager_1.UiManager.OpenView("BabelTowerItemInfoView", e))
        };
        this.E50 = t =>
        {
            this.f50?.ScrollToDeTerm(t)
        };
        this.Ud_ = () =>
        {
            BabelTowerController_1.BabelTowerController.GetBabelTowerData().CheckIfInOpenTime() ? UiManager_1.UiManager.OpenView("BabelTowerQuestView") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("BabelTowerIsNotOpen")
        };
        this.I50 = () =>
        {
            this.p50 ? this.SSv() : this.MSv()
        };
        this.Ylv = () =>
        {
            this.p50 ? this.SSv() : this.CloseMe()
        };
        this.ESv = () =>
        {
            this.UiViewSequence.RemoveSequenceFinishEvent("Switch_In"; this.ESv);
            this.p50 = !0;
            this.KRv();
            this.GetItem(5)?.SetUIActive(!1);
            this.GetItem(6)?.SetUIActive(!0);
            this.f50?.SetActionButtonsVisible(!1, !1);
            this.f50?.SetQuickSelectPanelVisible(!0)
        };
        this.ISv = () =>
        {
            this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.ISv);
            this.p50 = !1;
            var t = this.OpenParam;
            t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t)?.IsDifficult ?? !1;
            this.f50?.SetActionButtonsVisible(t, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "BabelTowerDeTermSelectViewShow")
        };
        this.TSv = () =>
        {
            this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.TSv);
            this.p50 = !1;
            this.WRv.clear();
            this.f50?.SetActionButtonsVisible(!0, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "BabelTowerDeTermSelectViewShow")
        };
        this.KAt = () =>
        {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(271);
            t.FunctionMap.set(2, () =>
            {
                this.C50?.ClearSelection();
                this.f50?.ClearAllSelect();
                this.f50?.SetQuickSelectComponentsOpacity(this.C50?.GetSelectedQuickIndex() ?? -1);
                this.g50?.RefreshBuffList()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        };
        this.xPv = t =>
        {
            var i = ModelManager_1.ModelManager.BabelTowerModel.GetSelectedDeTermList();
            e = ModelManager_1.ModelManager.BabelTowerModel.GetCurrentDeTermStar();
            s = this.OpenParam;
            h = this.C50?.GetSelectedQuickIndex() ?? -1;
            BabelTowerController_1.BabelTowerController.SubmitDeTermSelectionAndJump(s, i, e, t, h)
        };
        this.L3e = () =>
        {
            var t;
            0 <= (this.C50?.GetSelectedQuickIndex() ?? -1) ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(539)).FunctionMap.set(2, () =>
            {
                this.bY0();
                this.xPv(!1)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : (this.bY0(); this.xPv(!1))
        };
        this.O2m = () =>
        {
            var t = ModelManager_1.ModelManager.BabelTowerModel.GetCurrentDeTermStar();
            i = this.OpenParam;
            t < ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(i).PassStar ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(277)).FunctionMap.set(2, () =>
            {
                this.xPv(!0)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.xPv(!0)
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
            this.Ylv()
        });
        this.g50 = new BabelTowerDesRightItem_1.BabelTowerDesRightItem, await this.g50.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.g50.OnClickGoBtn = this.O2m;
        this.g50.OnBuffClick = this.E50;
        this.f50 = new BabelTowerSvBuffItem_1.BabelTowerSvBuffItem, await this.f50.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.f50.OnBuffClick = this.aa_;
        this.f50.OnDeTermToggle = this.S50;
        this.f50.OnDesRightRefresh = this.I70;
        this.f50.OnQuickSelectClick = this.I50;
        this.f50.OnClearClick = this.KAt;
        this.f50.OnConfirmClick = this.L3e;
        this.f50.OnRefreshStarNum = this.v50;
        this.C50 = new BabelTowerQuickItem_1.BabelTowerQuickItem, await this.C50.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
        this.C50.OnQuickSelectApplied = this.M50;
        this.C50.OnQuickSelectCleared = this.edv;
        this.T50()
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
        this.L50(t);
        this.f50?.SetLevelId(t);
        this.g50?.SetLevelId(t);
        this.g50?.RefreshBuffList();
        this.C50?.SetLevelId(t);
        this.Og()
    }
    L50(t)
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
        this.w50();
        this.f50 && (0 <= (t = this.C50?.GetSelectedQuickIndex() ?? -1) && (i = this.OpenParam; i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(i)?.InstId ?? 0; i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerQuickByInstId(i)?.[t]) && this.f50.ApplyQuickSelectDeTerms(i.BuffGroup); this.f50.RefreshBuffList(); this.f50.RefreshStarNum());
        this.g50 && (this.g50.SetLevelId(this.OpenParam); this.g50.RefreshBuffList());
        this.C50 && (this.C50.SetLevelId(this.OpenParam); this.C50.RefreshQuickListWithSelection())
    }
    Og()
    {
        var t = this.OpenParam;
        i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t);
        let e = 0;
        e = i.IsDifficult ? BabelTowerController_1.BabelTowerController.GetBabelTowerData().HardLevelDataMap.get(t)?.rAu ?? 0 : BabelTowerController_1.BabelTowerController.GetBabelTowerData().NormalLevelDataMap.get(t)?.rAu ?? 0;
        this.g50?.SetMaxRecordText(e)
    }
    w50()
    {
        var t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.OpenParam);
        i = t?.IsDifficult ?? !1;
        this.GetTexture(2)?.SetUIActive(i);
        this.GetTexture(3)?.SetUIActive(i), i && t?.BossTexture && this.SetTextureByPath(t.BossTexture; this.GetTexture(3))
    }
    y50(t)
    {
        var i = this.OpenParam;
        i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(i);
        i = ModelManager_1.ModelManager.BabelTowerModel.CalculateDifficultyConfigByStarNum(i.ActivityId, t);
        i && (t = UE.Color.FromHex(i.TextBgColor); this.g50?.SetColorBg(t); this.g50?.SetDifficultyText(i.DifficultyTextKey))
    }
    MSv()
    {
        this.f50?.SetQuickSelectPanelVisible(!0);
        this.f50?.SetQuickSelectComponentsOpacity(this.C50?.GetSelectedQuickIndex() ?? -1);
        const t = this.C50?.GetFirstQuickItem();
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_In"; this.ESv);
        this.UiViewSequence.StopSequenceByKey("Switch_Out", !0, !0);
        this.PlayOrReplaySequence("Switch_In");
        this.UiViewSequence.AddSequenceFinishEvent("Switch_In"; this.ESv, !0);
        this.C50?.PlayContentAnimController(), t && this.C50?.BindLateUpdate(() =>
        {
            ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t, !0);
            this.C50?.UnBindLateUpdate()
        })
    }
    KRv()
    {
        var t, i;
        this.WRv.clear();
        for ([t, i] of ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo) this.WRv.set(t,
        {
            ...i
        })
    }
    QRv()
    {
        var t, i;
        e = ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo;
        e.clear();
        for ([t, i] of this.WRv) e.set(t,
        {
            ...i
        });
        this.WRv.clear()
    }
    SSv()
    {
        this.QRv();
        this.C50?.ClearSelectionWithoutCallback();
        this.g50?.RefreshBuffList();
        this.f50?.RefreshBuffList();
        this.f50?.RefreshStarNum();
        this.GetItem(5)?.SetUIActive(!0);
        this.f50?.SetQuickSelectPanelVisible(!1);
        this.f50?.SetQuickSelectComponentsOpacity(-1);
        this.GetItem(6)?.SetUIActive(!1);
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.ISv);
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.TSv);
        this.UiViewSequence.StopSequenceByKey("Switch_In", !0, !0);
        this.PlayOrReplaySequence("Switch_Out");
        this.UiViewSequence.AddSequenceFinishEvent("Switch_Out"; this.ISv, !0)
    }
    T50()
    {
        this.p50 = !1;
        this.GetItem(5)?.SetUIActive(!0);
        this.GetItem(6)?.SetUIActive(!1);
        var t = this.OpenParam;
        t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t)?.IsDifficult ?? !1;
        this.f50?.SetActionButtonsVisible(t, t);
        this.f50?.SetQuickSelectPanelVisible(!1);
        this.f50?.SetQuickSelectComponentsOpacity(this.C50?.GetSelectedQuickIndex() ?? -1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "BabelTowerDeTermSelectViewShow")
    }
    bY0()
    {
        this.g50?.RefreshBuffList();
        this.f50?.RefreshBuffList();
        this.f50?.RefreshStarNum();
        this.GetItem(5)?.SetUIActive(!0);
        this.f50?.SetQuickSelectPanelVisible(!1);
        this.f50?.SetQuickSelectComponentsOpacity(-1);
        this.GetItem(6)?.SetUIActive(!1);
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.ISv);
        this.UiViewSequence.RemoveSequenceFinishEvent("Switch_Out"; this.TSv);
        this.UiViewSequence.StopSequenceByKey("Switch_In", !0, !0);
        this.PlayOrReplaySequence("Switch_Out");
        this.UiViewSequence.AddSequenceFinishEvent("Switch_Out"; this.TSv, !0)
    }
}
exports.BabelTowerDeTermSelectViewNew = BabelTowerDeTermSelectViewNew;
//# sourceMappingURL=BabelTowerDeTermSelectViewNew.js.map
