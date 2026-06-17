"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MarkCommonGamePlayStateComponent = void 0;
const DynamicMapMark_1 = require("../../../../../Core/Define/Config/DynamicMapMark"),
    MapMark_1 = require("../../../../../Core/Define/Config/MapMark"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MapComponent_1 = require("../../Base/MapComponent"),
    MarkItemDataUtil_1 = require("../../Marks/MarkItemDataUtil");
class MarkCommonGamePlayStateComponent extends MapComponent_1.MapComponent {
    constructor() {
        super(...arguments), this.HasRequestGamePlay = !1, this.OnLevelPlayStateUpdate = () => {
            this.dWl()
        }, this.EventUpdateLevelPlayState = e => {
            var t = this.GetRelativeId(),
                n = this.GetRelativeDungeonId();
            t === e && void 0 !== n && (ControllerHolder_1.ControllerHolder.LevelPlayReportController
                .RequestSingleLevelPlayStateListAsync(n, t), this.dWl())
        }
    }
    get ComponentType() {
        return 14
    }
    OnInit() {
        this.dWl()
    }
    OnAdd() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LevelPlayStateDetailUpdate, this
            .OnLevelPlayStateUpdate), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnLevelPlayStateChange, this.EventUpdateLevelPlayState), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.LevelPlayRewardDetailUpdate, this.OnLevelPlayStateUpdate)
    }
    OnRemove() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LevelPlayStateDetailUpdate, this
            .OnLevelPlayStateUpdate), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnLevelPlayStateChange, this.EventUpdateLevelPlayState), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.LevelPlayRewardDetailUpdate, this.OnLevelPlayStateUpdate)
    }
    dWl() {
        var t = this.GetRelativeId(),
            n = this.GetRelativeDungeonId();
        if (void 0 !== t && void 0 !== n) {
            n = ModelManager_1.ModelManager.LevelPlayReportModel.IsCommonLevelPlayHide(n, t);
            let e = 0;
            t = this.ParentEntity.GetComponent(15)
                ?.Config?.MarkId, n = (n ? e = 3 : void 0 !== t && MarkItemDataUtil_1.MarkItemDataUtil
                    .IsCommonGamePlayMarkComplete(t) && (e = 2), this.ParentEntity.GetComponent(10));
            n.GamePlayState !== e && (n.GamePlayState = e, t) && EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.CommonPlayMarkGamePlayStateUpdate, t)
        }
    }
    GetRelativeId() {
        var e = this.ParentEntity.GetComponent(15)
            ?.Config;
        if (e && (e instanceof MapMark_1.MapMark || e instanceof DynamicMapMark_1.DynamicMapMark)) return e
            .RelativeId
    }
    GetRelativeDungeonId() {
        var e = this.ParentEntity.GetComponent(15)
            ?.Config;
        if (e && (e instanceof MapMark_1.MapMark || e instanceof DynamicMapMark_1.DynamicMapMark)) return e
            .RelativeDungeonId
    }
    NeedRequestGamePlayState() {
        return !this.HasRequestGamePlay && 0 !== (this.GetRelativeId() ?? 0)
    }
}
exports.MarkCommonGamePlayStateComponent = MarkCommonGamePlayStateComponent;
//# sourceMappingURL=MarkCommonGamePlayStateComponent.js.map
