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
        this.Param = t, this.wwf = 0, this.Rwf = !1, this.Lwf = !1, this.j9i = 0, this.W9i = 0
    }
    Reset() {
        this.wwf = 0, this.Lwf = !1, this.Rwf = !1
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
        this.wwf += t;
        t = [!1, !1];
        return !this.Rwf && this.wwf >= this.Param.BeforeLongPressThreshold && (this.Rwf = !0, t[0] = !0), !this.Lwf && 1 <= this.LongPressProgress && (this.Lwf = !0, t[1] = !0), [t[0], t[1]]
    }
    IsBeforeLongPressThreshold() {
        return this.wwf < this.Param.BeforeLongPressThreshold
    }
    IsLongPressing() {
        return this.wwf >= this.Param.BeforeLongPressThreshold
    }
    get LongPressProgress() {
        var t = this.wwf - this.Param.BeforeLongPressThreshold,
            s = Math.max(this.Param.LongPressThreshold, .01);
        return Math.max(Math.min(t / s, 1), 0)
    }
}
class PhantomInteractListPanel extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.UseLongPress = t, this.Egf = [], this.Igf = void 0, this.Pwf = void 0, this.Awf = void 0, this.Dwf = TickSystem_1.TickSystem.InvalidId, this.Uwf = void 0, this.OnClickCb = void 0, this.OnHoverCb = void 0, this.HRu = -1, this.xwf = () => {
            var [t, s] = this.Awf.Update(Time_1.Time.DeltaTime);
            this.Awf.IsBeforeLongPressThreshold() || (this.Awf.CheckIsMoved() ? (this.Bwf(this.Uwf), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "Long press cancelled due to movement")) : (t && this.T7i(), this.Awf.LongPressProgress < 1 ? (this.Igf?.SetUiActive(!0), this.Igf?.SetFillProgress(this.Awf.LongPressProgress)) : this.Igf?.SetUiActive(!1), s && this.OnHoverCb && this.Uwf && this.OnHoverCb(this.Uwf, !0)))
        }, this.pgf = t => {
            this.OnClickCb && this.OnClickCb(t)
        }, this.Tgf = (t, s) => {
            this.OnHoverCb && this.OnHoverCb(t, s)
        }, this.kwf = t => {
            t.MonsterId <= 0 || (this.Gtd(), this.Uwf = t, this.Dwf = TickSystem_1.TickSystem.Add(this.xwf, "PhantomInteractDetailPressTick", 0, !0, void 0, !0).Id, this.Awf?.Reset(), this.Awf?.Start(), this.Igf?.SetFillProgress(0))
        }, this.Bwf = t => {
            this.Awf.IsBeforeLongPressThreshold() ? this.OnClickCb && this.OnClickCb(t) : this.OnHoverCb && this.OnHoverCb(t, !1), this.Gtd(), this.Uwf = void 0, this.Igf?.SetUiActive(!1), this.Awf.Reset()
        }, this.sQf = (t, s, e) => {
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
            this.Egf.push(e), t.push(e.CreateByActorAsync(s.GetOwner()))
        }
        this.Igf = new PhantomInteractListLongPressPanel_1.PhantomInteractListLongPressPanel, t.push(this.Igf.CreateByActorAsync(this.GetItem(8).GetOwner())), await Promise.all(t);
        for (const r of this.Egf) r.SetUiActive(!0), this.UseLongPress ? (r.OnPointerDownCb = this.kwf, r.OnPointerUpCb = this.Bwf) : (r.OnClickCb = this.pgf, r.OnHoverCb = this.Tgf), r.OnToggleStateChangeCb = this.sQf;
        this.Igf.SetUiActive(!1);
        var i = PhantomInteractListPanel.qwf();
        this.Pwf = i, this.Awf = new LongPressContext(i)
    }
    T7i() {
        var t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0),
            t = Vector2D_1.Vector2D.Create(t.X, t.Y),
            s = (t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromViewportToLGUICanvas(t.ToUeVector2D(!0))), this.Pwf.OffsetX),
            e = this.Pwf.OffsetY,
            s = t.X + s,
            t = t.Y + e;
        this.GetItem(8).SetLGUISpaceAbsolutePosition(new UE.Vector(s, t, 0))
    }
    Gtd() {
        this.Dwf !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.Dwf), this.Dwf = TickSystem_1.TickSystem.InvalidId)
    }
    OnBeforeDestroy() {
        this.Gtd()
    }
    Refresh(s, e, i = !0) {
        for (let t = 0; t < this.Egf.length; t++) {
            var h = s[t];
            this.Egf[t].Refresh(h, e, i)
        }
    }
    SetSelectedItem(t) {
        this.HRu = t;
        for (const s of this.Egf) s.SetSelected(t === s.ItemIndex)
    }
    static qwf() {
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