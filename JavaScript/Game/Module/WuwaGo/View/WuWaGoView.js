"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WuWaGoGlobal_1 = require("../WuWaGoGlobal"),
    CaptionItem_1 = require("./CaptionItem"),
    ProgressItem_1 = require("./ProgressItem");
class WuWaGoView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.aW0 = [], this.hW0 = 0, this.lW0 = void 0, this._W0 =
            Vector_1.Vector.Create(), this.uW0 = !1, this.cW0 = 0, this.dW0 = 0, this.mW0 = 0, this.gW0 = 0,
            this.urv = !1, this.Lrv = !1, this.wrv = !1, this.lqt = () => {
                this.CW0(), this.pW0()
            }, this.vW0 = e => {
                this.yW0(e)
            }, this.SW0 = e => {
                this.Lrv = e, this.brv(), this.Prv()
            }, this.EW0 = e => {
                this.wrv = e, this.Arv()
            }, this.Urv = e => {
                this.urv = e, this.brv(), this.Arv(), this.lqe?.SetCloseButtonInteractive(!e), this.Prv()
            }, this.Hmp = (e, t) => {
                this.TW0(e, t)
            }, this.XOa = (e, t) => {
                var i;
                1 === t && (t = Global_1.Global.CharacterController) && (i = t.GetCursorPosition()) &&
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickScreen, i.X, i.Y)
            }, this.Eqt = (e, t) => {
                switch (t.TouchType) {
                    case 0:
                        this.lW0 = t.TouchId, this._W0.Set(t.TouchPosition.X, t.TouchPosition.Y, 0);
                        break;
                    case 1:
                        this.lW0 === t.TouchId && (this.RW0(t.TouchPosition), this.lW0 = void 0)
                }
            }, this.LW0 = (e, t) => {
                this.wW0(0, t)
            }, this.bW0 = (e, t) => {
                this.wW0(1, t)
            }, this.PW0 = (e, t) => {
                this.wW0(2, t)
            }, this.AW0 = (e, t) => {
                this.wW0(3, t)
            }, this.UW0 = () => {
                ControllerHolder_1.ControllerHolder.WuWaGoController.PlayPlayTipCinematicAsync()
            }, this.xW0 = () => {
                ControllerHolder_1.ControllerHolder.WuWaGoController.RollbackToLastStep()
            }, this.BW0 = () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserUseInteraction)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UISprite],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIButtonComponent],
            [11, UE.UIText],
            [12, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [6, this.UW0],
            [10, this.xW0],
            [12, this.BW0]
        ]
    }
    async OnBeforeStartAsync() {
        await this.U3e(), this.GetItem(4)
            ?.SetUIActive(!1);
        var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
        e && (this.mW0 = e.HoverMinPixel, this.gW0 = e.SwipeMinPixelDistance), this.CW0(), this.pW0(), this.yW0(
            !1), this.Drv(), this.brv(), this.Prv(), this.Arv(), this.GW0()
    }
    OnBeforeDestroy() {
        this.qW0(), super.OnBeforeDestroy()
    }
    async U3e() {
        this.lqe = new CaptionItem_1.CaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    OnAfterShow() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(3),
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !1, !0),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActiveBattleView)
    }
    OnAfterHide() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(3),
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !0, !0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoInteractionAvailable, this.vW0), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoPlayTipAvailable, this.SW0), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoProgressUpdate, this.Hmp), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable, this.EW0), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoCinematicPlayingChanged, this.Urv)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoInteractionAvailable, this.vW0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoPlayTipAvailable, this.SW0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoProgressUpdate, this.Hmp),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable, this.EW0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoCinematicPlayingChanged, this.Urv)
    }
    yW0(e) {
        this.GetButton(12)
            ?.RootUIComp.SetUIActive(e)
    }
    brv() {
        this.GetButton(6)
            ?.SetSelfInteractive(!this.urv && this.Lrv)
    }
    Arv() {
        this.GetButton(10)
            ?.SetSelfInteractive(!this.urv && this.wrv)
    }
    GW0() {
        var e = ModelManager_1.ModelManager.WuWaGoModel?.GameData;
        e && (e = e.ProgressTotalGridCount, this.Hmp(0, e))
    }
    async TW0(t, e) {
        await this.OW0(e), this.GetText(2)
            ?.SetText(t + "/" + e);
        for (let e = 0; e < this.aW0.length; e++) this.aW0[e].SetActive(e < t)
    }
    async OW0(t) {
        if (!(this.aW0.length >= t)) {
            var i = this.GetItem(4),
                s = this.GetHorizontalLayout(3)
                ?.RootUIComp;
            if (i && s) {
                var n = [];
                for (let e = this.aW0.length; e < t; e++) {
                    var r, h = LguiUtil_1.LguiUtil.CopyItem(i, s);
                    h && (r = new ProgressItem_1.ProgressItem, h.SetUIActive(!0), n.push(r
                        .CreateThenShowByActorAsync(h.GetOwner())), this.aW0.push(r))
                }
                await Promise.all(n)
            }
        }
    }
    CW0() {
        let e = 0;
        if (Info_1.Info.IsInTouch() ? e = 2 : Info_1.Info.IsInGamepad() ? e = 3 : Info_1.Info.IsInKeyBoard() &&
            (e = 1), e !== this.hW0) switch (this.qW0(), this.hW0 = e) {
            case 1:
                this.FW0();
                break;
            case 2:
                this.NW0();
                break;
            case 3:
                this.HHc()
        }
    }
    qW0() {
        switch (this.hW0) {
            case 1:
                this.VW0();
                break;
            case 2:
                this.HW0();
                break;
            case 3:
                this.$Hc()
        }
        this.hW0 = 0, this.lW0 = void 0, this.uW0 = !1, this.cW0 = 0, this.dW0 = 0
    }
    FW0() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1
            .actionMappings.Ui左键点击, this.XOa)
    }
    VW0() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1
            .actionMappings.Ui左键点击, this.XOa)
    }
    NW0() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1
            .touchIdMappings.Touch1
        ], this.Eqt)
    }
    HW0() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouches([InputMappingsDefine_1
            .touchIdMappings.Touch1
        ], this.Eqt)
    }
    HHc() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.UI左摇杆上, this.LW0), ControllerHolder_1.ControllerHolder.InputDistributeController
            .BindAction(InputMappingsDefine_1.actionMappings.UI左摇杆下, this.bW0), ControllerHolder_1
            .ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI左摇杆左,
                this.PW0), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(
                InputMappingsDefine_1.actionMappings.UI左摇杆右, this.AW0)
    }
    $Hc() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.UI左摇杆上, this.LW0), ControllerHolder_1.ControllerHolder.InputDistributeController
            .UnBindAction(InputMappingsDefine_1.actionMappings.UI左摇杆下, this.bW0), ControllerHolder_1
            .ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings
                .UI左摇杆左, this.PW0), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(
                InputMappingsDefine_1.actionMappings.UI左摇杆右, this.AW0)
    }
    pW0() {
        var e = this.GetText(9);
        e && (e.SetRichText(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(e, this.jW0()))
    }
    jW0() {
        var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
        return e ? Info_1.Info.IsInTouch() ? e.BottomTipsKeyTouch : Info_1.Info.IsInGamepad() ? e
            .BottomTipsKeyGamepad : e.BottomTipsKeyKeyBoard : ""
    }
    OnTick(e) {
        var t;
        1 !== this.hW0 || !ModelManager_1.ModelManager.WuWaGoModel?.GameData?.MainControlRole
            ?.IsAcceptingInput || !(t = (t = Global_1.Global.CharacterController) && t.GetCursorPosition()) ||
            this.uW0 && Math.abs(t.X - this.cW0) + Math.abs(t.Y - this.dW0) < this.mW0 || (this.uW0 = !0, this
                .cW0 = t.X, this.dW0 = t.Y, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnWuWaGoUserPreviewScreen, t.X, t.Y))
    }
    RW0(e) {
        var t = e.X - this._W0.X,
            i = e.Y - this._W0.Y;
        Math.sqrt(t * t + i * i) >= this.gW0 ? (t = this.$W0(t, i), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnWuWaGoUserPickDirection, t)) : EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnWuWaGoUserPickScreen, e.X, e.Y)
    }
    wW0(e, t) {
        1 === t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, e)
    }
    $W0(e, t) {
        return Math.abs(e) >= Math.abs(t) ? 0 <= e ? 3 : 2 : 0 <= t ? 1 : 0
    }
    Prv() {
        var e, t = this.urv || this.Lrv,
            i = this.GetItem(5);
        t && (e = this.GetText(8)) && LguiUtil_1.LguiUtil.SetLocalTextNew(e, WuWaGoGlobal_1.WuWaGoGlobal.Setting
            .PlayTipsBubbleText), i?.SetUIActive(t)
    }
    Drv() {
        var e, t = this.GetSprite(7);
        t && (e = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ?
            "SP_LaHaiLuoCubeMoveTipIconF" : "SP_LaHaiLuoCubeMoveTipIconM", e = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath(e), this.SetSpriteByPath(e, t, !1))
    }
}
exports.WuWaGoView = WuWaGoView;
//# sourceMappingURL=WuWaGoView.js.map
