"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineMapMoveComponent = void 0;
const CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
BuildingMapMoveComponent_1 = require("../../../Activity/ActivityContent/MoonChasing/Main/Build/BuildingMapMoveComponent");
QuestMultiLineDefine_1 = require("../../QuestMultiLineDefine");
class QuestMultiLineMapMoveComponent extends BuildingMapMoveComponent_1.BuildingMapMoveComponent
{
    constructor(e)
    {
        super(e, !0, !1, !1)
    }
    static qny()
    {
        return [Math.max(0, CommonParamById_1.configCommonParamById.GetIntConfig("QuestMultiLineDragOffsetX") ?? 100), Math.max(0, CommonParamById_1.configCommonParamById.GetIntConfig("QuestMultiLineDragOffsetY") ?? 100)]
    }
    UpdateMoveSafeArea()
    {
        var [e, t] = QuestMultiLineMapMoveComponent.qny();
        this.MoveSafeArea.MinX = -e;
        this.MoveSafeArea.MaxX = e;
        this.MoveSafeArea.MinY = -t;
        this.MoveSafeArea.MaxY = t
    }
    UpdateMoveDangerousArea()
    {
        var [e, t] = QuestMultiLineMapMoveComponent.qny();
        e = e + QuestMultiLineDefine_1.MAP_DRAG_REBOUND_X;
        t = t + QuestMultiLineDefine_1.MAP_DRAG_REBOUND_Y;
        this.MoveDangerousArea.MinX = -e;
        this.MoveDangerousArea.MaxX = e;
        this.MoveDangerousArea.MinY = -t;
        this.MoveDangerousArea.MaxY = t
    }
}
exports.QuestMultiLineMapMoveComponent = QuestMultiLineMapMoveComponent;
//# sourceMappingURL=QuestMultiLineMapMoveComponent.js.map
