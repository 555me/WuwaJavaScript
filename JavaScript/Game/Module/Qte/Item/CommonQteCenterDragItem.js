"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteCenterDragItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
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
        this.glm = Vector_1.Vector.Create();
        this.qRS = 0;
        this.Wad = !1;
        this.Qad = !1;
        this.bzt = !1;
        this.$xt = t =>
        {
            "Start" === t ? this.IsQteEnd || (this.IsQteStart = !0; this.IsQteInteractive = !0; this.IsMobile) || this.Qtt?.Show() : "Close" === t && this.Destroy()
        };
        this.lqt = (t, e) =>
        {
            this.glm.Reset();
            this.Wad = !1;
            this.Qad = !1;
            this.Kad(!1)
        };
        this.BZu = (t, e) =>
        {
            this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.glm.X = e * this.qRS * GAMEPAD_ENHANCE_RATE; this.Wad = 0 !== e; this.Kad(this.Wad || this.Qad))
        };
        this.kZu = (t, e) =>
        {
            this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.glm.Y = -e * this.qRS * GAMEPAD_ENHANCE_RATE; this.Qad = 0 !== e; this.Kad(this.Wad || this.Qad))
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
        this.ComponentRegisterInfos = [[0, UE.UIDraggableComponent], [1, UE.UIItem]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([2, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t;
        !this.IsMobile && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(2)) && await this.Qtt.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {
        super.OnStart();
        this.SetUiActive(!1);
        this.GRS = this.GetDraggable(0);
        this.ORS = this.GetItem(1);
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
        t && (this.qRS = t.SlideLength; this.ORS?.SetAnchorOffset(t.DragCenterPivot); this.ORS?.SetUIRelativeRotation(new UE.Rotator(0, t.Direction - 90, 0)))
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
        t !== this.bzt && ((this.bzt = t) ? (this.SPe?.PlayLevelSequenceByName(DRAG_SEQUENCE); this.CommonQteContext?.Response()) : (this.SPe?.StopSequenceByKey(DRAG_SEQUENCE); this.SPe?.PlayLevelSequenceByName("Loop"); this.CommonQteContext?.ResponseEnd()))
    }
    OnTickQteItem(t)
    {
        this.bzt && this.CommonQteContext?.SetDraggingInfo(this.glm.Size2D(); this.glm.HeadingAngle())
    }
}
exports.CommonQteCenterDragItem = CommonQteCenterDragItem;
//# sourceMappingURL=CommonQteCenterDragItem.js.map
