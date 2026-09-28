"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldMapQuickNavigateComponent = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
MapComponent_1 = require("../../Map/Base/MapComponent");
class WorldMapQuickNavigateComponent extends MapComponent_1.MapComponent
{
    constructor()
    {
        super(...arguments);
        this.YNl = e => this.NavigateTo(e.MarkId, e.MarkType, e.Focal, e.FocusTween, e.NeedTempShow);
        this.NavigateTo = (e, t; n = !1; a = !0; o = !1) =>
        {
            var r = this.GetNavigateMarkIsNeedChangeMap(e, t);
            return void 0 !== r.MapId ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ChangeWorldMap,
            {
                MarkId: e,
                MarkType: t,
                MapId: r.MapId,
                Focal: n,
                FocusTween: a,
                Gravity: r.Gravity,
                NeedTempShow: o
            }), !0) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapFocalMarkItem, e, t, n, a, o), !1)
        }
    }
    get ComponentType()
    {
        return 7
    }
    OnEnable()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapNavigate; this.YNl)
    }
    OnDisable()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapNavigate; this.YNl)
    }
    GetNavigateMarkIsNeedChangeMap(e, t)
    {
        var n = this.Parent.Map;
        a = n.GetMarkItem(t, e);
        o = ModelManager_1.ModelManager.MapModel;
        r = o.GetDungeonMapConfigId(a ? a.MapId : o.GetMarkMapConfigId(e, t));
        a = a ? a.MarkItemEntity.GamePlay.Gravity : o.GetMarkMapGravity(e, t);
        o = r !== n.MapId ? r : void 0;
        e = (a = ModelManager_1.ModelManager.WorldMapModel.GetFinalWorldMapGravity(o ?? n.MapId, a)) !== n.MapGravity ? a : void 0;
        return void 0 !== e ?
        {
            MapId: o ?? n.MapId,
            Gravity: e
        } :
        {
            MapId: o
        }
    }
}
exports.WorldMapQuickNavigateComponent = WorldMapQuickNavigateComponent;
//# sourceMappingURL=WorldMapQuickNavigateComponent.js.map
