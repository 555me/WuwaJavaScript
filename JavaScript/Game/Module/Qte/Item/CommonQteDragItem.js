"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonQteDragItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../Util/LguiUtil");
CommonQteDragContext_1 = require("../CommonQte/CommonQteDragContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
GAMEPAD_ENHANCE_RATE = 1.43;
class InputHandle
{

    constructor()
    {

        this.Vector = Vector_1.Vector.Create();
        this.IsValid = !1
    }
}
class CommonQteDragItem extends CommonQteItemBase_1.CommonQteItemBase
{

    constructor()
    {

        super(...arguments);
        this.PZu = void 0;
        this.gQc = void 0;
        this.Qtt = void 0;
        this.fS1 = void 0;
        this.SPe = void 0;
        this.iIl = -1;
        this.NQa = !1;
        this.DZu = 0;
        this.xZu = !1;
        this.fgt = 0;
        this.$G = new InputHandle;
        this.Wad = !1;
        this.Qad = !1;
        this.bzt = !1;
        this.$xt = t =>
        {

            "Start" === t ? this.IsQteEnd || (this.IsQteStart = !0; this.IsQteInteractive = !0; this.SPe?.PlayLevelSequenceByName("Loop"); this.IsMobile) || this.Qtt?.Show() : "Close" === t && this.Destroy()
        };
        this.BZu = (t, i) =>
        {

            this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.$G.IsValid = !0; this.$G.Vector.X = i * this.DZu * GAMEPAD_ENHANCE_RATE; this.Wad = 0 !== i; this.Kad(this.Wad || this.Qad))
        };
        this.kZu = (t, i) =>
        {

            this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.$G.IsValid = !0; this.$G.Vector.Y = -i * this.DZu * GAMEPAD_ENHANCE_RATE; this.Qad = 0 !== i; this.Kad(this.Wad || this.Qad))
        };
        this.OZu = void 0;
        this.w8i = t =>
        {

            this.IsValidInput() && this.NQa && (this.OZu = t.GetLocalPointInPlane(); this.Kad(!0))
        };
        this.B8i = t =>
        {

            this.IsValidInput() && this.NQa && (1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? (this.OZu = void 0; this.$G.IsValid = !1) : (t = t.GetLocalPointInPlane()) && (this.$G.Vector.Y = t.Y - this.OZu.Y; this.$G.Vector.X = t.X - this.OZu.X))
        };
        this.b8i = t =>
        {

            this.IsValidInput() && this.NQa && (this.OZu = void 0; this.$G.IsValid = !1; this.$G.Vector.Reset(); this.Kad(!1))
        };
        this.qZu = () =>
        {

            this.$G.IsValid = !0
        };
        this.GZu = () =>
        {

            this.$G.IsValid = !1;
            this.$G.Vector.Reset()
        }
    }
    OnRegisterComponent()
    {

        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIDraggableComponent], [2, UE.UIButtonComponent], [3, UE.UIText], [4, UE.UIItem], [5, UE.UISliderComponent]], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([6, UE.UIItem]); this.ComponentRegisterInfos.push([7, UE.UIItem]))
    }
    async OnBeforeStartAsync()
    {

        var t;
        !this.IsMobile && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(7)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {

        super.OnStart();
        this.PZu = this.GetButton(2).GetOwner().GetComponentByClass(UE.UIItem.StaticClass());
        this.gQc = this.GetSlider(5);
        this.gQc?.SetValue(1);
        this.gQc?.SetSelfInteractive(!1);
        this.GetItem(4)?.SetUIActive(!1);
        this.GetText(3)?.SetUIActive(!1), Info_1.Info.IsInTouch() ? this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem) : (t = this.GetItem(6); this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(t); this.SetAttachRootItem(t));
        this.SPe.BindSequenceCloseEvent(this.$xt);
        var t = this.GetDraggable(1);
        t = (t.OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t.OnPointerEndDragCallBack.Bind(this.b8i); this.GetButton(2));
        t.OnPointDownCallBack.Bind(this.qZu), t.OnPointUpCallBack.Bind(this.GZu);
        this.SetUiActive(!1)
    }
    OnBeforeDestroy()
    {

        super.OnBeforeDestroy(), !this.IsQteEnd && this.fS1?.IsActive() && ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.fS1.HandleId);
        this.fS1 = void 0
    }
    SetQteContext(t)
    {

        var i, s;
        t instanceof CommonQteDragContext_1.CommonQteDragContext && (this.iIl = t.HandleId, (i = (this.fS1 = t).GetAction()) && (this.Qtt?.RefreshByActionOrAxis(
        {

            ActionOrAxisName: i
        }); this.Qtt?.Show()); this.IsQteInteractive = !1, (i = t.GetUiConfig()) && (this.IsQteInteractive = 0 === i.InteractiveTiming; this.DZu = i.SlideLength; this.fgt = i.Direction); i = i?.UIConfig.TextId; s = this.GetText(3), i && (LguiUtil_1.LguiUtil.SetLocalTextNew(s, i), s?.SetUIActive(!0)); this.GetItem(4)?.SetUIActive(!t.IsPermanent); this.GetItem(0).SetUIRelativeRotation(new UE.Rotator(0; this.fgt + 180, 0)); this.fgt *= MathUtils_1.MathUtils.DegToRad; this.Bfc(); this.SetQteActive(t))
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
        this.fS1 && ControllerHolder_1.ControllerHolder.CommonQteController.PauseQte(this.fS1.HandleId);
        this.$G.IsValid = !1
    }
    OnQteResume()
    {

        this.IsQtePlayStart ? this.HQa() : this.PlayQteStart();
        this.fS1 && ControllerHolder_1.ControllerHolder.CommonQteController.ResumeQte(this.fS1.HandleId)
    }
    HQa()
    {

        this.NQa || (this.NQa = !0, ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiTurn"; this.BZu), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiLookUp"; this.kZu))
    }
    jQa()
    {

        this.NQa && (this.NQa = !1, ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiTurn"; this.BZu), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiLookUp"; this.kZu))
    }
    CommonQteEnd(t)
    {

        this.iIl === t && this.HandleQteEnd()
    }
    HandleQteEnd()
    {

        this.IsQteEnd || (this.IsQteEnd = !0; this.Qtt?.Hide(); this.SPe?.StopCurrentSequence(); this.SPe?.PlayLevelSequenceByName("Close"); this.jQa(); this.ClearTickTimer())
    }
    Kad(t)
    {

        t !== this.bzt && ((this.bzt = t) ? this.fS1?.Response() : this.fS1?.ResponseEnd())
    }
    OnTick(t)
    {

        var i, s;
        this.RootItem?.IsValid() ? !this.IsQteStart || this.IsQteEnd || this.IsQtePause || (!this.fS1 || this.fS1.IsInvalid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面Context已无效, 强制关闭界面", ["State";
this.fS1?.State]); this.HandleQteEnd()) : (this.fS1.UpdateTime(t); this.fS1.IsPermanent || this.gQc?.SetValue(this.fS1?.GetRemainingTimeProgress() ?? 1); this.$G.IsValid ? (this.xZu = !1; t = this.$G.Vector.Size2D(); i = this.$G.Vector.HeadingAngle(), t < this.DZu ? (this.PZu.SetAnchorOffsetX(this.$G.Vector.X); this.PZu.SetAnchorOffsetY(this.$G.Vector.Y)) : (s = this.DZu / t; this.PZu.SetAnchorOffsetX(this.$G.Vector.X * s); this.PZu.SetAnchorOffsetY(this.$G.Vector.Y * s)); this.fS1.SetDraggingInfo(t, i), ModelManager_1.ModelManager.CommonQteModel?.IsRefreshMode && this.Bfc()) : this.xZu || (this.$G.Vector.Reset(); this.xZu = !0; this.PZu.SetAnchorOffsetX(0); this.PZu.SetAnchorOffsetY(0)))) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Item已销毁, 强制停止Qte"); this.HandleQteEnd())
    }
}
exports.CommonQteDragItem = CommonQteDragItem;
//# sourceMappingURL=CommonQteDragItem.js.map
