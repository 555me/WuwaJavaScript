"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabShowcaseFocusView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
LguiUtil_1 = require("../../../Module/Util/LguiUtil");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
GAMEPAD_SPEED = 4;
class DollGrabShowcaseFocusView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.OriginalRotation = Rotator_1.Rotator.Create();
        this.LastRotation = Rotator_1.Rotator.Create();
        this.LastPosition = Vector2D_1.Vector2D.Create();
        this.CurPosition = Vector2D_1.Vector2D.Create();
        this.DeltaPosition = Vector2D_1.Vector2D.Create();
        this.Data = void 0;
        this.lqe = void 0;
        this.UOt = !0;
        this.say = !0;
        this.pKe = t =>
        {
            t && (t = t.pointerPosition, LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiPosition(t; this.LastPosition); this.aay(!1))
        };
        this.vKe = t =>
        {
            t && (t = t.pointerPosition, LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiPosition(t; this.CurPosition); this.CurPosition.Subtraction(this.LastPosition; this.DeltaPosition); this.LastPosition.DeepCopy(this.CurPosition), 0 !== this.DeltaPosition.X) && (this.LastRotation.Yaw -= this.DeltaPosition.X; this.Data?.DollShowCaseActor?.K2_SetActorRotation(this.LastRotation.ToUeRotator(), !1))
        };
        this.SKe = t =>
        {
            t && this.aay(!0)
        };
        this.Rvt = () =>
        {
            this.CloseMe()
        };
        this.G8i = t =>
        {
            Info_1.Info.IsInGamepad() && (0 === t ? this.aay(!0) : (this.aay(!1); this.LastRotation.Yaw -= t * GAMEPAD_SPEED; this.Data?.DollShowCaseActor?.K2_SetActorRotation(this.LastRotation.ToUeRotator(), !1)))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIDraggableComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async zDn()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
        this.lqe.SetCloseCallBack(this.Rvt)
    }
    async OnBeforeStartAsync()
    {
        this.Data = this.OpenParam, await this.zDn();
        this.aay(!0)
    }
    aay(t)
    {
        this.say !== t && (this.say = t; this.GetItem(2).SetUIActive(t); this.GetItem(3).SetUIActive(t))
    }
    PlayDollIdleAnimation()
    {
        var t;
        this.Data.IsCollectComplete() && !StringUtils_1.StringUtils.IsEmpty(this.Data.DollIdleAnimPath) && (t = this.Data.DollShowCaseActor.SkeletalMesh) && t.Play(!0)
    }
    StopDollIdleAnimation()
    {
        var t = this.Data.DollShowCaseActor.SkeletalMesh;
        t && (t.Stop(); t.SetPosition(0, !1))
    }
    OnStart()
    {
        this.Data.DollShowCaseActor && (this.OriginalRotation.DeepCopy(this.Data.DollShowCaseActor.K2_GetActorRotation()); this.LastRotation.DeepCopy(this.OriginalRotation));
        var t = this.GetDraggable(0);
        t.OnPointerBeginDragCallBack.Bind(this.pKe), t.OnPointerDragCallBack.Bind(this.vKe), t.OnPointerEndDragCallBack.Bind(this.SKe)
    }
    async OnBeforeShowAsyncImplementImplement()
    {
        this.UOt && (this.UOt = !1; this.PlayDollIdleAnimation(), await ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.OpenFocusViewCamera(this.Data.ViewCameraInfo))
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerRoleTurn; this.G8i)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NavigationTriggerRoleTurn; this.G8i)
    }
    OnBeforeDestroy()
    {
        this.StopDollIdleAnimation(), ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.OpenAllViewCamera();
        this.Data?.DollShowCaseActor?.K2_SetActorRotation(this.OriginalRotation.ToUeRotator(), !1)
    }
}
exports.DollGrabShowcaseFocusView = DollGrabShowcaseFocusView;
//# sourceMappingURL=DollGrabShowcaseFocusView.js.map
