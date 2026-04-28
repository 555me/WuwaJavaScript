"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisGemProgressGrid = exports.TetrisScoreProgressPanel = exports.TetrisPlayView = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    IQuest_1 = require("../../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityTetrisController_1 = require("../Activity/ActivityTetrisController"),
    TerisDefine_1 = require("../TerisDefine"),
    TetrisController_1 = require("../TetrisController"),
    TetrisPlayController_1 = require("../TetrisPlayController"),
    TetrisUtils_1 = require("../TetrisUtils"),
    TetrisBoardPanel_1 = require("./TetrisBoardPanel"),
    TetrisComboPanel_1 = require("./TetrisComboPanel"),
    TetrisDragItemPanel_1 = require("./TetrisDragItemPanel"),
    TetrisGridPanel_1 = require("./TetrisGridPanel"),
    TetrisShapeBagGridView_1 = require("./TetrisShapeBagGridView");
class TetrisPlayView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.xZg = void 0, this.qaC = void 0, this.Ugo = void 0, this.kZg = void 0, this.AwC = void 0, this.cod = void 0, this.OaC = void 0, this.BZg = void 0, this.pDe = 0, this.vfC = void 0, this.m8C = void 0, this.tTC = !1, this.pRC = [], this.ddC = [], this.mdC = void 0, this.Xqe = () => {
            var i = new TetrisShapeBagGridView_1.TetrisShapeBagGridView;
            return i.OnViewBeginDrag = this.MR1.bind(this), i.OnViewDrag = this.Agt.bind(this), i.OnViewEndDrag = this.ER1.bind(this), i.SetPoolManager(this), this.pRC.push(i), i
        }, this.GaC = () => {
            return new TetrisGemProgressGrid
        }, this.Vgt = () => {
            var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(470);
            i.IsEscViewTriggerCallBack = !1, i.FunctionMap.set(1, () => {
                this.BZg.DoResetTetris()
            }), i.FunctionMap.set(2, () => {
                var i;
                3 === this.BZg.GetGameMode() ? (TetrisController_1.TetrisController.SendCompleteRequest(this.BZg.GenInfiniteRequestMsg()), i = {
                    Score: this.BZg?.GetCurrentScore() ?? 0,
                    IsQuit: !0
                }, UiManager_1.UiManager.OpenView("TetrisTipsEndLessEndView", i)) : UiManager_1.UiManager.CloseView("TetrisPlayView"), this.BZg.SendResultLogData(2)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        }, this.pcr = () => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.BZg.GetCurrentConfig().HelpId)
        }, this.g3e = i => {
            TetrisUtils_1.TetrisUtils.IsActivityLevel(this.BZg.GetCurrentConfig()) && i.has(ActivityTetrisController_1.ActivityTetrisController.ActivityId) && ControllerHolder_1.ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIVerticalLayout],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIVerticalLayout],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.kZg = new TetrisBoardPanel_1.TetrisBoardPanel, await this.kZg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), this.Ugo = new TetrisDragItemPanel_1.TetrisDragItemPanel, await this.Ugo.CreateByActorAsync(this.GetItem(8).GetOwner()), this.OaC = new TetrisScoreProgressPanel, await this.OaC.CreateByActorAsync(this.GetItem(13).GetOwner()), this.AwC = new TetrisComboPanel_1.TetrisComboPanel, await this.AwC.CreateByActorAsync(this.GetItem(16).GetOwner())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnStart() {
        this.pDe = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.Vgt), this.lqe.SetHelpCallBack(this.pcr), this.mdC = this.GetItem(2), this.xZg = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.Xqe), this.qaC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(12), this.GaC), this.cod = {
            Width: this.GetItem(5).GetWidth(),
            Height: this.GetItem(5).GetHeight()
        }, this.BZg = new TetrisPlayController_1.TetrisPlayController, this.BZg.OnDataUpdate = this.qZg.bind(this), this.BZg.OnRefillHandShapes = () => {
            for (const i of this.pRC) i.PlayRefreshAnimation()
        }, this.BZg.OnPlaceAnimation = this.npC.bind(this), this.BZg.OnRemoveAnimation = this.spC.bind(this), this.BZg.OnCleanAnimation = this.apC.bind(this), this.BZg.OnLoseBoardAnimation = i => {
            this.vfC && (this.kZg?.ClearDragHighlight(), this.vfC = void 0, this.Ugo?.SetUiActive(!1)), this.tTC = !0, this.UUC(), this.kZg?.PlayLoseRefreshAnimation(this.BZg.GetGridModel(), () => {
                i(), this.tTC = !1, this.UUC()
            })
        }, this.BZg.OnCombo = this.DwC.bind(this), this.BZg.InitLevel(this.pDe), this.BZg.RefillHandShapes()
    }
    npC(i, t) {
        this.kZg?.PlayPlaceAnimation(i, t)
    }
    spC(i, t, e, s, r, h) {
        this.tTC = !0, this.UUC();
        this.kZg?.PlayRemoveAnimation(i, t, e, s, () => {
            this.AwC?.SetUiActive(!1), h?.(), r || (this.tTC = !1, this.UUC())
        })
    }
    apC(i) {
        this.tTC = !0, this.UUC(), this.kZg?.PlayCleanAnimation(() => {
            i?.(), this.tTC = !1, this.UUC()
        })
    }
    DwC(i) {
        this.UwC(i.ClearedRows, i.ClearedCols), this.AwC?.Refresh(i)
    }
    UwC(e, s) {
        if (this.AwC && this.cod) {
            var r = (TerisDefine_1.BOARDROWS - 1) / 2,
                h = (TerisDefine_1.BOARDCOLS - 1) / 2;
            let i = 0,
                t = 0;
            0 < e.length ? (e = (e = [...e].sort((i, t) => i - t))[Math.floor(e.length / 2)], i = 0, e = -(e - r) * this.cod.Height, r = 2 * (Math.random() - .5) * this.cod.Height, t = e + r) : 0 < s.length && (r = (e = [...s].sort((i, t) => i - t))[Math.floor(e.length / 2)], t = 0, s = (r - h) * this.cod.Width, e = 2 * (Math.random() - .5) * this.cod.Width, i = s + e), this.AwC.GetRootItem().SetAnchorOffsetX(i), this.AwC.GetRootItem().SetAnchorOffsetY(t)
        }
    }
    OnBeforeShow() {
        this.d7s(), 3 !== this.BZg.GetGameMode() && UiManager_1.UiManager.OpenView("TetrisTipsTargetView", this.BZg.GetCurrentTarget());
        const t = this.BZg.GetCurrentConfig();
        var i = t?.FlowId,
            e = !!i && 0 < i.length;
        this.BZg.SetUseDialogWinOnly(e), e && (e = {
            FlowId: i,
            Condition: t?.ConditionGroup,
            ParentViewId: this.GetViewId(),
            OnAllShownCallback: () => {
                var i = t?.Id;
                i && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnArcadeGameplayFinish, IQuest_1.EArcadeGameplayType.TetrisBoardGame, i), UiManager_1.UiManager.CloseView("TetrisPlayView"))
            }
        }, UiManager_1.UiManager.OpenView("ChatPopView", e)), this.qZg(!0)
    }
    RefreshEndlessLoading() {
        3 === this.BZg.GetGameMode() ? UiManager_1.UiManager.OpenView("TetrisTipsEndLessStartView") : UiManager_1.UiManager.OpenView("TetrisTipsTargetView", this.BZg.GetCurrentTarget())
    }
    d7s() {
        var i = this.BZg.GetCurrentConfig()?.BlockNum;
        2 === i ? (this.GetItem(9).SetUIActive(!0), this.GetItem(10).SetUIActive(!1), this.GetItem(11).SetUIActive(!1)) : 3 === i ? (this.GetItem(10).SetUIActive(!0), this.GetItem(9).SetUIActive(!1), this.GetItem(11).SetUIActive(!1)) : 4 === i && (this.GetItem(11).SetUIActive(!0), this.GetItem(9).SetUIActive(!1), this.GetItem(10).SetUIActive(!1))
    }
    GetTetrisPlayController() {
        return this.BZg
    }
    bqe(i) {
        this.xZg.RefreshByData(i)
    }
    OZg(i, t, e = !1) {
        this.kZg.RefreshView(i, t, e)
    }
    qZg(i = !1, t = !1) {
        var e = this.BZg.GetGridModel(),
            s = this.BZg.GetHandShapes();
        this.bqe(s), this.OZg(e, i, t), 1 === this.BZg.GetGameMode() ? this.l3e() : 2 === this.BZg.GetGameMode() ? this.FaC() : 3 === this.BZg.GetGameMode() && this.nTC()
    }
    MR1(i, t) {
        if (!i) return !1;
        if (!t) return !1;
        this.vfC = t, this.UUC();
        var e = Vector2D_1.Vector2D.Create();
        return LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(i.pointerPosition, e), this.Ugo?.GetRootItem().SetAnchorOffsetX(e.X), this.Ugo?.GetRootItem().SetAnchorOffsetY(e.Y), this.Ugo?.SetUiActive(!0), this.Ugo?.RefreshView(t), !0
    }
    Agt(i) {
        var t;
        return !!i && (t = Vector2D_1.Vector2D.Create(), LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(i.pointerPosition, t), this.Ugo?.GetRootItem().SetAnchorOffsetX(t.X), this.Ugo?.GetRootItem().SetAnchorOffsetY(t.Y), this.yfC(t), !0)
    }
    yfC(i) {
        if (this.vfC) {
            i = this.CalcBoardRawColumnByPosition(i);
            if (!(void 0 === i && void 0 === this.m8C || void 0 !== i && void 0 !== this.m8C && i.Row === this.m8C.Row && i.Column === this.m8C.Column) && (this.m8C = i ? {
                    Row: i.Row,
                    Column: i.Column
                } : void 0, this.kZg?.ClearDragHighlight(), i)) {
                var t = TetrisUtils_1.TetrisUtils.FindAnchorOffset(this.vfC.Offsets),
                    e = i.Row - t.Row,
                    s = i.Column - t.Column;
                if (this.BZg.CanPlaceShape(this.vfC.Offsets, e, s)) {
                    var r = [];
                    for (const h of this.vfC.Offsets) r.push({
                        Row: e + h.Row,
                        Column: s + h.Column
                    });
                    var {
                        Rows: i,
                        Cols: t
                    } = this.BZg.GetClearAbleRowsAndColsIfPlace(r);
                    this.kZg?.ShowDragHighlight(r, this.vfC.ColorId, i, t)
                }
            }
        }
    }
    ER1(i, t, e) {
        if (this.kZg?.ClearDragHighlight(), this.vfC = void 0, this.m8C = void 0, this.UUC(), i && e) {
            var s = Vector2D_1.Vector2D.Create(),
                i = (LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(i.pointerPosition, s), this.CalcBoardRawColumnByPosition(s));
            if (this.Ugo?.SetUiActive(!1), !i) return !1;
            s = TetrisUtils_1.TetrisUtils.FindAnchorOffset(e.Offsets);
            this.BZg.OnPlayerDropShape(t, i.Row - s.Row, i.Column - s.Column)
        } else this.Ugo?.SetUiActive(!1);
        return !0
    }
    CalcBoardRawColumnByPosition(i) {
        var t = TerisDefine_1.BOARDROWS / 2,
            e = TerisDefine_1.BOARDCOLS / 2,
            e = Math.floor(i.X / this.cod.Width + e),
            t = Math.floor(t - i.Y / this.cod.Height);
        if (!(e < 0 || e >= TerisDefine_1.BOARDCOLS || t < 0 || t >= TerisDefine_1.BOARDROWS)) return {
            Row: t,
            Column: e
        }
    }
    UUC() {
        var i = !this.tTC && void 0 === this.vfC;
        for (const t of this.pRC) t.SetInteractAble(i)
    }
    nTC() {
        this.OaC?.SetUiActive(!0), this.GetItem(15)?.SetUIActive(!0), this.GetText(14)?.SetText(TetrisController_1.TetrisController.GetHighestScore().toString()), this.OaC.RefreshInfinite(this.BZg.GetCurrentScore())
    }
    l3e() {
        this.OaC?.SetUiActive(!0), this.OaC.Refresh(this.BZg.GetCurrentScore(), this.BZg.GetCurrentTarget().get(0))
    }
    FaC() {
        var i = this.BZg.GetCurrentTarget();
        if (i) {
            var t, e, s = [];
            for ([t, e] of i) s.push({
                GemId: t,
                CurrentGemCount: this.BZg.GetCurrentGem(t),
                TargetGemCount: e
            });
            this.qaC.RefreshByData(s)
        }
    }
    GetGrid(i) {
        var t = this.ddC.pop();
        return t ? (t.GetRootItem().K2_AttachToComponent(i, void 0, 0, 0, 0, !1), {
            Grid: t,
            IsNew: !1
        }) : {
            Grid: new TetrisGridPanel_1.TetrisGridPanel,
            IsNew: !0
        }
    }
    ReturnGrid(i) {
        var t;
        i.SetUiActive(!1), this.mdC && (t = i.GetRootItem()) && t.K2_AttachToComponent(this.mdC, void 0, 0, 0, 0, !1), this.ddC.push(i)
    }
    TetrisRewardClose() {
        UiManager_1.UiManager.CloseView("TetrisPlayView"), (TetrisUtils_1.TetrisUtils.IsHardLevel(this.BZg.GetCurrentConfig()) || TetrisUtils_1.TetrisUtils.IsEggLevel(this.BZg.GetCurrentConfig())) && UiManager_1.UiManager.CloseView("TetrisLevelDetailView")
    }
    HideCloseBtn() {
        this.lqe?.SetCloseBtnActive(!1)
    }
    ShowCloseBtn() {
        this.lqe?.SetCloseBtnActive(!0)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy();
        for (const i of this.ddC) i.Destroy();
        this.ddC = []
    }
    OpenLoseConfirm() {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(469);
        i.FunctionMap.set(1, () => {
            UiManager_1.UiManager.CloseView("TetrisPlayView"), 3 === this.BZg.GetGameMode() && TetrisController_1.TetrisController.SendCompleteRequest(this.BZg.GenInfiniteRequestMsg()), this.BZg.SendResultLogData(0)
        }), i.FunctionMap.set(2, () => {
            3 === this.BZg.GetGameMode() && TetrisController_1.TetrisController.SendCompleteRequest(this.BZg.GenInfiniteRequestMsg()), this.BZg.OnLoseReset()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        var t, e, s = i[0];
        return "Grid" === s ? (e = Number(i[1]), t = Number(i[2]), (e = this.kZg?.GetGridPanel(e, t)?.GetRootItem()) ? [e, e] : void 0) : "Shape" === s && (t = Number(i[1]), e = this.xZg?.GetItemByIndex(t)) ? [e, e] : void 0
    }
}
exports.TetrisPlayView = TetrisPlayView;
class TetrisScoreProgressPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.HFe = 0, this._Vf = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UITexture]
        ]
    }
    OnStart() {
        this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0
    }
    RefreshInfinite(i) {
        var t = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(0);
        this.SetSpriteByPath(t.TargetBgPath, this.GetSprite(1), !1), this.SetTextureByPath(t.TargetTextureBgPath, this.GetTexture(7)), this.SetSpriteByPath(t.TargetIconPath, this.GetSprite(0), !1), this.GetText(2)?.SetText(i.toString()), this.GetSprite(1).SetFillAmount(1), this.GetItem(3).SetUIActive(i > ControllerHolder_1.ControllerHolder.TetrisController.GetHighestScore()), i > this.HFe ? (this.GetItem(5).SetUIActive(!1), this.GetItem(5).SetUIActive(!0), this._Vf.PlayLevelSequenceByName("Up")) : this.GetItem(5).SetUIActive(!1), this.HFe = i
    }
    Refresh(i, t) {
        var e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(0),
            e = (this.SetSpriteByPath(e.TargetBgPath, this.GetSprite(1), !1), this.SetTextureByPath(e.TargetTextureBgPath, this.GetTexture(7)), this.SetSpriteByPath(e.TargetIconPath, this.GetSprite(0), !1), Math.min(i, t));
        this.GetText(2)?.SetText(e + "/" + t), this.GetSprite(1).SetFillAmount(i / t), i > this.HFe ? (this.GetItem(5).SetUIActive(!1), this.GetItem(5).SetUIActive(!0), this._Vf.PlayLevelSequenceByName("Up")) : this.GetItem(5).SetUIActive(!1), this.HFe = i
    }
}
exports.TetrisScoreProgressPanel = TetrisScoreProgressPanel;
class TetrisGemProgressGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.m_i = void 0, this._Vf = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UITexture]
        ]
    }
    OnStart() {
        this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(i, t, e) {
        var s = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(i.GemId),
            s = (this.SetSpriteByPath(s.TargetBgPath, this.GetSprite(1), !1), this.SetTextureByPath(s.TargetTextureBgPath, this.GetTexture(7)), this.SetSpriteByPath(s.TargetIconPath, this.GetSprite(0), !1), Math.min(i.CurrentGemCount, i.TargetGemCount));
        this.GetText(2)?.SetText(s + "/" + i?.TargetGemCount), this.GetSprite(1).SetFillAmount(i.CurrentGemCount / i.TargetGemCount), s > (this.m_i?.CurrentGemCount ?? 0) ? (this.GetItem(5).SetUIActive(!1), this.GetItem(5).SetUIActive(!0), this._Vf.PlayLevelSequenceByName("Up")) : this.GetItem(5).SetUIActive(!1), this.m_i = i
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0
    }
}
exports.TetrisGemProgressGrid = TetrisGemProgressGrid;
//# sourceMappingURL=TetrisPlayView.js.map