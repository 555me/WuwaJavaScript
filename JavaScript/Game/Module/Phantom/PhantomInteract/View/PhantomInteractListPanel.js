"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractListPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TickSystem_1 = require("../../../../../Core/Tick/TickSystem"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiEventSystemManager_1 = require("../../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    PhantomInteractListItem_1 = require("./PhantomInteractListItem"),
    PhantomInteractListLongPressPanel_1 = require("./PhantomInteractListLongPressPanel"),
    allTogItems = [0, 1, 2, 3, 4, 5, 6, 7];
class LongPressContext {
    constructor(t) {
        this.Param = t, this.zDf = 0, this.JDf = !1, this.ZDf = !1, this.j9i = 0, this.W9i = 0
    }
    Reset() {
        this.zDf = 0, this.ZDf = !1, this.JDf = !1
    }
    Start() {
        var t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0).GetWorldPointInPlane();
        this.j9i = t.X, this.W9i = t.Z
    }
    CheckIsMoved() {
        var t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0).GetWorldPointInPlane(),
            s = this.j9i - t.X,
            t = this.W9i - t.Z;
        return Math.abs(s) + Math.abs(t) > this.Param.InvalidMoveDistance
    }
    Update(t) {
        this.zDf += t;
        t = [!1, !1];
        return !this.JDf && this.zDf >= this.Param.BeforeLongPressThreshold && (this.JDf = !0, t[0] = !0), !this.ZDf && 1 <= this.LongPressProgress && (this.ZDf = !0, t[1] = !0), [t[0], t[1]]
    }
    IsBeforeLongPressThreshold() {
        return this.zDf < this.Param.BeforeLongPressThreshold
    }
    IsLongPressing() {
        return this.zDf >= this.Param.BeforeLongPressThreshold
    }
    get LongPressProgress() {
        var t = this.zDf - this.Param.BeforeLongPressThreshold,
            s = Math.max(this.Param.LongPressThreshold, .01);
        return Math.max(Math.min(t / s, 1), 0)
    }
}
class PhantomInteractListPanel extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.UseLongPress = t, this.hMf = [], this.lMf = void 0, this.eUf = void 0, this.tUf = void 0, this.iUf = TickSystem_1.TickSystem.InvalidId, this.rUf = void 0, this.OnClickCb = void 0, this.OnHoverCb = void 0, this.HRu = -1, this.oUf = () => {
            var [t, s] = this.tUf.Update(Time_1.Time.DeltaTime);
            this.tUf.IsBeforeLongPressThreshold() || (this.tUf.CheckIsMoved() ? (this.nUf(this.rUf), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "Long press cancelled due to movement")) : (t && this.T7i(), this.tUf.LongPressProgress < 1 ? (this.lMf?.SetUiActive(!0), this.lMf?.SetFillProgress(this.tUf.LongPressProgress)) : this.lMf?.SetUiActive(!1), s && this.OnHoverCb && this.rUf && this.OnHoverCb(this.rUf, !0)))
        }, this.rMf = t => {
            this.OnClickCb && this.OnClickCb(t)
        }, this._Mf = (t, s) => {
            this.OnHoverCb && this.OnHoverCb(t, s)
        }, this.sUf = t => {
            t.MonsterId <= 0 || (this.Gtd(), this.rUf = t, this.iUf = TickSystem_1.TickSystem.Add(this.oUf, "PhantomInteractDetailPressTick", 0, !0, void 0, !0).Id, this.tUf?.Reset(), this.tUf?.Start(), this.lMf?.SetFillProgress(0))
        }, this.nUf = t => {
            this.tUf.IsBeforeLongPressThreshold() ? this.OnClickCb && this.OnClickCb(t) : this.OnHoverCb && this.OnHoverCb(t, !1), this.Gtd(), this.rUf = void 0, this.lMf?.SetUiActive(!1), this.tUf.Reset()
        }, this.bsg = (t, s, e) => {
            s = s.ItemIndex === this.HRu;
            e !== s && t.SetSelected(s)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        for (const h of allTogItems) {
            var s = this.GetItem(h),
                e = new PhantomInteractListItem_1.PhantomInteractListItem;
            this.hMf.push(e), t.push(e.CreateByActorAsync(s.GetOwner()))
        }
        this.lMf = new PhantomInteractListLongPressPanel_1.PhantomInteractListLongPressPanel, t.push(this.lMf.CreateByActorAsync(this.GetItem(8).GetOwner())), await Promise.all(t);
        for (const r of this.hMf) r.SetUiActive(!0), this.UseLongPress ? (r.OnPointerDownCb = this.sUf, r.OnPointerUpCb = this.nUf) : (r.OnClickCb = this.rMf, r.OnHoverCb = this._Mf), r.OnToggleStateChangeCb = this.bsg;
        this.lMf.SetUiActive(!1);
        var i = PhantomInteractListPanel.aUf();
        this.eUf = i, this.tUf = new LongPressContext(i)
    }
    T7i() {
        var t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0),
            t = Vector2D_1.Vector2D.Create(t.X, t.Y),
            s = (t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromViewportToLGUICanvas(t.ToUeVector2D(!0))), this.eUf.OffsetX),
            e = this.eUf.OffsetY,
            s = t.X + s,
            t = t.Y + e;
        this.GetItem(8).SetLGUISpaceAbsolutePosition(new UE.Vector(s, t, 0))
    }
    Gtd() {
        this.iUf !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.iUf), this.iUf = TickSystem_1.TickSystem.InvalidId)
    }
    OnBeforeDestroy() {
        this.Gtd()
    }
    Refresh(s, e, i = !0) {
        for (let t = 0; t < this.hMf.length; t++) {
            var h = s[t];
            this.hMf[t].Refresh(h, e, i)
        }
    }
    SetSelectedItem(t) {
        this.HRu = t;
        for (const s of this.hMf) s.SetSelected(t === s.ItemIndex)
    }
    static aUf() {
        return {
            BeforeLongPressThreshold: CommonParamById_1.configCommonParamById.GetIntConfig("PhantomInteractBeforeLongPressTime") ?? 0,
            LongPressThreshold: CommonParamById_1.configCommonParamById.GetIntConfig("PhantomInteractLongPressTime") ?? 0,
            InvalidMoveDistance: CommonParamById_1.configCommonParamById.GetIntConfig("PhantomInteractLongPressMoveDistance") ?? 0,
            OffsetX: CommonParamById_1.configCommonParamById.GetFloatConfig("VisionScrollerOffsetX") ?? 0,
            OffsetY: CommonParamById_1.configCommonParamById.GetFloatConfig("VisionScrollerOffsetY") ?? 0
        }
    }
}
exports.PhantomInteractListPanel = PhantomInteractListPanel;
//# sourceMappingURL=PhantomInteractListPanel.js.map