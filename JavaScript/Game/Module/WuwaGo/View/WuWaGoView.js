"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
Global_1 = require("../../../Global");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
LguiUtil_1 = require("../../Util/LguiUtil");
WuWaGoGlobal_1 = require("../WuWaGoGlobal");
CaptionItem_1 = require("./CaptionItem");
ProgressItem_1 = require("./ProgressItem");
class WuWaGoView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.vK0 = [];
        this.yK0 = 0;
        this.SK0 = void 0;
        this.MK0 = Vector_1.Vector.Create();
        this.x2v = !1;
        this.B2v = Vector2D_1.Vector2D.Create(0, 0);
        this.EK0 = !1;
        this.IK0 = 0;
        this.TK0 = 0;
        this.RK0 = 0;
        this.LK0 = 0;
        this.dPv = 0;
        this.mPv = 0;
        this.gPv = !1;
        this.Xsv = !1;
        this.uav = !1;
        this.cav = !1;
        this.fPv = !1;
        this.lqt = () =>
        {
            this.bK0()
        };
        this.AK0 = t =>
        {
            this.CPv(t);
            this.UiViewSequence?.PlaySequence(t ? "Icon_In_1" : "Icon_Out_1", !0)
        };
        this.DK0 = t =>
        {
            this.uav = t;
            this.dav();
            this.mav()
        };
        this.iAy = t =>
        {
            this.dav()
        };
        this.BK0 = t =>
        {
            this.cav = t;
            this.gav()
        };
        this.fav = t =>
        {
            this.Xsv = t;
            this.dav();
            this.gav();
            this.Wfy();
            this.rAy();
            this.mav()
        };
        this.eAy = (t, e) =>
        {
            this.gav();
            this.rAy();
            this.dav()
        };
        this.Kfy = () =>
        {
            ControllerHolder_1.ControllerHolder.WuWaGoController.RequestInterruptPlayTipCinematic()
        };
        this.Hmp = (t, e) =>
        {
            this.GK0(t, e)
        };
        this.XOa = (t, e) =>
        {
            var i = Global_1.Global.CharacterController;
            i && (i = i.GetCursorPosition()) && (0 === e ? (this.x2v = !0; this.B2v.Set(i.X, i.Y)) : this.x2v && (this.x2v = !1; this.k2v(i)))
        };
        this.Eqt = (t, e) =>
        {
            switch (e.TouchType)
            {
                case 0:
                    this.SK0 = e.TouchId;
                    this.MK0.Set(e.TouchPosition.X, e.TouchPosition.Y, 0);
                    break;
                case 1:
                    this.SK0 === e.TouchId && (this.qK0(e.TouchPosition); this.SK0 = void 0)
            }
        };
        this.pPv = (t, e) =>
        {
            if (t === InputMappingsDefine_1.axisMappings.UiMoveForward) this.dPv = e;
            else
            {
                if (t !== InputMappingsDefine_1.axisMappings.UiMoveRight) return;
                this.mPv = e
            }
            this.vPv()
        };
        this.jK0 = () =>
        {
            this.yPv()
        };
        this.$jm = () =>
        {
            this.GetItem(13)?.SetUIActive(!0)
        };
        this.WK0 = () =>
        {
            this.SPv(async () => ControllerHolder_1.ControllerHolder.WuWaGoController.RollbackToLastStepAsync())
        };
        this.MPv = () =>
        {
            this.SPv(async () => ControllerHolder_1.ControllerHolder.WuWaGoController.RollbackToSavePointAsync())
        };
        this.KK0 = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserUseInteraction)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UISprite], [8, UE.UIText], [9, UE.UIText], [10, UE.UIButtonComponent], [11, UE.UIText], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIButtonComponent]];
        this.BtnBindInfo = [[6;
this.jK0], [10;
this.WK0], [12;
this.KK0], [15;
this.Kfy]]
    }
    async OnBeforeStartAsync()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoUserRequestRollbackToSavePoint; this.MPv), await this.U3e();
        this.GetItem(4)?.SetUIActive(!1);
        this.GetItem(13)?.SetUIActive(!1);
        var t = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
        t && (this.RK0 = t.HoverMinPixel; this.LK0 = t.SwipeMinPixelDistance);
        this.CPv(!1);
        this.Cav();
        this.dav();
        this.mav();
        this.gav();
        this.Wfy();
        this.XK0();
        this.UiViewSequence?.AddSequenceStartEvent("Talk_In"; this.$jm)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoUserRequestRollbackToSavePoint; this.MPv), super.OnBeforeDestroy()
    }
    async U3e()
    {
        this.lqe = new CaptionItem_1.CaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    OnAfterShow()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(3), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !1, !0, WuWaGoView.NuS), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActiveBattleView)
    }
    OnAfterHide()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(3), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !0, !0, WuWaGoView.NuS)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoInteractionAvailable; this.AK0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoPlayTipAvailable; this.DK0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoMainControlInputAcceptingChanged; this.iAy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoProgressUpdate; this.Hmp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable; this.BK0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoCinematicPlayingChanged; this.fav), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged; this.eAy);
        this.bK0();
        this.gav();
        this.rAy()
    }
    OnRemoveEventListener()
    {
        this.YK0(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoInteractionAvailable; this.AK0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoPlayTipAvailable; this.DK0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoMainControlInputAcceptingChanged; this.iAy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoProgressUpdate; this.Hmp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable; this.BK0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoCinematicPlayingChanged; this.fav), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged; this.eAy)
    }
    CPv(t)
    {
        this.GetButton(12)?.RootUIComp.SetUIActive(t)
    }
    dav()
    {
        this.GetButton(6)?.SetSelfInteractive(this.uav && ControllerHolder_1.ControllerHolder.WuWaGoController.CanUsePlayTip())
    }
    gav()
    {
        this.GetButton(10)?.SetSelfInteractive(!this.Xsv && !this.oAy() && this.cav)
    }
    oAy()
    {
        return ControllerHolder_1.ControllerHolder.WuWaGoController.IsDamageBatchActive()
    }
    rAy()
    {
        this.lqe?.SetCloseButtonInteractive(!this.Xsv && !this.oAy());
        this.lqe?.SetRightTopButtonsVisible(!this.Xsv)
    }
    Wfy()
    {
        this.GetButton(15)?.RootUIComp.SetUIActive(this.Xsv)
    }
    XK0()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel?.GameData;
        t && (t = t.ProgressTotalGridCount; this.Hmp(0, t))
    }
    async GK0(e, t)
    {
        await this.zK0(t);
        this.GetText(2)?.SetText(e + "/" + t);
        for (let t = 0; t < this.vK0.length; t++) this.vK0[t].SetActive(t < e)
    }
    async zK0(e)
    {
        if (!(this.vK0.length >= e))
        {
            var i = this.GetItem(4);
            s = this.GetHorizontalLayout(3)?.RootUIComp;
            if (i && s)
            {
                var n = [];
                for (let t = this.vK0.length; t < e; t++)
                {
                    var h;
                    r = LguiUtil_1.LguiUtil.CopyItem(i, s);
                    r && (h = new ProgressItem_1.ProgressItem; r.SetUIActive(!0), n.push(h.CreateThenShowByActorAsync(r.GetOwner())); this.vK0.push(h))
                }
                await Promise.all(n)
            }
        }
    }
    bK0()
    {
        let t = 0;
        if (Info_1.Info.IsInTouch() ? t = 2 : Info_1.Info.IsInGamepad() ? t = 3 : Info_1.Info.IsInKeyBoard() && (t = 1), t !== this.yK0) switch (this.YK0(); this.yK0 = t)
        {
            case 1:
                this.JK0();
                break;
            case 2:
                this.ZK0();
                break;
            case 3:
                this.HHc()
        }
    }
    YK0()
    {
        switch (this.yK0)
        {
            case 1:
                this.eQ0();
                break;
            case 2:
                this.tQ0();
                break;
            case 3:
                this.$Hc()
        }
        this.yK0 = 0;
        this.SK0 = void 0;
        this.x2v = !1;
        this.EK0 = !1;
        this.IK0 = 0;
        this.TK0 = 0
    }
    JK0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui左键点击; this.XOa)
    }
    eQ0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui左键点击; this.XOa)
    }
    ZK0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1]; this.Eqt)
    }
    tQ0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1]; this.Eqt)
    }
    HHc()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.pPv), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.pPv)
    }
    $Hc()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.pPv), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.pPv);
        this.dPv = 0;
        this.mPv = 0;
        this.gPv = !1
    }
    OnTick(t)
    {
        var e;
        1 !== this.yK0 || !ModelManager_1.ModelManager.WuWaGoModel?.GameData?.MainControlRole?.IsAcceptingInput || !(e = (e = Global_1.Global.CharacterController) && e.GetCursorPosition()) || this.EK0 && Math.abs(e.X - this.IK0) + Math.abs(e.Y - this.TK0) < this.RK0 || (this.EK0 = !0; this.IK0 = e.X; this.TK0 = e.Y, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPreviewScreen, e.X, e.Y))
    }
    k2v(t)
    {
        var e = t.X - this.B2v.X;
        i = t.Y - this.B2v.Y;
        Math.sqrt(e * e + i * i) >= this.LK0 ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, e, i) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickScreen, t.X, t.Y)
    }
    qK0(t)
    {
        var e = t.X - this.MK0.X;
        i = t.Y - this.MK0.Y;
        Math.sqrt(e * e + i * i) >= this.LK0 ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, e, i) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickScreen, t.X, t.Y)
    }
    vPv()
    {
        var t = this.dPv;
        e = this.mPv;
        i = Math.sqrt(t * t + e * e);
        this.gPv ? i < WuWaGoView.EPv && (this.gPv = !1) : i < WuWaGoView.IPv || (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, e, -t); this.gPv = !0)
    }
    async yPv()
    {
        if (!this.fPv && ControllerHolder_1.ControllerHolder.WuWaGoController.CanUsePlayTip())
        {
            this.fPv = !0;
            try
            {
                await Promise.all([this.PlaySequenceAsync("Icon_Out_3", !0);
this.PlaySequenceAsync("Talk_In", !0)]), await ControllerHolder_1.ControllerHolder.WuWaGoController.PlayPlayTipCinematicAsync(), await Promise.all([this.PlaySequenceAsync("Icon_In_3", !0);
this.PlaySequenceAsync("Talk_Out", !0)])
            }
            finally
            {
                this.fPv = !1
            }
        }
    }
    mav()
    {
        var t = this.Xsv || this.uav;
        this.GetItem(5)?.SetUIActive(t)
    }
    Cav()
    {
        var t;
        e = this.GetSprite(7);
        e && (t = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? "SP_LaHaiLuoCubeMoveTipIconF" : "SP_LaHaiLuoCubeMoveTipIconM"; t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t); this.SetSpriteByPath(t, e, !1))
    }
    async SPv(t)
    {
        var e = this.GetItem(14);
        e?.SetUIActive(!0);
        try
        {
            var i = new Promise(t =>
            {
                TimerSystem_1.GameplayTimerSystem.Delay(() =>
                {
                    t()
                }, WuWaGoView.TPv)
            });
            await Promise.all([t(), i])
        }
        finally
        {
            e?.SetUIActive(!1)
        }
    }
}(exports.WuWaGoView = WuWaGoView).TPv = 500;
WuWaGoView.NuS = 1;
WuWaGoView.IPv = .3;
WuWaGoView.EPv = .15;
//# sourceMappingURL=WuWaGoView.js.map
