"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteSuisuiSlideItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonQteDragContext_1 = require("../CommonQte/CommonQteDragContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
GAMEPAD_ENHANCE_RATE = 1.43;
CENTER_PROGRESS = .5;
class CommonQteSuisuiSlideItem extends CommonQteItemBase_1.CommonQteItemBase
{
    constructor()
    {
        super(...arguments);
        this.Qtt = void 0;
        this.SPe = void 0;
        this.Wcv = 0;
        this.Kcv = 0;
        this.aXa = 0;
        this.lLv = 0;
        this.Xcn = 0;
        this.Qcv = 0;
        this.Fdd = 0;
        this.Wad = !1;
        this.bzt = !1;
        this.yOm = !1;
        this._Lv = !1;
        this.uLv = !1;
        this.OZu = void 0;
        this.$xt = t =>
        {
            "Start" === t ? this.IsQteEnd || (this.IsQteStart = !0; this.IsQteInteractive = !0; this.SPe?.PlayLevelSequenceByName("Loop"); this.IsMobile) || this.Qtt?.Show() : "Close" === t && this.Destroy()
        };
        this.lqt = (t, i) =>
        {
            Info_1.Info.IsInGamepad() || (this.Fdd = 0; this.Wad = !1);
            this.Qcv = 0;
            this.Kad(!1)
        };
        this.BZu = (t, i) =>
        {
            this.cLv() && Info_1.Info.IsInGamepad() && (this.Fdd = i; this.Wad = 0 !== i; this.Kad(this.Wad))
        };
        this.JCo = t =>
        {
            this.uLv || (this.Qcv = this.Xcn)
        };
        this.LSm = t =>
        {
            this.uLv || (this.Qcv = 0)
        };
        this.w8i = t =>
        {
            this.cLv() && (this.OZu = t.GetLocalPointInPlane(); this.Kad(!0))
        };
        this.B8i = t =>
        {
            this.cLv() && (1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? this.OZu = void 0 : this.OZu && (t = t.GetLocalPointInPlane()) && (this.Fdd = t.X - this.OZu.X))
        };
        this.b8i = t =>
        {
            this.cLv() && (this.Qcv = 0; this.OZu = void 0; this.Fdd = 0; this.Kad(!1))
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIDraggableComponent]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([2, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t;
        this.IsMobile || (t = this.GetItem(2)) && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, await this.Qtt?.CreateByActorAsync(t.GetOwner()))
    }
    OnStart()
    {
        super.OnStart();
        this.SetUiActive(!1);
        var t = this.GetItem(0);
        t = (this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(t); this.SetAttachRootItem(t); this.SPe.BindSequenceCloseEvent(this.$xt); this.GetDraggable(1));
        t.OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t.OnPointerEndDragCallBack.Bind(this.b8i), t.OnPointerDownCallBack.Bind(this.JCo), t.OnPointerUpCallBack.Bind(this.LSm)
    }
    IsContextMatched(t)
    {
        return t instanceof CommonQteDragContext_1.CommonQteDragContext
    }
    OnRefreshActionUi(t)
    {
        this.Qtt?.RefreshByActionOrAxis(
        {
            ActionOrAxisName: t
        });
        this.Qtt?.Show()
    }
    TryApplyQteUiConfig(t)
    {
        t && (this.Wcv = Math.max(0, t.LeftSlideLength); this.Kcv = Math.max(0, t.RightSlideLength); this.aXa = t.LerpSpeed / CommonDefine_1.MILLIONSECOND_PER_SECOND; this.lLv = 0 < t.RewardSpeed ? t.RewardSpeed / CommonDefine_1.MILLIONSECOND_PER_SECOND : this.aXa; this.yOm = t.CheckByRealTimeInput; this._Lv = !!t.BackwardWhenFail; this.uLv = !1)
    }
    OnPlayQteStart()
    {
        this.SetUiActive(!0);
        this.SPe?.PlayLevelSequenceByName("Start")
    }
    RefreshUiOffset()
    {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig; this.RootItem.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.RootItem.SetAnchorOffset(t.AnchorOffset); this.IsAttaching) && this.Reattach(this.CommonQteContext)
    }
    IsUseBaseAction()
    {
        return !1
    }
    OnBindAction()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiScroll2"; this.BZu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    OnUnbindAction()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiScroll2"; this.BZu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    OnHandleQteEnd()
    {
        this.Qtt?.Hide();
        this.SPe?.StopCurrentSequence();
        this.SPe?.PlayLevelSequenceByName("Close")
    }
    Kad(t)
    {
        t !== this.bzt && ((this.bzt = t) ? this.CommonQteContext?.Response() : this.CommonQteContext?.ResponseEnd())
    }
    cLv()
    {
        return !this.uLv && this.IsValidInput() && this.HasBindAction
    }
    OnTickQteItem(i)
    {
        if (this.uLv) this.dLv(i);
        else
        {
            var s = !this.bzt && Math.abs(this.Xcn) > MathUtils_1.MathUtils.SmallNumber;
            let t = 0;
            Info_1.Info.IsInGamepad() ? (t = 0 <= this.Fdd ? this.Fdd * GAMEPAD_ENHANCE_RATE * this.Kcv : this.Fdd * GAMEPAD_ENHANCE_RATE * this.Wcv, 0 < this.aXa ? Math.abs(this.Fdd) <= MathUtils_1.MathUtils.SmallNumber ? this.Xcn = MathUtils_1.MathUtils.InterpConstantTo(this.Xcn, 0, i; this.aXa) : this.Xcn = MathUtils_1.MathUtils.InterpConstantTo(this.Xcn, t, i; this.aXa * Math.abs(this.Fdd)) : this.Xcn = t) : (t = this.Fdd + this.Qcv, 0 < this.aXa ? this.Xcn = MathUtils_1.MathUtils.InterpConstantTo(this.Xcn, t, i; this.aXa) : this.Xcn = t);
            this.Xcn = this.Xcv(this.Xcn);
            var i = this.Ycv(this.Xcn);
            h = (this.CommonQteContext.SetDraggingInfo(i, 0); this.Ycv(t));
            e = this.yOm ? h : i;
            h = this.yOm && !this._Lv ? h : i;
            i = this.CommonQteContext;
            if (i.IsPending())
            {
                s && Math.abs(this.Xcn) <= MathUtils_1.MathUtils.SmallNumber && (this.Xcn = 0; i.SetDraggingInfo(CENTER_PROGRESS, 0), i.StopMoveAudioAndSyncProgress());
                s = i.CheckDragComplete(e, 0);
                if (s || i.CheckDragFail(h))
                {
                    if (!s) return this._Lv ? void this.mLv() : (this.yOm && i.SetPreResult(!1), void i.QteFail());
                    this.yOm && i.SetPreResult(!0), i.CheckQteConditionAndDoSuccess()
                }
            }
        }
    }
    Xcv(t)
    {
        var i = 0 < this.Wcv ? -this.Wcv : 0;
        s = 0 < this.Kcv ? this.Kcv : 0;
        return MathUtils_1.MathUtils.Clamp(t, i, s)
    }
    Ycv(t)
    {
        t = this.Xcv(t);
        return t < 0 ? this.Wcv <= 0 ? CENTER_PROGRESS : MathUtils_1.MathUtils.Clamp(CENTER_PROGRESS + t / (2 * this.Wcv), 0, CENTER_PROGRESS) : this.Kcv <= 0 ? CENTER_PROGRESS : MathUtils_1.MathUtils.Clamp(CENTER_PROGRESS + t / (2 * this.Kcv), CENTER_PROGRESS, 1)
    }
    gLv(t)
    {
        t = MathUtils_1.MathUtils.Clamp(t, 0, 1);
        return t < CENTER_PROGRESS ? 2 * (t - CENTER_PROGRESS) * this.Wcv : 2 * (t - CENTER_PROGRESS) * this.Kcv
    }
    mLv()
    {
        this.uLv = !0;
        this.Fdd = 0;
        this.Wad = !1;
        this.Qcv = 0;
        this.OZu = void 0;
        this.Kad(!1)
    }
    dLv(t)
    {
        var i = this.Ycv(this.Xcn);
        s = i < CENTER_PROGRESS ? this.Wcv : this.Kcv;
        h = 0 < s ? this.lLv * CENTER_PROGRESS / s : 0;
        let e = CENTER_PROGRESS;
        e = 0 < this.lLv && 0 < s ? MathUtils_1.MathUtils.InterpConstantTo(i, CENTER_PROGRESS, t, h) : CENTER_PROGRESS;
        this.Xcn = this.gLv(e);
        this.CommonQteContext?.SetDraggingInfo(e, 0), Math.abs(e - CENTER_PROGRESS) <= MathUtils_1.MathUtils.SmallNumber && (this.Xcn = 0; this.uLv = !1; this.CommonQteContext?.SetDraggingInfo(CENTER_PROGRESS, 0); this.CommonQteContext?.StopMoveAudioAndSyncProgress())
    }
}
exports.CommonQteSuisuiSlideItem = CommonQteSuisuiSlideItem;
//# sourceMappingURL=CommonQteSuisuiSlideItem.js.map
