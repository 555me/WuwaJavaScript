"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProjectionPhotoDragItem = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LguiEventSystemManager_1 = require("../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    ProjectionPhotoItem_1 = require("./ProjectionPhotoItem"),
    START_DRAG_EVENT = "play_interact_Camera_ui_photo_pickup",
    STOP_DRAG_EVENT = "play_interact_Camera_ui_photo_putdown";
class ProjectionPhotoDragItem extends ProjectionPhotoItem_1.ProjectionPhotoItem {
    constructor() {
        super(...arguments), this.cNp = void 0
    }
    OnAfterShow() {
        super.OnAfterShow(), this.RootItem?.SetRaycastTarget(!1)
    }
    StartDrag(e, t) {
        this.cNp !== e && void 0 !== this.cNp ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 31,
            "[ProjectionPhotoDragItem.StartDrag]开始拖拽失败，当前已经在拖拽中") : (this.cNp = e, this.PhotoTexture
            .SetTexture(t), this.UpdateDrag(), this.SetHidden(!1), AudioSystem_1.AudioSystem.PostEvent(
                START_DRAG_EVENT), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnProjectionPhotoItemStartDrag))
    }
    UpdateDrag() {
        var e;
        void 0 !== this.cNp && (e = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(
                0), (e = Vector2D_1.Vector2D.Create(e.X, e.Y))
            .FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler()
                .ConvertPositionFromViewportToLGUICanvas(e.ToUeVector2D(!0))), this.RootItem
            .SetLGUISpaceAbsolutePosition(new UE.Vector(e.X, e.Y, 0)))
    }
    StopDrag() {
        this.cNp = void 0, this.SetHidden(!0), AudioSystem_1.AudioSystem.PostEvent(STOP_DRAG_EVENT),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag)
    }
}
exports.ProjectionPhotoDragItem = ProjectionPhotoDragItem;
//# sourceMappingURL=ProjectionPhotoDragItem.js.map
