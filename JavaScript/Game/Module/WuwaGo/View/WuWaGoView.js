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
        this.aW0 = [];
        this.hW0 = 0;
        this.lW0 = void 0;
        this._W0 = Vector_1.Vector.Create();
        this.zvv = !1;
        this.Jvv = Vector2D_1.Vector2D.Create(0, 0);
        this.uW0 = !1;
        this.cW0 = 0;
        this.dW0 = 0;
        this.mW0 = 0;
        this.gW0 = 0;
        this.yCv = 0;
        this.SCv = 0;
        this.MCv = !1;
        this.urv = !1;
        this.Lrv = !1;
        this.wrv = !1;
        this.ECv = !1;
        this.lqt = () =>
        {
            this.CW0()
        };
        this.vW0 = t =>
        {
            this.ICv(t);
            this.UiViewSequence?.PlaySequence(t ? "Icon_In_1" : "Icon_Out_1", !0)
        };
        this.SW0 = t =>
        {
            this.Lrv = t;
            this.brv();
            this.Prv()
        };
        this.rBv = t =>
        {
            this.brv()
        };
        this.EW0 = t =>
        {
            this.wrv = t;
            this.Arv()
        };
        this.Urv = t =>
        {
            this.urv = t;
            this.brv();
            this.Arv();
            this.gDv();
            this.oBv();
            this.Prv()
        };
        this.tBv = (t, e) =>
        {
            this.Arv();
            this.oBv();
            this.brv()
        };
        this.fDv = () =>
        {
            ControllerHolder_1.ControllerHolder.WuWaGoController.RequestInterruptPlayTipCinematic()
        };
        this.Hmp = (t, e) =>
        {
            this.TW0(t, e)
        };
        this.XOa = (t, e) =>
        {
            var i = Global_1.Global.CharacterController;
            i && (i = i.GetCursorPosition()) && (0 === e ? (this.zvv = !0; this.Jvv.Set(i.X, i.Y)) : this.zvv && (this.zvv = !1; this.Zvv(i)))
        };
        this.Eqt = (t, e) =>
        {
            switch (e.TouchType)
            {
                case 0:
                    this.lW0 = e.TouchId;
                    this._W0.Set(e.TouchPosition.X, e.TouchPosition.Y, 0);
                    break;
                case 1:
                    this.lW0 === e.TouchId && (this.RW0(e.TouchPosition); this.lW0 = void 0)
            }
        };
        this.TCv = (t, e) =>
        {
            if (t === InputMappingsDefine_1.axisMappings.UiMoveForward) this.yCv = e;
            else
            {
                if (t !== InputMappingsDefine_1.axisMappings.UiMoveRight) return;
                this.SCv = e
            }
            this.RCv()
        };
        this.UW0 = () =>
        {
            this.LCv()
        };
        this.$jm = () =>
        {
            this.GetItem(13)?.SetUIActive(!0)
        };
        this.xW0 = () =>
        {
            this.wCv(async () => ControllerHolder_1.ControllerHolder.WuWaGoController.RollbackToLastStepAsync())
        };
        this.bCv = () =>
        {
            this.wCv(async () => ControllerHolder_1.ControllerHolder.WuWaGoController.RollbackToSavePointAsync())
        };
        this.BW0 = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserUseInteraction)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UISprite], [8, UE.UIText], [9, UE.UIText], [10, UE.UIButtonComponent], [11, UE.UIText], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIButtonComponent]];
        this.BtnBindInfo = [[6;
this.UW0], [10;
this.xW0], [12;
this.BW0], [15;
this.fDv]]
    }
    async OnBeforeStartAsync()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoUserRequestRollbackToSavePoint; this.bCv), await this.U3e();
        this.GetItem(4)?.SetUIActive(!1);
        this.GetItem(13)?.SetUIActive(!1);
        var t = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
        t && (this.mW0 = t.HoverMinPixel; this.gW0 = t.SwipeMinPixelDistance);
        this.ICv(!1);
        this.Drv();
        this.brv();
        this.Prv();
        this.Arv();
        this.gDv();
        this.GW0();
        this.UiViewSequence?.AddSequenceStartEvent("Talk_In"; this.$jm)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoUserRequestRollbackToSavePoint; this.bCv), super.OnBeforeDestroy()
    }
    async U3e()
    {
        this.lqe = new CaptionItem_1.CaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    OnAfterShow()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(3), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !1, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActiveBattleView)
    }
    OnAfterHide()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(3), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(8, 19, !0, !0)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoInteractionAvailable; this.vW0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoPlayTipAvailable; this.SW0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoMainControlInputAcceptingChanged; this.rBv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoProgressUpdate; this.Hmp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable; this.EW0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoCinematicPlayingChanged; this.Urv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged; this.tBv);
        this.CW0();
        this.Arv();
        this.oBv()
    }
    OnRemoveEventListener()
    {
        this.qW0(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoInteractionAvailable; this.vW0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoPlayTipAvailable; this.SW0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoMainControlInputAcceptingChanged; this.rBv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoProgressUpdate; this.Hmp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable; this.EW0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoCinematicPlayingChanged; this.Urv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged; this.tBv)
    }
    ICv(t)
    {
        this.GetButton(12)?.RootUIComp.SetUIActive(t)
    }
    brv()
    {
        this.GetButton(6)?.SetSelfInteractive(this.Lrv && ControllerHolder_1.ControllerHolder.WuWaGoController.CanUsePlayTip())
    }
    Arv()
    {
        this.GetButton(10)?.SetSelfInteractive(!this.urv && !this.nBv() && this.wrv)
    }
    nBv()
    {
        return ControllerHolder_1.ControllerHolder.WuWaGoController.IsDamageBatchActive()
    }
    oBv()
    {
        this.lqe?.SetCloseButtonInteractive(!this.urv && !this.nBv());
        this.lqe?.SetRightTopButtonsVisible(!this.urv)
    }
    gDv()
    {
        this.GetButton(15)?.RootUIComp.SetUIActive(this.urv)
    }
    GW0()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel?.GameData;
        t && (t = t.ProgressTotalGridCount; this.Hmp(0, t))
    }
    async TW0(e, t)
    {
        await this.OW0(t);
        this.GetText(2)?.SetText(e + "/" + t);
        for (let t = 0; t < this.aW0.length; t++) this.aW0[t].SetActive(t < e)
    }
    async OW0(e)
    {
        if (!(this.aW0.length >= e))
        {
            var i = this.GetItem(4);
            s = this.GetHorizontalLayout(3)?.RootUIComp;
            if (i && s)
            {
                var n = [];
                for (let t = this.aW0.length; t < e; t++)
                {
                    var h;
                    r = LguiUtil_1.LguiUtil.CopyItem(i, s);
                    r && (h = new ProgressItem_1.ProgressItem; r.SetUIActive(!0), n.push(h.CreateThenShowByActorAsync(r.GetOwner())); this.aW0.push(h))
                }
                await Promise.all(n)
            }
        }
    }
    CW0()
    {
        let t = 0;
        if (Info_1.Info.IsInTouch() ? t = 2 : Info_1.Info.IsInGamepad() ? t = 3 : Info_1.Info.IsInKeyBoard() && (t = 1), t !== this.hW0) switch (this.qW0(); this.hW0 = t)
        {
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
    qW0()
    {
        switch (this.hW0)
        {
            case 1:
                this.VW0();
                break;
            case 2:
                this.HW0();
                break;
            case 3:
                this.$Hc()
        }
        this.hW0 = 0;
        this.lW0 = void 0;
        this.zvv = !1;
        this.uW0 = !1;
        this.cW0 = 0;
        this.dW0 = 0
    }
    FW0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui左键点击; this.XOa)
    }
    VW0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui左键点击; this.XOa)
    }
    NW0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1]; this.Eqt)
    }
    HW0()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1]; this.Eqt)
    }
    HHc()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.TCv), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.TCv)
    }
    $Hc()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.TCv), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.TCv);
        this.yCv = 0;
        this.SCv = 0;
        this.MCv = !1
    }
    OnTick(t)
    {
        var e;
        1 !== this.hW0 || !ModelManager_1.ModelManager.WuWaGoModel?.GameData?.MainControlRole?.IsAcceptingInput || !(e = (e = Global_1.Global.CharacterController) && e.GetCursorPosition()) || this.uW0 && Math.abs(e.X - this.cW0) + Math.abs(e.Y - this.dW0) < this.mW0 || (this.uW0 = !0; this.cW0 = e.X; this.dW0 = e.Y, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPreviewScreen, e.X, e.Y))
    }
    Zvv(t)
    {
        var e = t.X - this.Jvv.X;
        i = t.Y - this.Jvv.Y;
        Math.sqrt(e * e + i * i) >= this.gW0 ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, e, i) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickScreen, t.X, t.Y)
    }
    RW0(t)
    {
        var e = t.X - this._W0.X;
        i = t.Y - this._W0.Y;
        Math.sqrt(e * e + i * i) >= this.gW0 ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, e, i) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickScreen, t.X, t.Y)
    }
    RCv()
    {
        var t = this.yCv;
        e = this.SCv;
        i = Math.sqrt(t * t + e * e);
        this.MCv ? i < WuWaGoView.PCv && (this.MCv = !1) : i < WuWaGoView.ACv || (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, e, -t); this.MCv = !0)
    }
    async LCv()
    {
        if (!this.ECv && ControllerHolder_1.ControllerHolder.WuWaGoController.CanUsePlayTip())
        {
            this.ECv = !0;
            try
            {
                await Promise.all([this.PlaySequenceAsync("Icon_Out_3", !0);
this.PlaySequenceAsync("Talk_In", !0)]), await ControllerHolder_1.ControllerHolder.WuWaGoController.PlayPlayTipCinematicAsync(), await Promise.all([this.PlaySequenceAsync("Icon_In_3", !0);
this.PlaySequenceAsync("Talk_Out", !0)])
            }
            finally
            {
                this.ECv = !1
            }
        }
    }
    Prv()
    {
        var t = this.urv || this.Lrv;
        this.GetItem(5)?.SetUIActive(t)
    }
    Drv()
    {
        var t;
        e = this.GetSprite(7);
        e && (t = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? "SP_LaHaiLuoCubeMoveTipIconF" : "SP_LaHaiLuoCubeMoveTipIconM"; t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t); this.SetSpriteByPath(t, e, !1))
    }
    async wCv(t)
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
                }, WuWaGoView.UCv)
            });
            await Promise.all([t(), i])
        }
        finally
        {
            e?.SetUIActive(!1)
        }
    }
}(exports.WuWaGoView = WuWaGoView).UCv = 500;
WuWaGoView.ACv = .3;
WuWaGoView.PCv = .15;
//# sourceMappingURL=WuWaGoView.js.map
