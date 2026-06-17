"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
IEntity_1 = require("../../../../../UniverseEditor/Interface/IEntity");
ModelManager_1 = require("../../../../Manager/ModelManager");
AiContollerLibrary_1 = require("../../../Controller/AiContollerLibrary");
class TsDecoratorCheckAnimalMoveRange extends UE.BTDecorator_BlueprintBase
{

    constructor()
    {

        super(...arguments);
        this.RangeInfo = void 0;
        this.IsInitTsVariables = !1
    }
    Constructor()
    {

        this.RangeInfo = void 0;
        this.IsInitTsVariables = !1
    }
    PerformConditionCheckAI(e, o)
    {

        var r;
        n = e.AiController;
        return n ? (this.IsInitTsVariables || (this.IsInitTsVariables = !0; r = n.CharActorComp.Entity; this.InitRangeInfo(r)), !this.RangeInfo || this.RangeInfo.IsInRange(n.CharActorComp.ActorLocationProxy)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 29, "错误的Controller类型", ["Type";
e.GetClass().GetName()]), !1)
    }
    InitRangeInfo(e)
    {

        var e = e.GetComponent(0);
        o = e?.GetPbEntityInitData();
        if (o && e)
        {

            var r = (0, IComponent_1.getComponent)(o.ComponentsData, "AnimalComponent");
            if (r)
                if (r.UseRangeComponentAsMoveRange)
                {

                    const n = (0, IComponent_1.getComponent)(o.ComponentsData, "RangeComponent");
                    t = {

                        Pos: e.GetInitLocation()
                    };
                    void this.SetRangeInfo(n?.Shape, t)
                }
            else if (r.MoveRange)
            {

                o = ModelManager_1.ModelManager.CreatureModel.GetEntityData(r.MoveRange);
                if (o)
                {

                    e = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(o.BlueprintType);
                    r = (0, IEntity_1.decompressEntityData)(o, e);
                    const n = (0, IComponent_1.getComponent)(r.ComponentsData, "RangeComponent");
                    t = r.Transform;
                    this.SetRangeInfo(n.Shape, t)
                }
            }
        }
    }
    SetRangeInfo(e, o)
    {

        if (e && o) switch (e.Type)
        {

            case "Box":
                this.RangeInfo = new AiContollerLibrary_1.BoxRangeEntityInfo(e, o);
                break;
            case "Sphere":
                this.RangeInfo = new AiContollerLibrary_1.SphereRangeEntityInfo(e, o)
        }
    }
}
exports.default = TsDecoratorCheckAnimalMoveRange;
//# sourceMappingURL=TsDecoratorCheckAnimalMoveRange.js.map
