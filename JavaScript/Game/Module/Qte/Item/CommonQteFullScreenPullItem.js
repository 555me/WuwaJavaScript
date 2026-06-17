"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonQteFullScreenPullItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonQteDragContext_1 = require("../CommonQte/CommonQteDragContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
GAMEPAD_ENHANCE_RATE = 1.43;
class CommonQteFullScreenPullItem extends CommonQteItemBase_1.CommonQteItemBase
{

    constructor()
    {

        super(...arguments);
        this.Qtt = void 0;
        this.SPe = void 0;
        this.fS1 = void 0;
        this.DZu = 0;
        this.PSm = 0;
        this.ASm = 0;
        this.aXa = 0;
        this.DSm = 0;
        this.NQa = !1;
        this.OZu = void 0;
        this.glm = Vector_1.Vector.Create();
        this.Wad = !1;
        this.Qad = !1;
        this.bzt = !1;
        this.yOm = !1;
        this.lqt = (t, i) =>
        {

            Info_1.Info.IsInGamepad() || (this.glm.Reset(); this.Qad = !1; this.Wad = !1);
            this.ASm = 0
        };
        this.$xt = t =>
        {

            "Start" === t ? this.IsQteEnd || (this.IsQteStart = !0; this.IsQteInteractive = !0; this.SPe?.PlayLevelSequenceByName("Loop"); this.IsMobile) || this.Qtt?.Show() : "Close" === t && this.Destroy()
        };
        this.BZu = (t, i) =>
        {

            this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.glm.X = i; this.Wad = 0 !== i; this.Kad(this.Wad || this.Qad))
        };
        this.kZu = (t, i) =>
        {

            this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.glm.Y = -i; this.Qad = 0 !== i; this.Kad(this.Wad || this.Qad))
        };
        this.JCo = t =>
        {

            this.ASm = this.PSm
        };
        this.LSm = t =>
        {

            this.ASm = 0
        };
        this.w8i = t =>
        {

            this.IsValidInput() && this.NQa && (this.OZu = t.GetLocalPointInPlane(); this.Kad(!0))
        };
        this.B8i = t =>
        {

            this.IsValidInput() && this.NQa && (1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? this.OZu = void 0 : this.OZu && (t = t.GetLocalPointInPlane()) && (this.glm.Y = t.Y - this.OZu.Y; this.glm.X = t.X - this.OZu.X))
        };
        this.b8i = t =>
        {

            this.IsValidInput() && this.NQa && (this.ASm = 0; this.OZu = void 0; this.glm.Reset(); this.Kad(!1))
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
        !this.IsMobile && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(2)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {

        super.OnStart();
        this.SetUiActive(!1);
        var t = this.GetItem(0);
        t = (this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(t); this.SetAttachRootItem(t); this.SPe.BindSequenceCloseEvent(this.$xt); this.GetDraggable(1));
        t.OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t.OnPointerEndDragCallBack.Bind(this.b8i), t.OnPointerDownCallBack.Bind(this.JCo), t.OnPointerUpCallBack.Bind(this.LSm)
    }
    OnBeforeDestroy()
    {

        super.OnBeforeDestroy(), !this.IsQteEnd && this.fS1?.IsActive() && ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.fS1.HandleId);
        this.fS1 = void 0
    }
    SetQteContext(t)
    {

        var i;
        t instanceof CommonQteDragContext_1.CommonQteDragContext && ((i = (this.fS1 = t).GetAction()) && (this.Qtt?.RefreshByActionOrAxis(
        {

            ActionOrAxisName: i
        }); this.Qtt?.Show()); this.IsQteInteractive = !1, (i = t.GetUiConfig()) && (this.IsQteInteractive = 0 === i.InteractiveTiming; this.DZu = i.SlideLength; 3 === i.ViewType ? this.DSm = -1 : 2 === i.ViewType && (this.DSm = 1); this.aXa = i.LerpSpeed / CommonDefine_1.MILLIONSECOND_PER_SECOND; this.yOm = i.CheckByRealTimeInput); this.SetQteActive(t))
    }
    RefreshOnBattleUiVisibleChanged()
    {

        var t;
        this.IsAttaching || 0 === this.fS1?.Source && (t = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(20); this.SetActive(t))
    }
    PlayQteStart()
    {

        this.IsQteActive && !this.IsQteEnd && !this.IsQtePause && this.fS1 && (this.IsQtePlayStart = !0; this.SetUiActive(!0); this.SPe?.PlayLevelSequenceByName("Start"); this.HQa(), ControllerHolder_1.ControllerHolder.CommonQteController.SetExpiredTimer(this.fS1))
    }
    Bfc()
    {

        var t;
        this.fS1 && (t = this.fS1.GetUiConfig()) && (t = t.UIConfig; this.RootItem.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.RootItem.SetAnchorOffset(t.AnchorOffset); this.IsAttaching) && this.Reattach(this.fS1)
    }
    OnQtePause()
    {

        this.jQa();
        this.fS1 && ControllerHolder_1.ControllerHolder.CommonQteController.PauseQte(this.fS1.HandleId)
    }
    OnQteResume()
    {

        this.IsQtePlayStart ? this.HQa() : this.PlayQteStart();
        this.fS1 && ControllerHolder_1.ControllerHolder.CommonQteController.ResumeQte(this.fS1.HandleId)
    }
    HQa()
    {

        this.NQa || (this.NQa = !0, ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiScroll2"; this.BZu), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiScroll1"; this.kZu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt))
    }
    jQa()
    {

        this.NQa && (this.NQa = !1, ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiScroll2"; this.BZu), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiScroll1"; this.kZu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt))
    }
    CommonQteEnd(t)
    {

        this.fS1?.HandleId === t && this.HandleQteEnd()
    }
    HandleQteEnd()
    {

        this.IsQteEnd || (this.IsQteEnd = !0; this.Qtt?.Hide(); this.SPe?.StopCurrentSequence(); this.SPe?.PlayLevelSequenceByName("Close"); this.jQa(); this.ClearTickTimer())
    }
    Kad(t)
    {

        t !== this.bzt && ((this.bzt = t) ? this.fS1?.Response() : this.fS1?.ResponseEnd())
    }
    OnTick(i)
    {

        if (this.RootItem?.IsValid())
        {

            if (this.IsQteStart && !this.IsQteEnd && !this.IsQtePause)
                if (!this.fS1 || this.fS1.IsInvalid()) Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面Context已无效, 强制关闭界面", ["State";
this.fS1?.State]);
            this.HandleQteEnd();
            else
            {

                this.fS1.UpdateTime(i);
                var s;
                e = this.glm.HeadingAngle();
                let t = 0;
                Info_1.Info.IsInGamepad() ? this.aXa < 0 ? (t = this.glm.Y * GAMEPAD_ENHANCE_RATE * this.DSm * this.DZu; this.PSm = t) : ((s = this.glm.Y * this.DSm) <= MathUtils_1.MathUtils.SmallNumber ? this.PSm = MathUtils_1.MathUtils.InterpConstantTo(this.PSm, 0, i; this.aXa) : this.PSm = MathUtils_1.MathUtils.InterpConstantTo(this.PSm; this.DZu, i; this.aXa * s); t = this.PSm) : (t = this.glm.Y * this.DSm + this.ASm, 0 < this.aXa ? this.PSm = MathUtils_1.MathUtils.InterpConstantTo(this.PSm, t, i; this.aXa) : this.PSm = t);
                this.PSm = MathUtils_1.MathUtils.Clamp(this.PSm, 0; this.DZu);
                this.fS1.SetDraggingInfo(this.PSm, e);
                this.yOm && this.fS1.CheckDragComplete(t, e) && (this.fS1.IsPreSuccess = !0), ModelManager_1.ModelManager.CommonQteModel?.IsRefreshMode && this.Bfc()
            }
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Item已销毁, 强制停止Qte");
        this.HandleQteEnd()
    }
}
exports.CommonQteFullScreenPullItem = CommonQteFullScreenPullItem;
//# sourceMappingURL=CommonQteFullScreenPullItem.js.map
