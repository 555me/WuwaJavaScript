"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaEntranceGymTabView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../../../GlobalData"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine"),
    PhantomArenaChildViewBase_1 = require("../PhantomArenaChildViewBase"),
    DragInteractComponent_1 = require("./DragInteractComponent"),
    PhantomArenaEntranceGymItem_1 = require("./PhantomArenaEntranceGymItem");
class PhantomArenaEntranceGymTabView extends PhantomArenaChildViewBase_1.PhantomArenaChildViewBase {
    constructor() {
        super(...arguments), this.KW1 = 1, this.gIu = !1, this.EPu = new Map, this.YCo = void 0, this.uTu =
            void 0, this.XW1 = void 0, this.jFo = void 0, this.WFo = void 0, this.cTu = 0, this.d7u = void 0,
            this.CTu = () => {
                this.gTu();
                var e = this.GetItem(13)
                    .GetAnchorOffset();
                this.SetPosition(Vector2D_1.Vector2D.Create(e.X, e.Y), !1)
            }, this.Jj1 = e => {
                var t = ModelManager_1.ModelManager.PhantomArenaModel.GetPhantomBattleGymConfigByLevel(e, this
                    .ActivityId);
                t && (t.IfRepeat ? this.ViewModel.SetTabView("PhantomArenaEntranceRepeatTabView") : (t = {
                    Level: e,
                    ActivityId: this.ActivityId
                }, UiManager_1.UiManager.OpenView("PhantomArenaMatchView", t)))
            }, this.IPu = e => {
                this.r3o(!0);
                e = this.TPu(e);
                this.SetPosition(e, !0)
            }, this.YW1 = e => {
                PhantomArenaDefine_1.positionGymLevel[this.KW1 - 1] !== PhantomArenaDefine_1.positionGymLevel[
                    e - 1] && (this.KW1 = e, this.zW1())
            }, this.JW1 = e => {}, this._cr = e => {
                "AreaSwitch" === e ? (this.gIu = !1, this.XW1.RefreshBg(!1, this.KW1)) : "Start" === e && this
                    .Iqu()
            }, this.ZW1 = () => {
                var e = {
                    ChallengeId: 0,
                    OpenView: "PhantomArenaDeckOverviewTabView",
                    ActivityId: this.ActivityId
                };
                UiManager_1.UiManager.OpenView("PhantomArenaMainView", e)
            }, this.Ath = () => {
                var e = {
                    ChallengeId: 0,
                    OpenView: "PhantomArenaRoleSelectTabView",
                    ActivityId: this.ActivityId
                };
                UiManager_1.UiManager.OpenView("PhantomArenaMainView", e)
            }, this.tQ1 = () => {
                UiManager_1.UiManager.OpenView("PhantomArenaCollectView", this.ActivityId)
            }, this.dTu = () => {
                this.r3o(!0)
            }, this.Agt = e => {
                this.uTu && (e = Vector2D_1.Vector2D.Create(this.uTu)
                    .AdditionEqual(e), this.SetPosition(e, !1))
            }, this.mTu = e => {
                var t = Vector2D_1.Vector2D.Create(),
                    e = (e.Multiply(PhantomArenaDefine_1.GYM_INERTIA_TWEEN_TIME, t), Vector2D_1.Vector2D.Create(
                            this.uTu)
                        .AdditionEqual(t));
                this.SetPosition(e, !0)
            }, this.YFo = e => {
                e = Vector2D_1.Vector2D.Create(e);
                this.SetPosition(e, !1)
            }, this.e5u = () => {
                for (const e of this.EPu.values()) e.RefreshRedDot()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIDraggableComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIButtonComponent],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UISprite],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.ZW1],
            [10, this.Ath],
            [11, this.tQ1]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        if (ModelManager_1.ModelManager.PhantomArenaModel.GetPhantomBattleGymLevelList(this.ActivityId)
            .length !== PhantomArenaDefine_1.GYM_MAX_LEVEL) Log_1.Log.CheckError() && Log_1.Log.Error(
            "PhantomArena", 75, "配置的道馆数量与页面资源不符，请检查配表");
        else {
            for (let e = 0; e < PhantomArenaDefine_1.GYM_MAX_LEVEL - 1; e++) {
                const i = new PhantomArenaEntranceGymItem_1.EntranceGymItem;
                i.Level = e + 1, i.ActivityId = this.ActivityId, i.CallbackOnClick = this.Jj1, i
                    .CallbackOnHover = this.YW1, i.CallbackOnFocus = this.IPu, i.CallbackOnUnHover = this.JW1,
                    this.EPu.set(e + 1, i), t.push(i.CreateThenShowByActorAsync(this.GetItem(2 + e)
                        .GetOwner()))
            }
            const i = new PhantomArenaEntranceGymItem_1.EntranceGymRepeatItem;
            i.Level = PhantomArenaDefine_1.GYM_MAX_LEVEL, i.ActivityId = this.ActivityId, i.CallbackOnClick =
                this.Jj1, i.CallbackOnHover = this.YW1, i.CallbackOnFocus = this.IPu, i.CallbackOnUnHover = this
                .JW1, this.EPu.set(PhantomArenaDefine_1.GYM_MAX_LEVEL, i), t.push(i.CreateThenShowByActorAsync(
                    this.GetItem(8)
                    .GetOwner())), this.XW1 = new EntranceBackgroundPanel, t.push(this.XW1
                    .CreateThenShowByActorAsync(this.GetItem(12)
                        .GetOwner())), await Promise.all(t)
        }
    }
    OnStart() {
        this.GetItem(1)
            .SetWidth(this.GetItem(13)
                .GetWidth());
        var e = {
                Draggable: this.GetDraggable(0),
                CallbackOnDown: this.dTu,
                CallbackOnDrag: this.Agt,
                CallbackOnInertia: this.mTu
            },
            e = (this.WFo = (0, puerts_1.toManualReleaseDelegate)(this.YFo), this.YCo =
                new DragInteractComponent_1.DragInteractComponent(e), this.SequencePlayer
                .BindOnEndSequenceEvent(this._cr), this.GetItem(14)
                .GetAnchorOffset());
        this.uTu = Vector2D_1.Vector2D.Create(e.X, e.Y)
    }
    OnBeforeShow() {
        this.YCo.Enable(), this.K8e(), this.zW1(), this.cy1()
    }
    OnAfterShow() {
        this.gTu()
    }
    OnBeforeHide() {
        this.Ovt(), this.YCo.Disable()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged, this.CTu), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaChallengeUpdate, this.e5u)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged, this.CTu),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaChallengeUpdate, this.e5u)
    }
    OnBeforeDestroy() {
        (0, puerts_1.releaseManualReleaseDelegate)(this.YFo), this.d7u && TimerSystem_1.TimerSystem.Has(this
            .d7u) && (TimerSystem_1.TimerSystem.Remove(this.d7u), this.d7u = void 0)
    }
    zW1() {
        this.gIu && this.SequencePlayer.StopPrevSequence(!0, !0), this.XW1.RefreshBg(!0, this.KW1), this.gIu = !
            0, this.SequencePlayer.PlaySequence("AreaSwitch", !1, 1.6)
    }
    cy1() {
        var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10090),
            t = (this.SetButtonUiActive(9, e), ModelManager_1.ModelManager.FunctionModel.IsOpen(10089)),
            i = (this.SetButtonUiActive(10, t), ModelManager_1.ModelManager.FunctionModel.IsOpen(10088));
        this.SetButtonUiActive(11, i), this.GetSprite(15)
            .SetUIActive(e || t || i)
    }
    Iqu() {
        for (const e of this.EPu.values()) e.PlayUnlock()
    }
    TPu(e) {
        e = this.EPu.get(e)
            .GetAnchorOffsetX() - PhantomArenaDefine_1.GYM_GYM_OFFSET_MIDDLE, e = PhantomArenaDefine_1
            .GYM_BG_OFFSET_MAX - e;
        return Vector2D_1.Vector2D.Create(e, 0)
    }
    SetPosition(t, i) {
        if (t) {
            let e = Vector2D_1.Vector2D.Create();
            t instanceof Vector2D_1.Vector2D && e.DeepCopy(t);
            var t = Vector2D_1.Vector2D.Create(e.X, e.Y),
                t = (e = this.n3o(t), this.uTu.ToUeVector2D()),
                n = e.ToUeVector2D(),
                s = this.Elh(this.uTu.X, n.X);
            !i || s ? (i = e.ToUeVector2D(), s = Vector2D_1.Vector2D.Create(.85 * e.X, e.Y)
                .ToUeVector2D(), this.GetItem(14)
                .SetAnchorOffset(s), this.GetItem(13)
                .SetAnchorOffset(i), this.uTu = e) : (this.r3o(), this.jFo = UE.LTweenBPLibrary.Vector2To(
                GlobalData_1.GlobalData.World, this.WFo, t, n, PhantomArenaDefine_1
                .GYM_INERTIA_TWEEN_TIME, 0, 2))
        }
    }
    Elh(e, t) {
        return MathUtils_1.MathUtils.IsNearlyEqual(e, t)
    }
    n3o(e) {
        e.X;
        e = MathCommon_1.MathCommon.Clamp(e.X, this.cTu, PhantomArenaDefine_1.GYM_BG_OFFSET_MAX);
        return Vector2D_1.Vector2D.Create(e, 0)
    }
    r3o(e) {
        this.jFo?.IsValid() && (this.jFo.Kill(e), this.jFo = void 0)
    }
    gTu() {
        var e = this.GetItem(13)
            .Width,
            t = this.GetItem(13)
            .GetParentAsUIItem()
            .Width;
        this.cTu = t - e
    }
    K8e() {
        this.Ovt(), RedDotController_1.RedDotController.BindRedDot("RedDotPhantomArenaCollect", this.GetItem(
                18), void 0, this.ActivityId), RedDotController_1.RedDotController.BindRedDot(
                "RedDotPhantomArenaRole", this.GetItem(17), void 0, this.ActivityId), this.GetItem(16)
            .SetUIActive(!1);
        for (const e of this.EPu.values()) e.RefreshRedDot()
    }
    Ovt() {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomArenaCollect", this.GetItem(18)),
            RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomArenaRole", this.GetItem(17))
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var t;
        return e && 0 !== e.length && "GuideHook" === e[0] && !(e.length < 2) && (e = e[1], t = this
            .GetGuideUiItem(e), "1" === e && (this.d7u = TimerSystem_1.TimerSystem.Delay(() => {
                this.IPu(PhantomArenaDefine_1.GYM_MAX_LEVEL)
            }, 1e3)), t) ? [t, t] : void 0
    }
}
exports.PhantomArenaEntranceGymTabView = PhantomArenaEntranceGymTabView;
class EntranceBackgroundPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UITexture]
        ]
    }
    RefreshBg(e, t) {
        switch (PhantomArenaDefine_1.positionGymLevel[t - 1]) {
            case "left":
                this.SetLeft(e);
                break;
            case "middle":
                this.SetMiddle(e);
                break;
            case "right":
                this.SetRight(e)
        }
    }
    pIu(e, t) {
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetTextureByPath(e, t)
    }
    SetLeft(e) {
        var t = e ? this.GetTexture(3) : this.GetTexture(0),
            i = e ? this.GetTexture(4) : this.GetTexture(1),
            e = e ? this.GetTexture(5) : this.GetTexture(2);
        this.pIu(PhantomArenaDefine_1.GYM_BG_LEFT_COLOR, t), this.pIu(PhantomArenaDefine_1.GYM_BG_MIDDLE_WHITE,
            i), this.pIu(PhantomArenaDefine_1.GYM_BG_RIGHT_GRAY, e)
    }
    SetMiddle(e) {
        var t = e ? this.GetTexture(3) : this.GetTexture(0),
            i = e ? this.GetTexture(4) : this.GetTexture(1),
            e = e ? this.GetTexture(5) : this.GetTexture(2);
        this.pIu(PhantomArenaDefine_1.GYM_BG_LEFT_WHITE, t), this.pIu(PhantomArenaDefine_1.GYM_BG_MIDDLE_COLOR,
            i), this.pIu(PhantomArenaDefine_1.GYM_BG_RIGHT_GRAY, e)
    }
    SetRight(e) {
        var t = e ? this.GetTexture(3) : this.GetTexture(0),
            i = e ? this.GetTexture(4) : this.GetTexture(1),
            e = e ? this.GetTexture(5) : this.GetTexture(2);
        this.pIu(PhantomArenaDefine_1.GYM_BG_LEFT_GRAY, t), this.pIu(PhantomArenaDefine_1.GYM_BG_MIDDLE_WHITE,
            i), this.pIu(PhantomArenaDefine_1.GYM_BG_RIGHT_COLOR, e)
    }
}
//# sourceMappingURL=PhantomArenaEntranceGymTabView.js.map
