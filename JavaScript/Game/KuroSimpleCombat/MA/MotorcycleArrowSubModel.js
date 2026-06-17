"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleArrowSubModel = exports.MOTOR_HORIZONTAL_MOVE_LIMIT = exports.TRACK_HALF_WIDTH = void 0;
const Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MotorcycleArrowBattleSkillData_1 = require("../../Module/GameMainView/MotorArrow/Data/MotorcycleArrowBattleSkillData");
MotorcycleArrowCollectionSelectViewModel_1 = require("../../Module/GameMainView/MotorArrow/Data/MotorcycleArrowCollectionSelectViewModel");
MotorcycleHeadStateManager_1 = require("../../Module/GameMainView/MotorArrow/HeadState/MotorcycleHeadStateManager");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
KscSubModelBase_1 = require("../KscSubModelBase");
MotorcycleArrowGenerate_1 = require("./MotorcycleArrowGenerate");
ACTIVE_SKILL_ID = (exports.TRACK_HALF_WIDTH = 500; exports.MOTOR_HORIZONTAL_MOVE_LIMIT = 1e3, 220003);
class MotorcycleArrowSubModel extends KscSubModelBase_1.KscSubModelBase
{

    constructor()
    {

        super(...arguments);
        this.ViewModeCollectionSelect = MotorcycleArrowCollectionSelectViewModel_1.MotorcycleArrowCollectionSelectViewModel.Create(this);
        this.DelayShowCollectionSelectView = 0;
        this.DelayShowCollectionSelectViewTimer = void 0;
        this.SceneSegmentDataDt = new Map;
        this.BulletDataTable = void 0;
        this.LevelConfig = void 0;
        this.PlayerBornPos = Vector_1.Vector.Create(0, 0, 0);
        this.PlayerDirect = Vector_1.Vector.Create(0, 0, 0);
        this.PlayerRight = Vector_1.Vector.Create(0, 0, 0);
        this.PlayerBornRot = Rotator_1.Rotator.Create();
        this.MotorPosZ = 0;
        this.Score = 0;
        this.LevelStartTime = 0;
        this.MotorFightRoundInfo = void 0;
        this.PendingPlayerBuff = [];
        this.MotorArrowDropThreshold = 0;
        this.IsCountDownEnd = !1;
        this.IsGameOver = !1;
        this.BossIconPathList = [];
        this.Generate = new MotorcycleArrowGenerate_1.MotorcycleArrowGenerate;
        this.PendingMotorFightRefreshNotify = void 0;
        this.SubLevelIndex = 0;
        this.CurrentSubLevelId = 0;
        this.WaveGroupCount = [];
        this.CurrentGroupWaveIndex = 0;
        this.SubLevelConfig = void 0;
        this.InLoopSceneSegment = !1;
        this.EndDistance = 0;
        this.IsInBossBattle = !1;
        this.ActiveBossCount = 0;
        this.BossFightTime = 0;
        this.BossFightStartTime = 0;
        this.BossCreatureDataId = 0;
        this.HeadStateManager = new MotorcycleHeadStateManager_1.MotorcycleHeadStateManager;
        this.MotorPropertyConfigs = new Map;
        this.MotorcycleCreatureDataId = 0;
        this.MotorcycleKscEntityId = 0;
        this.MotorcycleKscEntity = void 0;
        this.MotorHorizontalMoveDistance = 0;
        this.MotorRollRot = 0;
        this.MotorArrowAccelerateTime = 0;
        this.MotorArrowDecelerateTime = 0;
        this.MotorArrowCurSpeed = 0;
        this.AudioEventHandle = 0;
        this.qBg = void 0
    }
    GetSkillDtPath()
    {

        return MotorcycleArrowSubModel.SkillDtPath
    }
    GetEntityDtPath()
    {

        return MotorcycleArrowSubModel.EntityDtPath
    }
    SceneSegmentDtPath()
    {

        return MotorcycleArrowSubModel.SceneSegmentDtPath
    }
    SetMotorcycleKscEntity(t)
    {

        this.MotorcycleKscEntity = t;
        this.MotorcycleKscEntityId = t.EntityId_
    }
    GetMotorcycleArrowBattleSkillData()
    {

        return this.qBg || (this.qBg = new MotorcycleArrowBattleSkillData_1.MotorcycleArrowBattleSkillData(ACTIVE_SKILL_ID); this.qBg.InitData(InputMappingsDefine_1.actionMappings.载具漂移));
        this.qBg
    }
    OnInit()
    {

        return this.HeadStateManager.Init(), !0
    }
    OnClear()
    {

        return this.SubLevelIndex = 0;
        this.CurrentGroupWaveIndex = 0;
        this.LevelConfig = void 0;
        this.SceneSegmentDataDt.clear();
        this.Generate.Clear();
        this.HeadStateManager.Clear();
        this.MotorcycleCreatureDataId = 0;
        this.MotorcycleKscEntityId = 0;
        this.MotorcycleKscEntity = void 0;
        this.Score = 0;
        this.LevelStartTime = 0;
        this.MotorFightRoundInfo = void 0;
        this.WaveGroupCount.length = 0;
        this.PendingMotorFightRefreshNotify = void 0;
        this.MotorPropertyConfigs.clear();
        this.MotorHorizontalMoveDistance = 0;
        this.BossFightTime = 0;
        this.IsInBossBattle = !1;
        this.ActiveBossCount = 0;
        this.InLoopSceneSegment = !1;
        this.SubLevelConfig = void 0;
        this.CurrentSubLevelId = 0;
        this.EndDistance = 0;
        this.BossCreatureDataId = 0;
        this.ViewModeCollectionSelect.Clear();
        this.qBg?.Clear();
        this.qBg = void 0;
        this.MotorRollRot = 0;
        this.IsCountDownEnd = !1;
        this.IsGameOver = !1;
        this.PendingPlayerBuff.length = 0;
        this.BossIconPathList.length = 0;
        this.DelayShowCollectionSelectViewTimer = void 0;
        this.MotorArrowCurSpeed = 0, !(this.AudioEventHandle = 0)
    }
}(exports.MotorcycleArrowSubModel = MotorcycleArrowSubModel).SceneSegmentDtPath = "/Game/Aki/Data/SimpleCombat/3_1Jianjianjian/Scene/DT_KSCSceneSegment.DT_KSCSceneSegment";
MotorcycleArrowSubModel.SkillDtPath = "/Game/Aki/Data/SimpleCombat/3_1Jianjianjian/Player/DT_KscSkill.DT_KscSkill";
MotorcycleArrowSubModel.EntityDtPath = "/Game/Aki/Data/SimpleCombat/3_1Jianjianjian/Player/DT_KscEntity.DT_KscEntity";
MotorcycleArrowSubModel.BulletDtPath = "/Game/Aki/Data/SimpleCombat/3_1Jianjianjian/DT_KuroBulletData_Jianjianjian.DT_KuroBulletData_Jianjianjian";
//# sourceMappingURL=MotorcycleArrowSubModel.js.map
