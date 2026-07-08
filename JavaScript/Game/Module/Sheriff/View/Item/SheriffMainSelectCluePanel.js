"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffMainSelectCluePanel = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
PublicUtil_1 = require("../../../../Common/PublicUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
ConfirmBoxController_1 = require("../../../ConfirmBox/ConfirmBoxController");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
SheriffMainSelectClueGridItem_1 = require("./SheriffMainSelectClueGridItem");
class SheriffMainSelectCluePanel extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.CurQuestionTabIndex = 0;
        this.Proxy = void 0;
        this.DT0 = void 0;
        this.xT0 = void 0;
        this.BT0 = void 0;
        this.LT0 = void 0;
        this.m8t = void 0;
        this.AllClueIds = [];
        this.kT0 = new Set;
        this.IsClueEnough = !0;
        this.PT0 = i =>
        {
            var t;
            e = this.Proxy.GetCurQuestionIndex();
            e > this.CurQuestionTabIndex ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(526)).FunctionMap.set(2, () =>
            {
                this.Proxy.RestartGameplay()
            }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(t)) : e < this.CurQuestionTabIndex || (t = this.Proxy.GetCurrentClueLength(); this.kT0.size < t) || this.Proxy.SetClueRecords(this.CurQuestionTabIndex, Array.from(this.kT0))
        };
        this.qT0 = () =>
        {
            var i = new SheriffMainSelectClueGridItem_1.SheriffQuestionTabItem(this.Proxy);
            return i.CheckSelectCallback = this.GT0;
            i.OnToggleStateChangedCallback = this.OT0, i
        };
        this.GT0 = i => this.CurQuestionTabIndex === i;
        this.OT0 = t =>
        {
            this.CurQuestionTabIndex = t;
            var e = this.DT0.GetLayoutItemList();
            for (let i = 0; i < e.length; i++) e[i].SetSelected(i === t);
            this.RefreshQuestionPanel();
            this.RefreshCluePanel()
        };
        this.FT0 = () => new SheriffMainSelectClueGridItem_1.SheriffSelectClueItem;
        this.NT0 = () =>
        {
            var i = new SheriffMainSelectClueGridItem_1.SheriffClueItem(this.Proxy);
            return i.CheckSelectCallback = this.VT0;
            i.OnToggleStateChangedCallback = this.HT0;
            i.CheckCanChangeCallback = this.jT0;
            i.CheckToggleEnable = this.$T0, i
        };
        this.VT0 = i =>
        {
            var t = this.Proxy.GetCurQuestionIndex();
            return this.CurQuestionTabIndex !== t ? 2 : (t = this.AllClueIds[i]; this.kT0.has(t) ? 1 : 0)
        };
        this.HT0 = (i, t) =>
        {
            var e = this.Proxy.GetCurrentClueLength();
            if (1 === e)
            {
                t ? (this.kT0.clear(); this.kT0.add(i)) : this.kT0.delete(i);
                for (const s of this.LT0?.GetLayoutItemList() ?? []) s.RefreshSelected()
            }
            else t ? ((this.kT0.has(i) || this.kT0.size >= e) && Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "Sheriff Cache Clue Set Add Error", ["id", i], ["CacheClueSet";
this.kT0]); this.kT0.add(i)) : (this.kT0.has(i) || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "Sheriff Cache Clue Set Delete Error", ["id", i], ["CacheClueSet";
this.kT0]); this.kT0.delete(i));
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), "Inference_Desc_19"; this.kT0.size, e);
            this.RefreshSelectClueLayout()
        };
        this.jT0 = (i, t) =>
        {
            return !this.$T0() || 1 === t || (0 === t && i <= 0 && this.$T0() ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Inference_Desc_30"), !1) : !(2 === t && !this.$T0()) && (t = 1 === this.Proxy.GetCurrentClueLength(); i = this.kT0.size < this.Proxy.GetCurrentClueLength() || this.kT0.has(i), t || i || ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Inference_Desc_31"), t || i))
        };
        this.$T0 = () => this.CurQuestionTabIndex === this.Proxy.GetCurQuestionIndex();
        this.ew0 = () =>
        {
            this.RefreshCluePanel(!1)
        };
        this.VEv = () =>
        {
            this.Proxy?.ReplaySelectClueDialog()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIGridLayout], [1, UE.UIItem], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIText], [7, UE.UIItem], [8, UE.UISprite], [9, UE.UITexture], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIHorizontalLayout], [13, UE.UIItem], [14, UE.UIText], [15, UE.UIItem], [16, UE.UIHorizontalLayout], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIText], [21, UE.UIButtonComponent]];
        this.BtnBindInfo = [[21;
this.VEv]]
    }
    OnStart()
    {
        this.Proxy = this.ExtraParams;
        this.m8t = new ButtonItem_1.ButtonItem(this.GetItem(18));
        this.m8t.SetFunction(this.PT0);
        this.DT0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.qT0);
        this.xT0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(12); this.FT0);
        this.BT0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(16); this.FT0);
        this.LT0 = new GenericLayout_1.GenericLayout(this.GetGridLayout(0); this.NT0);
        this.Proxy.OnClueHintStateChangeCallback = this.ew0
    }
    OnBeforeShow()
    {
        var i;
        this.UiViewSequence?.PlayOrReplaySequenceByName("Start");
        this.Proxy.NeedRemainHoverItem && 0 <= this.Proxy.ConfirmClueIndex && (i = this.LT0.GetLayoutItemList()).length > this.Proxy.ConfirmClueIndex && (i = i[this.Proxy.ConfirmClueIndex].GetRootItem()) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForViewByRootItem(i, "Group1", !0);
        this.Proxy.NeedRemainHoverItem = !1;
        this.Proxy.ConfirmClueIndex = -1;
        this.Proxy.GamepadHoverIndex = -1;
        this.Proxy.BackFromDetailClue ? this.Proxy.BackFromDetailClue = !1 : (this.kT0.clear(); this.CheckClueEnough(); this.RefreshQuestionTab(); this.RefreshQuestionPanel(); this.RefreshCluePanel())
    }
    CheckClueEnough()
    {
        var i = this.Proxy.GetAnomalyInfo();
        t = i.ClueIds.length;
        i = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(i.AnomalyId);
        this.IsClueEnough = i.ClueLessCount <= t;
        this.GetItem(19).SetUIActive(!this.IsClueEnough)
    }
    RefreshQuestionTab()
    {
        var t = this.Proxy.GetQuestionDataLength();
        e = [];
        for (let i = 0; i < t; i++) e.push(i);
        this.CurQuestionTabIndex = this.Proxy.GetCurQuestionIndex();
        this.DT0.RefreshByData(e, void 0, !0)
    }
    RefreshQuestionPanel()
    {
        var i, t;
        e = this.Proxy.GetCurQuestionIndex();
        this.GetItem(4).SetUIActive(e > this.CurQuestionTabIndex);
        this.GetItem(7).SetUIActive(e <= this.CurQuestionTabIndex);
        this.GetItem(11).SetUIActive(e === this.CurQuestionTabIndex);
        this.GetItem(15).SetUIActive(e > this.CurQuestionTabIndex);
        this.m8t?.SetUiActive(e >= this.CurQuestionTabIndex), e > this.CurQuestionTabIndex ? (this.GetButton(21)?.RootUIComp.SetUIActive(!1); this.Proxy?.RefreshHintButtonEnable(!1); t = `ReasoningQuestion_${i=this.Proxy.GetQuestionIdByIndex(this.CurQuestionTabIndex)}_QuestionDesc`; this.GetText(5)?.ShowTextNew(t); t = this.Proxy.GetConclusionKey(i); this.GetText(6)?.ShowTextNew(t), (i = this.Proxy.GetClueRecords(this.CurQuestionTabIndex)).sort((i, t) => i - t); this.BT0.RefreshByData(i, void 0, !0); this.m8t?.SetEnableClick(!0); this.m8t?.SetLocalTextNew("Inference_Desc_11")) : e < this.CurQuestionTabIndex ? (this.GetButton(21)?.RootUIComp.SetUIActive(!1); this.Proxy?.RefreshHintButtonEnable(!1); this.GetSprite(8).SetUIActive(!0); this.GetTexture(9).SetUIActive(!1); t = PublicUtil_1.PublicUtil.GetConfigTextByKey("Inference_Desc_" + (2 + this.CurQuestionTabIndex - 1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Inference_Desc_5", t)) : (this.GetButton(21)?.RootUIComp.SetUIActive(!0); this.Proxy?.RefreshHintButtonEnable(!0); i = this.Proxy.GetQuestionIdByIndex(this.CurQuestionTabIndex); this.GetSprite(8).SetUIActive(!1); this.GetTexture(9).SetUIActive(!0); e = this.Proxy.GetCurrentClueLength(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), "Inference_Desc_19"; this.kT0.size, e); t = `ReasoningQuestion_${i}_QuestionDesc`; this.GetText(10)?.ShowTextNew(t); this.RefreshSelectClueLayout(); this.m8t?.SetLocalTextNew("Inference_Desc_20"))
    }
    RefreshSelectClueLayout()
    {
        var t = Array.from(this.kT0);
        const i = t.length;
        e = this.Proxy.GetCurrentClueLength();
        for (let i = t.length; i < e; i++) t.push(0);
        this.xT0.RefreshByData(t, () =>
        {
            this.m8t?.SetEnableClick(this.IsClueEnough && i >= e)
        }, !0)
    }
    RefreshCluePanel(i = !0)
    {
        var t;
        e = this.Proxy.GetAnomalyInfo();
        s = (0 === this.AllClueIds.length && (t = ModelManager_1.ModelManager.SheriffModel.GetClueListByAnomalyId(e.AnomalyId); this.AllClueIds = [...t]), []);
        for (const h of this.AllClueIds) e.ClueIds.includes(h) ? s.push(h) : s.push(0);
        this.LT0.RefreshByData(s, void 0, i)
    }
    GetGuideUiItemAndUiItemForShowEx(i)
    {
        return !(i.length <= 0) && "SelectClue" === i[0] && (i = Number(i[1]) - 1; i = this.LT0?.GetLayoutItemByIndex(i)?.GetGuideMagnifierItem()) ? [i, i] : void 0
    }
}
exports.SheriffMainSelectCluePanel = SheriffMainSelectCluePanel;
//# sourceMappingURL=SheriffMainSelectCluePanel.js.map
