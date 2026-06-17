"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MarkItemTopRightIconHandle = void 0;
const EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    MarkItemDataUtil_1 = require("../../MarkItemDataUtil"),
    MarkItemComponentHandle_1 = require("./MarkItemComponentHandle");
class MarkItemTopRightIconHandle extends MarkItemComponentHandle_1.MarkItemComponentHandle {
    OnInit() {
        this.Context.MarkItemEntity.Resource.TopRightIconPath = ConfigManager_1.ConfigManager.UiResourceConfig
            .GetResourcePath("SP_ComIconFinish"), this.Update(), this.ApplyModified()
    }
    OnUpdate() {
        var e = this.Context.MarkItemEntity.GamePlay.MarkId,
            t = this.Context.MarkItemEntity.GamePlay.MarkType,
            n = this.Context.MarkItemEntity,
            i = n.GamePlay.IsDisable,
            a = n.GamePlay.IsFinish,
            e = MarkItemDataUtil_1.MarkItemDataUtil.GetMarkTopRightIconPath(e, t, i, a);
        e ? (this.SetVisible(!0), n.Resource.TopRightIconPath = e, this.Context.SetSpriteByPathAction(n.Resource
            .TopRightIconPath, this.Context.TopRightIconSprite, !1)) : this.SetVisible(!1)
    }
    OnSetVisible(e) {
        this.Context.MarkItemEntity.ViewLifeCircle.SetChildViewVisibility(1, e)
    }
    OnApplyModified() {
        var e, t = this.Context.MarkItemEntity.ViewLifeCircle;
        t.IsChildViewStateDirty(1) && (e = t.IsChildViewVisible(1), t.SetChildViewVisibleClean(1), this.Context
            .TopRightIconSprite.SetUIActive(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnMarkTopRightIconUpdate))
    }
}
exports.MarkItemTopRightIconHandle = MarkItemTopRightIconHandle;
//# sourceMappingURL=MarkItemTopRightIconHandle.js.map
