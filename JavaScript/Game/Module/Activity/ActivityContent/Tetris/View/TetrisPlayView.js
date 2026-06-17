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
        super(...arguments), this.lqe = void 0, this.jeC = void 0, this.KhC = void 0, this.Ugo = void 0, this
            .WeC = void 0, this.EUC = void 0, this.cod = void 0, this.QhC = void 0, this.$eC = void 0, this
            .pDe = 0, this.jpC = void 0, this.zHC = void 0, this.KbC = !1, this.xwC = [], this.qgC = [], this
            .OgC = void 0, this.Xqe = () => {
                var i = new TetrisShapeBagGridView_1.TetrisShapeBagGridView;
                return i.OnViewBeginDrag = this.MR1.bind(this), i.OnViewDrag = this.Agt.bind(this), i
                    .OnViewEndDrag = this.ER1.bind(this), i.SetPoolManager(this), this.xwC.push(i), i
            }, this.XhC = () => {
                return new TetrisGemProgressGrid
            }, this.Vgt = () => {
                var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(470);
                i.IsEscViewTriggerCallBack = !1, i.FunctionMap.set(1, () => {
                    this.$eC.DoResetTetris()
                }), i.FunctionMap.set(2, () => {
                    var i;
                    3 === this.$eC.GetGameMode() ? (TetrisController_1.TetrisController
                            .SendCompleteRequest(this.$eC.GenInfiniteRequestMsg()), i = {
                                Score: this.$eC?.GetCurrentScore() ?? 0,
                                IsQuit: !0
                            }, UiManager_1.UiManager.OpenView("TetrisTipsEndLessEndView", i)) :
                        UiManager_1.UiManager.CloseView("TetrisPlayView"), this.$eC.SendResultLogData(2)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
            }, this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.$eC.GetCurrentConfig()
                    .HelpId)
            }, this.g3e = i => {
                TetrisUtils_1.TetrisUtils.IsActivityLevel(this.$eC.GetCurrentConfig()) && i.has(
                        ActivityTetrisController_1.ActivityTetrisController.ActivityId) && ControllerHolder_1
                    .ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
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
        this.WeC = new TetrisBoardPanel_1.TetrisBoardPanel, await this.WeC.CreateThenShowByActorAsync(this
                .GetItem(4)
                .GetOwner()), this.Ugo = new TetrisDragItemPanel_1.TetrisDragItemPanel, await this.Ugo
            .CreateByActorAsync(this.GetItem(8)
                .GetOwner()), this.QhC = new TetrisScoreProgressPanel, await this.QhC.CreateByActorAsync(this
                .GetItem(13)
                .GetOwner()), this.EUC = new TetrisComboPanel_1.TetrisComboPanel, await this.EUC
            .CreateByActorAsync(this.GetItem(16)
                .GetOwner())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnStart() {
        this.pDe = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe
            .SetCloseCallBack(this.Vgt), this.lqe.SetHelpCallBack(this.pcr), this.OgC = this.GetItem(2), this
            .jeC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.Xqe), this.KhC =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(12), this.XhC), this.cod = {
                Width: this.GetItem(5)
                    .GetWidth(),
                Height: this.GetItem(5)
                    .GetHeight()
            }, this.$eC = new TetrisPlayController_1.TetrisPlayController, this.$eC.OnDataUpdate = this.KeC
            .bind(this), this.$eC.OnRefillHandShapes = () => {
                for (const i of this.xwC) i.PlayRefreshAnimation()
            }, this.$eC.OnPlaceAnimation = this.xSC.bind(this), this.$eC.OnRemoveAnimation = this.BSC.bind(
            this), this.$eC.OnCleanAnimation = this.kSC.bind(this), this.$eC.OnLoseBoardAnimation = i => {
                this.jpC && (this.WeC?.ClearDragHighlight(), this.jpC = void 0, this.Ugo?.SetUiActive(!1)), this
                    .KbC = !0, this.ykC(), this.WeC?.PlayLoseRefreshAnimation(this.$eC.GetGridModel(), () => {
                        i(), this.KbC = !1, this.ykC()
                    })
            }, this.$eC.OnCombo = this.IUC.bind(this), this.$eC.InitLevel(this.pDe), this.$eC.RefillHandShapes()
    }
    xSC(i, t) {
        this.WeC?.PlayPlaceAnimation(i, t)
    }
    BSC(i, t, e, s, r, h) {
        this.KbC = !0, this.ykC();
        this.WeC?.PlayRemoveAnimation(i, t, e, s, () => {
            this.EUC?.SetUiActive(!1), h?.(), r || (this.KbC = !1, this.ykC())
        })
    }
    kSC(i) {
        this.KbC = !0, this.ykC(), this.WeC?.PlayCleanAnimation(() => {
            i?.(), this.KbC = !1, this.ykC()
        })
    }
    IUC(i) {
        this.TUC(i.ClearedRows, i.ClearedCols), this.EUC?.Refresh(i)
    }
    TUC(e, s) {
        if (this.EUC && this.cod) {
            var r = (TerisDefine_1.BOARDROWS - 1) / 2,
                h = (TerisDefine_1.BOARDCOLS - 1) / 2;
            let i = 0,
                t = 0;
            0 < e.length ? (e = (e = [...e].sort((i, t) => i - t))[Math.floor(e.length / 2)], i = 0, e = -(e -
                    r) * this.cod.Height, r = 2 * (Math.random() - .5) * this.cod.Height, t = e + r) : 0 < s
                .length && (r = (e = [...s].sort((i, t) => i - t))[Math.floor(e.length / 2)], t = 0, s = (r -
                    h) * this.cod.Width, e = 2 * (Math.random() - .5) * this.cod.Width, i = s + e), this.EUC
                .GetRootItem()
                .SetAnchorOffsetX(i), this.EUC.GetRootItem()
                .SetAnchorOffsetY(t)
        }
    }
    OnBeforeShow() {
        this.d7s(), 3 !== this.$eC.GetGameMode() && UiManager_1.UiManager.OpenView("TetrisTipsTargetView", this
            .$eC.GetCurrentTarget());
        const t = this.$eC.GetCurrentConfig();
        var i = t?.FlowId,
            e = !!i && 0 < i.length;
        this.$eC.SetUseDialogWinOnly(e), e && (e = {
            FlowId: i,
            Condition: t?.ConditionGroup,
            ParentViewId: this.GetViewId(),
            OnAllShownCallback: () => {
                var i = t?.Id;
                i && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnArcadeGameplayFinish, IQuest_1.EArcadeGameplayType.TetrisBoardGame, i
                    ), UiManager_1.UiManager.CloseView("TetrisPlayView"))
            }
        }, UiManager_1.UiManager.OpenView("ChatPopView", e)), this.KeC(!0)
    }
    RefreshEndlessLoading() {
        3 === this.$eC.GetGameMode() ? UiManager_1.UiManager.OpenView("TetrisTipsEndLessStartView") :
            UiManager_1.UiManager.OpenView("TetrisTipsTargetView", this.$eC.GetCurrentTarget())
    }
    d7s() {
        var i = this.$eC.GetCurrentConfig()
            ?.BlockNum;
        2 === i ? (this.GetItem(9)
            .SetUIActive(!0), this.GetItem(10)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1)) : 3 === i ? (this.GetItem(10)
            .SetUIActive(!0), this.GetItem(9)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1)) : 4 === i && (this.GetItem(11)
            .SetUIActive(!0), this.GetItem(9)
            .SetUIActive(!1), this.GetItem(10)
            .SetUIActive(!1))
    }
    GetTetrisPlayController() {
        return this.$eC
    }
    bqe(i) {
        this.jeC.RefreshByData(i)
    }
    QeC(i, t, e = !1) {
        this.WeC.RefreshView(i, t, e)
    }
    KeC(i = !1, t = !1) {
        var e = this.$eC.GetGridModel(),
            s = this.$eC.GetHandShapes();
        this.bqe(s), this.QeC(e, i, t), 1 === this.$eC.GetGameMode() ? this.l3e() : 2 === this.$eC
        .GetGameMode() ? this.YhC() : 3 === this.$eC.GetGameMode() && this.zbC()
    }
    MR1(i, t) {
        if (!i) return !1;
        if (!t) return !1;
        this.jpC = t, this.ykC();
        var e = Vector2D_1.Vector2D.Create();
        return LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(i.pointerPosition, e), this.Ugo
            ?.GetRootItem()
            .SetAnchorOffsetX(e.X), this.Ugo?.GetRootItem()
            .SetAnchorOffsetY(e.Y), this.Ugo?.SetUiActive(!0), this.Ugo?.RefreshView(t), !0
    }
    Agt(i) {
        var t;
        return !!i && (t = Vector2D_1.Vector2D.Create(), LguiUtil_1.LguiUtil
            .ConvertPointerPositionToLguiCenterPosition(i.pointerPosition, t), this.Ugo?.GetRootItem()
            .SetAnchorOffsetX(t.X), this.Ugo?.GetRootItem()
            .SetAnchorOffsetY(t.Y), this.$pC(t), !0)
    }
    $pC(i) {
        if (this.jpC) {
            i = this.CalcBoardRawColumnByPosition(i);
            if (!(void 0 === i && void 0 === this.zHC || void 0 !== i && void 0 !== this.zHC && i.Row === this
                    .zHC.Row && i.Column === this.zHC.Column) && (this.zHC = i ? {
                    Row: i.Row,
                    Column: i.Column
                } : void 0, this.WeC?.ClearDragHighlight(), i)) {
                var t = TetrisUtils_1.TetrisUtils.FindAnchorOffset(this.jpC.Offsets),
                    e = i.Row - t.Row,
                    s = i.Column - t.Column;
                if (this.$eC.CanPlaceShape(this.jpC.Offsets, e, s)) {
                    var r = [];
                    for (const h of this.jpC.Offsets) r.push({
                        Row: e + h.Row,
                        Column: s + h.Column
                    });
                    var {
                        Rows: i,
                        Cols: t
                    } = this.$eC.GetClearAbleRowsAndColsIfPlace(r);
                    this.WeC?.ShowDragHighlight(r, this.jpC.ColorId, i, t)
                }
            }
        }
    }
    ER1(i, t, e) {
        if (this.WeC?.ClearDragHighlight(), this.jpC = void 0, this.zHC = void 0, this.ykC(), i && e) {
            var s = Vector2D_1.Vector2D.Create(),
                i = (LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(i.pointerPosition, s), this
                    .CalcBoardRawColumnByPosition(s));
            if (this.Ugo?.SetUiActive(!1), !i) return !1;
            s = TetrisUtils_1.TetrisUtils.FindAnchorOffset(e.Offsets);
            this.$eC.OnPlayerDropShape(t, i.Row - s.Row, i.Column - s.Column)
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
    ykC() {
        var i = !this.KbC && void 0 === this.jpC;
        for (const t of this.xwC) t.SetInteractAble(i)
    }
    zbC() {
        this.QhC?.SetUiActive(!0), this.GetItem(15)
            ?.SetUIActive(!0), this.GetText(14)
            ?.SetText(TetrisController_1.TetrisController.GetHighestScore()
                .toString()), this.QhC.RefreshInfinite(this.$eC.GetCurrentScore())
    }
    l3e() {
        this.QhC?.SetUiActive(!0), this.QhC.Refresh(this.$eC.GetCurrentScore(), this.$eC.GetCurrentTarget()
            .get(0))
    }
    YhC() {
        var i = this.$eC.GetCurrentTarget();
        if (i) {
            var t, e, s = [];
            for ([t, e] of i) s.push({
                GemId: t,
                CurrentGemCount: this.$eC.GetCurrentGem(t),
                TargetGemCount: e
            });
            this.KhC.RefreshByData(s)
        }
    }
    GetGrid(i) {
        var t = this.qgC.pop();
        return t ? (t.GetRootItem()
            .K2_AttachToComponent(i, void 0, 0, 0, 0, !1), {
                Grid: t,
                IsNew: !1
            }) : {
            Grid: new TetrisGridPanel_1.TetrisGridPanel,
            IsNew: !0
        }
    }
    ReturnGrid(i) {
        var t;
        i.SetUiActive(!1), this.OgC && (t = i.GetRootItem()) && t.K2_AttachToComponent(this.OgC, void 0, 0, 0,
            0, !1), this.qgC.push(i)
    }
    TetrisRewardClose() {
        UiManager_1.UiManager.CloseView("TetrisPlayView"), (TetrisUtils_1.TetrisUtils.IsHardLevel(this.$eC
                .GetCurrentConfig()) || TetrisUtils_1.TetrisUtils.IsEggLevel(this.$eC.GetCurrentConfig())) &&
            UiManager_1.UiManager.CloseView("TetrisLevelDetailView")
    }
    HideCloseBtn() {
        this.lqe?.SetCloseBtnActive(!1)
    }
    ShowCloseBtn() {
        this.lqe?.SetCloseBtnActive(!0)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.$eC && this.$eC.ClearCallBack();
        for (const i of this.qgC) i.Destroy();
        this.qgC = []
    }
    OpenLoseConfirm() {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(469);
        i.FunctionMap.set(1, () => {
            UiManager_1.UiManager.CloseView("TetrisPlayView"), 3 === this.$eC.GetGameMode() &&
                TetrisController_1.TetrisController.SendCompleteRequest(this.$eC
                .GenInfiniteRequestMsg()), this.$eC.SendResultLogData(0)
        }), i.FunctionMap.set(2, () => {
            3 === this.$eC.GetGameMode() && TetrisController_1.TetrisController.SendCompleteRequest(this
                .$eC.GenInfiniteRequestMsg()), this.$eC.OnLoseReset()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        var t, e, s = i[0];
        return "Grid" === s ? (e = Number(i[1]), t = Number(i[2]), (e = this.WeC?.GetGridPanel(e, t)
            ?.GetRootItem()) ? [e, e] : void 0) : "Shape" === s && (t = Number(i[1]), e = this.jeC
            ?.GetItemByIndex(t)) ? [e, e] : void 0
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
        this.SetSpriteByPath(t.TargetBgPath, this.GetSprite(1), !1), this.SetTextureByPath(t
                .TargetTextureBgPath, this.GetTexture(7)), this.SetSpriteByPath(t.TargetIconPath, this
                .GetSprite(0), !1), this.GetText(2)
            ?.SetText(i.toString()), this.GetSprite(1)
            .SetFillAmount(1), this.GetItem(3)
            .SetUIActive(i > ControllerHolder_1.ControllerHolder.TetrisController.GetHighestScore()), i > this
            .HFe ? (this.GetItem(5)
                .SetUIActive(!1), this.GetItem(5)
                .SetUIActive(!0), this._Vf.PlayLevelSequenceByName("Up")) : this.GetItem(5)
            .SetUIActive(!1), this.HFe = i
    }
    Refresh(i, t) {
        var e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(0),
            e = (this.SetSpriteByPath(e.TargetBgPath, this.GetSprite(1), !1), this.SetTextureByPath(e
                .TargetTextureBgPath, this.GetTexture(7)), this.SetSpriteByPath(e.TargetIconPath, this
                .GetSprite(0), !1), Math.min(i, t));
        this.GetText(2)
            ?.SetText(e + "/" + t), this.GetSprite(1)
            .SetFillAmount(i / t), i > this.HFe ? (this.GetItem(5)
                .SetUIActive(!1), this.GetItem(5)
                .SetUIActive(!0), this._Vf.PlayLevelSequenceByName("Up")) : this.GetItem(5)
            .SetUIActive(!1), this.HFe = i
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
            s = (this.SetSpriteByPath(s.TargetBgPath, this.GetSprite(1), !1), this.SetTextureByPath(s
                .TargetTextureBgPath, this.GetTexture(7)), this.SetSpriteByPath(s.TargetIconPath, this
                .GetSprite(0), !1), Math.min(i.CurrentGemCount, i.TargetGemCount));
        this.GetText(2)
            ?.SetText(s + "/" + i?.TargetGemCount), this.GetSprite(1)
            .SetFillAmount(i.CurrentGemCount / i.TargetGemCount), s > (this.m_i?.CurrentGemCount ?? 0) ? (this
                .GetItem(5)
                .SetUIActive(!1), this.GetItem(5)
                .SetUIActive(!0), this._Vf.PlayLevelSequenceByName("Up")) : this.GetItem(5)
            .SetUIActive(!1), this.m_i = i
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0
    }
}
exports.TetrisGemProgressGrid = TetrisGemProgressGrid;
//# sourceMappingURL=TetrisPlayView.js.map
