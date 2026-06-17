"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MarkCommonGamePlayStateComponent = void 0;
const DynamicMapMark_1 = require("../../../../../Core/Define/Config/DynamicMapMark");
MapMark_1 = require("../../../../../Core/Define/Config/MapMark");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
MapComponent_1 = require("../../Base/MapComponent");
class MarkCommonGamePlayStateComponent extends MapComponent_1.MapComponent
{

    constructor()
    {

        super(...arguments);
        this.HasRequestGamePlay = !1;
        this.OnLevelPlayStateUpdate = () =>
        {

            this.dWl()
        };
        this.EventUpdateLevelPlayState = e =>
        {

            var t = this.GetRelativeId();
            n = this.GetRelativeDungeonId();
            t === e && void 0 !== n && (ControllerHolder_1.ControllerHolder.LevelPlayReportController.RequestSingleLevelPlayStateListAsync(n, t); this.dWl())
        }
    }
    get ComponentType()
    {

        return 14
    }
    OnInit()
    {

        this.dWl()
    }
    OnAdd()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LevelPlayStateDetailUpdate; this.OnLevelPlayStateUpdate), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLevelPlayStateChange; this.EventUpdateLevelPlayState), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LevelPlayRewardDetailUpdate; this.OnLevelPlayStateUpdate)
    }
    OnRemove()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LevelPlayStateDetailUpdate; this.OnLevelPlayStateUpdate), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLevelPlayStateChange; this.EventUpdateLevelPlayState), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LevelPlayRewardDetailUpdate; this.OnLevelPlayStateUpdate)
    }
    dWl()
    {

        var n = this.GetRelativeId();
        a = this.GetRelativeDungeonId();
        if (void 0 !== n && void 0 !== a)
        {

            let t = 0;
            if (ModelManager_1.ModelManager.LevelPlayReportModel.IsCommonLevelPlayHide(a, n)) t = 3;
            else
            {

                let e = ModelManager_1.ModelManager.LevelPlayReportModel.IsCommonLevelPlayComplete(a, n);
                a = this.ParentEntity.GetComponent(15)?.MapMarkConfig;
                if (a && 29 === a.ObjectType)
                    for (const r of a.AssociatedGameplayMarks)
                    {

                        var i = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(r);
                        if (void 0 !== i && (e = e || ModelManager_1.ModelManager.LevelPlayReportModel.IsCommonLevelPlayComplete(i.RelativeDungeonId, i.RelativeId))) break
                    }
                e && (t = 2)
            }
            n = this.ParentEntity.GetComponent(10);
            n.GamePlayState !== t && (n.GamePlayState = t; a = this.ParentEntity.GetComponent(15)?.Config?.MarkId) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CommonPlayMarkGamePlayStateUpdate, a)
        }
    }
    GetRelativeId()
    {

        var e = this.ParentEntity.GetComponent(15)?.Config;
        if (e && (e instanceof MapMark_1.MapMark || e instanceof DynamicMapMark_1.DynamicMapMark)) return e.RelativeId
    }
    GetRelativeDungeonId()
    {

        var e = this.ParentEntity.GetComponent(15)?.Config;
        if (e && (e instanceof MapMark_1.MapMark || e instanceof DynamicMapMark_1.DynamicMapMark)) return e.RelativeDungeonId
    }
    NeedRequestGamePlayState()
    {

        return !this.HasRequestGamePlay && 0 !== (this.GetRelativeId() ?? 0)
    }
}
exports.MarkCommonGamePlayStateComponent = MarkCommonGamePlayStateComponent;
//# sourceMappingURL=MarkCommonGamePlayStateComponent.js.map
