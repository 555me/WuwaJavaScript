"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FindSunSpiritModel = exports.FindSunSpiritLevelConfig = exports.FindSunSpiritLevelPlay = exports.FindSunSpiritModifier = exports.FindSunSpiritGrid = exports.FindSunSpiritEndTarget = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
ILevelPlay_1 = require("../../../UniverseEditor/Interface/ILevelPlay");
class FindSunSpiritEndTarget
{

    constructor()
    {

        this.TargetLocation = Vector_1.Vector.Create();
        this.TargetRotator = Rotator_1.Rotator.Create()
    }
}
exports.FindSunSpiritEndTarget = FindSunSpiritEndTarget;
class FindSunSpiritGrid
{

    constructor()
    {

        this.Type = ILevelPlay_1.EFindSunSpiritGridType.Empty;
        this.IsBlock = !1;
        this.IsMutable = !1
    }
}
exports.FindSunSpiritGrid = FindSunSpiritGrid;
class FindSunSpiritModifier
{

    constructor()
    {

        this.GridIndex = 0;
        this.GridX = 0;
        this.GridY = 0;
        this.ModifyIndexSet = new Set
    }
}
exports.FindSunSpiritModifier = FindSunSpiritModifier;
class FindSunSpiritLevelPlay
{

    constructor()
    {

        this.CurrentStep = 0;
        this.SelectedModifierIndex = 0;
        this.GridList = [];
        this.SunSpiritIndexSet = new Set;
        this.SunSpiritNum = 0
    }
}
exports.FindSunSpiritLevelPlay = FindSunSpiritLevelPlay;
class FindSunSpiritLevelConfig
{

    constructor()
    {

        this.CurrentLevelId = 0;
        this.GridList = void 0;
        this.LevelWidth = 0;
        this.LevelHeight = 0;
        this.SunSpiritStartGridIndices = [];
        this.SunSpiritEndIndex = -1;
        this.MaxJumpHeight = 1;
        this.MaxDropHeight = -1;
        this.MaxStep = -1;
        this.ModifierList = []
    }
}
exports.FindSunSpiritLevelConfig = FindSunSpiritLevelConfig;
class FindSunSpiritModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.CurrentCameraActor = void 0;
        this.GlobalConfig = void 0;
        this.Config = void 0;
        this.LevelPosition = void 0;
        this.LevelRotator = void 0;
        this.LevelQuat = void 0;
        this.LevelEndTargetList = void 0;
        this.ResetTimes = 0;
        this.FailResetDelayTime = 0;
        this.IsGameFinish = !1;
        this.GameFinishResult = !1;
        this.OnFindSunSpiritFinish = void 0;
        this.UploadInfo = void 0;
        this.LevelConfig = void 0;
        this.IsGameplayReady = !1;
        this.LevelPlay = void 0;
        this.PerformManager = void 0;
        this.IsTriggerCooldown = !1;
        this.TriggerCooldownTime = 0;
        this.TriggerCooldownTimer = void 0
    }
}
exports.FindSunSpiritModel = FindSunSpiritModel;
//# sourceMappingURL=FindSunSpiritModel.js.map
