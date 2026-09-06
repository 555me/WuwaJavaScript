"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
Global_1 = require("../../../../Global");
GlobalData_1 = require("../../../../GlobalData");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
DEFAULT_ON_NODE_RADIUS = 100;
class TsTaskGraphSelectPoint extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.TargetPointKey = "";
        this.TargetNodeIdKey = "";
        this.OnNodeRadius = 0;
        this.AwayFromPlayer = !0;
        this.FindGraphRadius = 0;
        this.IsInitTsVariables = !1;
        this.TsTargetPointKey = "";
        this.TsTargetNodeIdKey = "";
        this.TsOnNodeRadius = 0;
        this.TsAwayFromPlayer = !0;
        this.TsFindGraphRadius = 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsTargetPointKey = "";
        this.TsTargetNodeIdKey = "";
        this.TsOnNodeRadius = 0;
        this.TsAwayFromPlayer = !0;
        this.TsFindGraphRadius = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsTargetPointKey = this.TargetPointKey; this.TsTargetNodeIdKey = this.TargetNodeIdKey; this.TsOnNodeRadius = 0 < this.OnNodeRadius ? this.OnNodeRadius : DEFAULT_ON_NODE_RADIUS; this.TsAwayFromPlayer = this.AwayFromPlayer; this.TsFindGraphRadius = this.FindGraphRadius)
    }
    ReceiveExecuteAI(t, e)
    {
        this.InitTsVariables();
        var s = t.AiController;
        if (s)
        {
            s = s.CharActorComp;
            if (s)
                if (this.TsTargetPointKey)
                {
                    var i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
                    if (i)
                    {
                        var o;
                        r = s.ActorLocationProxy;
                        h = ControllerHolder_1.ControllerHolder.SceneItemGraphController.FindNearestGraph(r; this.TsFindGraphRadius);
                        if (h)
                        {
                            let t = void 0;
                            (t = this.TsAwayFromPlayer ? ((o = TsTaskGraphSelectPoint.TempPlayerLocation).DeepCopy(i.ActorLocationProxy), ControllerHolder_1.ControllerHolder.ElementalFieldGraphController.SelectFleePoint(h, r, o; this.TsOnNodeRadius)) : ControllerHolder_1.ControllerHolder.ElementalFieldGraphController.SelectWanderPoint(h, r; this.TsOnNodeRadius)) ? (i = s.Entity.Id, ControllerHolder_1.ControllerHolder.BlackboardController.SetVectorValueByEntity(i; this.TsTargetPointKey, t.Location.X, t.Location.Y, t.Location.Z); this.TsTargetNodeIdKey && ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(i; this.TsTargetNodeIdKey, t.NodeId); this.Finish(!0)) : this.Finish(!1)
                        }
                        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 73, "场景中找不到3D图组件", ["EntityId", s.Entity.Id], ["NodeName";
this.NodeName], ["NodeId";
this.NodeId]);
                        this.Finish(!1)
                    }
                    else this.Finish(!1)
                }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 73, "未配置TargetPointKey", ["NodeName";
this.NodeName], ["NodeId";
this.NodeId]);
            this.Finish(!1);
            else this.Finish(!1)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 73, "错误的Controller类型", ["Type", t?.GetClass().GetName()], ["NodeName";
this.NodeName], ["NodeId";
this.NodeId]);
        this.Finish(!1)
    }
}
TsTaskGraphSelectPoint.TempPlayerLocation = Vector_1.Vector.Create();
exports.default = TsTaskGraphSelectPoint;
//# sourceMappingURL=TsTaskGraphSelectPoint.js.map
