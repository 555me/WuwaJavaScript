"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
Global_1 = require("../../../../../Global");
GlobalData_1 = require("../../../../../GlobalData");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
TsTaskAbortImmediatelyBase_1 = require("../../TsTaskAbortImmediatelyBase");
NpcTurnToLookAtUtils_1 = require("../../../../../NewWorld/Character/Npc/Logics/NpcTurnToLookAtUtils");
TOLERANCE = 3;
class TsTaskTurnToEntity extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.TurnMode = 0;
        this.TargetEntityId = 0;
        this.TargetBlackboardKey = "";
        this.TargetPos = new UE.Vector;
        this.TurnSpeed = 180;
        this.UseLookAtForSmallAngle = !1;
        this.TsTurnMode = 0;
        this.TsTargetEntityId = 0;
        this.TsTargetPos = void 0;
        this.TsTurnSpeed = 180;
        this.TsUseLookAtForSmallAngle = !1;
        this.Character = void 0;
        this.MovementMode = 0;
        this.IsInitTsVariables = !1;
        this.SightTarget = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.TsTurnMode = 0;
        this.TsTargetEntityId = 0;
        this.TsTargetPos = void 0;
        this.TsTurnSpeed = 180;
        this.TsUseLookAtForSmallAngle = !1;
        this.Character = void 0;
        this.MovementMode = 0;
        this.IsInitTsVariables = !1;
        this.SightTarget = void 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsTurnMode = this.TurnMode; this.TsTargetEntityId = this.TargetEntityId; this.TsTargetPos = Vector_1.Vector.Create(this.TargetPos.X; this.TargetPos.Y; this.TargetPos.Z); this.TsTurnSpeed = this.TurnSpeed; this.TsUseLookAtForSmallAngle = this.UseLookAtForSmallAngle)
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var s, e, r;
        h = t.AiController;
        h ? (s = (h = h.CharAiDesignComp.Entity).GetComponent(0), h?.Valid ? (this.Character = h.GetComponent(3), (e = h.GetComponent(51)?.CharacterMovement)?.IsValid() ? (MathUtils_1.MathUtils.CommonTempVector.Reset(); this.SightTarget = void 0; this.GetTurnToPosition(MathUtils_1.MathUtils.CommonTempVector) && (r = h.GetComponent(211), (r = this.TsUseLookAtForSmallAngle && !!r && NpcTurnToLookAtUtils_1.NpcTurnToLookAtUtils.ShouldUseLookAtForSmallAngle(this.Character, MathUtils_1.MathUtils.CommonTempVector)) || (this.MovementMode = e.MovementMode; e.MovementMode = 1), 1 !== NpcTurnToLookAtUtils_1.NpcTurnToLookAtUtils.TurnToTargetOrLookAtForSmallAngle(h; this.Character, MathUtils_1.MathUtils.CommonTempVector; this.TsTurnSpeed, !1, 0, r; this.SightTarget ?? Vector_1.Vector.Create(MathUtils_1.MathUtils.CommonTempVector))) || this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 51, "[TsTaskTurnToEntity]无效的CharacterMovement", ["PbDataId";
s.GetPbDataId()]); this.FinishExecute(!0))) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelAi", 30, "执行转向动作时实体不存在:", ["PbDataId";
s.GetPbDataId()]); this.FinishExecute(!0))) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
t.GetClass().GetName()]); this.FinishExecute(!0))
    }
    ReceiveTickAI(t, i, s)
    {
        GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInputAbs(this.Character) < TOLERANCE && (this.Character.Entity.GetComponent(51).CharacterMovement.MovementMode = this.MovementMode; this.Finish(!0))
    }
    OnClear()
    {
        this.Character = void 0;
        this.MovementMode = 0;
        this.SightTarget = void 0
    }
    GetTurnToPosition(t)
    {
        switch (this.TsTurnMode)
        {
            case 2:
                var i = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.TsTargetEntityId);
                if (!i?.Valid) return !1;
                i = i.Entity.GetComponent(1);
                t.DeepCopy(i.ActorLocationProxy);
                this.SightTarget = i;
                break;
            case 4:
                var i = Global_1.Global.BaseCharacter;
                s = i?.CharacterActorComponent;
                if (!i?.IsValid() || !s?.Valid) return !1;
                t.DeepCopy(s.ActorLocationProxy);
                this.SightTarget = s;
                break;
            case 3:
                t.DeepCopy(this.TsTargetPos);
                this.SightTarget = Vector_1.Vector.Create(t);
                break;
            default:
                return !1
        }
        return !0
    }
}
exports.default = TsTaskTurnToEntity;
//# sourceMappingURL=TsTaskTurnToEntity.js.map
