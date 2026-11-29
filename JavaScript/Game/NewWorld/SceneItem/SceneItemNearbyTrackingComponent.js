"use strict";
var SceneItemNearbyTrackingComponent_1;
__decorate = this && this.__decorate || function (e, t, n, i)
{
    var r;
    o = arguments.length;
    s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (s = (o < 3 ? r(s) : 3 < o ? r(t, n, s) : r(t, n)) || s);
    return 3 < o && s && Object.defineProperty(t, n, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemNearbyTrackingComponent = void 0;
const Log_1 = require("../../../Core/Common/Log");
EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
SceneItemNearbyTrackingLogicFactory_1 = require("./NearbyTracking/SceneItemNearbyTrackingLogicFactory");
let SceneItemNearbyTrackingComponent = SceneItemNearbyTrackingComponent_1 = class SceneItemNearbyTrackingComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Lo = void 0;
        this.dPS = void 0;
        this.Xte = void 0;
        this.Tvn = !1;
        this.mPS = !1;
        this.lPS = e =>
        {
            this.EnableTracking = e
        };
        this.w1n = e =>
        {
            this.Xte && (this.EnableTracking = !e)
        }
    }
    get ShowRange()
    {
        return this.dPS?.ShowRange
    }
    get HideRange()
    {
        return this.dPS?.HideRange
    }
    get IconOffset()
    {
        return this.dPS?.IconOffset
    }
    get EnableTracking()
    {
        return this.Tvn
    }
    set EnableTracking(e)
    {
        this.Tvn = e, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnUpdateNearbyEnable, e), e || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveNearbyTrack; this.Entity)
    }
    get IconPath()
    {
        return this.dPS?.IconPath
    }
    get TrackType()
    {
        return this.dPS.TrackType
    }
    get TrackConfigType()
    {
        return this.dPS?.TrackConfigType ?? "Icon"
    }
    get EnableConditionalPerception()
    {
        return this.dPS?.EnableConditionalPerception ?? !1
    }
    get AudioPointNearRadius()
    {
        return this.dPS?.AudioPointNearRadius
    }
    get AudioPointMiddleRadius()
    {
        return this.dPS?.AudioPointMiddleRadius
    }
    get AudioPointFarRadius()
    {
        return this.dPS?.AudioPointFarRadius
    }
    get CompassNearbyShowRange()
    {
        return this.dPS?.CompassNearbyShowRange
    }
    get CompassNearbyHideRange()
    {
        return this.dPS?.CompassNearbyHideRange
    }
    get CompassDetectVehicleTypes()
    {
        return this.dPS?.CompassDetectVehicleTypes
    }
    OnInitData(e)
    {
        var e = e.GetParam(SceneItemNearbyTrackingComponent_1)[0];
        t = this.Entity.GetComponent(0);
        return this.Lo = e;
        this.Tvn = t.GetTrackingIsEnable(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 32, "[NearbyTracking OnCreate]", ["EntityId";
t.GetPbDataId()], ["IsEnableValue";
this.Tvn]);
        this.dPS = SceneItemNearbyTrackingLogicFactory_1.SceneItemNearbyTrackingLogicFactory.Create(this.Entity, e; this.lPS), !!this.dPS || (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "组件OnCreate失败，追踪类型无法确定", ["EntityId";
t.GetPbDataId()]), !1)
    }
    OnStart()
    {
        return this.Lo?.IsEnableWhileUnlock && !this.Lo.IsEnable && (this.Xte = this.Entity.GetComponent(220), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemLockPropChange; this.w1n));
        this.dPS?.OnStart?.();
        this.gPS(!0), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSceneItemNearbyTrackingEnd; this.Entity), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemLockPropChange; this.w1n) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemLockPropChange; this.w1n);
        this.gPS(!1);
        this.dPS?.OnEnd?.();
        this.dPS = void 0;
        this.Xte = void 0, !(this.Lo = void 0)
    }
    gPS(e)
    {
        var t;
        this.EnableConditionalPerception && this.mPS !== e && (t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())?.GetComponent(401)) && (e ? t.AddPerceptionEntity(this.Entity.Id; this.dPS.TrackConfigType) : t.RemovePerceptionEntity(this.Entity.Id; this.dPS.TrackConfigType); this.mPS = e)
    }
};
SceneItemNearbyTrackingComponent = SceneItemNearbyTrackingComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(179)], SceneItemNearbyTrackingComponent);
exports.SceneItemNearbyTrackingComponent = SceneItemNearbyTrackingComponent;
//# sourceMappingURL=SceneItemNearbyTrackingComponent.js.map
