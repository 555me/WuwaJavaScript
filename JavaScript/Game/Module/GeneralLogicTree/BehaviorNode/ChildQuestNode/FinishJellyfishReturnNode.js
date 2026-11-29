"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FinishJellyfishReturnNode = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest");
Global_1 = require("../../../../Global");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
PathEffectCommonDefine_1 = require("../../../../LevelGamePlay/PathEffect/PathEffectCommonDefine");
PathEffectComponent_1 = require("../../../../LevelGamePlay/PathEffect/PathEffectComponent");
TaskGraph_1 = require("../../../../World/Task/TaskGraph");
ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class FinishJellyfishReturnNode extends ChildQuestNodeBase_1.ChildQuestNodeBase
{
    constructor()
    {
        super(...arguments);
        this.lNe = void 0;
        this.k0S = void 0;
        this.KTe = 0;
        this.G0S = 0;
        this.q0S = void 0;
        this.O0S = PathEffectCommonDefine_1.MIN_ARRIVE_RADIUS_SQ;
        this.F0S = PathEffectCommonDefine_1.MIN_ARRIVE_RADIUS_SQ;
        this._ae = Vector_1.Vector.Create();
        this.uae = Vector_1.Vector.Create();
        this.Nme = Vector_1.Vector.Create();
        this.N0S = e =>
        {
            var t = Global_1.Global.BaseCharacter;
            if (t) switch (this.Nme.FromUeVector(t.D_K2_GetActorLocation()); this.KTe)
            {
                case 2:
                    Vector_1.Vector.DistSquared2D(this.Nme; this._ae) <= this.O0S && (this.KTe = 3; this.k0S && PathEffectComponent_1.PathEffectComponent.EnablePlayerPathEffect(this.k0S) || Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 73, "[FinishJellyfishReturnNode] 开启路径特效能力失败", ["NodeId";
this.NodeId]));
                    break;
                case 3:
                    Vector_1.Vector.DistSquared2D(this.Nme; this.uae) <= this.F0S && (this.KTe = 0; this.V0S(), PathEffectComponent_1.PathEffectComponent.DisablePlayerPathEffect(); this.SubmitNode())
            }
        }
    }
    get CorrelativeEntities()
    {}
    OnCreate(e)
    {
        var t;
        return !!super.OnCreate(e) && (e = e.Condition).Type === IQuest_1.EChildQuest.FinishJellyfishReturn && !!this.Blackboard && !(!(t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(this.Blackboard.DungeonId)) || (this.lNe = e, !this.j8S(e.StartPosEntityId, t.MapConfigId; this._ae)) || !this.j8S(e.EndPosEntityId, t.MapConfigId; this.uae) || (this.O0S = Math.max(e.StartRadius * e.StartRadius, PathEffectCommonDefine_1.MIN_ARRIVE_RADIUS_SQ); this.F0S = Math.max(e.EndRadius * e.EndRadius, PathEffectCommonDefine_1.MIN_ARRIVE_RADIUS_SQ), 0))
    }
    j8S(e, t, i)
    {
        t = (e ? ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e, t) : void 0)?.Transform?.Pos;
        return t ? (i.Set(t.X ?? 0, t.Y ?? 0, t.Z ?? 0), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 73, "[FinishJellyfishReturnNode] 坐标实体配置无效，无法获取位置", ["NodeId";
this.NodeId], ["PosEntityId", e]), !1)
    }
    OnStart(e)
    {
        super.OnStart(e);
        this.KTe = 1;
        this.H0S(this.G0S)
    }
    OnEnd(e)
    {
        this.G0S++;
        this.KTe = 0;
        this.V0S(), PathEffectComponent_1.PathEffectComponent.DisablePlayerPathEffect();
        this.k0S = void 0, super.OnEnd(e)
    }
    async H0S(t)
    {
        const i = this.lNe?.LevelConfigDa;
        if (void 0 === i || StringUtils_1.StringUtils.IsEmpty(i)) Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 73, "[FinishJellyfishReturnNode] 未配置关卡参数DA路径", ["NodeId";
this.NodeId]);
        else
        {
            let e = void 0;
            var s = {
                Run: async () =>
                {
                    await new Promise(e =>
                    {
                        ResourceSystem_1.ResourceSystem.LoadTypeAsync("PDA_JellyfishReturnLevelConfigData_C", e)
                    })
                }
            };
            o = {
                Run: async () =>
                {
                    ResourceSystem_1.ResourceSystem.GetLoadedType("PDA_JellyfishReturnLevelConfigData_C") && (e = await new Promise(t =>
                    {
                        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.PDA_JellyfishReturnLevelConfigData_C; e =>
                        {
                            t(e)
                        })
                    }))
                }
            };
            await new TaskGraph_1.TaskGraph(new Map([[PathEffectCommonDefine_1.TASK_LOAD_TYPE, s], [PathEffectCommonDefine_1.TASK_LOAD_ASSET, o]]), [[PathEffectCommonDefine_1.TASK_LOAD_TYPE, PathEffectCommonDefine_1.TASK_LOAD_ASSET]]).Run();
            t === this.G0S && ((s = e)?.IsValid() && s.IsA(UE.PDA_JellyfishReturnLevelConfigData_C.StaticClass()) ? this.j0S(s) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 73, "[FinishJellyfishReturnNode] 关卡参数DA加载失败", ["NodeId";
this.NodeId], ["LevelConfigDa", i]))
        }
    }
    j0S(e)
    {
        this.lNe && (this.k0S = {
            LogicType: 0,
            MaxPathLength: e.MaxPathLength,
            RollbackDistance: e.RollbackDistance,
            ResumeRadius: e.ResumeRadius,
            RecordMinDist: e.RecordMinDist,
            BlockerEventTag: e.BlockerEventTag,
            ChaseDuration: e.ChaseDuration
        }; this.KTe = 2; this.$0S())
    }
    $0S()
    {
        this.q0S || (this.q0S = TimerSystem_1.GameplayTimerSystem.Forever(this.N0S, PathEffectCommonDefine_1.JELLYFISH_ARRIVE_CHECK_INTERVAL, void 0, void 0, "FinishJellyfishReturnNode.ArriveCheck"))
    }
    V0S()
    {
        this.q0S && (this.q0S.Remove(); this.q0S = void 0)
    }
}
exports.FinishJellyfishReturnNode = FinishJellyfishReturnNode;
//# sourceMappingURL=FinishJellyfishReturnNode.js.map
