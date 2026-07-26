"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckPlayerRelativeAngle = void 0;
const Log_1 = require("../../Core/Common/Log");
Vector_1 = require("../../Core/Utils/Math/Vector");
ICondition_1 = require("../../UniverseEditor/Interface/ICondition");
ModelManager_1 = require("../Manager/ModelManager");
LevelGeneralBase_1 = require("./LevelGeneralBase");
class LevelConditionCheckPlayerRelativeAngle extends LevelGeneralBase_1.LevelConditionBase
{
    CheckNew(o, e, n)
    {
        if (o)
        {
            let e = void 0;
            var i = o.TargetEntityId;
            if (i) e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i)?.Entity;
            else
            {
                if (!n) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 80, "上下文不合法"), !1;
                if (!n.EntityId) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 32, "LevelConditionCheckPlayerRelativeAngle: entityId为空", ["pbDataId", i]), !1;
                e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(n.EntityId)?.Entity
            }
            if (e && e.Valid)
            {
                n = e.GetComponent(1);
                if (n)
                {
                    var t = Vector_1.Vector.Create();
                    l = (t.FromConfigVector(o.BaseVector); o.BaseVectorSpace === ICondition_1.EVectorSpace.Local && t.FromUeVector(n.ActorTransform.TransformVectorNoScale(t.ToUeVector())), t.Normalize(), Vector_1.Vector.Create());
                    r = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
                    if (r)
                    {
                        r = r.GetComponent(1);
                        if (r)
                        {
                            l.DeepCopy(r.ActorLocationProxy), l.SubtractionEqual(n.ActorLocationProxy), l.Normalize();
                            var a = Math.acos(t.DotProduct(l)) * (180 / Math.PI);
                            for (const d of o.ValidAngleRanges)
                                if (a >= d.Min && a <= d.Max) return !0
                        }
                        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 32, "LevelConditionCheckPlayerRelativeAngle: 当前角色实体缺少BaseActorComponent组件")
                    }
                    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 32, "LevelConditionCheckPlayerRelativeAngle: 未找到当前角色实体")
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 32, "LevelConditionCheckPlayerRelativeAngle: 目标实体缺少BaseActorComponent组件", ["pbDataId", i])
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 32, "LevelConditionCheckPlayerRelativeAngle: 未找到目标实体", ["pbDataId", i])
        }
        return !1
    }
}
exports.LevelConditionCheckPlayerRelativeAngle = LevelConditionCheckPlayerRelativeAngle;
//# sourceMappingURL=LevelConditionCheckPlayerRelativeAngle.js.map
