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
        this.XW0 = [];
        this.YW0 = 0;
        this.zW0 = void 0;
        this.JW0 = Vector_1.Vector.Create();
        this.vbv = !1;
        this.ybv = Vector2D_1.Vector2D.Create(0, 0);
        this.ZW0 = !1;
        this.eK0 = 0;
        this.tK0 = 0;
        this.iK0 = 0;
        this.rK0 = 0;
        this.kEv = 0;
        this.GEv = 0;
        this.qEv = !1;
        this.Frv = !1;
        this.iov = !1;
        this.rov = !1;
        this.OEv = !1;
        this.lqt = () =>
        {
            this.nK0()
        };
        this.aK0 = t =>
        {
            this.FEv(t);
            this.UiViewSequence?.PlaySequence(t ? "Icon_In_1" : "Icon_Out_1", !0)
        };
        this.lK0 = t =>
        {
            this.iov = t;
            this.oov();
            this.nov()
        };
        this.Biy = t =>
        {
            this.oov()
        };
        this.uK0 = t =>
        {
            this.rov = t;
            this.sov()
        };
        this.aov = t =>
        {
            this.Frv = t;
            this.oov();
            this.sov();
            this.OWv();
            this.kiy();
            this.nov()
        };
        this.Diy = (t, e) =>
        {
            this.sov();
            this.kiy();
            this.oov()
        };
        this.FWv = () =>
        {
            ControllerHolder_1.ControllerHolder.WuWaGoController.RequestInterruptPlayTipCinematic()
        };
        this.Hmp = (t, e) =>
        {
            this.dK0(t, e)
        };
        this.XOa = (t, e) =>
        {
            var i = Global_1.Global.CharacterController;
            i && (i = i.GetCursorPosition()) && (0 === e ? (this.vbv = !0; this.ybv.Set(i.X, i.Y)) : this.vbv && (this.vbv = !1; this.Sbv(i)))
        };
        this.Eqt = (t, e) =>
        {
            switch (e.TouchType)
            {
                case 0:
                    this.zW0 = e.TouchId;
                    this.JW0.Set(e.TouchPosition.X, e.TouchPosition.Y, 0);
                    break;
                case 1:
                    this.zW0 === e.TouchId && (this.mK0(e.TouchPosition); this.zW0 = void 0)
            }
        };
        this.NEv = (t, e) =>
        {
            if (t === InputMappingsDefine_1.axisMappings.UiMoveForward) this.kEv = e;
            else
            {
                if (t !== InputMappingsDefine_1.axisMappings.UiMoveRight) return;
                this.GEv = e
            }
            this.VEv()
        };
        this.yK0 = () =>
        {
            this.HEv()
        };
        this.$jm = () =>
        {
            this.GetItem(13)?.SetUIActive(!0)
        };
        this.MK0 = () =>
        {
            this.jEv(async () => ControllerHolder_1.ControllerHolder.WuWaGoController.RollbackToLastStepAsync())
        };
        this.$Ev = () =>
        {
            this.jEv(async () => ControllerHolder_1.ControllerHolder.WuWaGoController.RollbackToSavePointAsync())
        };
        this.EK0 = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserUseInteraction)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UISprite], [8, UE.UIText], [9, UE.UIText], [10, UE.UIButtonComponent], [11, UE.UIText], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIButtonComponent]];
        this.BtnBindInfo = [[6;
this.yK0], [10;
this.MK0], [12;
this.EK0], [15;
this.FWv]]
    }
    async OnBeforeStartAsync()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoUserRequestRollbackToSavePoint; this.$Ev), await this.U3e();
        this.GetItem(4)?.SetUIActive(!1);
        this.GetItem(13)?.SetUIActive(!1);
        var t = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
        t && (this.iK0 = t.HoverMinPixel; this.rK0 = t.SwipeMinPixelDistance);
        this.FEv(!1);
        this.hov();
        this.oov();
        this.nov();
        this.sov();
        this.OWv();
        this.TK0();
        this.UiViewSequence?.AddSequenceStartEvent("Talk_In"; this.$jm)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoUserRequestRollbackToSavePoint; this.$Ev), super.OnBeforeDestroy()
    }
    async U3e()
    {
        this.lqe = new CaptionItem_1.CaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    OnAfterShow()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(3), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !1, !0, WuWaGoView.mpy), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActiveBattleView)
    }
    OnAfterHide()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(3), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !0, !0, WuWaGoView.mpy)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoInteractionAvailable; this.aK0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoPlayTipAvailable; this.lK0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoMainControlInputAcceptingChanged; this.Biy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoProgressUpdate; this.Hmp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable; this.uK0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoCinematicPlayingChanged; this.aov), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged; this.Diy);
        this.nK0();
        this.sov();
        this.kiy()
    }
    OnRemoveEventListener()
    {
        this.RK0(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoInteractionAvailable; this.aK0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoPlayTipAvailable; this.lK0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoMainControlInputAcceptingChanged; this.Biy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoProgressUpdate; this.Hmp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable; this.uK0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoCinematicPlayingChanged; this.aov), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged; this.Diy)
    }
    FEv(t)
    {
        this.GetButton(12)?.RootUIComp.SetUIActive(t)
    }
    oov()
    {
        this.GetButton(6)?.SetSelfInteractive(this.iov && ControllerHolder_1.ControllerHolder.WuWaGoController.CanUsePlayTip())
    }
    sov()
    {
        this.GetButton(10)?.SetSelfInteractive(!this.Frv && !this.Giy() && this.rov)
    }
    Giy()
    {
        return ControllerHolder_1.ControllerHolder.WuWaGoController.IsDamageBatchActive()
    }
    kiy()
    {
        this.lqe?.SetCloseButtonInteractive(!this.Frv && !this.Giy());
        this.lqe?.SetRightTopButtonsVisible(!this.Frv)
    }
    OWv()
    {
        this.GetButton(15)?.RootUIComp.SetUIActive(this.Frv)
    }
    TK0()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel?.GameData;
        t && (t = t.ProgressTotalGridCount; this.Hmp(0, t))
    }
    async dK0(e, t)
    {
        await this.LK0(t);
        this.GetText(2)?.SetText(e + "/" + t);
        for (let t = 0; t < this.XW0.length; t++) this.XW0[t].SetActive(t < e)
    }
    async LK0(e)
    {
        if (!(this.XW0.length >= e))
        {
            var i = this.GetItem(4);
            s = this.GetHorizontalLayout(3)?.RootUIComp;
            if (i && s)
            {
                var n = [];
                for (let t = this.XW0.length; t < e; t++)
                {
                    var h;
                    r = LguiUtil_1.LguiUtil.CopyItem(i, s);
                    r && (h = new ProgressItem_1.ProgressItem; r.SetUIActive(!0), n.push(h.CreateThenShowByActorAsync(r.GetOwner())); this.XW0.push(h))
                }
                await Promise.all(n)
            }
        }
    }
    nK0()
    {
        let t = 0;
        if (Info_1.Info.IsInTouch() ? t = 2 : Info_1.Info.IsInGamepad() ? t = 3 : Info_1.Info.IsInKeyBoard() && (t = 1), t !== this.YW0) switch (this.RK0(); this.YW0 = t)
        {
            case 1:
                this.wK0();
                break;
            case 2:
                this.bK0();
                break;
            case 3:
                this.HHc()
        }
    }
    RK0()
    {
        switch (this.YW0)
        {
            case 1:
                this.PK0();
                break;
            case 2:
                this.AK0();
                break;
            case 3:
                this.$Hc()
        }
        this.YW0 = 0;
        this.zW0 = void 0;
        this.vbv = !1;
        this.ZW0 = !1;
        this.eK0 = 0;
        this.tK0 = 0
    }
    wK0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui左键点击; this.XOa)
    }
    PK0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui左键点击; this.XOa)
    }
    bK0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1]; this.Eqt)
    }
    AK0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1]; this.Eqt)
    }
    HHc()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.NEv), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.NEv)
    }
    $Hc()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.NEv), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.NEv);
        this.kEv = 0;
        this.GEv = 0;
        this.qEv = !1
    }
    OnTick(t)
    {
        var e;
        1 !== this.YW0 || !ModelManager_1.ModelManager.WuWaGoModel?.GameData?.MainControlRole?.IsAcceptingInput || !(e = (e = Global_1.Global.CharacterController) && e.GetCursorPosition()) || this.ZW0 && Math.abs(e.X - this.eK0) + Math.abs(e.Y - this.tK0) < this.iK0 || (this.ZW0 = !0; this.eK0 = e.X; this.tK0 = e.Y, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPreviewScreen, e.X, e.Y))
    }
    Sbv(t)
    {
        var e = t.X - this.ybv.X;
        i = t.Y - this.ybv.Y;
        Math.sqrt(e * e + i * i) >= this.rK0 ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, e, i) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickScreen, t.X, t.Y)
    }
    mK0(t)
    {
        var e = t.X - this.JW0.X;
        i = t.Y - this.JW0.Y;
        Math.sqrt(e * e + i * i) >= this.rK0 ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, e, i) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickScreen, t.X, t.Y)
    }
    VEv()
    {
        var t = this.kEv;
        e = this.GEv;
        i = Math.sqrt(t * t + e * e);
        this.qEv ? i < WuWaGoView.WEv && (this.qEv = !1) : i < WuWaGoView.KEv || (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, e, -t); this.qEv = !0)
    }
    async HEv()
    {
        if (!this.OEv && ControllerHolder_1.ControllerHolder.WuWaGoController.CanUsePlayTip())
        {
            this.OEv = !0;
            try
            {
                await Promise.all([this.PlaySequenceAsync("Icon_Out_3", !0);
this.PlaySequenceAsync("Talk_In", !0)]), await ControllerHolder_1.ControllerHolder.WuWaGoController.PlayPlayTipCinematicAsync(), await Promise.all([this.PlaySequenceAsync("Icon_In_3", !0);
this.PlaySequenceAsync("Talk_Out", !0)])
            }
            finally
            {
                this.OEv = !1
            }
        }
    }
    nov()
    {
        var t = this.Frv || this.iov;
        this.GetItem(5)?.SetUIActive(t)
    }
    hov()
    {
        var t;
        e = this.GetSprite(7);
        e && (t = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? "SP_LaHaiLuoCubeMoveTipIconF" : "SP_LaHaiLuoCubeMoveTipIconM"; t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t); this.SetSpriteByPath(t, e, !1))
    }
    async jEv(t)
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
                }, WuWaGoView.QEv)
            });
            await Promise.all([t(), i])
        }
        finally
        {
            e?.SetUIActive(!1)
        }
    }
}(exports.WuWaGoView = WuWaGoView).QEv = 500;
WuWaGoView.mpy = 1;
WuWaGoView.KEv = .3;
WuWaGoView.WEv = .15;
//# sourceMappingURL=WuWaGoView.js.map
