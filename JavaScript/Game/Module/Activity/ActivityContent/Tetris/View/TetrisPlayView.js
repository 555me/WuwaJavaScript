"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisGemProgressGrid = exports.TetrisScoreProgressPanel = exports.TetrisPlayView = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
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
        super(...arguments), this.lqe = void 0, this.yZg = void 0, this.haC = void 0, this.Ugo = void 0, this.MZg = void 0, this.z0C = void 0, this.cod = void 0, this.laC = void 0, this.SZg = void 0, this.pDe = 0, this.UdC = void 0, this.cIC = void 0, this.mpC = !1, this.UpC = [], this.YuC = [], this.JuC = void 0, this.Xqe = () => {
            var i = new TetrisShapeBagGridView_1.TetrisShapeBagGridView;
            return i.OnViewBeginDrag = this.MR1.bind(this), i.OnViewDrag = this.Agt.bind(this), i.OnViewEndDrag = this.ER1.bind(this), i.SetPoolManager(this), this.UpC.push(i), i
        }, this._aC = () => {
            return new TetrisGemProgressGrid
        }, this.Vgt = () => {
            var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(470);
            i.IsEscViewTriggerCallBack = !1, i.FunctionMap.set(1, () => {
                this.SZg.DoResetTetris()
            }), i.FunctionMap.set(2, () => {
                var i;
                3 === this.SZg.GetGameMode() ? (TetrisController_1.TetrisController.SendCompleteRequest(this.SZg.GenInfiniteRequestMsg()), i = {
                    Score: this.SZg?.GetCurrentScore() ?? 0,
                    IsQuit: !0
                }, UiManager_1.UiManager.OpenView("TetrisTipsEndLessEndView", i)) : UiManager_1.UiManager.CloseView("TetrisPlayView"), this.SZg.SendResultLogData(2)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        }, this.pcr = () => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.SZg.GetCurrentConfig().HelpId)
        }, this.g3e = i => {
            TetrisUtils_1.TetrisUtils.IsActivityLevel(this.SZg.GetCurrentConfig()) && i.has(ActivityTetrisController_1.ActivityTetrisController.ActivityId) && ControllerHolder_1.ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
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
        this.MZg = new TetrisBoardPanel_1.TetrisBoardPanel, await this.MZg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), this.Ugo = new TetrisDragItemPanel_1.TetrisDragItemPanel, await this.Ugo.CreateByActorAsync(this.GetItem(8).GetOwner()), this.laC = new TetrisScoreProgressPanel, await this.laC.CreateByActorAsync(this.GetItem(13).GetOwner()), this.z0C = new TetrisComboPanel_1.TetrisComboPanel, await this.z0C.CreateByActorAsync(this.GetItem(16).GetOwner())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnStart() {
        this.pDe = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.Vgt), this.lqe.SetHelpCallBack(this.pcr), this.JuC = this.GetItem(2), this.yZg = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.Xqe), this.haC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(12), this._aC), this.cod = {
            Width: this.GetItem(5).GetWidth(),
            Height: this.GetItem(5).GetHeight()
        }, this.SZg = new TetrisPlayController_1.TetrisPlayController, this.SZg.OnDataUpdate = this.EZg.bind(this), this.SZg.OnRefillHandShapes = () => {
            for (const i of this.UpC) i.PlayRefreshAnimation()
        }, this.SZg.OnPlaceAnimation = this.sfC.bind(this), this.SZg.OnRemoveAnimation = this.afC.bind(this), this.SZg.OnCleanAnimation = this.hfC.bind(this), this.SZg.OnLoseBoardAnimation = i => {
            this.UdC && (this.MZg?.ClearDragHighlight(), this.UdC = void 0, this.Ugo?.SetUiActive(!1)), this.mpC = !0, this.USC(), this.MZg?.PlayLoseRefreshAnimation(this.SZg.GetGridModel(), () => {
                i(), this.mpC = !1, this.USC()
            })
        }, this.SZg.OnCombo = this.ryC.bind(this), this.SZg.InitLevel(this.pDe), this.SZg.RefillHandShapes()
    }
    sfC(i, t) {
        this.MZg?.PlayPlaceAnimation(i, t)
    }
    afC(i, t, e, s, r, h) {
        this.mpC = !0, this.USC();
        this.MZg?.PlayRemoveAnimation(i, t, e, s, () => {
            this.z0C?.SetUiActive(!1), h?.(), r || (this.mpC = !1, this.USC())
        })
    }
    hfC(i) {
        this.mpC = !0, this.USC(), this.MZg?.PlayCleanAnimation(() => {
            i?.(), this.mpC = !1, this.USC()
        })
    }
    ryC(i) {
        this.oyC(i.ClearedRows, i.ClearedCols), this.z0C?.Refresh(i)
    }
    oyC(e, s) {
        if (this.z0C && this.cod) {
            var r = (TerisDefine_1.BOARDROWS - 1) / 2,
                h = (TerisDefine_1.BOARDCOLS - 1) / 2;
            let i = 0,
                t = 0;
            0 < e.length ? (e = (e = [...e].sort((i, t) => i - t))[Math.floor(e.length / 2)], i = 0, e = -(e - r) * this.cod.Height, r = 2 * (Math.random() - .5) * this.cod.Height, t = e + r) : 0 < s.length && (r = (e = [...s].sort((i, t) => i - t))[Math.floor(e.length / 2)], t = 0, s = (r - h) * this.cod.Width, e = 2 * (Math.random() - .5) * this.cod.Width, i = s + e), this.z0C.GetRootItem().SetAnchorOffsetX(i), this.z0C.GetRootItem().SetAnchorOffsetY(t)
        }
    }
    OnBeforeShow() {
        this.d7s(), 3 !== this.SZg.GetGameMode() && UiManager_1.UiManager.OpenView("TetrisTipsTargetView", this.SZg.GetCurrentTarget()), this.EZg(!0)
    }
    RefreshEndlessLoading() {
        UiManager_1.UiManager.OpenView("TetrisTipsEndLessStartView")
    }
    d7s() {
        var i = this.SZg.GetCurrentConfig()?.BlockNum;
        2 === i ? (this.GetItem(9).SetUIActive(!0), this.GetItem(10).SetUIActive(!1), this.GetItem(11).SetUIActive(!1)) : 3 === i ? (this.GetItem(10).SetUIActive(!0), this.GetItem(9).SetUIActive(!1), this.GetItem(11).SetUIActive(!1)) : 4 === i && (this.GetItem(11).SetUIActive(!0), this.GetItem(9).SetUIActive(!1), this.GetItem(10).SetUIActive(!1))
    }
    GetTetrisPlayController() {
        return this.SZg
    }
    bqe(i) {
        this.yZg.RefreshByData(i)
    }
    IZg(i, t, e = !1) {
        this.MZg.RefreshView(i, t, e)
    }
    EZg(i = !1, t = !1) {
        var e = this.SZg.GetGridModel(),
            s = this.SZg.GetHandShapes();
        this.bqe(s), this.IZg(e, i, t), 1 === this.SZg.GetGameMode() ? this.l3e() : 2 === this.SZg.GetGameMode() ? this.uaC() : 3 === this.SZg.GetGameMode() && this.ppC()
    }
    MR1(i, t) {
        if (!i) return !1;
        if (!t) return !1;
        this.UdC = t, this.USC();
        var e = Vector2D_1.Vector2D.Create();
        return LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(i.pointerPosition, e), this.Ugo?.GetRootItem().SetAnchorOffsetX(e.X), this.Ugo?.GetRootItem().SetAnchorOffsetY(e.Y), this.Ugo?.SetUiActive(!0), this.Ugo?.RefreshView(t), !0
    }
    Agt(i) {
        var t;
        return !!i && (t = Vector2D_1.Vector2D.Create(), LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(i.pointerPosition, t), this.Ugo?.GetRootItem().SetAnchorOffsetX(t.X), this.Ugo?.GetRootItem().SetAnchorOffsetY(t.Y), this.xdC(t), !0)
    }
    xdC(i) {
        if (this.UdC) {
            i = this.CalcBoardRawColumnByPosition(i);
            if (!(void 0 === i && void 0 === this.cIC || void 0 !== i && void 0 !== this.cIC && i.Row === this.cIC.Row && i.Column === this.cIC.Column) && (this.cIC = i ? {
                    Row: i.Row,
                    Column: i.Column
                } : void 0, this.MZg?.ClearDragHighlight(), i)) {
                var t = TetrisUtils_1.TetrisUtils.FindAnchorOffset(this.UdC.Offsets),
                    e = i.Row - t.Row,
                    s = i.Column - t.Column;
                if (this.SZg.CanPlaceShape(this.UdC.Offsets, e, s)) {
                    var r = [];
                    for (const h of this.UdC.Offsets) r.push({
                        Row: e + h.Row,
                        Column: s + h.Column
                    });
                    var {
                        Rows: i,
                        Cols: t
                    } = this.SZg.GetClearAbleRowsAndColsIfPlace(r);
                    this.MZg?.ShowDragHighlight(r, this.UdC.ColorId, i, t)
                }
            }
        }
    }
    ER1(i, t, e) {
        if (this.MZg?.ClearDragHighlight(), this.UdC = void 0, this.cIC = void 0, this.USC(), i && e) {
            var s = Vector2D_1.Vector2D.Create(),
                i = (LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(i.pointerPosition, s), this.CalcBoardRawColumnByPosition(s));
            if (this.Ugo?.SetUiActive(!1), !i) return !1;
            s = TetrisUtils_1.TetrisUtils.FindAnchorOffset(e.Offsets);
            this.SZg.OnPlayerDropShape(t, i.Row - s.Row, i.Column - s.Column)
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
    USC() {
        var i = !this.mpC && void 0 === this.UdC;
        for (const t of this.UpC) t.SetInteractAble(i)
    }
    ppC() {
        this.laC?.SetUiActive(!0), this.GetItem(15)?.SetUIActive(!0), this.GetText(14)?.SetText(TetrisController_1.TetrisController.GetHighestScore().toString()), this.laC.RefreshInfinite(this.SZg.GetCurrentScore())
    }
    l3e() {
        this.laC?.SetUiActive(!0), this.laC.Refresh(this.SZg.GetCurrentScore(), this.SZg.GetCurrentTarget().get(0))
    }
    uaC() {
        var i = this.SZg.GetCurrentTarget();
        if (i) {
            var t, e, s = [];
            for ([t, e] of i) s.push({
                GemId: t,
                CurrentGemCount: this.SZg.GetCurrentGem(t),
                TargetGemCount: e
            });
            this.haC.RefreshByData(s)
        }
    }
    GetGrid(i) {
        var t = this.YuC.pop();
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
        i.SetUiActive(!1), this.JuC && (t = i.GetRootItem()) && t.K2_AttachToComponent(this.JuC, void 0, 0, 0, 0, !1), this.YuC.push(i)
    }
    TetrisRewardClose() {
        UiManager_1.UiManager.CloseView("TetrisPlayView"), (TetrisUtils_1.TetrisUtils.IsHardLevel(this.SZg.GetCurrentConfig()) || TetrisUtils_1.TetrisUtils.IsEggLevel(this.SZg.GetCurrentConfig())) && UiManager_1.UiManager.CloseView("TetrisLevelDetailView")
    }
    HideCloseBtn() {
        this.lqe?.SetCloseBtnActive(!1)
    }
    ShowCloseBtn() {
        this.lqe?.SetCloseBtnActive(!0)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy();
        for (const i of this.YuC) i.Destroy();
        this.YuC = []
    }
    OpenLoseConfirm() {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(469);
        i.FunctionMap.set(1, () => {
            UiManager_1.UiManager.CloseView("TetrisPlayView"), 3 === this.SZg.GetGameMode() && TetrisController_1.TetrisController.SendCompleteRequest(this.SZg.GenInfiniteRequestMsg()), this.SZg.SendResultLogData(0)
        }), i.FunctionMap.set(2, () => {
            3 === this.SZg.GetGameMode() && TetrisController_1.TetrisController.SendCompleteRequest(this.SZg.GenInfiniteRequestMsg()), this.SZg.OnLoseReset()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        var t, e, s = i[0];
        return "Grid" === s ? (e = Number(i[1]), t = Number(i[2]), (e = this.MZg?.GetGridPanel(e, t)?.GetRootItem()) ? [e, e] : void 0) : "Shape" === s && (t = Number(i[1]), e = this.yZg?.GetItemByIndex(t)) ? [e, e] : void 0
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