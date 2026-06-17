"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisShapeBagGridView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    LguiEventSystemManager_1 = require("../../../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    TetrisShapePanel_1 = require("./TetrisShapePanel");
class TetrisShapeBagGridView extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.bjo = void 0, this.Pe = void 0, this.Xy = -1, this.GgC = void 0, this._Vf =
            void 0, this.fWC = !1, this.CWC = !1, this.HWC = !1, this.OnViewBeginDrag = void 0, this
            .OnViewDrag = void 0, this.OnViewEndDrag = void 0, this.MR1 = (t, i = !1) => !!this.Dfd() && (!(!
                this.fWC || i) || (this.HWC = !1, this.bjo?.SetUiActive(!1), !!this.OnViewBeginDrag && this
                .OnViewBeginDrag(t, this.Pe))), this.Agt = t => !!this.OnViewDrag && this.OnViewDrag(t), this
            .ER1 = t => {
                if (this.HWC) return !1;
                this.HWC = !0, this.bjo?.SetUiActive(!0);
                t = this.CWC ? void 0 : t;
                return this.CWC = !1, !!this.OnViewEndDrag && this.OnViewEndDrag(t, this.Xy, this.Pe)
            }, this.Ngo = () => {
                var t, i;
                this.fWC ? (this.fWC = !1, (t = UiManager_1.UiManager.GetViewByName("TetrisPlayView")) && t
                    .ShowCloseBtn(), t = LguiEventSystemManager_1.LguiEventSystemManager
                    .GetPointerEventData(0), this.ER1(t)) : (this.fWC = ControllerHolder_1.ControllerHolder
                    .UiNavigationNewController.IsNavigationMousePositionDragging(), this.fWC && (t =
                        LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0), (i =
                            UiManager_1.UiManager.GetViewByName("TetrisPlayView")) && i.HideCloseBtn(), this
                        .MR1(t, !0), this.Agt(t)))
            }, this.GFo = () => {
                var t;
                this.fWC && (this.fWC = !1, (t = UiManager_1.UiManager.GetViewByName("TetrisPlayView")) && t
                    .ShowCloseBtn(), t = LguiEventSystemManager_1.LguiEventSystemManager
                    .GetPointerEventData(0), this.ER1(t))
            }, this.pWC = () => {
                var t;
                this.fWC && (this.fWC = !1, this.CWC = !0, (t = UiManager_1.UiManager.GetViewByName(
                        "TetrisPlayView")) && t.ShowCloseBtn(), t = LguiEventSystemManager_1
                    .LguiEventSystemManager.GetPointerEventData(0), this.ER1(t))
            }
    }
    SetPoolManager(t) {
        this.GgC = t, this.bjo && this.bjo.SetPoolManager(t)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.bjo = new TetrisShapePanel_1.TetrisShapePanel, await this.bjo.CreateThenShowByActorAsync(this
            .GetItem(1)
            .GetOwner()), this.GgC && this.bjo.SetPoolManager(this.GgC)
    }
    OnStart() {
        this.GetButton(0)
            ?.OnPointerBeginDragCallBack.Bind(this.MR1), this.GetButton(0)
            ?.OnPointerDragCallBack.Bind(this.Agt), this.GetButton(0)
            ?.OnPointerEndDragCallBack.Bind(this.ER1), this.GetButton(0)
            ?.OnPointDownCallBack.Bind(this.Ngo), this.GetButton(0)
            ?.OnPointUpCallBack.Bind(this.GFo), this.GetButton(0)
            ?.OnPointCancelCallBack.Bind(this.GFo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnMotorMusicSortDragCancel, this.pWC), this._Vf = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem)
    }
    PlayRefreshAnimation() {
        this._Vf.PlayLevelSequenceByName("Refresh")
    }
    Refresh(t, i, e) {
        this.Pe = t, this.Xy = e, this.bjo.RefreshView(t), this.WpC()
    }
    WpC() {
        var t = this.GetButton(0);
        t && t.RootUIComp.SetRaycastTarget(void 0 !== this.Pe)
    }
    SetInteractAble(t) {
        var i = this.GetButton(0);
        i && i.RootUIComp.SetRaycastTarget(t && void 0 !== this.Pe)
    }
    Dfd() {
        return void 0 !== this.Pe
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0, this.fWC = !1, EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.OnMotorMusicSortDragCancel, this.pWC)
    }
}
exports.TetrisShapeBagGridView = TetrisShapeBagGridView;
//# sourceMappingURL=TetrisShapeBagGridView.js.map
