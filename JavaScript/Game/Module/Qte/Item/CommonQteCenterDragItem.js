"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteCenterDragItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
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
DRAG_SEQUENCE = "Drag";
RESET_SEQUENCE = "Reset";
class CommonQteCenterDragItem extends CommonQteItemBase_1.CommonQteItemBase
{
    constructor()
    {
        super(...arguments);
        this.Qtt = void 0;
        this.SPe = void 0;
        this.GRS = void 0;
        this.ORS = void 0;
        this.OZu = void 0;
        this.hLM = void 0;
        this.glm = Vector_1.Vector.Create();
        this.qRS = 0;
        this.PSm = 0;
        this.RSm = 0;
        this.fgt = 0;
        this.aXa = 0;
        this.yOm = !1;
        this.Wad = !1;
        this.Qad = !1;
        this.bzt = !1;
        this.$xt = t =>
        {
            "Start" === t ? this.IsQteEnd || (this.IsQteStart = !0; this.IsQteInteractive = !0; this.IsMobile) || this.Qtt?.Show() : "Close" === t && this.Destroy()
        };
        this.lqt = (t, i) =>
        {
            this.hLM?.SetGameRichText(!1);
            this.hLM?.SetGameRichText(!0);
            this.OZu = void 0;
            this.glm.Reset();
            this.Wad = !1;
            this.Qad = !1;
            this.Kad(!1)
        };
        this.BZu = (t, i) =>
        {
            this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.glm.X = i; this.Wad = 0 !== i; this.Kad(this.Wad || this.Qad))
        };
        this.kZu = (t, i) =>
        {
            this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.glm.Y = -i; this.Qad = 0 !== i; this.Kad(this.Wad || this.Qad))
        };
        this.w8i = t =>
        {
            this.IsValidInput() && this.HasBindAction && t && (this.OZu = t.GetLocalPointInPlane(); this.glm.Reset(); this.Kad(!0))
        };
        this.B8i = t =>
        {
            this.IsValidInput() && this.HasBindAction && t && this.OZu && (1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? this.FRS() : (t = t.GetLocalPointInPlane(); this.glm.X = t.X - this.OZu.X; this.glm.Y = t.Y - this.OZu.Y))
        };
        this.b8i = t =>
        {
            this.FRS()
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIDraggableComponent], [1, UE.UIItem], [2, UE.UIText]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([3, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t;
        !this.IsMobile && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(3)) && await this.Qtt.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {
        super.OnStart();
        this.SetUiActive(!1);
        this.GRS = this.GetDraggable(0);
        this.ORS = this.GetItem(1);
        this.hLM = this.GetText(2);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.SPe.BindSequenceCloseEvent(this.$xt);
        this.GRS.OnPointerBeginDragCallBack.Bind(this.w8i);
        this.GRS.OnPointerDragCallBack.Bind(this.B8i);
        this.GRS.OnPointerEndDragCallBack.Bind(this.b8i)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.GRS?.OnPointerBeginDragCallBack.Unbind();
        this.GRS?.OnPointerDragCallBack.Unbind();
        this.GRS?.OnPointerEndDragCallBack.Unbind();
        this.SPe?.Clear()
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
        t && (this.qRS = t.SlideLength; this.PSm = 0; this.RSm = 0; this.fgt = t.Direction * MathUtils_1.MathUtils.DegToRad; this.aXa = t.LerpSpeed / CommonDefine_1.MILLIONSECOND_PER_SECOND; this.yOm = t.CheckByRealTimeInput; this.ORS?.SetAnchorOffset(t.DragCenterPivot); this.ORS?.SetUIRelativeRotation(new UE.Rotator(0, t.Direction - 90, 0)))
    }
    OnPlayQteStart()
    {
        this.SetUiActive(!0);
        this.SPe?.PlayLevelSequenceByName("Start");
        this.IsQteInteractive && !this.IsMobile && this.Qtt?.Show()
    }
    OnHandleQteEnd()
    {
        this.Qtt?.Hide();
        this.SPe?.StopCurrentSequence();
        this.SPe?.PlayLevelSequenceByName("Close")
    }
    IsUseBaseAction()
    {
        return !1
    }
    OnBindAction()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiScroll2"; this.BZu), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiScroll1"; this.kZu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    OnUnbindAction()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiScroll2"; this.BZu), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiScroll1"; this.kZu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    FRS()
    {
        this.OZu = void 0;
        this.glm.Reset();
        this.Kad(!1)
    }
    Kad(t)
    {
        t !== this.bzt && ((this.bzt = t) ? (this.SPe?.PlayLevelSequenceByName(DRAG_SEQUENCE); this.CommonQteContext?.Response()) : (this.SPe?.StopSequenceByKey(DRAG_SEQUENCE); this.SPe?.PlayLevelSequenceByName(RESET_SEQUENCE); this.CommonQteContext?.ResponseEnd()))
    }
    OnTickQteItem(i)
    {
        if (this.CommonQteContext)
        {
            var s, e;
            h = this.bzt ? this.glm.Size2D() : 0;
            h = (h > MathUtils_1.MathUtils.SmallNumber && (this.RSm = this.glm.HeadingAngle()), h * Math.cos(this.RSm - this.fgt));
            let t = 0;
            Info_1.Info.IsInGamepad() && 0 < this.aXa ? (e = (s = h) > MathUtils_1.MathUtils.SmallNumber; this.PSm = MathUtils_1.MathUtils.InterpConstantTo(this.PSm, e ? this.qRS : 0, i, e ? this.aXa * s : this.aXa); t = this.PSm) : (t = Info_1.Info.IsInGamepad() ? h * this.qRS * GAMEPAD_ENHANCE_RATE : h; e = MathUtils_1.MathUtils.Clamp(t, 0; this.qRS); this.PSm = 0 < this.aXa ? MathUtils_1.MathUtils.InterpConstantTo(this.PSm, e, i; this.aXa) : e);
            this.PSm = MathUtils_1.MathUtils.Clamp(this.PSm, 0; this.qRS);
            this.bzt && this.yOm && this.CommonQteContext.CheckDragComplete(t; this.RSm) && this.CommonQteContext.SetPreResult(!0);
            this.CommonQteContext.SetDraggingInfo(this.PSm; this.RSm)
        }
    }
}
exports.CommonQteCenterDragItem = CommonQteCenterDragItem;
//# sourceMappingURL=CommonQteCenterDragItem.js.map
